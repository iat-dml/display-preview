(()=>{var ku=0,Uc=1,Gu=2;var Zr=1,Vu=2,ar=3,Ji=0,Ge=1,Ee=2,ys=0,or=1,Fc=2,Oc=3,Bc=4,$i=5;var Ms=100,Hu=101,Wu=102,Xu=103,qu=104,Yu=200,Qn=201,Zu=202,Ju=203,zc=204,Dn=205,$u=206,Ku=207,Qu=208,ju=209,tf=210,ef=211,nf=212,sf=213,rf=214,to=0,eo=1,no=2,$s=3,io=4,so=5,ro=6,ao=7,Uo=0,af=1,of=2,hi=0,kc=1,Gc=2,Vc=3,Hc=4,Wc=5,Xc=6,qc=7,Ec="attached",lf="detached",Yc=300,Ss=301,lr=302,Fo=303,Oo=304,oo=1e3,ri=1001,lo=1002,Le=1003,cf=1004;var Jr=1005;var Ye=1006,Bo=1007;var Ri=1008;var mn=1009,Zc=1010,Jc=1011,cr=1012,zo=1013,jn=1014,wn=1015,nn=1016,ko=1017,Go=1018,bs=1020,$c=35902,Kc=35899,Qc=1021,jc=1022,Un=1023,Ti=1026,Ci=1027,Ki=1028,Vo=1029,Qi=1030,Ho=1031;var Wo=1033,$r=33776,Kr=33777,Qr=33778,jr=33779,Xo=35840,qo=35841,Yo=35842,Zo=35843,Jo=36196,$o=37492,Ko=37496,Qo=37488,jo=37489,ta=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,fl=37819,dl=37820,pl=37821,ml=36492,gl=36494,_l=36495,xl=36283,vl=36284,ea=36285,yl=36286;var Pr=2300,co=2301,Ka=2302,Rc=2303,Cc=2400,Ic=2401,Pc=2402;var hf=3200;var na=0,uf=1,Ii="",je="srgb",Lr="srgb-linear",Nr="linear",me="srgb";var Qa=7680;var ff=519,df=512,pf=513,mf=514,th=515,gf=516,_f=517,eh=518,nh=519,xf=35044;var ih="300 es",Pn=2e3,Ks=2001;function lp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=Dr("canvas");return i.style.display="block",i}var au={},Qs=null;function sh(...i){let t="THREE."+i.shift();Qs?Qs("log",t,...i):console.log(t,...i)}function yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=yf(i);let t="THREE."+i.shift();if(Qs)Qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=yf(i);let t="THREE."+i.shift();if(Qs)Qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ir(...i){let t=i.join(" ");t in au||(au[t]=!0,Bt(...i))}function Mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sf={[to]:to,[no]:ro,[io]:io,[$s]:so,[eo]:eo,[ro]:no,[ao]:ao,[so]:$s},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,ho=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function hp(i,t){return(i%t+t)%t}function nc(i,t,e){return(1-e)*i+e*t}function bf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function up(i,t){if(t.constructor===Float32Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fp(i,t){if(t.constructor===Float32Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Se=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],g=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==u||l!==g||h!==p){let m=c*u+l*g+h*p+f*x;m<0&&(u=-u,g=-g,p=-p,x=-x,m=-m);let d=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);d=Math.sin(d*y)/S,o=Math.sin(o*y)/S,c=c*d+u*o,l=l*d+g*o,h=h*d+p*o,f=f*d+x*o}else{c=c*d+u*o,l=l*d+g*o,h=h*d+p*o,f=f*d+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],g=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*g-l*u,t[e+1]=c*p+h*u+l*f-o*g,t[e+2]=l*p+h*g+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),g=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*g*p,this._y=l*g*f-u*h*p,this._z=l*h*p+u*g*f,this._w=l*h*f-u*g*p;break;case"YXZ":this._x=u*h*f+l*g*p,this._y=l*g*f-u*h*p,this._z=l*h*p-u*g*f,this._w=l*h*f+u*g*p;break;case"ZXY":this._x=u*h*f-l*g*p,this._y=l*g*f+u*h*p,this._z=l*h*p+u*g*f,this._w=l*h*f-u*g*p;break;case"ZYX":this._x=u*h*f-l*g*p,this._y=l*g*f+u*h*p,this._z=l*h*p-u*g*f,this._w=l*h*f+u*g*p;break;case"YZX":this._x=u*h*f+l*g*p,this._y=l*g*f+u*h*p,this._z=l*h*p-u*g*f,this._w=l*h*f-u*g*p;break;case"XZY":this._x=u*h*f-l*g*p,this._y=l*g*f-u*h*p,this._z=l*h*p+u*g*f,this._w=l*h*f+u*g*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new k,ou=new Se,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],g=n[5],p=n[8],x=s[0],m=s[3],d=s[6],y=s[1],S=s[4],M=s[7],E=s[2],T=s[5],v=s[8];return r[0]=a*x+o*y+c*E,r[3]=a*m+o*S+c*T,r[6]=a*d+o*M+c*v,r[1]=l*x+h*y+f*E,r[4]=l*m+h*S+f*T,r[7]=l*d+h*M+f*v,r[2]=u*x+g*y+p*E,r[5]=u*m+g*S+p*T,r[8]=u*d+g*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,g=l*r-a*c,p=e*f+n*u+s*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=g*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return Ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return Ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Xt,lu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lr]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:me,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var ne=dp();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Dr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var mp=0,ac=new k,en=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=Ye,a=Ri,o=Un,c=mn,l=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=hr(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Yc;en.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],g=c[5],p=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(g+1)/2,E=(d+1)/2,T=(h+u)/4,v=(f+x)/4,_=(p+m)/4;return S>M&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=v/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new js(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,f,u,g,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,g,p,x,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,g,p,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=g,d[7]=p,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=g+p*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=p+g*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,g=c*f,p=l*h,x=l*f;e[0]=u+x*o,e[4]=p*o-g,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=g*o-p,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,g=c*f,p=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+g*o,e[1]=g+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,g=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=p*l-g,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=g*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,g=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=p*f+g,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=g*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,g=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=g*f-p,e[2]=p*f-g,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Bi.crossVectors(n,xn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Bi.crossVectors(n,xn)),Bi.normalize(),wa.crossVectors(xn,Bi),s[0]=Bi.x,s[4]=wa.x,s[8]=xn.x,s[1]=Bi.y,s[5]=wa.y,s[9]=xn.y,s[2]=Bi.z,s[6]=wa.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],g=n[13],p=n[2],x=n[6],m=n[10],d=n[14],y=n[3],S=n[7],M=n[11],E=n[15],T=s[0],v=s[4],_=s[8],I=s[12],R=s[1],C=s[5],L=s[9],N=s[13],w=s[2],O=s[6],V=s[10],H=s[14],F=s[3],P=s[7],D=s[11],X=s[15];return r[0]=a*T+o*R+c*w+l*F,r[4]=a*v+o*C+c*O+l*P,r[8]=a*_+o*L+c*V+l*D,r[12]=a*I+o*N+c*H+l*X,r[1]=h*T+f*R+u*w+g*F,r[5]=h*v+f*C+u*O+g*P,r[9]=h*_+f*L+u*V+g*D,r[13]=h*I+f*N+u*H+g*X,r[2]=p*T+x*R+m*w+d*F,r[6]=p*v+x*C+m*O+d*P,r[10]=p*_+x*L+m*V+d*D,r[14]=p*I+x*N+m*H+d*X,r[3]=y*T+S*R+M*w+E*F,r[7]=y*v+S*C+M*O+E*P,r[11]=y*_+S*L+M*V+E*D,r[15]=y*I+S*N+M*H+E*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],g=t[14],p=t[3],x=t[7],m=t[11],d=t[15],y=c*g-l*u,S=o*g-l*f,M=o*u-c*f,E=a*g-l*h,T=a*u-c*h,v=a*f-o*h;return e*(x*y-m*S+d*M)-n*(p*y-m*E+d*T)+s*(p*S-x*E+d*v)-r*(p*M-x*T+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],g=t[11],p=t[12],x=t[13],m=t[14],d=t[15],y=e*o-n*a,S=e*c-s*a,M=e*l-r*a,E=n*c-s*o,T=n*l-r*o,v=s*l-r*c,_=h*x-f*p,I=h*m-u*p,R=h*d-g*p,C=f*m-u*x,L=f*d-g*x,N=u*d-g*m,w=y*N-S*L+M*C+E*R-T*I+v*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/w;return t[0]=(o*N-c*L+l*C)*O,t[1]=(s*L-n*N-r*C)*O,t[2]=(x*v-m*T+d*E)*O,t[3]=(u*T-f*v-g*E)*O,t[4]=(c*R-a*N-l*I)*O,t[5]=(e*N-s*R+r*I)*O,t[6]=(m*M-p*v-d*S)*O,t[7]=(h*v-u*M+g*S)*O,t[8]=(a*L-o*R+l*_)*O,t[9]=(n*R-e*L-r*_)*O,t[10]=(p*T-x*M+d*y)*O,t[11]=(f*M-h*T-g*y)*O,t[12]=(o*I-a*C-c*_)*O,t[13]=(e*C-n*I+s*_)*O,t[14]=(x*S-p*E-m*y)*O,t[15]=(h*E-f*S+u*y)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,g=r*h,p=r*f,x=a*h,m=a*f,d=o*f,y=c*l,S=c*h,M=c*f,E=n.x,T=n.y,v=n.z;return s[0]=(1-(x+d))*E,s[1]=(g+M)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(g-M)*T,s[5]=(1-(u+d))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(p+S)*v,s[9]=(m-y)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),c=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let l=1/a,h=1/o,f=1/c;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Pn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Pn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ks)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Pn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ks)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fs=new k,Hn=new Wt,gp=new k(0,0,0),_p=new k(1,1,1),Bi=new k,wa=new k,xn=new k,hu=new Wt,uu=new Se,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,fu=new k,Os=new Se,vi=new Wt,Aa=new k,Sr=new k,vp=new k,yp=new Se,du=new k(1,0,0),pu=new k(0,1,0),mu=new k(0,0,1),gu={type:"added"},Mp={type:"removed"},Bs={type:"childadded",child:null},oc={type:"childremoved",child:null},Ze=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Yn,n=new Se,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Xt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Aa.copy(t):Aa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Sr,Aa,this.up):vi.lookAt(Aa,Sr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(vi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),g=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new k(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ft=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),g=.02,p=.005;l.inputState.pinching&&u>g+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=hp(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ne.workingToColorSpace(hn.copy(this),t),Math.round(se(hn.r*255,0,255))*65536+Math.round(se(hn.g*255,0,255))*256+Math.round(se(hn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=je){ne.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ta);let n=nc(zi.h,Ta.h,e),s=nc(zi.s,Ta.s,e),r=nc(zi.l,Ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new It;It.NAMES=wf;var ze=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new k,yi=new k,cc=new k,Mi=new k,zs=new k,ks=new k,_u=new k,hc=new k,uc=new k,fc=new k,dc=new le,pc=new le,mc=new le,wi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),yi.subVectors(n,e),cc.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(yi),c=Wn.dot(cc),l=yi.dot(yi),h=yi.dot(cc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-g-p,p,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(a,Mi.y),c.addScaledVector(o,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),yi.subVectors(t,e),Wn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Wn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),hc.subVectors(t,n);let c=zs.dot(hc),l=ks.dot(hc);if(c<=0&&l<=0)return e.copy(n);uc.subVectors(t,s);let h=zs.dot(uc),f=ks.dot(uc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(zs,a);fc.subVectors(t,r);let g=zs.dot(fc),p=ks.dot(fc);if(p>=0&&g<=p)return e.copy(r);let x=g*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(ks,o);let m=h*p-g*f;if(m<=0&&f-h>=0&&g-p>=0)return _u.subVectors(r,s),o=(f-h)/(f-h+(g-p)),e.copy(s).addScaledVector(_u,o);let d=1/(m+x+u);return a=x*d,o=u*d,e.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),Ra.subVectors(this.max,br),Gs.subVectors(t.a,br),Vs.subVectors(t.b,br),Hs.subVectors(t.c,br),ki.subVectors(Vs,Gs),Gi.subVectors(Hs,Vs),fs.subVectors(Gs,Hs);let e=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-fs.z,fs.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,fs.z,0,-fs.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-fs.y,fs.x,0];return!gc(e,Gs,Vs,Hs,Ra)||(e=[1,0,0,0,1,0,0,0,1],!gc(e,Gs,Vs,Hs,Ra))?!1:(Ca.crossVectors(ki,Gi),e=[Ca.x,Ca.y,Ca.z],gc(e,Gs,Vs,Hs,Ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new k,new k,new k,new k,new k,new k,new k,new k],Xn=new k,Ea=new Zn,Gs=new k,Vs=new k,Hs=new k,ki=new k,Gi=new k,fs=new k,br=new k,Ra=new k,Ca=new k,ds=new k;function gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=t.dot(ds),l=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Fe=new k,Ia=new Yt,bp=0,tn=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fp(t,this.array)}};var gs=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},wp=new Zn,wr=new k,_c=new k,Jn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(_c)),this.expandByPoint(wr.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ap=0,In=new Wt,xc=new Ze,Ws=new k,vn=new Zn,Ar=new Zn,qe=new k,ae=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?Or:gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(vn.min,Ar.min),vn.expandByPoint(qe),qe.addVectors(vn.max,Ar.max),vn.expandByPoint(qe)):(vn.expandByPoint(Ar.min),vn.expandByPoint(Ar.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qe.fromBufferAttribute(o,l),c&&(Ws.fromBufferAttribute(t,l),qe.add(Ws)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new k,c[I]=new k;let h=new k,f=new k,u=new k,g=new Yt,p=new Yt,x=new Yt,m=new k,d=new k;function y(I,R,C){l[I]=l[R]=l[C]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),g.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),f.sub(h),u.sub(h),p.sub(g),x.sub(g);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(L),d.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[I].add(m),o[R].add(m),o[C].add(m),c[I].add(d),c[R].add(d),c[C].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,R=S.length;I<R;++I){let C=S[I],L=C.start,N=C.count;for(let w=L,O=L+N;w<O;w+=3)y(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let M=new k,E=new k,T=new k,v=new k;function _(I){T.fromBufferAttribute(s,I),v.copy(T);let R=o[I];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(v,R);let L=E.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,R=n.count;I<R;++I)l[I]&&_(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,f=new k;if(t)for(let u=0,g=t.count;u<g;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),g=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?g=c[x]*o.data.stride+o.offset:g=c[x]*h;for(let d=0;d<h;d++)u[p++]=l[g++]}return new tn(u,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let g=l[f];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,g=f.length;u<g;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new k,Tp=new k,Ep=new Xt,qn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(Tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ep.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rp=0,oi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=or,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Dn,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new k,yc=new k,Pa=new k,La=new k,er=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yc.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),La.copy(this.origin).sub(yc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pa),o=La.dot(this.direction),c=-La.dot(Pa),l=La.lengthSq(),h=Math.abs(1-a*a),f,u,g,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,g=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yc).addScaledVector(Pa,u),g}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,g=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,d=n.x-a.x,y=n.y-a.y,S=n.z-a.z,M=Math.abs(c),E=Math.abs(l),T=Math.abs(h),v,_,I,R,C,L,N,w,O,V,H,F;if(M>=E&&M>=T?(I=c,L=f,O=p,F=d,c>=0?(v=l,_=h,R=u,C=g,N=x,w=m,V=y,H=S):(v=h,_=l,R=g,C=u,N=m,w=x,V=S,H=y)):E>=T?(I=l,L=u,O=x,F=y,l>=0?(v=h,_=c,R=g,C=f,N=m,w=p,V=S,H=d):(v=c,_=h,R=f,C=g,N=p,w=m,V=d,H=S)):(I=h,L=g,O=m,F=S,h>=0?(v=c,_=l,R=f,C=u,N=p,w=x,V=d,H=y):(v=l,_=c,R=u,C=f,N=x,w=p,V=y,H=d)),I===0)return null;let P=v/I,D=_/I,X=1/I,nt=R-P*L,st=C-D*L,z=N-P*O,$=w-D*O,J=V-P*F,at=H-D*F,j=J*$-at*z,ht=nt*at-st*J,rt=z*st-$*nt;if(s){if(j<0||ht<0||rt<0)return null}else if((j<0||ht<0||rt<0)&&(j>0||ht>0||rt>0))return null;let ut=j+ht+rt;if(ut===0)return null;let Et=X*(j*L+ht*O+rt*F);return(ut>0?Et<0:Et>0)?null:this.at(Et/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xu=new Wt,ps=new er,Na=new Jn,vu=new k,Da=new k,Ua=new k,Fa=new k,Mc=new k,Oa=new k,yu=new k,Ba=new k,Ht=class extends Ze{constructor(t=new ae,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Mc.fromBufferAttribute(f,t),a?Oa.addScaledVector(Mc,h):Oa.addScaledVector(Mc.sub(e),h))}e.add(Oa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Na.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Na,vu)===null||ps.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(xu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(xu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],d=a[m.materialIndex],y=Math.max(m.start,g.start),S=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let M=y,E=S;M<E;M+=3){let T=o.getX(M),v=o.getX(M+1),_=o.getX(M+2);s=za(this,d,t,n,l,h,f,T,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let m=p,d=x;m<d;m+=3){let y=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=za(this,a,t,n,l,h,f,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],d=a[m.materialIndex],y=Math.max(m.start,g.start),S=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let M=y,E=S;M<E;M+=3){let T=M,v=M+1,_=M+2;s=za(this,d,t,n,l,h,f,T,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let m=p,d=x;m<d;m+=3){let y=m,S=m+1,M=m+2;s=za(this,a,t,n,l,h,f,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cp(i,t,e,n,s,r,a,o){let c;if(t.side===Ge?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ji,o),c===null)return null;Ba.copy(o),Ba.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ba);return l<e.near||l>e.far?null:{distance:l,point:Ba.clone(),object:i}}function za(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Da),i.getVertexPosition(c,Ua),i.getVertexPosition(l,Fa);let h=Cp(i,t,e,n,Da,Ua,Fa,yu);if(h){let f=new k;wi.getBarycoord(yu,Da,Ua,Fa,f),s&&(h.uv=wi.getInterpolatedAttribute(s,o,c,l,f,new Yt)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,c,l,f,new Yt)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,c,l,f,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new k,materialIndex:0};wi.getNormal(Da,Ua,Fa,u.normal),h.face=u,h.barycoord=f}return h}var Tr=new le,Mu=new le,Su=new le,Ip=new le,bu=new Wt,ka=new k,Sc=new Jn,wu=new Wt,bc=new er,nr=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ec,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ka),this.boundingSphere.expandByPoint(ka)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(s),t.ray.intersectsSphere(Sc)!==!1&&(wu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(wu),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ec?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Mu.fromBufferAttribute(s.attributes.skinIndex,t),Su.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Tr.copy(e),e.set(0,0,0,0)):(Tr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Tr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Su.getComponent(r);if(a!==0){let o=Mu.getComponent(r);bu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Ip.copy(Tr).applyMatrix4(bu),a)}}return e.isVector4&&(e.w=Tr.w),e.applyMatrix4(this.bindMatrixInverse)}},Hi=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},li=class extends en{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Le,h=Le,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new Wt,Pp=new Wt,ir=class i{constructor(t=[],e=[]){this.uuid=hr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Pp;Au.multiplyMatrices(o,e[r]),Au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new li(e,t,t,Un,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Bt("Skeleton: No bone found with UUID:",r),a=new Hi),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},sr=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new Wt,Tu=new Wt,Ga=[],Eu=new Zn,Lp=new Wt,Er=new Ht,Rr=new Jn,Br=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Eu.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Rr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Tu.multiplyMatrices(n,Xs),Er.matrixWorld=Tu,Er.raycast(t,Ga);for(let a=0,o=Ga.length;a<o;a++){let c=Ga[a];c.instanceId=r,c.object=this,e.push(c)}Ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(s*this.count),s,this.count,Ki,wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ms=new Jn,Np=new Yt(.5,.5),Va=new k,Wi=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],g=r[7],p=r[8],x=r[9],m=r[10],d=r[11],y=r[12],S=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-a,g-h,d-p,E-y).normalize(),s[1].setComponents(l+a,g+h,d+p,E+y).normalize(),s[2].setComponents(l+o,g+f,d+x,E+S).normalize(),s[3].setComponents(l-o,g-f,d-x,E-S).normalize(),n)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,g-u,d-m,E-M).normalize();else if(s[4].setComponents(l-c,g-u,d-m,E-M).normalize(),e===Pn)s[5].setComponents(l+c,g+u,d+m,E+M).normalize();else if(e===Ks)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Np.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new Wt,mo=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ln=class extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},go=new k,_o=new k,Cu=new Wt,Cr=new er,Ha=new Jn,wc=new k,Iu=new k,xo=class extends Ze{constructor(t=new ae,e=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)go.fromBufferAttribute(e,s-1),_o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=go.distanceTo(_o);t.setAttribute("lineDistance",new Dt(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Cu.copy(s).invert(),Cr.copy(t.ray).applyMatrix4(Cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=g,m=p-1;x<m;x+=l){let d=h.getX(x),y=h.getX(x+1),S=Wa(this,t,Cr,c,d,y,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(g),d=Wa(this,t,Cr,c,x,m,p-1);d&&e.push(d)}}else{let g=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=g,m=p-1;x<m;x+=l){let d=Wa(this,t,Cr,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=Wa(this,t,Cr,c,p-1,g,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wa(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(go.fromBufferAttribute(o,s),_o.fromBufferAttribute(o,r),e.distanceSqToSegment(go,_o,wc,Iu)>n)return;wc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wc);if(!(l<t.near||l>t.far))return{distance:l,point:Iu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Pu=new k,Lu=new k,Mn=class extends xo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pu.fromBufferAttribute(e,s),Lu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pu.distanceTo(Lu);t.setAttribute("lineDistance",new Dt(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zr=class extends en{constructor(t=[],e=Ss,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kr=class extends en{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends en{constructor(t,e,n=jn,s,r,a,o=Le,c=Le,l,h=Ti,f=1){if(h!==Ti&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Ei{constructor(t,e=jn,n=Ss,s,r,a=Le,o=Le,c,l=Ti){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ci=class i extends ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,g=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2));function p(x,m,d,y,S,M,E,T,v,_,I){let R=M/v,C=E/_,L=M/2,N=E/2,w=T/2,O=v+1,V=_+1,H=0,F=0,P=new k;for(let D=0;D<V;D++){let X=D*C-N;for(let nt=0;nt<O;nt++){let st=nt*R-L;P[x]=st*y,P[m]=X*S,P[d]=w,l.push(P.x,P.y,P.z),P[x]=0,P[m]=0,P[d]=T>0?1:-1,h.push(P.x,P.y,P.z),f.push(nt/v),f.push(1-D/_),H+=1}}for(let D=0;D<_;D++)for(let X=0;X<v;X++){let nt=u+X+O*D,st=u+X+O*(D+1),z=u+(X+1)+O*(D+1),$=u+(X+1)+O*D;c.push(nt,st,$),c.push(st,z,$),F+=6}o.addGroup(g,F,I),g+=F,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xi=class i extends ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new k,h=new Yt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let g=n+f/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],g=[],p=0,x=[],m=n/2,d=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(g,2));function y(){let M=new k,E=new k,T=0,v=(e-t)/n;for(let _=0;_<=r;_++){let I=[],R=_/r,C=R*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,w=N*c+o,O=Math.sin(w),V=Math.cos(w);E.x=C*O,E.y=-R*n+m,E.z=C*V,f.push(E.x,E.y,E.z),M.set(O,v,V).normalize(),u.push(M.x,M.y,M.z),g.push(N,1-R),I.push(p++)}x.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let R=x[I][_],C=x[I+1][_],L=x[I+1][_+1],N=x[I][_+1];(t>0||I!==0)&&(h.push(R,C,N),T+=3),(e>0||I!==r-1)&&(h.push(C,L,N),T+=3)}l.addGroup(d,T,0),d+=T}function S(M){let E=p,T=new Yt,v=new k,_=0,I=M===!0?t:e,R=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*R,0),u.push(0,R,0),g.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let w=L/s*c+o,O=Math.cos(w),V=Math.sin(w);v.x=I*V,v.y=m*R,v.z=I*O,f.push(v.x,v.y,v.z),u.push(0,R,0),T.x=O*.5+.5,T.y=V*.5*R+.5,g.push(T.x,T.y),p++}for(let L=0;L<s;L++){let N=E+L,w=C+L;M===!0?h.push(w,w+1,N):h.push(w+1,w,N),_+=3}l.addGroup(d,_,M===!0?1:2),d+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class i extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vo=class i extends ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new k,M=new k,E=new k;for(let T=0;T<e.length;T+=3)g(e[T+0],S),g(e[T+1],M),g(e[T+2],E),c(S,M,E,y)}function c(y,S,M,E){let T=E+1,v=[];for(let _=0;_<=T;_++){v[_]=[];let I=y.clone().lerp(M,_/T),R=S.clone().lerp(M,_/T),C=T-_;for(let L=0;L<=C;L++)L===0&&_===T?v[_][L]=I:v[_][L]=I.clone().lerp(R,L/C)}for(let _=0;_<T;_++)for(let I=0;I<2*(T-_)-1;I++){let R=Math.floor(I/2);I%2===0?(u(v[_][R+1]),u(v[_+1][R]),u(v[_][R])):(u(v[_][R+1]),u(v[_+1][R+1]),u(v[_+1][R]))}}function l(y){let S=new k;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new k;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,E=d(y)/Math.PI+.5;a.push(M,1-E)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let S=a[y+0],M=a[y+2],E=a[y+4],T=Math.max(S,M,E),v=Math.min(S,M,E);T>.9&&v<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function g(y,S){let M=y*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let y=new k,S=new k,M=new k,E=new k,T=new Yt,v=new Yt,_=new Yt;for(let I=0,R=0;I<r.length;I+=9,R+=6){y.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),T.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),E.copy(y).add(S).add(M).divideScalar(3);let C=m(E);x(T,R+0,y,C),x(v,R+2,S,C),x(_,R+4,M,C)}}function x(y,S,M,E){E<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Xa=new k,qa=new k,Ac=new k,Ya=new wi,Hr=class extends ae{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ja*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,g=[];for(let p=0;p<c;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:m,c:d}=Ya;if(x.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),d.fromBufferAttribute(o,l[2]),Ya.getNormal(Ac),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){let S=(y+1)%3,M=f[y],E=f[S],T=Ya[h[y]],v=Ya[h[S]],_=`${M}_${E}`,I=`${E}_${M}`,R=u.get(I);R?(Ac.dot(R.normal)<=r&&(g.push(T.x,T.y,T.z),g.push(v.x,v.y,v.z)),u.set(I,null)):u.has(_)||u.set(_,{index0:l[y],index1:l[S],normal:Ac.clone()})}}for(let p of u.values())if(p){let{index0:x,index1:m}=p;Xa.fromBufferAttribute(o,x),qa.fromBufferAttribute(o,m),g.push(Xa.x,Xa.y,Xa.z),g.push(qa.x,qa.y,qa.z)}this.setAttribute("position",new Dt(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Nn=class i extends vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Kn=class i extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,g=[],p=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*u-a;for(let S=0;S<l;S++){let M=S*f-r;p.push(M,-y,0),x.push(0,0,1),m.push(S/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){let S=y+l*d,M=y+l*(d+1),E=y+1+l*(d+1),T=y+1+l*d;g.push(S,M,T),g.push(M,E,T)}this.setIndex(g),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var dn=class i extends ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new k,u=new k,g=[],p=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],S=d/n,M=a+S*o,E=t*Math.cos(M),T=Math.sqrt(t*t-E*E),v=0;d===0&&a===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let I=_/e,R=s+I*r;f.x=-T*Math.cos(R),f.y=E,f.z=T*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(I+v,1-S),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let S=h[d][y+1],M=h[d][y],E=h[d+1][y],T=h[d+1][y+1];(d!==0||a>0)&&g.push(S,M,T),(d!==n-1||c<Math.PI)&&g.push(M,E,T)}this.setIndex(g),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class i extends ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new k,g=new k,p=new k;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let d=0;d<=s;d++){let y=d/s*r;g.x=(t+e*Math.cos(m))*Math.cos(y),g.y=(t+e*Math.cos(m))*Math.sin(y),g.z=e*Math.sin(m),l.push(g.x,g.y,g.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(g,u).normalize(),h.push(p.x,p.y,p.z),f.push(d/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let d=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,M=(s+1)*x+m;c.push(d,y,M),c.push(y,S,M)}this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nu(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Af={clone:ws,merge:un},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yo=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _s=class extends oi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new It(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pn=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mo=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},So=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bo=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=t,o=2*e-n;break;case Pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ic:a=t,c=2*n-e;break;case Pc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,d=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,S=(-1-g)*m+(1.5+g)*x+.5*p,M=g*m-g*x;for(let E=0;E!==o;++E)r[E]=d*a[h+E]+y*a[l+E]+S*a[c+E]+M*a[f+E];return r}},wo=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Ao=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},To=class extends qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let u=o*2,g=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],d=g*u+p*2,y=f[d],S=f[d+1],M=t*u+p*2,E=h[M],T=h[M+1],v=Bp(n,e,y,E,s);r[p]=Tf(v,x,S,T,m)}return r}};function Tf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Op(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Tf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Op(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Za(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new To(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case co:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case Rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Za(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Za(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Vt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Vt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&cp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,g=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[g+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=co;var Yi=class extends bn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Pr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Eo.prototype.ValueTypeName="color";var Ro=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="number";var Co=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Se.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xr=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends bn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Pr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="vector";var Po=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let g=l[f],p=l[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new Po,Lo=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xs=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tc=new Wt,Fu=new k,Ou=new k,No=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ks||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new k,$a=new Se,si=new k,Yr=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,$a,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ja,$a,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new k,Bu=new Yt,zu=new Yt,yn=class extends Yr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Je=class extends Yr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lc=class extends No{constructor(){super(new Je(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ys=-90,Zs=1,rr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new yn(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let a=new yn(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let o=new yn(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let c=new yn(Ys,Zs,t,e);c.layers=this.layers,this.add(c);let l=new yn(Ys,Zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,g),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Do=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",zp=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",kp="[^"+oh.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",lh),Vp=/(WCOD+)?/.source.replace("WCOD",kp),Hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Xp=new RegExp("^"+Gp+Vp+Hp+Wp+"$"),qp=["material","materials","bones","map"],Nc=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=Xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Nc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var Dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ch(i,t,e,n){let s=Yp(n);switch(e){case Qc:return i*t;case Ki:return i*t/s.components*s.byteLength;case Vo:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case Ho:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Wo:return i*t*4/s.components*s.byteLength;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(t,8)/2;case Jo:case $o:case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:case ta:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ea:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(i){switch(i){case mn:case Zc:return{byteLength:1,components:1};case cr:case Jc:case nn:return{byteLength:2,components:1};case ko:case Go:return{byteLength:2,components:4};case jn:case zo:case wn:return{byteLength:4,components:1};case $c:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e0(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((g,p)=>g.start-p.start);let u=0;for(let g=1;g<f.length;g++){let p=f[u],x=f[g];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let g=0,p=f.length;g<p;g++){let x=f[g];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,j0=`uniform sampler2D dfgLUT;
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
}`,tm=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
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
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform float backgroundBlurriness;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:a0,alphatest_pars_fragment:o0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:f0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:y0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:b0,color_vertex:w0,common:A0,defaultnormal_vertex:T0,displacementmap_pars_vertex:E0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:I0,colorspace_fragment:P0,colorspace_pars_fragment:L0,envmap_fragment:N0,envmap_common_pars_fragment:D0,envmap_pars_fragment:U0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Y0,envmap_vertex:O0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:k0,fog_pars_fragment:G0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:H0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Z0,lights_toon_pars_fragment:J0,lights_phong_fragment:$0,lights_phong_pars_fragment:K0,lights_physical_fragment:Q0,lights_physical_pars_fragment:j0,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:nm,lightprobes_pars_fragment:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:_m,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:ym,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:bm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Im,premultiplied_alpha_fragment:Pm,project_vertex:Lm,dithering_fragment:Nm,dithering_pars_fragment:Dm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:km,skinbase_vertex:Gm,skinning_pars_vertex:Vm,skinning_vertex:Hm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:$m,uv_pars_fragment:Km,uv_pars_vertex:Qm,uv_vertex:jm,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:og,depth_frag:lg,distance_vert:cg,distance_frag:hg,equirect_vert:ug,equirect_frag:fg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:_g,meshlambert_frag:xg,meshmatcap_vert:vg,meshmatcap_frag:yg,meshnormal_vert:Mg,meshnormal_frag:Sg,meshphong_vert:bg,meshphong_frag:wg,meshphysical_vert:Ag,meshphysical_frag:Tg,meshtoon_vert:Eg,meshtoon_frag:Rg,points_vert:Cg,points_frag:Ig,shadow_vert:Pg,shadow_frag:Lg,sprite_vert:Ng,sprite_frag:Dg},At={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},fi={basic:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:un([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:un([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:un([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:un([At.points,At.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:un([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:un([At.common,At.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:un([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:un([At.sprite,At.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:un([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:un([At.lights,At.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};fi.physical={uniforms:un([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ml={r:0,b:0,g:0},Ug=new Wt,$f=new Xt;$f.set(-1,0,0,0,1,0,0,0,1);function Fg(i,t,e,n,s,r){let a=new It(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function g(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=t.get(S,M)}return S}function p(y){let S=!1,M=g(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let M=g(S);M&&M.isCubeTexture?(l===void 0&&(l=new Ht(new ci(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ws(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($f),l.material.toneMapped=ne.getTransfer(M.colorSpace)!==me,(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new Kn(2,2),new Sn({name:"BackgroundMaterial",uniforms:ws(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ne.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,S){y.getRGB(Ml,ah(i)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,S,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:x,dispose:d}}function Og(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,L,N,w,O){let V=!1,H=f(C,w,N,L);r!==H&&(r=H,l(r.object)),V=g(C,w,N,O),V&&p(C,w,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(C,L,N,w),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,L,N,w){let O=w.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let H=C.isInstancedMesh===!0?C.id:0,F=V[H];F===void 0&&(F={},V[H]=F);let P=F[N.id];P===void 0&&(P={},F[N.id]=P);let D=P[O];return D===void 0&&(D=u(c()),P[O]=D),D}function u(C){let L=[],N=[],w=[];for(let O=0;O<e;O++)L[O]=0,N[O]=0,w[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:w,object:C,attributes:{},index:null}}function g(C,L,N,w){let O=r.attributes,V=L.attributes,H=0,F=N.getAttributes();for(let P in F)if(F[P].location>=0){let X=O[P],nt=V[P];if(nt===void 0&&(P==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),P==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor)),X===void 0||X.attribute!==nt||nt&&X.data!==nt.data)return!0;H++}return r.attributesNum!==H||r.index!==w}function p(C,L,N,w){let O={},V=L.attributes,H=0,F=N.getAttributes();for(let P in F)if(F[P].location>=0){let X=V[P];X===void 0&&(P==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),P==="instanceColor"&&C.instanceColor&&(X=C.instanceColor));let nt={};nt.attribute=X,X&&X.data&&(nt.data=X.data),O[P]=nt,H++}r.attributes=O,r.attributesNum=H,r.index=w}function x(){let C=r.newAttributes;for(let L=0,N=C.length;L<N;L++)C[L]=0}function m(C){d(C,0)}function d(C,L){let N=r.newAttributes,w=r.enabledAttributes,O=r.attributeDivisors;N[C]=1,w[C]===0&&(i.enableVertexAttribArray(C),w[C]=1),O[C]!==L&&(i.vertexAttribDivisor(C,L),O[C]=L)}function y(){let C=r.newAttributes,L=r.enabledAttributes;for(let N=0,w=L.length;N<w;N++)L[N]!==C[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function S(C,L,N,w,O,V,H){H===!0?i.vertexAttribIPointer(C,L,N,O,V):i.vertexAttribPointer(C,L,N,w,O,V)}function M(C,L,N,w){x();let O=w.attributes,V=N.getAttributes(),H=L.defaultAttributeValues;for(let F in V){let P=V[F];if(P.location>=0){let D=O[F];if(D===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(D=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(D=C.instanceColor)),D!==void 0){let X=D.normalized,nt=D.itemSize,st=t.get(D);if(st===void 0)continue;let z=st.buffer,$=st.type,J=st.bytesPerElement,at=$===i.INT||$===i.UNSIGNED_INT||D.gpuType===zo;if(D.isInterleavedBufferAttribute){let j=D.data,ht=j.isInterleavedBuffer===!0?j.stride:j.itemSize,rt=D.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let ut=0;ut<P.locationSize;ut++)d(P.location+ut,j.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ut=0;ut<P.locationSize;ut++)m(P.location+ut);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ut=0;ut<P.locationSize;ut++)S(P.location+ut,nt/P.locationSize,$,X,ht*J,(rt+nt/P.locationSize*ut)*J,at)}else{if(D.isInstancedBufferAttribute){for(let j=0;j<P.locationSize;j++)d(P.location+j,D.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let j=0;j<P.locationSize;j++)m(P.location+j);i.bindBuffer(i.ARRAY_BUFFER,z);for(let j=0;j<P.locationSize;j++)S(P.location+j,nt/P.locationSize,$,X,nt*J,nt/P.locationSize*j*J,at)}}else if(H!==void 0){let X=H[F];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(P.location,X);break;case 3:i.vertexAttrib3fv(P.location,X);break;case 4:i.vertexAttrib4fv(P.location,X);break;default:i.vertexAttrib1fv(P.location,X)}}}}y()}function E(){I();for(let C in n){let L=n[C];for(let N in L){let w=L[N];for(let O in w){let V=w[O];for(let H in V)h(V[H].object),delete V[H];delete w[O]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let N in L){let w=L[N];for(let O in w){let V=w[O];for(let H in V)h(V[H].object),delete V[H];delete w[O]}}delete n[C.id]}function v(C){for(let L in n){let N=n[L];for(let w in N){let O=N[w];if(O[C.id]===void 0)continue;let V=O[C.id];for(let H in V)h(V[H].object),delete V[H];delete O[C.id]}}}function _(C){for(let L in n){let N=n[L],w=C.isInstancedMesh===!0?C.id:0,O=N[w];if(O!==void 0){for(let V in O){let H=O[V];for(let F in H)h(H[F].object),delete H[F];delete O[V]}delete N[w],Object.keys(N).length===0&&delete n[L]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Bg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let g=0;g<h;g++)u+=l[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Un&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==mn&&v!==wn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Bt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:E,samples:T}}function kg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,g){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,S=y*4,M=d.clippingState||null;c.value=M,M=h(p,u,S,g);for(let E=0;E!==S;++E)M[E]=e[E];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,g,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let d=g+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,M=g;S!==x;++S,M+=4)a.copy(f[S]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ra=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:ys});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Ye),new rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Rf=256,Gg=3,Vg=20,Kf=256,Qf=16,Hg=3,Wg=new k,Xg=new It,bl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new Ht(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Xg));let m=new rr(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rf,bf(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===lr?this._setSize(t.image.length===0?Rf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cf(t,!1,!1),n=Math.log2(t)-Gg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ss||t.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qg(),this._integrationMaterial=Yg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Cf(i,t,e){return new ra(i,{minFilter:Ri,generateMipmaps:t,type:nn,colorSpace:Lr,depthBuffer:e})}function aa(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Ge,blending:ys,depthTest:!1,depthWrite:!1})}function qg(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function Yg(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Zg(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vg}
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
	`)}function If(){return aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(){return aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Fo||g===Oo)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ra(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,p=g===Fo||g===Oo,x=g===Ss||g===lr;if(p||x){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new bl(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new bl(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===Fo?u.mapping=Ss:g===Oo&&(u.mapping=lr),u}function c(u){let g=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&g++;return g===p}function l(u){let g=u.target;g.removeEventListener("dispose",l);let p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function $g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ir("WebGLRenderer: "+n+" extension not supported."),s}}}function Kg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,d=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?Or:gs,M=new S(Math.ceil(y/3)*6,1),E=M.array;if(x!==null){let v=x.array;d=x.version;for(let _=0,I=0;_<y;_+=3){let R=v[_+0],C=v[_+1],L=v[_+2];E[I++]=R,E[I++]=C,E[I++]=C,E[I++]=L,E[I++]=L,E[I++]=R}}else{d=m.version;for(let v=0,_=0;v<y;v+=3){let I=v+0,R=v+1,C=v+2;E[_++]=I,E[_++]=R,E[_++]=R,E[_++]=C,E[_++]=C,E[_++]=I}}M.version=d;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function g(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:g}}function Qg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let x=0;for(let m=0;m<g;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,t,e){let n=new WeakMap,s=new le;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;g===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*f),v=new Ur(T,M,E,f);v.type=wn,v.needsUpdate=!0;let _=S*4;for(let R=0;R<f;R++){let C=m[R],L=d[R],N=y[R],w=M*E*4*R;for(let O=0;O<C.count;O++){let V=O*_;g===!0&&(s.fromBufferAttribute(C,O),T[w+V+0]=s.x,T[w+V+1]=s.y,T[w+V+2]=s.z,T[w+V+3]=0),p===!0&&(s.fromBufferAttribute(L,O),T[w+V+4]=s.x,T[w+V+5]=s.y,T[w+V+6]=s.z,T[w+V+7]=0),x===!0&&(s.fromBufferAttribute(N,O),T[w+V+8]=s.x,T[w+V+9]=s.y,T[w+V+10]=s.z,T[w+V+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Yt(M,E)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let x=0;x<l.length;x++)g+=l[x];let p=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e_(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var n_={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function i_(i,t,e,n,s,r){let a=new Be(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ae;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let f=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(h,f),g=new Je(-1,1,1,-1,0,1),p=null,x=null,m=!1,d,y=null,S=[],M=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let v=0;v<S.length;v++){let _=S[v];_.setSize&&_.setSize(E,T)}},this.setEffects=function(E){S=E,M=S.length>0&&S[0].isRenderPass===!0;let T=a.width,v=a.height;S.length>0&&o===null&&(o=new Be(T,v,{type:nn,depthBuffer:!1,stencilBuffer:!1}),c=new Be(T,v,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&S.some(I=>I.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&l===null&&(l=new Ei(T,v),r===!0&&(l.format=Ci,l.type=bs)),a.dispose(),a.depthTexture=_?l:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(T,v),_&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(E,T){if(m||E.toneMapping===hi&&S.length===0)return!1;if(y=T,T!==null){let v=T.width,_=T.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return M===!1&&E.setRenderTarget(a),d=E.toneMapping,E.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=d,m=!0;let v=a,_=o;for(let I=0;I<S.length;I++){let R=S[I];R.enabled!==!1&&(R.render(E,_,v,T),R.needsSwap!==!1&&(v=_,_=_===o?c:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,f.defines={},ne.getTransfer(p)===me&&(f.defines.SRGB_TRANSFER="");let I=n_[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(u,g),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var jf=new en,td=new Ei(1,1),ed=new Gr(1),nd=new Ur,id=new po,sd=new zr,Lf=[],Nf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wl(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),He(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),He(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),He(e,n)}}function u_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Al(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Al(td):r=jf,e.setTexture2D(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||id,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Al(ed):r=sd,e.setTextureCube(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nd,s)}function b_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return __;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}function w_(i,t){i.uniform1fv(this.addr,t)}function A_(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function T_(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function E_(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function R_(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C_(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I_(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P_(i,t){i.uniform1iv(this.addr,t)}function L_(i,t){i.uniform2iv(this.addr,t)}function N_(i,t){i.uniform3iv(this.addr,t)}function D_(i,t){i.uniform4iv(this.addr,t)}function U_(i,t){i.uniform1uiv(this.addr,t)}function F_(i,t){i.uniform2uiv(this.addr,t)}function O_(i,t){i.uniform3uiv(this.addr,t)}function B_(i,t){i.uniform4uiv(this.addr,t)}function z_(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Al(td):a=jf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function k_(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||id,r[a])}function G_(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Al(ed):a=sd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nd,r[a])}function H_(i){switch(i){case 5126:return w_;case 35664:return A_;case 35665:return T_;case 35666:return E_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return N_;case 35669:case 35673:return D_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}var fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b_(e.type)}},dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}},ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function W_(i,t,e){let n=i.name,s=n.length;for(hh.lastIndex=0;;){let r=hh.exec(n),a=hh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Of(e,l===void 0?new fh(o,i,t):new dh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ph(o),Of(e,f)),e=f}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);W_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X_=37297,q_=0;function Y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zf=new Xt;function Z_(i){ne._getMatrix(zf,ne.workingColorSpace,i);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y_(i.getShaderSource(t),o)}else return r}function J_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $_={[kc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Hc]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};function K_(i,t){let e=$_[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new k;function Q_(){ne.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sa(i){return i!==""}function Gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(nx,ix)}function ix(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mh(e)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(sx,rx)}function rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ax={[Zr]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function ox(i){return ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lx={[lr]:"ENVMAP_MODE_REFRACTION"};function cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hx={[Uo]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hx[i.combine]||"ENVMAP_BLENDING_NONE"}function fx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=ox(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cx(e),f=ux(e),u=j_(e),g=tx(r),p=s.createProgram(),x,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(x=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?jt.tonemapping_pars_fragment:"",e.toneMapping!==hi?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),Q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),a=mh(a),a=Gf(a,e),a=Vf(a,e),o=mh(o),o=Gf(o,e),o=Vf(o,e),a=Hf(a),o=Hf(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=d+x+a,S=d+m+o,M=Bf(s,s.VERTEX_SHADER,y),E=Bf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(E)||"",w=C.trim(),O=L.trim(),V=N.trim(),H=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let P=kf(s,M,"vertex"),D=kf(s,E,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+w+`
`+P+`
`+D)}else w!==""?Bt("WebGLProgram: Program Info Log:",w):(O===""||V==="")&&(F=!1);F&&(R.diagnostics={runnable:H,programLog:w,vertexShader:{log:O,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(E),v=new ur(s,p),_=ex(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,X_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var dx=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}};function px(i){return i===Qi||i===ta||i===ea}function mx(i,t,e,n,s,r){let a=new Fr,o=new gh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,_,I,R,C,L){let N=R.fog,w=C.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||O,V),F=u[v.type],P=n.precision;v.precision!==null&&(P=n.getMaxPrecision(v.precision),P!==v.precision&&Bt("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));let D=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,X=D!==void 0?D.length:0,nt=0;w.morphAttributes.position!==void 0&&(nt=1),w.morphAttributes.normal!==void 0&&(nt=2),w.morphAttributes.color!==void 0&&(nt=3);let st,z,$,J;if(F){let wt=fi[F];st=wt.vertexShader,z=wt.fragmentShader}else{st=v.vertexShader,z=v.fragmentShader;let wt=o.getVertexShaderStage(v),_e=o.getFragmentShaderStage(v);o.update(v,wt,_e),$=wt.id,J=_e.id}let at=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),ht=C.isInstancedMesh===!0,rt=C.isBatchedMesh===!0,ut=!!v.map,Et=!!v.matcap,$t=!!H,pt=$t&&H.isPMREMTexture===!0,kt=!!v.aoMap,re=!!v.lightMap,be=!!v.bumpMap&&v.wireframe===!1,pe=!!v.normalMap,Tn=!!v.displacementMap,we=!!v.emissiveMap,an=!!v.metalnessMap,En=!!v.roughnessMap,Rn=v.anisotropy>0,W=v.clearcoat>0,Cn=v.diffuseRoughness>0,Ae=v.dispersion>0,Te=v.retroreflectivity>0,bt=v.iridescence>0,Oe=v.sheen>0,zt=v.transmission>0,qt=Rn&&!!v.anisotropyMap,U=W&&!!v.clearcoatMap,b=W&&!!v.clearcoatNormalMap,Y=W&&!!v.clearcoatRoughnessMap,ft=Cn&&!!v.diffuseRoughnessMap,ct=bt&&!!v.iridescenceMap,gt=bt&&!!v.iridescenceThicknessMap,Mt=Oe&&!!v.sheenColorMap,it=Oe&&!!v.sheenRoughnessMap,ot=!!v.specularMap,xt=!!v.specularColorMap,B=!!v.specularIntensityMap,lt=zt&&!!v.transmissionMap,tt=zt&&!!v.thicknessMap,vt=!!v.gradientMap,mt=!!v.alphaMap,_t=v.alphaTest>0,Ut=!!v.alphaHash,Qt=!!v.extensions,dt=hi;v.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Ot=pt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Kt={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:st,fragmentShader:z,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:rt,batchingColor:rt&&C._colorsTexture!==null,instancing:ht,instancingColor:ht&&C.instanceColor!==null,instancingMorph:ht&&C.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ut,matcap:Et,envMap:$t,envMapMode:$t&&H.mapping,envMapPMREM:pt,envMapMaxLod:pt?Ot.length-1:null,envMapSize:pt?Ot[0].width:null,aoMap:kt,lightMap:re,bumpMap:be,normalMap:pe,displacementMap:Tn,emissiveMap:we,normalMapObjectSpace:pe&&v.normalMapType===uf,normalMapTangentSpace:pe&&v.normalMapType===na,packedNormalMap:pe&&v.normalMapType===na&&px(v.normalMap.format),metalnessMap:an,roughnessMap:En,anisotropy:Rn,anisotropyMap:qt,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:Cn,diffuseRoughnessMap:ft,dispersion:Ae,retroreflection:Te,iridescence:bt,iridescenceMap:ct,iridescenceThicknessMap:gt,sheen:Oe,sheenColorMap:Mt,sheenRoughnessMap:it,specularMap:ot,specularColorMap:xt,specularIntensityMap:B,transmission:zt,transmissionMap:lt,thicknessMap:tt,gradientMap:vt,opaque:v.transparent===!1&&v.blending===or&&v.alphaToCoverage===!1,alphaMap:mt,alphaTest:_t,alphaHash:Ut,combine:v.combine,mapUv:ut&&g(v.map.channel),aoMapUv:kt&&g(v.aoMap.channel),lightMapUv:re&&g(v.lightMap.channel),bumpMapUv:be&&g(v.bumpMap.channel),normalMapUv:pe&&g(v.normalMap.channel),displacementMapUv:Tn&&g(v.displacementMap.channel),emissiveMapUv:we&&g(v.emissiveMap.channel),metalnessMapUv:an&&g(v.metalnessMap.channel),roughnessMapUv:En&&g(v.roughnessMap.channel),anisotropyMapUv:qt&&g(v.anisotropyMap.channel),clearcoatMapUv:U&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&g(v.sheenRoughnessMap.channel),specularMapUv:ot&&g(v.specularMap.channel),specularColorMapUv:xt&&g(v.specularColorMap.channel),specularIntensityMapUv:B&&g(v.specularIntensityMap.channel),transmissionMapUv:lt&&g(v.transmissionMap.channel),thicknessMapUv:tt&&g(v.thicknessMap.channel),alphaMapUv:mt&&g(v.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(pe||Rn),vertexNormals:!!w.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!w.attributes.uv&&(ut||mt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||w.attributes.normal===void 0&&pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:nt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:L.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:ut&&v.map.isVideoTexture===!0&&ne.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:we&&v.emissiveMap.isVideoTexture===!0&&ne.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ee,flipSided:v.side===Ge,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&v.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function x(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)_.push(I),_.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(_,v),d(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function m(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function d(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let _=u[v.type],I;if(_){let R=fi[_];I=Af.clone(R.uniforms)}else I=v.uniforms;return I}function S(v,_){let I=h.get(_);return I!==void 0?++I.usedTimes:(I=new fx(i,_,v,s),l.push(I),h.set(_,I)),I}function M(v){if(--v.usedTimes===0){let _=l.indexOf(v);l[_]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:T}}function gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,p,x,m,d){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:g,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:d},i[t]=y):(y.id=u.id,y.object=u,y.geometry=g,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=d),t++,y}function c(u,g,p,x,m,d,y){y.reversedDepth===!0&&(m=-m);let S=o(u,g,p,x,m,d);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(u,g,p,x,m,d){let y=o(u,g,p,x,m,d);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,g){e.length>1&&e.sort(u||_x),n.length>1&&n.sort(g||Xf),s.length>1&&s.sort(g||Xf)}function f(){for(let u=t,g=i.length;u<g;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qf,i.set(n,[a])):s>=r.length?(a=new qf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new It};break;case"SpotLight":e={position:new k,direction:new k,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mx=0;function Sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i){let t=new vx,e=yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new Wt,a=new Wt;function o(l){let h=0,f=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let g=0,p=0,x=0,m=0,d=0,y=0,S=0,M=0,E=0,T=0,v=0,_=0,I=0,R=0;l.sort(Sx);for(let L=0,N=l.length;L<N;L++){let w=l[L],O=w.color,V=w.intensity,H=w.distance,F=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Qi?F=w.shadow.map.texture:F=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=O.r*V,f+=O.g*V,u+=O.b*V;else if(w.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(w.sh.coefficients[P],V);R++}else if(w.isSunLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let D=w.shadow,X=e.get(w);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=F;let nt=D.getViewportCount();for(let st=0;st<nt;st++)n.sunShadowMatrix[x+st]=D.getMatrix(st),n.sunShadowCascade[x+st]=D._cascadeData[st];x+=nt,p++}n.sun[g]=P,g++}else if(w.isDirectionalLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let D=w.shadow,X=e.get(w);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=w.shadow.matrix,E++}n.directional[m]=P,m++}else if(w.isSpotLight){let P=t.get(w);P.position.setFromMatrixPosition(w.matrixWorld),P.color.copy(O).multiplyScalar(V),P.distance=H,P.coneCos=Math.cos(w.angle),P.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),P.decay=w.decay,n.spot[y]=P;let D=w.shadow;if(w.map&&(n.spotLightMap[_]=w.map,_++,D.updateMatrices(w),w.castShadow&&I++),n.spotLightMatrix[y]=D.matrix,w.castShadow){let X=e.get(w);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=F,v++}y++}else if(w.isRectAreaLight){let P=t.get(w);P.color.copy(O).multiplyScalar(V),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),n.rectArea[S]=P,S++}else if(w.isPointLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),P.distance=w.distance,P.decay=w.decay,w.castShadow){let D=w.shadow,X=e.get(w);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,X.shadowCameraNear=D.camera.near,X.shadowCameraFar=D.camera.far,n.pointShadow[d]=X,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=w.shadow.matrix,T++}n.point[d]=P,d++}else if(w.isHemisphereLight){let P=t.get(w);P.skyColor.copy(w.color).multiplyScalar(V),P.groundColor.copy(w.groundColor).multiplyScalar(V),n.hemi[M]=P,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==g||C.directionalLength!==m||C.pointLength!==d||C.spotLength!==y||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==E||C.numPointShadows!==T||C.numSpotShadows!==v||C.numSpotMaps!==_||C.numLightProbes!==R)&&(n.sun.length=g,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=d,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,C.sunLength=g,C.directionalLength=m,C.pointLength=d,C.spotLength=y,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=E,C.numPointShadows=T,C.numSpotShadows=v,C.numSpotMaps=_,C.numLightProbes=R,n.version=Mx++)}function c(l,h){let f=0,u=0,g=0,p=0,x=0,m=0,d=h.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let M=l[y];if(M.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),u++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),p++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),g++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:n}}function Yf(i){let t=new bx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function wx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yf(i),t.set(s,[o])):r>=a.length?(o=new Yf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`,Ex=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Rx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Zf=new Wt,ia=new k,uh=new k;function Cx(i,t,e){let n=new Wi,s=new Yt,r=new Yt,a=new le,o=new Mo,c=new So,l={},h=e.maxTextureSize,f={[Ji]:Ge,[Ge]:Ji,[Ee]:Ee},u=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Ax,fragmentShader:Tx}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let p=new ae;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let d=this.type;this.render=function(T,v,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Vu&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ys),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=d!==this.type;N&&v.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(O=>O.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,O=T.length;w<O;w++){let V=T[w],H=V.shadow;if(H===void 0){Bt("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let F=H.getFrameExtents();s.multiply(F),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,H.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=P,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ar){if(V.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Be(s.x,s.y,{format:Qi,type:nn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new Ei(s.x,s.y,wn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Ti,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le}else V.isPointLight?(H.map=new ra(s.x),H.map.depthTexture=new Gr(s.x,jn)):(H.map=new Be(s.x,s.y),H.map.depthTexture=new Ei(s.x,s.y,jn)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Ti,this.type===Zr?(H.map.depthTexture.compareFunction=P?eh:th,H.map.depthTexture.minFilter=Ye,H.map.depthTexture.magFilter=Ye):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let D=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,_);let X=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:_.layers;for(let nt=0;nt<D;nt++){let st=H.getCamera(nt);if(V.isPointLight){let z=H.camera,$=H.matrix,J=V.distance||z.far;J!==z.far&&(z.far=J,z.updateProjectionMatrix()),ia.setFromMatrixPosition(V.matrixWorld),z.position.copy(ia),uh.copy(z.position),uh.add(Ex[nt]),z.up.copy(Rx[nt]),z.lookAt(uh),z.updateMatrixWorld(),$.makeTranslation(-ia.x,-ia.y,-ia.z),Zf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Zf,z.coordinateSystem,z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(H.map),i.clear());let z=H.getViewport(nt);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(a)}n=H.getFrustum(nt),M(v,_,st,V,X,this.type)}H.isPointLightShadow!==!0&&this.type===ar&&y(H,_),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,C)};function y(T,v){let _=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new Be(s.x,s.y,{format:Qi,type:nn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,_,u,x,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,_,g,x,null)}function S(T,v,_,I){let R=null,C=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)R=C;else if(R=_.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=R.uuid,N=v.uuid,w=l[L];w===void 0&&(w={},l[L]=w);let O=w[N];O===void 0&&(O=R.clone(),w[N]=O,v.addEventListener("dispose",E)),R=O}if(R.visible=v.visible,R.wireframe=v.wireframe,I===ar?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=_}return R}function M(T,v,_,I,R,C){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===ar)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let w=t.update(T),O=T.material;if(Array.isArray(O)){let V=w.groups;for(let H=0,F=V.length;H<F;H++){let P=V[H],D=O[P.materialIndex];if(D&&D.visible){let X=S(T,D,I,C);T.onBeforeShadow(i,T,v,_,w,X,P),i.renderBufferDirect(_,null,w,X,T,P),T.onAfterShadow(i,T,v,_,w,X,P)}}}else if(O.visible){let V=S(T,O,I,C);T.onBeforeShadow(i,T,v,_,w,V,null),i.renderBufferDirect(_,null,w,V,T,null),T.onAfterShadow(i,T,v,_,w,V,null)}}let N=T.children;for(let w=0,O=N.length;w<O;w++)M(N[w],v,_,I,R,C)}function E(T){T.target.removeEventListener("dispose",E);for(let _ in l){let I=l[_],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Ix(i,t){function e(){let B=!1,lt=new le,tt=null,vt=new le(0,0,0,0);return{setMask:function(mt){tt!==mt&&!B&&(i.colorMask(mt,mt,mt,mt),tt=mt)},setLocked:function(mt){B=mt},setClear:function(mt,_t,Ut,Qt,dt){dt===!0&&(mt*=Qt,_t*=Qt,Ut*=Qt),lt.set(mt,_t,Ut,Qt),vt.equals(lt)===!1&&(i.clearColor(mt,_t,Ut,Qt),vt.copy(lt))},reset:function(){B=!1,tt=null,vt.set(-1,0,0,0)}}}function n(){let B=!1,lt=!1,tt=null,vt=null,mt=null;return{setReversed:function(_t){if(lt!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),lt=_t;let Qt=mt;mt=null,this.setClear(Qt)}},getReversed:function(){return lt},setTest:function(_t){_t?j(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(_t){tt!==_t&&!B&&(i.depthMask(_t),tt=_t)},setFunc:function(_t){if(lt&&(_t=Sf[_t]),vt!==_t){switch(_t){case to:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=_t}},setLocked:function(_t){B=_t},setClear:function(_t){mt!==_t&&(mt=_t,lt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){B=!1,tt=null,vt=null,mt=null,lt=!1}}}function s(){let B=!1,lt=null,tt=null,vt=null,mt=null,_t=null,Ut=null,Qt=null,dt=null;return{setTest:function(Ot){B||(Ot?j(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Ot){lt!==Ot&&!B&&(i.stencilMask(Ot),lt=Ot)},setFunc:function(Ot,Kt,wt){(tt!==Ot||vt!==Kt||mt!==wt)&&(i.stencilFunc(Ot,Kt,wt),tt=Ot,vt=Kt,mt=wt)},setOp:function(Ot,Kt,wt){(_t!==Ot||Ut!==Kt||Qt!==wt)&&(i.stencilOp(Ot,Kt,wt),_t=Ot,Ut=Kt,Qt=wt)},setLocked:function(Ot){B=Ot},setClear:function(Ot){dt!==Ot&&(i.clearStencil(Ot),dt=Ot)},reset:function(){B=!1,lt=null,tt=null,vt=null,mt=null,_t=null,Ut=null,Qt=null,dt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},g=new WeakMap,p=[],x=null,m=!1,d=null,y=null,S=null,M=null,E=null,T=null,v=null,_=new It(0,0,0),I=0,R=!1,C=null,L=null,N=null,w=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,F=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(P)[1]),H=F>=1):P.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),H=F>=2);let D=null,X={},nt=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),z=new le().fromArray(nt),$=new le().fromArray(st);function J(B,lt,tt,vt){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(B,_t),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<tt;Ut++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(lt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let at={};at[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc($s),be(!1),pe(Uc),j(i.CULL_FACE),kt(ys);function j(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function ht(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function rt(B,lt){return u[B]!==lt?(i.bindFramebuffer(B,lt),u[B]=lt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function ut(B,lt){let tt=p,vt=!1;if(B){tt=g.get(lt),tt===void 0&&(tt=[],g.set(lt,tt));let mt=B.textures;if(tt.length!==mt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ut=mt.length;_t<Ut;_t++)tt[_t]=i.COLOR_ATTACHMENT0+_t;tt.length=mt.length,vt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(tt)}function Et(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let $t={[Ms]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};$t[Xu]=i.MIN,$t[qu]=i.MAX;let pt={[Yu]:i.ZERO,[Qn]:i.ONE,[Zu]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Dn]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(B,lt,tt,vt,mt,_t,Ut,Qt,dt,Ot){if(B===ys){m===!0&&(ht(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),B!==$i){if(B!==d||Ot!==R){if((y!==Ms||E!==Ms)&&(i.blendEquation(i.FUNC_ADD),y=Ms,E=Ms),Ot)switch(B){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",B);break}else switch(B){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",B);break}S=null,M=null,T=null,v=null,_.set(0,0,0),I=0,d=B,R=Ot}return}mt=mt||lt,_t=_t||tt,Ut=Ut||vt,(lt!==y||mt!==E)&&(i.blendEquationSeparate($t[lt],$t[mt]),y=lt,E=mt),(tt!==S||vt!==M||_t!==T||Ut!==v)&&(i.blendFuncSeparate(pt[tt],pt[vt],pt[_t],pt[Ut]),S=tt,M=vt,T=_t,v=Ut),(Qt.equals(_)===!1||dt!==I)&&(i.blendColor(Qt.r,Qt.g,Qt.b,dt),_.copy(Qt),I=dt),d=B,R=!1}function re(B,lt){B.side===Ee?ht(i.CULL_FACE):j(i.CULL_FACE);let tt=B.side===Ge;lt&&(tt=!tt),be(tt),B.blending===or&&B.transparent===!1?kt(ys):kt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let vt=B.stencilWrite;o.setTest(vt),vt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),we(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function pe(B){B!==ku?(j(i.CULL_FACE),B!==L&&(B===Uc?i.cullFace(i.BACK):B===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),L=B}function Tn(B){B!==N&&(H&&i.lineWidth(B),N=B)}function we(B,lt,tt){B?(j(i.POLYGON_OFFSET_FILL),(w!==lt||O!==tt)&&(w=lt,O=tt,a.getReversed()&&(lt=-lt,tt=-tt),i.polygonOffset(lt,tt))):ht(i.POLYGON_OFFSET_FILL)}function an(B){B?j(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function En(B){B===void 0&&(B=i.TEXTURE0+V-1),D!==B&&(i.activeTexture(B),D=B)}function Rn(B,lt,tt){tt===void 0&&(D===null?tt=i.TEXTURE0+V-1:tt=D);let vt=X[tt];vt===void 0&&(vt={type:void 0,texture:void 0},X[tt]=vt),(vt.type!==B||vt.texture!==lt)&&(D!==tt&&(i.activeTexture(tt),D=tt),i.bindTexture(B,lt||at[B]),vt.type=B,vt.texture=lt)}function W(){let B=X[D];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Cn(){try{i.compressedTexImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Te(){try{i.texSubImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function bt(){try{i.texSubImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function qt(){try{i.texStorage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function U(){try{i.texStorage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function b(){try{i.texImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Y(){try{i.texImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function ft(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function ct(B,lt){f[B]!==lt&&(i.pixelStorei(B,lt),f[B]=lt)}function gt(B){z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),z.copy(B))}function Mt(B){$.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function it(B,lt){let tt=l.get(lt);tt===void 0&&(tt=new WeakMap,l.set(lt,tt));let vt=tt.get(B);vt===void 0&&(vt=i.getUniformBlockIndex(lt,B.name),i.uniformBlockBinding(lt,vt,vt),tt.set(B,vt))}function ot(B,lt,tt){let mt=l.get(lt).get(B);c[mt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,tt),c[mt]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},D=null,X={},u={},c={},g=new WeakMap,p=[],x=null,m=!1,d=null,y=null,S=null,M=null,E=null,T=null,v=null,_=new It(0,0,0),I=0,R=!1,C=null,L=null,N=null,w=null,O=null,z.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ht,bindFramebuffer:rt,drawBuffers:ut,useProgram:Et,setBlending:kt,setMaterial:re,setFlipSided:be,setCullFace:pe,setLineWidth:Tn,setPolygonOffset:we,setScissorTest:an,activeTexture:En,bindTexture:Rn,unbindTexture:W,compressedTexImage2D:Cn,compressedTexImage3D:Ae,texImage2D:b,texImage3D:Y,pixelStorei:ct,getParameter:ft,updateUBOMapping:it,uniformBlockBinding:ot,texStorage2D:qt,texStorage3D:U,texSubImage2D:Te,texSubImage3D:bt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:zt,scissor:gt,viewport:Mt,reset:xt}}function Px(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,h=new WeakMap,f=new Set,u,g=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,b){return m?new OffscreenCanvas(U,b):Dr("canvas")}function y(U,b,Y){let ft=1,ct=qt(U);if((ct.width>Y||ct.height>Y)&&(ft=Y/Math.max(ct.width,ct.height)),ft<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let gt=Math.floor(ft*ct.width),Mt=Math.floor(ft*ct.height);u===void 0&&(u=d(gt,Mt));let it=b?d(gt,Mt):u;return it.width=gt,it.height=Mt,it.getContext("2d").drawImage(U,0,0,gt,Mt),Bt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+gt+"x"+Mt+")."),it}else return"data"in U&&Bt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function S(U){return U.generateMipmaps}function M(U){i.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(U,b,Y,ft,ct,gt=!1){if(U!==null){if(i[U]!==void 0)return i[U];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Mt;ft&&(Mt=t.get("EXT_texture_norm16"),Mt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=b;if(b===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8),Y===i.UNSIGNED_SHORT&&Mt&&(it=Mt.R16_EXT),Y===i.SHORT&&Mt&&(it=Mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8),Y===i.UNSIGNED_SHORT&&Mt&&(it=Mt.RG16_EXT),Y===i.SHORT&&Mt&&(it=Mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_SHORT&&Mt&&(it=Mt.RGB16_EXT),Y===i.SHORT&&Mt&&(it=Mt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),b===i.RGBA){let ot=gt?Nr:ne.getTransfer(ct);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=ot===me?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Mt&&(it=Mt.RGBA16_EXT),Y===i.SHORT&&Mt&&(it=Mt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(U,b){let Y;return U?b===null||b===jn||b===bs?Y=i.DEPTH24_STENCIL8:b===wn?Y=i.DEPTH32F_STENCIL8:b===cr&&(Y=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===jn||b===bs?Y=i.DEPTH_COMPONENT24:b===wn?Y=i.DEPTH_COMPONENT32F:b===cr&&(Y=i.DEPTH_COMPONENT16),Y}function _(U,b){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==Le&&U.minFilter!==Ye?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function I(U){let b=new WeakRef(U);n.get(U).__ref=b,p.add(b),x.register(U,b,b)}function R(U){let b=n.get(U).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function C(U){N(U.target)}function L(U){w(U.target)}function N(U){U.removeEventListener("dispose",C),R(U),V(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function w(U){U.removeEventListener("dispose",L),R(U),F(U)}function O(){for(let U of p){let b=U.deref();b!==void 0&&(b.isRenderTarget===!0?w(b):N(b))}p.clear(),f.clear()}function V(U){let b=n.get(U);if(b.__webglInit===void 0)return;let Y=U.source,ft=g.get(Y);if(ft){let ct=ft[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&H(U),Object.keys(ft).length===0&&g.delete(Y)}n.remove(U)}function H(U){let b=n.get(U);i.deleteTexture(b.__webglTexture);let Y=U.source,ft=g.get(Y);delete ft[b.__cacheKey],a.memory.textures--}function F(U){let b=n.get(U);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Y=U.depthTexture;if(Y&&Y.renderTarget===U&&N(Y),U.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(b.__webglFramebuffer[ct]))for(let gt=0;gt<b.__webglFramebuffer[ct].length;gt++)i.deleteFramebuffer(b.__webglFramebuffer[ct][gt]);else i.deleteFramebuffer(b.__webglFramebuffer[ct]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ct])}else{if(Array.isArray(b.__webglFramebuffer))for(let ct=0;ct<b.__webglFramebuffer.length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[ct]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ct=0;ct<b.__webglColorRenderbuffer.length;ct++)b.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ct]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ft=U.textures;for(let ct=0,gt=ft.length;ct<gt;ct++){let Mt=n.get(ft[ct]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ft[ct])}n.remove(U)}let P=0;function D(){P=0}function X(){return P}function nt(U){P=U}function st(){let U=P;return U>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function z(U){let b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.mipmapsAutoUpdate),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function $(U,b){let Y=n.get(U);if(U.isVideoTexture&&Oe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Y.__version!==U.version){let ft=U.image;if(ft===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(Y,U,b);return}}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function J(U,b){let Y=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){re(Y,U,b);return}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function at(U,b){let Y=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){re(Y,U,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function j(U,b){let Y=n.get(U);if(U.version>0&&Y.__version!==U.version){be(Y,U,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let ht={[oo]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},rt={[Le]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},ut={[df]:i.NEVER,[nh]:i.ALWAYS,[pf]:i.LESS,[th]:i.LEQUAL,[mf]:i.EQUAL,[eh]:i.GEQUAL,[gf]:i.GREATER,[_f]:i.NOTEQUAL};function Et(U,b){if(b.type===wn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ye||b.magFilter===Bo||b.magFilter===Jr||b.magFilter===Ri||b.minFilter===Ye||b.minFilter===Bo||b.minFilter===Jr||b.minFilter===Ri)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ht[b.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,rt[b.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Le||b.minFilter!==Jr&&b.minFilter!==Ri||b.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $t(U,b){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",C),I(b));let ft=b.source,ct=g.get(ft);ct===void 0&&(ct={},g.set(ft,ct));let gt=z(b);if(gt!==U.__cacheKey){ct[gt]===void 0&&(ct[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[gt].usedTimes++;let Mt=ct[U.__cacheKey];Mt!==void 0&&(ct[U.__cacheKey].usedTimes--,Mt.usedTimes===0&&H(b)),U.__cacheKey=gt,U.__webglTexture=ct[gt].texture}return Y}function pt(U,b,Y){return Math.floor(Math.floor(U/Y)/b)}function kt(U,b,Y,ft){let gt=U.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,ft,b.data);else{gt.sort((B,lt)=>B.start-lt.start);let Mt=0;for(let B=1;B<gt.length;B++){let lt=gt[Mt],tt=gt[B],vt=lt.start+lt.count,mt=pt(tt.start,b.width,4),_t=pt(lt.start,b.width,4);tt.start<=vt+1&&mt===_t&&pt(tt.start+tt.count-1,b.width,4)===mt?lt.count=Math.max(lt.count,tt.start+tt.count-lt.start):(++Mt,gt[Mt]=tt)}gt.length=Mt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let B=0,lt=gt.length;B<lt;B++){let tt=gt[B],vt=Math.floor(tt.start/4),mt=Math.ceil(tt.count/4),_t=vt%b.width,Ut=Math.floor(vt/b.width),Qt=mt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,_t,Ut,Qt,dt,Y,ft,b.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function re(U,b,Y){let ft=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ft=i.TEXTURE_3D);let ct=$t(U,b),gt=b.source;e.bindTexture(ft,U.__webglTexture,i.TEXTURE0+Y);let Mt=n.get(gt);if(gt.version!==Mt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let dt=ne.getPrimaries(ne.workingColorSpace),Ot=b.colorSpace===Ii?null:ne.getPrimaries(b.colorSpace),Kt=b.colorSpace===Ii||dt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ot=y(b.image,!1,s.maxTextureSize);ot=zt(b,ot);let xt=r.convert(b.format,b.colorSpace),B=r.convert(b.type),lt=T(b.internalFormat,xt,B,b.normalized,b.colorSpace,b.isVideoTexture);Et(ft,b);let tt,vt=b.mipmaps,mt=b.isVideoTexture!==!0,_t=Mt.__version===void 0||ct===!0,Ut=gt.dataReady,Qt=_(b,ot);if(b.isDepthTexture)lt=v(b.format===Ci,b.type),_t&&(mt?e.texStorage2D(i.TEXTURE_2D,1,lt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,lt,ot.width,ot.height,0,xt,B,null));else if(b.isDataTexture)if(vt.length>0){mt&&_t&&e.texStorage2D(i.TEXTURE_2D,Qt,lt,vt[0].width,vt[0].height);for(let dt=0,Ot=vt.length;dt<Ot;dt++)tt=vt[dt],mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,xt,B,tt.data):e.texImage2D(i.TEXTURE_2D,dt,lt,tt.width,tt.height,0,xt,B,tt.data);b.generateMipmaps=!1}else mt?(_t&&e.texStorage2D(i.TEXTURE_2D,Qt,lt,ot.width,ot.height),Ut&&kt(b,ot,xt,B)):e.texImage2D(i.TEXTURE_2D,0,lt,ot.width,ot.height,0,xt,B,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){mt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,lt,vt[0].width,vt[0].height,ot.depth);for(let dt=0,Ot=vt.length;dt<Ot;dt++)if(tt=vt[dt],b.format!==Un)if(xt!==null)if(mt){if(Ut)if(b.layerUpdates.size>0){let Kt=ch(tt.width,tt.height,b.format,b.type);for(let wt of b.layerUpdates){let _e=tt.data.subarray(wt*Kt/tt.data.BYTES_PER_ELEMENT,(wt+1)*Kt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,wt,tt.width,tt.height,1,xt,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,ot.depth,xt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,lt,tt.width,tt.height,ot.depth,0,tt.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,ot.depth,xt,B,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,lt,tt.width,tt.height,ot.depth,0,xt,B,tt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{mt&&_t&&e.texStorage2D(i.TEXTURE_2D,Qt,lt,vt[0].width,vt[0].height);for(let dt=0,Ot=vt.length;dt<Ot;dt++)tt=vt[dt],b.format!==Un?xt!==null?mt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,xt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,lt,tt.width,tt.height,0,tt.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,xt,B,tt.data):e.texImage2D(i.TEXTURE_2D,dt,lt,tt.width,tt.height,0,xt,B,tt.data)}else if(b.isDataArrayTexture)if(mt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,lt,ot.width,ot.height,ot.depth),Ut)if(b.layerUpdates.size>0){let dt=ch(ot.width,ot.height,b.format,b.type);for(let Ot of b.layerUpdates){let Kt=ot.data.subarray(Ot*dt/ot.data.BYTES_PER_ELEMENT,(Ot+1)*dt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,ot.width,ot.height,1,xt,B,Kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,xt,B,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,ot.width,ot.height,ot.depth,0,xt,B,ot.data);else if(b.isData3DTexture)mt?(_t&&e.texStorage3D(i.TEXTURE_3D,Qt,lt,ot.width,ot.height,ot.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,xt,B,ot.data)):e.texImage3D(i.TEXTURE_3D,0,lt,ot.width,ot.height,ot.depth,0,xt,B,ot.data);else if(b.isFramebufferTexture){if(_t)if(mt)e.texStorage2D(i.TEXTURE_2D,Qt,lt,ot.width,ot.height);else{let dt=ot.width,Ot=ot.height;for(let Kt=0;Kt<Qt;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,lt,dt,Ot,0,xt,B,null),dt>>=1,Ot>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),ot.parentNode!==dt){dt.appendChild(ot),f.add(b),dt.onpaint=Ot=>{let Kt=Ot.changedElements;for(let wt of f)Kt.includes(wt.image)&&(wt.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ot);else{let Kt=i.RGBA,wt=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Kt,wt,_e,ot)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(mt&&_t){let dt=qt(vt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,lt,dt.width,dt.height)}for(let dt=0,Ot=vt.length;dt<Ot;dt++)tt=vt[dt],mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,xt,B,tt):e.texImage2D(i.TEXTURE_2D,dt,lt,xt,B,tt);b.generateMipmaps=!1}else if(mt){if(_t){let dt=qt(ot);e.texStorage2D(i.TEXTURE_2D,Qt,lt,dt.width,dt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,B,ot)}else e.texImage2D(i.TEXTURE_2D,0,lt,xt,B,ot);S(b)&&b.mipmapsAutoUpdate===!0&&M(ft),Mt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function be(U,b,Y){if(b.image.length!==6)return;let ft=$t(U,b),ct=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Y);let gt=n.get(ct);if(ct.version!==gt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Y);let Mt=ne.getPrimaries(ne.workingColorSpace),it=b.colorSpace===Ii?null:ne.getPrimaries(b.colorSpace),ot=b.colorSpace===Ii||Mt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let xt=b.isCompressedTexture||b.image[0].isCompressedTexture,B=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let wt=0;wt<6;wt++)!xt&&!B?lt[wt]=y(b.image[wt],!0,s.maxCubemapSize):lt[wt]=B?b.image[wt].image:b.image[wt],lt[wt]=zt(b,lt[wt]);let tt=lt[0],vt=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),_t=T(b.internalFormat,vt,mt,b.normalized,b.colorSpace),Ut=b.isVideoTexture!==!0,Qt=gt.__version===void 0||ft===!0,dt=ct.dataReady,Ot=_(b,tt);Et(i.TEXTURE_CUBE_MAP,b);let Kt;if(b.isDepthTexture){if(_t=v(b.format===Ci,b.type),Qt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,tt.width,tt.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,tt.width,tt.height,0,vt,mt,null)}else if(xt){Ut&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,_t,tt.width,tt.height);for(let wt=0;wt<6;wt++){Kt=lt[wt].mipmaps;for(let _e=0;_e<Kt.length;_e++){let We=Kt[_e];b.format!==Un?vt!==null?Ut?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,0,0,We.width,We.height,vt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,_t,We.width,We.height,0,We.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,0,0,We.width,We.height,vt,mt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,_t,We.width,We.height,0,vt,mt,We.data)}}}else{if(Kt=b.mipmaps,Ut&&Qt){Kt.length>0&&Ot++;let wt=qt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(B){Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,lt[wt].width,lt[wt].height,vt,mt,lt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,lt[wt].width,lt[wt].height,0,vt,mt,lt[wt].data);for(let _e=0;_e<Kt.length;_e++){let Fi=Kt[_e].image[wt].image;Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,0,0,Fi.width,Fi.height,vt,mt,Fi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,_t,Fi.width,Fi.height,0,vt,mt,Fi.data)}}else{Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,vt,mt,lt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,vt,mt,lt[wt]);for(let _e=0;_e<Kt.length;_e++){let We=Kt[_e];Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,0,0,vt,mt,We.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,_t,vt,mt,We.image[wt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function pe(U,b,Y,ft,ct,gt){let Mt=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),ot=T(Y.internalFormat,Mt,it,Y.normalized,Y.colorSpace),xt=n.get(b),B=n.get(Y);if(B.__renderTarget=b,!xt.__hasExternalTextures){let lt=Math.max(1,b.width>>gt),tt=Math.max(1,b.height>>gt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,gt,ot,lt,tt,b.depth,0,Mt,it,null):e.texImage2D(ct,gt,ot,lt,tt,0,Mt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ct,B.__webglTexture,0,Te(b)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ct,B.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(U,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,U),b.depthBuffer){let ft=b.depthTexture,ct=ft&&ft.isDepthTexture?ft.type:null,gt=v(b.stencilBuffer,ct),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(b),gt,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(b),gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,U)}else{let ft=b.textures;for(let ct=0;ct<ft.length;ct++){let gt=ft[ct],Mt=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),ot=T(gt.internalFormat,Mt,it,gt.normalized,gt.colorSpace);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(b),ot,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(b),ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(U,b,Y){let ft=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(b.depthTexture);ct.__renderTarget=b;let gt=ft?b.depthTexture.image[0]:b.depthTexture.image;(!ct.__webglTexture||gt.width!==b.width||gt.height!==b.height)&&(gt.width=b.width,gt.height=b.height,b.depthTexture.needsUpdate=!0),ft?j(b.depthTexture,0):$(b.depthTexture,0);let Mt=ct.__webglTexture,it=Te(b),ot=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,xt=b.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ti)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ot,Mt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,xt,ot,Mt,0);else if(b.depthTexture.format===Ci)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ot,Mt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,xt,ot,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(U){let b=n.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){let ft=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ft){let ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ft.removeEventListener("dispose",ct)};ft.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=ft}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let ft=0;ft<6;ft++)we(b.__webglFramebuffer[ft],U,ft);else U.texture.mipmaps.length>0?we(b.__webglFramebuffer[0],U,0):we(b.__webglFramebuffer,U,0);else if(Y){b.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ft]),b.__webglDepthbuffer[ft]===void 0)b.__webglDepthbuffer[ft]=i.createRenderbuffer(),Tn(b.__webglDepthbuffer[ft],U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,gt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Tn(b.__webglDepthbuffer,U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(U,b,Y){let ft=n.get(U);b!==void 0&&pe(ft.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&an(U)}function Rn(U){let b=U.texture,Y=n.get(U),ft=n.get(b);U.addEventListener("dispose",L),I(U);let ct=U.textures,gt=U.isWebGLCubeRenderTarget===!0,Mt=ct.length>1;if(Mt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=b.version,a.memory.textures++),gt){Y.__webglFramebuffer=[];for(let it=0;it<6;it++)if(b.mipmaps.length>0){Y.__webglFramebuffer[it]=[];for(let ot=0;ot<b.mipmaps.length;ot++)Y.__webglFramebuffer[it][ot]=i.createFramebuffer()}else Y.__webglFramebuffer[it]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let it=0;it<b.mipmaps.length;it++)Y.__webglFramebuffer[it]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let it=0,ot=ct.length;it<ot;it++){let xt=n.get(ct[it]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&bt(U)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let it=0;it<ct.length;it++){let ot=ct[it];Y.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let xt=r.convert(ot.format,ot.colorSpace),B=r.convert(ot.type),lt=T(ot.internalFormat,xt,B,ot.normalized,ot.colorSpace,U.isXRRenderTarget===!0),tt=Te(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,lt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Y.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Tn(Y.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Et(i.TEXTURE_CUBE_MAP,b);for(let it=0;it<6;it++)if(b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)pe(Y.__webglFramebuffer[it][ot],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ot);else pe(Y.__webglFramebuffer[it],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let it=0,ot=ct.length;it<ot;it++){let xt=ct[it],B=n.get(xt),lt=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(lt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,B.__webglTexture),Et(lt,xt),pe(Y.__webglFramebuffer,U,xt,i.COLOR_ATTACHMENT0+it,lt,0),S(xt)&&M(lt)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(it=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ft.__webglTexture),Et(it,b),b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)pe(Y.__webglFramebuffer[ot],U,b,i.COLOR_ATTACHMENT0,it,ot);else pe(Y.__webglFramebuffer,U,b,i.COLOR_ATTACHMENT0,it,0);S(b)?M(it):b.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&an(U)}function W(U){let b=U.textures;for(let Y=0,ft=b.length;Y<ft;Y++){let ct=b[Y];if(S(ct)&&ct.mipmapsAutoUpdate===!0){let gt=E(U),Mt=n.get(ct).__webglTexture;e.bindTexture(gt,Mt),M(gt),e.unbindTexture()}}}let Cn=[];function Ae(U){if(U.samples>0){if(bt(U)===!1){let b=U.textures,Y=U.width,ft=U.height,ct=i.COLOR_BUFFER_BIT,gt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(U),it=b.length>1;if(it)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let B=n.get(b[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Y,ft,0,0,Y,ft,ct,i.NEAREST),c===!0&&(Cn.length=0,Cn.push(i.COLOR_ATTACHMENT0+xt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Cn.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let B=n.get(b[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let b=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Te(U){return Math.min(s.maxSamples,U.samples)}function bt(U){let b=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Oe(U){let b=a.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())}function zt(U,b){let Y=U.colorSpace,ft=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==Lr&&Y!==Ii&&(ne.getTransfer(Y)===me?(ft!==Un||ct!==mn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",Y)),b}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=st,this.resetTextureUnits=D,this.getTextureUnits=X,this.setTextureUnits=nt,this.setTexture2D=$,this.setTexture2DArray=J,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=En,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=bt,this.dispose=O}function Lx(i,t){function e(n,s=Ii){let r,a=ne.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Un)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Ki)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===$r||n===Kr||n===Qr||n===jr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===$o||n===Ko||n===Qo||n===jo||n===ta||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===$o)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qo)return r.COMPRESSED_R11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===vl||n===ea||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:Nx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,g=null,p=null,x=typeof XRWebGLBinding<"u",m=new xh,d={},y=e.getContextAttributes(),S=null,M=null,E=[],T=[],v=new Yt,_=null,I=null,R=new yn;R.viewport=new le;let C=new yn;C.viewport=new le;let L=[R,C],N=new Do,w=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=E[z];return $===void 0&&($=new tr,E[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=E[z];return $===void 0&&($=new tr,E[z]=$),$.getGripSpace()},this.getHand=function(z){let $=E[z];return $===void 0&&($=new tr,E[z]=$),$.getHandSpace()};function V(z){let $=T.indexOf(z.inputSource);if($===-1)return;let J=E[$];J!==void 0&&(J.update(z.inputSource,z.frame,l||a),J.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",F);for(let z=0;z<E.length;z++){let $=T[z];$!==null&&(T[z]=null,E[z].disconnect($))}w=null,O=null,m.reset();for(let z in d)delete d[z];if(t.setRenderTarget(S),g=null,u=null,f=null,s=null,M=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),I!==null){let z=I.camera;z.fov=I.fov,z.zoom=I.zoom,z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,at=null,j=null;y.depth&&(j=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?Ci:Ti,at=y.stencil?bs:jn);let ht={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Be(u.textureWidth,u.textureHeight,{format:Un,type:mn,depthTexture:new Ei(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Be(g.framebufferWidth,g.framebufferHeight,{format:Un,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(z){for(let $=0;$<z.removed.length;$++){let J=z.removed[$],at=T.indexOf(J);at>=0&&(T[at]=null,E[at].disconnect(J))}for(let $=0;$<z.added.length;$++){let J=z.added[$],at=T.indexOf(J);if(at===-1){for(let ht=0;ht<E.length;ht++)if(ht>=T.length){T.push(J),at=ht;break}else if(T[ht]===null){T[ht]=J,at=ht;break}if(at===-1)break}let j=E[at];j&&j.connect(J)}}function P(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let $=z.near,J=z.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(J=m.depthFar)),N.near=C.near=R.near=$,N.far=C.far=R.far=J,(w!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),w=N.near,O=N.far),N.layers.mask=z.layers.mask|6,R.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let at=z.parent,j=N.cameras;P(N,at);for(let ht=0;ht<j.length;ht++)P(j[ht],at);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&z.isPerspectiveCamera&&(I={camera:z,fov:z.fov,zoom:z.zoom}),D(z,N,at)};function D(z,$,J){J===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(J.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ho*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(z){return d[z]};let X=null;function nt(z,$){if(h=$.getViewerPose(l||a),p=$,h!==null){let J=h.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let at=!1;J.length!==N.cameras.length&&(N.cameras.length=0,at=!0);for(let ut=0;ut<J.length;ut++){let Et=J[ut],$t=null;if(g!==null)$t=g.getViewport(Et);else{let kt=f.getViewSubImage(u,Et);$t=kt.viewport,ut===0&&(t.setRenderTargetTextures(M,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(M))}let pt=L[ut];pt===void 0&&(pt=new yn,pt.layers.enable(ut),pt.viewport=new le,L[ut]=pt),pt.matrix.fromArray(Et.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Et.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set($t.x,$t.y,$t.width,$t.height),ut===0&&(N.matrix.copy(pt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),at===!0&&N.cameras.push(pt)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ut=f.getDepthInformation(J[0]);ut&&ut.isValid&&ut.texture&&m.init(ut,s.renderState)}if(j&&j.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let ut=0;ut<J.length;ut++){let Et=J[ut].camera;if(Et){let $t=d[Et];$t||($t=new Vr,d[Et]=$t);let pt=f.getCameraImage(Et);$t.sourceTexture=pt}}}}for(let J=0;J<E.length;J++){let at=T[J],j=E[J];at!==null&&j!==void 0&&j.update(at,$,l||a)}X&&X(z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let st=new Jf;st.setAnimationLoop(nt),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}},Ux=new Wt,rd=new Xt;rd.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ah(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,S,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&g(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),p(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,y,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ge&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ge&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,y){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,t,e,n){let s={},r={};function a(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(y,E);let T=t.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){let S=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],M=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,v=M.length;T<v;T++){let _=M[T];if(Array.isArray(_))for(let I=0,R=_.length;I<R;I++)h(_[I],T,I,E);else h(_,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,E){if(u(y,S,M,E)===!0){let T=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let I=0;I<v.length;I++){let R=v[I],C=x(R,!0);f(R,y.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function f(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function u(y,S,M,E){let T=y.value,v=S+"_"+M;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let _=E[v],I=!1;for(let R=0;R<T.length;R++)g(T[R],_,R)===!0&&(I=!0);return I}return g(T,E,v)}function g(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let E=S[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let S=y.uniforms,M=0,E=16;for(let v=0,_=S.length;v<_;v++){let I=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,C=I.length;R<C;R++){let L=I[R],N=Array.isArray(L.value)?L.value:[L.value],w=Array.isArray(S[v])||Array.isArray(L.value),O=M;for(let H=0,F=N.length;H<F;H++){let P=N[H],D=x(P,w),X=M%E,nt=X%D.boundary,st=X+nt;M+=nt,st!==0&&E-st<D.storage&&(M+=E-st),H===0&&(O=M),M+=D.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((M-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let T=M%E;return T>0&&(M+=E-T),y.__size=M,y.__cache={},this}function x(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:d}}var Bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function zx(){return ui===null&&(ui=new li(Bx,16,16,Qi,nn),ui.name="DFG_LUT",ui.minFilter=Ye,ui.magFilter=Ye,ui.wrapS=ri,ui.wrapT=ri,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var di=class{constructor(t={}){let{canvas:e=vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=mn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=g,m=new Set([Wo,Ho,Vo]),d=new Set([mn,jn,cr,bs,ko,Go]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,T=null,v=[],_=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,L=null,N=null,w=null,O=null;this._outputColorSpace=je;let V=0,H=0,F=null,P=-1,D=null,X=new le,nt=new le,st=null,z=new It(0),$=0,J=e.width,at=e.height,j=1,ht=null,rt=null,ut=new le(0,0,J,at),Et=new le(0,0,J,at),$t=!1,pt=new Wi,kt=new mo,re=!1,be=!1,pe=new Wt,Tn=new k,we=new le,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function Rn(){return F===null?j:1}let W=n;function Cn(A,G){return e.getContext(A,G)}let Ae,Te,bt,Oe,zt,qt,U,b,Y,ft,ct,gt,Mt,it,ot,xt,B,lt,tt,vt,mt,_t,Ut;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),W===null){let G="webgl2";if(W=Cn(G,A),W===null)throw Cn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(A){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Vt("WebGLRenderer: "+A.message),A}function Qt(){Ae=new $g(W),Ae.init(),mt=new Lx(W,Ae),Te=new zg(W,Ae,t,mt),bt=new Ix(W,Ae),Te.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),N=W.createFramebuffer(),w=W.createFramebuffer(),O=W.createFramebuffer(),Oe=new jg(W),zt=new gx,qt=new Px(W,Ae,bt,zt,Te,mt,Oe),U=new Jg(R),b=new e0(W),_t=new Og(W,b),Y=new Kg(W,b,Oe,_t),ft=new e_(W,Y,b,_t,Oe),lt=new t_(W,Te,qt),ot=new kg(zt),ct=new mx(R,U,Ae,Te,_t,ot),gt=new Fx(R,zt),Mt=new xx,it=new wx(Ae),B=new Fg(R,U,bt,ft,p,c),xt=new Cx(R,ft,Te),Ut=new Ox(W,Oe,Te,bt),tt=new Bg(W,Ae,Oe),vt=new Qg(W,Ae,Oe),Oe.programs=ct.programs,R.capabilities=Te,R.extensions=Ae,R.properties=zt,R.renderLists=Mt,R.shadowMap=xt,R.state=bt,R.info=Oe}x!==mn&&(I=new i_(x,e.width,e.height,o,s,r));let dt=new vh(R,W);this.xr=dt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let A=Ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(J,at,!1))},this.getSize=function(A){return A.set(J,at)},this.setSize=function(A,G,Q=!0){if(dt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,at=G,e.width=Math.floor(A*j),e.height=Math.floor(G*j),Q===!0&&(e.style.width=A+"px",e.style.height=G+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(J*j,at*j).floor()},this.setDrawingBufferSize=function(A,G,Q){J=A,at=G,j=Q,e.width=Math.floor(A*Q),e.height=Math.floor(G*Q),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===mn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(ut)},this.setViewport=function(A,G,Q,q){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,G,Q,q),bt.viewport(X.copy(ut).multiplyScalar(Rn()).round())},this.getScissor=function(A){return A.copy(Et)},this.setScissor=function(A,G,Q,q){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,G,Q,q),bt.scissor(nt.copy(Et).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(A){bt.setScissorTest($t=A)},this.setOpaqueSort=function(A){ht=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,Q=!0){let q=0;if(A){let Z=!1;if(F!==null){let St=F.texture.format;Z=m.has(St)}if(Z){let St=F.texture.type,Ct=d.has(St),yt=B.getClearColor(),Tt=B.getClearAlpha(),Nt=yt.r,Zt=yt.g,te=yt.b;Ct?(y[0]=Nt,y[1]=Zt,y[2]=te,y[3]=Tt,W.clearBufferuiv(W.COLOR,0,y)):(S[0]=Nt,S[1]=Zt,S[2]=te,S[3]=Tt,W.clearBufferiv(W.COLOR,0,S))}else q|=W.COLOR_BUFFER_BIT}G&&(q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&W.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),B.dispose(),Mt.dispose(),it.dispose(),qt.dispose(),zt.dispose(),U.dispose(),ft.dispose(),Y.dispose(),_t.dispose(),Ut.dispose(),ct.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",$h),dt.removeEventListener("sessionend",Kh),cs.stop()};function Ot(A){A.preventDefault(),sh("WebGLRenderer: Context Lost."),C=!0}function Kt(){sh("WebGLRenderer: Context Restored."),C=!1;let A=Oe.autoReset,G=xt.enabled,Q=xt.autoUpdate,q=xt.needsUpdate,Z=xt.type;Qt(),Oe.autoReset=A,xt.enabled=G,xt.autoUpdate=Q,xt.needsUpdate=q,xt.type=Z}function wt(A){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _e(A){let G=A.target;G.removeEventListener("dispose",_e),We(G)}function We(A){Fi(A),zt.remove(A)}function Fi(A){let G=zt.get(A).programs;G!==void 0&&(G.forEach(function(Q){ct.releaseProgram(Q)}),A.isShaderMaterial&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Q,q,Z,St){G===null&&(G=an);let Ct=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,yt=rp(A,G,Q,q,Z);bt.setMaterial(q,Ct);let Tt=Q.index,Nt=1;if(q.wireframe===!0){if(Tt=Y.getWireframeAttribute(Q),Tt===void 0)return;Nt=2}let Zt=Q.drawRange,te=Q.attributes.position,Pt=Zt.start*Nt,ee=(Zt.start+Zt.count)*Nt;St!==null&&(Pt=Math.max(Pt,St.start*Nt),ee=Math.min(ee,(St.start+St.count)*Nt)),Tt!==null?(Pt=Math.max(Pt,0),ee=Math.min(ee,Tt.count)):te!=null&&(Pt=Math.max(Pt,0),ee=Math.min(ee,te.count));let Ue=ee-Pt;if(Ue<0||Ue===1/0)return;_t.setup(Z,q,yt,Q,Tt);let ve,xe=tt;if(Tt!==null&&(ve=b.get(Tt),xe=vt,xe.setIndex(ve)),Z.isMesh)q.wireframe===!0?(bt.setLineWidth(q.wireframeLinewidth*Rn()),xe.setMode(W.LINES)):xe.setMode(W.TRIANGLES);else if(Z.isLine){let on=q.linewidth;on===void 0&&(on=1),bt.setLineWidth(on*Rn()),Z.isLineSegments?xe.setMode(W.LINES):Z.isLineLoop?xe.setMode(W.LINE_LOOP):xe.setMode(W.LINE_STRIP)}else Z.isPoints?xe.setMode(W.POINTS):Z.isSprite&&xe.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))xe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let on=Z._multiDrawStarts,Lt=Z._multiDrawCounts,fn=Z._multiDrawCount,ue=Tt?b.get(Tt).bytesPerElement:1,hs=zt.get(q).currentProgram.getUniforms();for(let ln=0;ln<fn;ln++)hs.setValue(W,"_gl_DrawID",ln),xe.render(on[ln]/ue,Lt[ln])}else if(Z.isInstancedMesh)xe.renderInstances(Pt,Ue,Z.count);else if(Q.isInstancedBufferGeometry){let on=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Lt=Math.min(Q.instanceCount,on);xe.renderInstances(Pt,Ue,Lt)}else xe.render(Pt,Ue)};function Jh(A,G,Q,q){L!==null&&A.isNodeMaterial&&L.setObject(q,A),re===!0&&ot.setState(A,Q,!1),A.transparent===!0&&A.side===Ee&&A.forceSinglePass===!1?(A.side=Ge,A.needsUpdate=!0,Mr(A,G,q),A.side=Ji,A.needsUpdate=!0,Mr(A,G,q),A.side=Ee):Mr(A,G,q)}this.compile=function(A,G,Q=null){Q===null&&(Q=A),L!==null&&L.renderStart(A,G,Q),T=it.get(Q),T.init(G),_.push(T),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),A!==Q&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),be=this.localClippingEnabled,re=ot.init(this.clippingPlanes,be),re===!0&&ot.setGlobalState(this.clippingPlanes,G),L!==null&&xt.render(T.state.shadowsArray,Q,G);let q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let St=Z.material;if(St)if(Array.isArray(St))for(let Ct=0;Ct<St.length;Ct++){let yt=St[Ct];Jh(yt,Q,G,Z),q.add(yt)}else Jh(St,Q,G,Z),q.add(St)}),T=_.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(A,G,Q=null){let q=this.compile(A,G,Q);return new Promise(Z=>{function St(){if(q.forEach(function(Ct){let Tt=zt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&q.delete(Ct)}),q.size===0){Z(A);return}setTimeout(St,10)}Ae.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let tc=null;function ip(A){tc&&tc(A)}function $h(){cs.stop()}function Kh(){cs.start()}let cs=new Jf;cs.setAnimationLoop(ip),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(A){tc=A,dt.setAnimationLoop(A),A===null?cs.stop():cs.start()},dt.addEventListener("sessionstart",$h),dt.addEventListener("sessionend",Kh),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(A,G);let Q=dt.enabled===!0&&dt.isPresenting===!0,q=I!==null&&(F===null||Q)&&I.begin(R,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(G),G=dt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,F),T=it.get(A,_.length),T.init(G),T.state.textureUnits=qt.getTextureUnits(),_.push(T),pe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?kt.setFromArrayCamera(G):pt.setFromProjectionMatrix(pe,Pn,G.reversedDepth),be=this.localClippingEnabled,re=ot.init(this.clippingPlanes,be),E=Mt.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&ec(Ct,G,-1/0,R.sortObjects)}ec(A,G,0,R.sortObjects),E.finish(),L!==null&&L.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(ht,rt),En=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,En&&B.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),re===!0&&ot.beginShadows();let Z=T.state.shadowsArray;if(xt.render(Z,A,G),re===!0&&ot.endShadows(),(q&&I.hasRenderPass())===!1){let Ct=E.opaque,yt=E.transmissive;if(T.setupLights(),G.isArrayCamera){let Tt=G.cameras;if(yt.length>0)for(let Nt=0,Zt=Tt.length;Nt<Zt;Nt++){let te=Tt[Nt];jh(Ct,yt,A,te)}En&&B.render(A);for(let Nt=0,Zt=Tt.length;Nt<Zt;Nt++){let te=Tt[Nt];Qh(E,A,te,te.viewport)}}else yt.length>0&&jh(Ct,yt,A,G),En&&B.render(A),Qh(E,A,G)}F!==null&&H===0&&(qt.updateMultisampleRenderTarget(F),qt.updateRenderTargetMipmap(F)),q&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),_t.resetDefaultState(),P=-1,D=null,_.pop(),_.length>0?(T=_[_.length-1],qt.setTextureUnits(T.state.textureUnits),re===!0&&ot.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function ec(A,G,Q,q){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Ct=G.isArrayCamera?kt:pt;if(!A.frustumCulled||A.intersectsFrustum(Ct)){q&&we.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);let yt=ft.update(A),Tt=A.material;Tt.visible&&E.push(A,yt,Tt,Q,we.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Ct=G.isArrayCamera?kt:pt;if(!A.frustumCulled||A.intersectsFrustum(Ct)){let yt=ft.update(A),Tt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),we.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),we.copy(yt.boundingSphere.center)),we.applyMatrix4(A.matrixWorld).applyMatrix4(pe)),Array.isArray(Tt)){let Nt=yt.groups;for(let Zt=0,te=Nt.length;Zt<te;Zt++){let Pt=Nt[Zt],ee=Tt[Pt.materialIndex];ee&&ee.visible&&E.push(A,yt,ee,Q,we.z,Pt,G)}}else Tt.visible&&E.push(A,yt,Tt,Q,we.z,null,G)}}}let St=A.children;for(let Ct=0,yt=St.length;Ct<yt;Ct++)ec(St[Ct],G,Q,q)}function Qh(A,G,Q,q){let{opaque:Z,transmissive:St,transparent:Ct}=A;T.setupLightsView(Q),re===!0&&ot.setGlobalState(R.clippingPlanes,Q),q&&bt.viewport(X.copy(q)),Z.length>0&&Sa(Z,G,Q),St.length>0&&Sa(St,G,Q),Ct.length>0&&Sa(Ct,G,Q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function jh(A,G,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Pt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new Be(1,1,{generateMipmaps:!0,type:Pt?nn:mn,minFilter:Ri,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let St=T.state.transmissionRenderTarget[q.id],Ct=q.viewport||X;St.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(St),R.getClearColor(z),$=R.getClearAlpha(),$<1&&R.setClearColor(16777215,.5),R.clear(),En&&B.render(Q);let Zt=R.toneMapping;R.toneMapping=hi;let te=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),re===!0&&ot.setGlobalState(R.clippingPlanes,q),Sa(A,Q,q),qt.updateMultisampleRenderTarget(St),qt.updateRenderTargetMipmap(St),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ee=0,Ue=G.length;ee<Ue;ee++){let ve=G[ee],{object:xe,geometry:on,material:Lt,group:fn}=ve;if(Lt.side===Ee&&xe.layers.test(q.layers)){let ue=Lt.side;Lt.side=Ge,Lt.needsUpdate=!0,tu(xe,Q,q,on,Lt,fn),Lt.side=ue,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(qt.updateMultisampleRenderTarget(St),qt.updateRenderTargetMipmap(St))}R.setRenderTarget(yt,Tt,Nt),R.setClearColor(z,$),te!==void 0&&(q.viewport=te),R.toneMapping=Zt}function Sa(A,G,Q){let q=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,St=A.length;Z<St;Z++){let Ct=A[Z],{object:yt,geometry:Tt,group:Nt}=Ct,Zt=Ct.material;Zt.allowOverride===!0&&q!==null&&(Zt=q),yt.layers.test(Q.layers)&&tu(yt,G,Q,Tt,Zt,Nt)}}function tu(A,G,Q,q,Z,St){L!==null&&Z.isNodeMaterial&&L.setObject(A,Z),A.onBeforeRender(R,G,Q,q,Z,St),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,G,Q,q,A,St),Z.transparent===!0&&Z.side===Ee&&Z.forceSinglePass===!1?(Z.side=Ge,Z.needsUpdate=!0,R.renderBufferDirect(Q,G,q,Z,A,St),Z.side=Ji,Z.needsUpdate=!0,R.renderBufferDirect(Q,G,q,Z,A,St),Z.side=Ee):R.renderBufferDirect(Q,G,q,Z,A,St),A.onAfterRender(R,G,Q,q,Z,St)}function eu(A){let G=0;for(let Q of A)Q.texture!==null&&G++;return G}function Mr(A,G,Q){G.isScene!==!0&&(G=an);let q=zt.get(A),Z=T.state.lights,St=T.state.shadowsArray,Ct=Z.state.version,yt=ct.getParameters(A,Z.state,St,G,Q,T.state.lightProbeGridArray),Tt=ct.getProgramCacheKey(yt),Nt=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let Zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=U.get(A.envMap||q.environment,Zt),q.envMapRotation=q.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Nt===void 0&&(A.addEventListener("dispose",_e),Nt=new Map,q.programs=Nt,q.programVariants=new Map);let te=Nt.get(Tt);if(te!==void 0){if(q.currentProgram===te&&q.lightsStateVersion===Ct)return iu(A,yt),te}else yt.uniforms=ct.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Q,yt),A.onBeforeCompile(yt,R),te=ct.acquireProgram(yt,Tt),Nt.set(Tt,te),q.uniforms=yt.uniforms;let Pt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pt.clippingPlanes=ot.uniform),iu(A,yt),q.needsLights=op(A),q.lightsStateVersion=Ct,q.needsLights&&(Pt.ambientLightColor.value=Z.state.ambient,Pt.lightProbe.value=Z.state.probe,Pt.sunLights.value=Z.state.sun,Pt.sunLightShadows.value=Z.state.sunShadow,Pt.directionalLights.value=Z.state.directional,Pt.directionalLightShadows.value=Z.state.directionalShadow,Pt.spotLights.value=Z.state.spot,Pt.spotLightShadows.value=Z.state.spotShadow,Pt.rectAreaLights.value=Z.state.rectArea,Pt.ltc_1.value=Z.state.rectAreaLTC1,Pt.ltc_2.value=Z.state.rectAreaLTC2,Pt.pointLights.value=Z.state.point,Pt.pointLightShadows.value=Z.state.pointShadow,Pt.hemisphereLights.value=Z.state.hemi,Pt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Pt.sunShadowCascade.value=Z.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Z.state.spotLightMatrix,Pt.spotLightMap.value=Z.state.spotLightMap,Pt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=eu(T.state.lightProbeGridArray),q.currentProgram=te,q.uniformsList=null,te}function sp(A,G,Q,q,Z){let St=zt.get(A),Ct=St.currentProgram.id+","+q+","+Z,yt=St.programVariants.get(Ct);return yt===void 0?(yt=Mr(A,G,Q),St.programVariants.set(Ct,yt)):(St.currentProgram=yt,St.uniformsList=null,St.outputColorSpace=q,St.toneMapping=Z),yt}function nu(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=ur.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function iu(A,G){let Q=zt.get(A);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function rp(A,G,Q,q,Z){G.isScene!==!0&&(G=an),qt.resetTextureUnits();let St=G.fog,Ct=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,yt=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ne.workingColorSpace,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Nt=U.get(q.envMap||Ct,Tt),Zt=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,te=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!Q.morphAttributes.position,ee=!!Q.morphAttributes.normal,Ue=!!Q.morphAttributes.color,ve=hi;q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ve=R.toneMapping);let xe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,on=xe!==void 0?xe.length:0,Lt=zt.get(q),fn=T.state.lights;if(re===!0&&(be===!0||A!==D)){let Ie=A===D&&q.id===P;ot.setState(q,A,Ie)}let ue=!1,hs=!1;q.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==fn.state.version||Z.isBatchedMesh&&Lt.batching===!1||!Z.isBatchedMesh&&Lt.batching===!0||Z.isBatchedMesh&&Lt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Lt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Lt.instancing===!1||!Z.isInstancedMesh&&Lt.instancing===!0||Z.isSkinnedMesh&&Lt.skinning===!1||!Z.isSkinnedMesh&&Lt.skinning===!0||Z.isInstancedMesh&&Lt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Lt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Lt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Lt.instancingMorph===!1&&Z.morphTexture!==null||Lt.envMap!==Nt||q.fog===!0&&Lt.fog!==St||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ot.numPlanes||Lt.numIntersection!==ot.numIntersection)||Lt.vertexAlphas!==Zt||Lt.vertexTangents!==te||Lt.morphTargets!==Pt||Lt.morphNormals!==ee||Lt.morphColors!==Ue||Lt.morphTargetsCount!==on||Lt.numLightProbeGrids!==eu(T.state.lightProbeGridArray)?ue=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==ve)&&(hs=!0):(ue=!0,Lt.__version=q.version);let ln=Lt.currentProgram;(ue===!0||hs===!0)&&(ln=hs===!0?sp(q,G,Z,yt,ve):Mr(q,G,Z),L&&q.isNodeMaterial&&L.onUpdateProgram(q,ln,Lt));let ba=!1,Oi=!1,us=!1,oe=ln.getUniforms(),Qe=Lt.uniforms;if(bt.useProgram(ln.program)&&(ba=!0,Oi=!0,us=!0),q.id!==P&&(P=q.id,Oi=!0),ba||D!==A){bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),oe.setValue(W,"projectionMatrix",A.projectionMatrix),oe.setValue(W,"viewMatrix",A.matrixWorldInverse);let Xe=oe.map.cameraPosition;Xe!==void 0&&Xe.setValue(W,Tn.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&oe.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&oe.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),D!==A&&(D=A,Oi=!0,us=!0)}if(Lt.needsLights&&(fn.state.sunShadowMap.length>0&&oe.setValue(W,"sunShadowMap",fn.state.sunShadowMap,qt),fn.state.directionalShadowMap.length>0&&oe.setValue(W,"directionalShadowMap",fn.state.directionalShadowMap,qt),fn.state.spotShadowMap.length>0&&oe.setValue(W,"spotShadowMap",fn.state.spotShadowMap,qt),fn.state.pointShadowMap.length>0&&oe.setValue(W,"pointShadowMap",fn.state.pointShadowMap,qt)),Z.isSkinnedMesh){oe.setOptional(W,Z,"bindMatrix"),oe.setOptional(W,Z,"bindMatrixInverse");let Ie=Z.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),oe.setValue(W,"boneTexture",Ie.boneTexture,qt))}Z.isBatchedMesh&&(oe.setOptional(W,Z,"batchingTexture"),oe.setValue(W,"batchingTexture",Z._matricesTexture,qt),oe.setOptional(W,Z,"batchingIdTexture"),oe.setValue(W,"batchingIdTexture",Z._indirectTexture,qt),oe.setOptional(W,Z,"batchingColorTexture"),Z._colorsTexture!==null&&oe.setValue(W,"batchingColorTexture",Z._colorsTexture,qt));let Vn=Q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&lt.update(Z,Q,ln),(Oi||Lt.receiveShadow!==Z.receiveShadow)&&(Lt.receiveShadow=Z.receiveShadow,oe.setValue(W,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Qe.envMapIntensity.value=G.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=zx()),Oi){if(oe.setValue(W,"toneMappingExposure",R.toneMappingExposure),Lt.needsLights&&ap(Qe,us),St&&q.fog===!0&&gt.refreshFogUniforms(Qe,St),gt.refreshMaterialUniforms(Qe,q,j,at,T.state.transmissionRenderTarget[A.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ie=M,Xe=0;for(let xi of T.state.lightProbeGridArray)xi.texture!==null&&(Ie.textures[Xe]=xi.texture,Ie.min[Xe]=xi.boundingBox.min,Ie.max[Xe]=xi.boundingBox.max,Ie.resolution[Xe]=xi.resolution,Xe++);for(let xi in Ie)Ie[xi].length=Xe;Qe.probesSH.value=Ie.textures,Qe.probesMin.value=Ie.min,Qe.probesMax.value=Ie.max,Qe.probesResolution.value=Ie.resolution}ur.upload(W,nu(Lt),Qe,qt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ur.upload(W,nu(Lt),Qe,qt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&oe.setValue(W,"center",Z.center),oe.setValue(W,"modelViewMatrix",Z.modelViewMatrix),oe.setValue(W,"normalMatrix",Z.normalMatrix),oe.setValue(W,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ie=q.uniformsGroups;for(let Xe=0,xi=Ie.length;Xe<xi;Xe++){let ru=Ie[Xe];Ut.update(ru,ln),Ut.bind(ru,ln)}}return ln}function ap(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function op(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,G,Q){let q=zt.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=G,zt.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let Q=zt.get(A);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,Q=0){F=A,V=G,H=Q;let q=null,Z=!1,St=!1;if(A){let yt=zt.get(A);if(yt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(W.FRAMEBUFFER,yt.__webglFramebuffer),X.copy(A.viewport),nt.copy(A.scissor),st=A.scissorTest,bt.viewport(X),bt.scissor(nt),bt.setScissorTest(st),P=-1;return}else if(yt.__webglFramebuffer===void 0)qt.setupRenderTarget(A);else if(yt.__hasExternalTextures)qt.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Zt=A.depthTexture;if(yt.__boundDepthTexture!==Zt){if(Zt!==null&&zt.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(A)}}let Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(St=!0);let Nt=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Nt[G])?q=Nt[G][Q]:q=Nt[G],Z=!0):A.samples>0&&qt.useMultisampledRTT(A)===!1?q=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Nt)?q=Nt[Q]:q=Nt,X.copy(A.viewport),nt.copy(A.scissor),st=A.scissorTest}else X.copy(ut).multiplyScalar(j).floor(),nt.copy(Et).multiplyScalar(j).floor(),st=$t;if(Q!==0&&(q=N),bt.bindFramebuffer(W.FRAMEBUFFER,q)&&bt.drawBuffers(A,q),bt.viewport(X),bt.scissor(nt),bt.setScissorTest(st),Z){let yt=zt.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,yt.__webglTexture,Q)}else if(St){let yt=G;for(let Tt=0;Tt<A.textures.length;Tt++){let Nt=zt.get(A.textures[Tt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Tt,Nt.__webglTexture,Q,yt)}}else if(A!==null&&Q!==0){let yt=zt.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yt.__webglTexture,Q)}P=-1};function su(A){let G=zt.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Te.textureFormatReadable(A.format),G.__typeReadable=Te.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,Q,q,Z,St,Ct,yt=0){if(!(A&&A.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){bt.bindFramebuffer(W.FRAMEBUFFER,Tt);try{let Nt=A.textures[yt],Zt=Nt.format,te=Nt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+yt);let Pt=su(Nt);if(Pt.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-q&&Q>=0&&Q<=A.height-Z&&W.readPixels(G,Q,q,Z,mt.convert(Zt),mt.convert(te),St)}finally{let Nt=F!==null?zt.get(F).__webglFramebuffer:null;bt.bindFramebuffer(W.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(A,G,Q,q,Z,St,Ct,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(G>=0&&G<=A.width-q&&Q>=0&&Q<=A.height-Z){bt.bindFramebuffer(W.FRAMEBUFFER,Tt);let Nt=A.textures[yt],Zt=Nt.format,te=Nt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+yt);let Pt=su(Nt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ee),W.bufferData(W.PIXEL_PACK_BUFFER,St.byteLength,W.STREAM_READ),W.readPixels(G,Q,q,Z,mt.convert(Zt),mt.convert(te),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Ue=F!==null?zt.get(F).__webglFramebuffer:null;bt.bindFramebuffer(W.FRAMEBUFFER,Ue);let ve=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Mf(W,ve,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ee),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,St),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ee),W.deleteSync(ve),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,Q=0){let q=Math.pow(2,-Q),Z=Math.floor(A.image.width*q),St=Math.floor(A.image.height*q),Ct=G!==null?G.x:0,yt=G!==null?G.y:0;qt.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,Q,0,0,Ct,yt,Z,St),bt.unbindTexture()},this.copyTextureToTexture=function(A,G,Q=null,q=null,Z=0,St=0){let Ct,yt,Tt,Nt,Zt,te,Pt,ee,Ue,ve=A.isCompressedTexture?A.mipmaps[St]:A.image;if(Q!==null)Ct=Q.max.x-Q.min.x,yt=Q.max.y-Q.min.y,Tt=Q.isBox3?Q.max.z-Q.min.z:1,Nt=Q.min.x,Zt=Q.min.y,te=Q.isBox3?Q.min.z:0;else{let oe=Math.pow(2,-Z);Ct=Math.floor(ve.width*oe),yt=Math.floor(ve.height*oe),A.isDataArrayTexture?Tt=ve.depth:A.isData3DTexture?Tt=Math.floor(ve.depth*oe):Tt=1,Nt=0,Zt=0,te=0}q!==null?(Pt=q.x,ee=q.y,Ue=q.z):(Pt=0,ee=0,Ue=0);let xe=mt.convert(G.format),on=mt.convert(G.type),Lt;G.isData3DTexture?(qt.setTexture3D(G,0),Lt=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(qt.setTexture2DArray(G,0),Lt=W.TEXTURE_2D_ARRAY):(qt.setTexture2D(G,0),Lt=W.TEXTURE_2D),bt.activeTexture(W.TEXTURE0),bt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),bt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),bt.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let fn=bt.getParameter(W.UNPACK_ROW_LENGTH),ue=bt.getParameter(W.UNPACK_IMAGE_HEIGHT),hs=bt.getParameter(W.UNPACK_SKIP_PIXELS),ln=bt.getParameter(W.UNPACK_SKIP_ROWS),ba=bt.getParameter(W.UNPACK_SKIP_IMAGES);bt.pixelStorei(W.UNPACK_ROW_LENGTH,ve.width),bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ve.height),bt.pixelStorei(W.UNPACK_SKIP_PIXELS,Nt),bt.pixelStorei(W.UNPACK_SKIP_ROWS,Zt),bt.pixelStorei(W.UNPACK_SKIP_IMAGES,te);let Oi=A.isDataArrayTexture||A.isData3DTexture,us=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let oe=zt.get(A),Qe=zt.get(G),Vn=zt.get(oe.__renderTarget),Ie=zt.get(Qe.__renderTarget);bt.bindFramebuffer(W.READ_FRAMEBUFFER,Vn.__webglFramebuffer),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Xe=0;Xe<Tt;Xe++)Oi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,Z,te+Xe),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,zt.get(G).__webglTexture,St,Ue+Xe)),W.blitFramebuffer(Nt,Zt,Nt+Ct,Zt+yt,Pt,ee,Pt+Ct,ee+yt,W.DEPTH_BUFFER_BIT,W.NEAREST);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||zt.has(A)){let oe=zt.get(A),Qe=zt.get(G);bt.bindFramebuffer(W.READ_FRAMEBUFFER,w),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let Vn=0;Vn<Tt;Vn++)Oi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,oe.__webglTexture,Z,te+Vn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,oe.__webglTexture,Z),us?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qe.__webglTexture,St,Ue+Vn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Qe.__webglTexture,St),Z!==0?W.blitFramebuffer(Nt,Zt,Nt+Ct,Zt+yt,Pt,ee,Pt+Ct,ee+yt,W.COLOR_BUFFER_BIT,W.NEAREST):us?W.copyTexSubImage3D(Lt,St,Pt,ee,Ue+Vn,Nt,Zt,Ct,yt):W.copyTexSubImage2D(Lt,St,Pt,ee,Nt,Zt,Ct,yt);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else us?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(Lt,St,Pt,ee,Ue,Ct,yt,Tt,xe,on,ve.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Lt,St,Pt,ee,Ue,Ct,yt,Tt,xe,ve.data):W.texSubImage3D(Lt,St,Pt,ee,Ue,Ct,yt,Tt,xe,on,ve):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,St,Pt,ee,Ct,yt,xe,on,ve.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,St,Pt,ee,ve.width,ve.height,xe,ve.data):W.texSubImage2D(W.TEXTURE_2D,St,Pt,ee,Ct,yt,xe,on,ve);bt.pixelStorei(W.UNPACK_ROW_LENGTH,fn),bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ue),bt.pixelStorei(W.UNPACK_SKIP_PIXELS,hs),bt.pixelStorei(W.UNPACK_SKIP_ROWS,ln),bt.pixelStorei(W.UNPACK_SKIP_IMAGES,ba),St===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(Lt),bt.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qt.setTextureCube(A,0):A.isData3DTexture?qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qt.setTexture2DArray(A,0):qt.setTexture2D(A,0),bt.unbindTexture()},this.resetState=function(){V=0,H=0,F=null,bt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};function od(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ae;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let g=i[u].index;for(let p=0;p<g.count;++p)f.push(g.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=ad(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let g=[];for(let x=0;x<a[h].length;++x)g.push(a[h][x][u]);let p=ad(g);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function ad(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new tn(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,g=h.count;u<g;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ye=(i,t,e)=>i+(t-i)*e,kx=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Tl=(i,t,e)=>{let n=kx((e-i)/(t-i));return n*n*(3-2*n)};function As(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function K(i,t,{at:e=[0,0,0],turn:n=[0,0,0],size:s=[1,1,1]}={}){let r=i.index?i.toNonIndexed():i.clone();for(let l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);r.applyMatrix4(new Wt().compose(new k(...e),new Se().setFromEuler(new Yn(...n)),new k(...s)));let a=r.attributes.position.count,o=new Float32Array(a*3),c=new It(t);for(let l=0;l<a;l++)c.toArray(o,l*3);return r.setAttribute("color",new tn(o,3)),r}var ce=i=>od(i),Rt=(i,t,e)=>new ci(i,t,e),Gt=(i,t,e,n=8)=>new ke(i,t,e,n);function An(i,t,e,{cast:n=!0,receive:s=!1}={}){let r=new Br(i,t,e.length),a=new Wt,o=new Se,c=new k,l=new k,h=new k(0,1,0),f=e.some(g=>g.tint),u=new It(1,1,1);return e.forEach((g,p)=>{let x=g.size??1;Array.isArray(x)?c.set(...x):c.setScalar(x),r.setMatrixAt(p,a.compose(l.set(...g.at),o.setFromAxisAngle(h,g.turn||0),c)),f&&r.setColorAt(p,g.tint||u)}),r.castShadow=n,r.receiveShadow=s,r.frustumCulled=!1,r}var oa={value:0};function El(i,t=.05){return i.onBeforeCompile=e=>{e.uniforms.uTime=oa,e.vertexShader=`uniform float uTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 w = instanceMatrix[3].xz;
      float h = position.y * position.y;
      transformed.x += h * ${t.toFixed(3)} * (sin(uTime * 1.3 + w.x * 0.35 + w.y * 0.2) + 0.4 * sin(uTime * 2.9 + w.y * 1.7));
      transformed.z += h * ${(t*.6).toFixed(3)} * sin(uTime * 1.1 + w.y * 0.3 + w.x * 0.13);
      #endif`)},i.customProgramCacheKey=()=>"sway"+t,i}var Rs=Math.hypot,ie=(i,t)=>(e,n,s)=>{let r=(e-i[0])/t[0],a=(n-i[1])/t[1],o=(s-i[2])/t[2],c=Rs(r,a,o),l=Rs(r/t[0],a/t[1],o/t[2]);return l<1e-9?-Math.min(...t):c*(c-1)/l},fe=(i,t,e,n)=>{let s=[t[0]-i[0],t[1]-i[1],t[2]-i[2]],r=s[0]**2+s[1]**2+s[2]**2;return(a,o,c)=>{let l=Math.min(1,Math.max(0,((a-i[0])*s[0]+(o-i[1])*s[1]+(c-i[2])*s[2])/r));return Rs(a-i[0]-l*s[0],o-i[1]-l*s[1],c-i[2]-l*s[2])-(e+(n-e)*l)}},Gx=(i,t,e)=>(n,s,r)=>{let a=Rs(n-i[0],r-i[2])-t,o=Math.abs(s-i[1])-e;return Math.min(Math.max(a,o),0)+Rs(Math.max(a,0),Math.max(o,0))-.006},Rl=(i,t,e,n,s,r)=>(a,o,c)=>{let l=Math.min(1,Math.max(0,(o-i)/(t-i))),h=e+(s-e)*l,f=n+(r-n)*l;return Math.max((Rs(a/h,c/f)-1)*Math.min(h,f),i-o,o-t)};function fd(i,t,e,n,s){let[r,a]=e,o=[0,1,2].map(L=>Math.ceil((a[L]-r[L])/n)+1),c=(L,N,w)=>L+o[0]*(N+o[1]*w),l=new Float32Array(o[0]*o[1]*o[2]),h=(L,N,w,O=i)=>{let V=1e9;for(let H of O){let F=H.sdf(L,N,w),P=H.k??s,D=Math.max(P-Math.abs(V-F),0)/P;V=Math.min(V,F)-D*D*P*.25}return V},f=4,u=f*n*.9+s*.5,g=new Map,p=(L,N,w)=>Math.floor(L/f)+1e3*(Math.floor(N/f)+1e3*Math.floor(w/f));for(let L=0;L<o[2];L+=f)for(let N=0;N<o[1];N+=f)for(let w=0;w<o[0];w+=f){let O=h(r[0]+(w+1.5)*n,r[1]+(N+1.5)*n,r[2]+(L+1.5)*n),V=Math.abs(O)>u*1.6,H=V?null:i.filter(F=>F.sdf(r[0]+(w+1.5)*n,r[1]+(N+1.5)*n,r[2]+(L+1.5)*n)<s+f*n*2.4);H&&g.set(p(w,N,L),H);for(let F=L;F<Math.min(L+f,o[2]);F++)for(let P=N;P<Math.min(N+f,o[1]);P++)for(let D=w;D<Math.min(w+f,o[0]);D++)l[c(D,P,F)]=V?O:h(r[0]+D*n,r[1]+P*n,r[2]+F*n,H)}let x=new Int32Array(l.length).fill(-1),m=[],d=[],y=[0,1,2,3,4,5,6,7].map(L=>[L&1,L>>1&1,L>>2&1]),S=[];for(let L=0;L<8;L++)for(let N of[1,2,4])L&N||S.push([L,L|N]);for(let L=0;L<o[2]-1;L++)for(let N=0;N<o[1]-1;N++)for(let w=0;w<o[0]-1;w++){let O=w+o[0]*(N+o[1]*L),V=o[0],H=o[0]*o[1],F=l[O]>0;if(l[O+1]>0===F&&l[O+V]>0===F&&l[O+V+1]>0===F&&l[O+H]>0===F&&l[O+H+1]>0===F&&l[O+H+V]>0===F&&l[O+H+V+1]>0===F)continue;let P=y.map(([nt,st,z])=>l[c(w+nt,N+st,L+z)]);if(P.every(nt=>nt>0)||P.every(nt=>nt<=0))continue;let D=[0,0,0],X=0;for(let[nt,st]of S){if(P[nt]>0==P[st]>0)continue;let z=P[nt]/(P[nt]-P[st]);for(let $=0;$<3;$++)D[$]+=y[nt][$]+z*(y[st][$]-y[nt][$]);X++}x[c(w,N,L)]=m.length/3,m.push(r[0]+(w+D[0]/X)*n,r[1]+(N+D[1]/X)*n,r[2]+(L+D[2]/X)*n)}let M=(L,N,w,O,V)=>V?d.push(L,w,N,L,O,w):d.push(L,N,w,L,w,O);for(let L=1;L<o[2]-1;L++)for(let N=1;N<o[1]-1;N++)for(let w=1;w<o[0]-1;w++){let O=l[c(w,N,L)]>0;O!==l[c(w+1,N,L)]>0&&M(x[c(w,N-1,L-1)],x[c(w,N,L-1)],x[c(w,N,L)],x[c(w,N-1,L)],O),O!==l[c(w,N+1,L)]>0&&M(x[c(w-1,N,L-1)],x[c(w-1,N,L)],x[c(w,N,L)],x[c(w,N,L-1)],O),O!==l[c(w,N,L+1)]>0&&M(x[c(w-1,N-1,L)],x[c(w,N-1,L)],x[c(w,N,L)],x[c(w-1,N,L)],O)}let E=m.length/3,T=[],v=[],_=[],I=[],R=n*.5;for(let L=0;L<E;L++){let[N,w,O]=[m[L*3],m[L*3+1],m[L*3+2]],V=g.get(p(...[N,w,O].map((z,$)=>Math.floor((z-r[$])/n))))||i,H=[h(N+R,w,O,V)-h(N-R,w,O,V),h(N,w+R,O,V)-h(N,w-R,O,V),h(N,w,O+R,V)-h(N,w,O-R,V)],F=Rs(...H)||1;T.push(H[0]/F,H[1]/F,H[2]/F);let P=1e9,D=0,X=new Map;for(let z of V){let $=z.sdf(N,w,O);$<P&&(P=$,D=z.tone);let J=t.indexOf(z.bone);X.set(J,Math.min(X.get(J)??1e9,$))}if(typeof D=="function"){let z=D,$={};for(let J of[-1,0,1])for(let at of[-1,0,1]){let j=z(N+J*n*.5,w+at*n*.5,O);$[j]=($[j]||0)+1/9}D=Object.entries($).map(([J,at])=>[+J,at])}I.push(D);let nt=[...X].map(([z,$])=>[z,Math.exp(-($-P)/(s*.55))]).sort((z,$)=>$[1]-z[1]).slice(0,4),st=nt.reduce((z,$)=>z+$[1],0);for(let z=0;z<4;z++)v.push(nt[z]?.[0]??0),_.push((nt[z]?.[1]??0)/st)}let C=new ae;return C.setAttribute("position",new Dt(m,3)),C.setAttribute("normal",new Dt(T,3)),C.setAttribute("skinIndex",new gs(v,4)),C.setAttribute("skinWeight",new Dt(_,4)),C.setIndex(d),C.userData.tone=I,C}var $e={hips:[0,.95,0],chest:[0,1.14,0],head:[0,1.5,0]};for(let[i,t]of[["L",1],["R",-1]])Object.assign($e,{["arm"+i]:[.182*t,1.425,0],["fore"+i]:[.335*t,1.2,-.01],["thigh"+i]:[.092*t,.92,0],["shin"+i]:[.112*t,.5,.012],["foot"+i]:[.124*t,.085,-.008]});var Mh=i=>[.505*i,.98,.02],la={hips:null,chest:"hips",head:"chest",armL:"chest",armR:"chest",foreL:"armL",foreR:"armR",thighL:"hips",thighR:"hips",shinL:"thighL",shinR:"thighR",footL:"shinL",footR:"shinR"},Sh=Object.keys(la);function Vx({hat:i=null,hair:t="short",vest:e=!1,slim:n=!1,sleeves:s="long",beard:r=!1,open:a=!1,coat:o=!1,blazer:c=!1,bib:l=!1,boots:h=!1,apron:f=!1,pack:u=!1,print:g=!1,check:p=!1,work:x=!1,zip:m=!1,yoke:d=!1,hood:y=!1,tie:S=!1,stripe:M=!1}={},E=.0145){let T=n?.9:1,v=[],_=(F,P,D,X)=>v.push({bone:F,tone:P,sdf:D,k:X}),I=(F,P,D)=>Math.abs(Math.abs(F)-P)<D,R=F=>F>.01,C=!o&&!c&&!l&&!f&&!m&&!a&&!g,L=(F,P)=>((F%.07+.07)%.07<.02?1:0)+((P%.07+.07)%.07<.02?1:0),N=(F,P,D)=>p?[1,9,10][L(F,P)]:d&&D>1.345?7:M&&Math.abs(D-1.2)<.017?9:1,w=(F,P,D)=>{if(u&&R(D)&&I(F,.098,.019)&&P>1.13)return 7;if(o){if(R(D)){let X=.034+Math.max(0,P-1.3)*.12+Math.max(0,1.1-P)*.06;if(Math.abs(F)<X)return P>.97?5:2;if(Math.abs(F)<X+.016)return 7;if(P>1.2&&Math.abs(F)<X+.05-Math.abs(P-1.33)*.28)return 10;if(I(F,.115,.045)&&Math.abs(P-.93)<.007||F>.07&&F<.125&&Math.abs(P-1.27)<.006)return 7}return 1}if(c){if(R(D)){let X=P>1.12?.008+(P-1.12)*.24:-1;if(S&&Math.abs(F)<.013+Math.max(0,1.4-P)*.03&&P>1.13)return 9;if(Math.abs(F)<X)return 5;if(P>1.12&&Math.abs(F)<X+.034-Math.abs(P-1.33)*.12)return 7;if(Math.abs(F)<.007&&P<1.12)return 10;if(Math.hypot(F,P-1.085)<.011||I(F,.105,.036)&&Math.abs(P-.985)<.008)return 7}return 1}return l&&(P<1.07||R(D)&&Math.abs(F)<.1&&P<1.31||I(F,.083,.019)&&P>1.29||!R(D)&&P<1.16)?R(D)&&P>1.17&&P<1.265&&Math.abs(F)<.056&&!(P<1.255&&P>1.18&&Math.abs(F)<.046)||Math.abs(P-1.055)<.009?11:2:f&&(R(D)&&Math.abs(F)<.118&&P<1.34||R(D)&&I(F,.075,.013)&&P>=1.34||Math.abs(P-1.05)<.016)?Math.abs(P-1.05)<.01?12:5:g&&Math.sin(F*46+Math.sin(P*31)*1.6)+Math.sin(P*52+D*30)>.75?7:C&&P<.985?2:C&&P<1.012?R(D)&&Math.abs(F)<.014?7:11:R(D)&&Math.abs(F)<(m?.009:.006)&&!g&&!a||m&&R(D)&&I(F,.1+(P-1.08)*.25,.008)&&P>1.04&&P<1.13?10:N(F,P,P)},O=(F,P,D)=>C&&P>1.012?1:C&&P>.985||x&&D>-.004&&P>.4&&P<.6?11:2;_("chest",w,ie([0,1.3,-.005],[.162*T,.185,.108*T])),_("chest",w,fe([-.13*T,1.425,-.005],[.13*T,1.425,-.005],.062,.062)),_("hips",w,ie([0,1.09,0],[n?.122:.142,.16,.1*T])),_("hips",O,ie([0,.935,-.004],[.152,.115,.113])),o&&_("hips",w,Rl(.5,1.14,.212,.172,.16,.122),.02),c&&_("hips",w,Rl(.84,1.14,.174,.134,.156,.118),.02),m&&_("hips",w,Rl(.9,1.14,.17,.132,.158,.12),.02),f&&_("hips",(F,P,D)=>D<=.02?2:Math.abs(P-.88)<.007&&Math.abs(F)<.1?12:5,(F,P,D)=>Math.max(Rl(.5,1.05,.19,.15,.158,.125)(F,P,D),.03-D),.015),u&&(_("chest",7,ie([0,1.27,-.165],[.135,.2,.095]),.01),_("chest",7,ie([0,1.15,-.2],[.1,.09,.08]),.01));let V=(F,P,D)=>R(D)&&Math.abs(F)<.009||R(D)&&I(F,.095,.034)&&Math.abs(P-1.085)<.008?12:5;if(e&&(_("chest",V,ie([0,1.27,-.002],[.17*T,.2,.122*T]),.012),_("chest",5,ie([0,1.468,-.012],[.078,.032,.07]),.012),_("hips",V,ie([0,1.06,0],[.152*T,.14,.117*T]),.012)),y&&_("chest",d?7:1,ie([0,1.452,-.082],[.108,.056,.05]),.014),e||_("chest",(F,P,D)=>c||o||a?R(D)&&Math.abs(F)<.05?5:o||c?7:10:d?7:10,ie([0,1.478,-.012],[.07,.026,.064]),.008),_("head",14,fe([0,1.45,-.012],[0,1.57,.004],.051,.049)),_("head",0,ie([0,1.655,.008],[.073,.104,.09]),.02),_("head",0,ie([0,1.605,.03],[.052,.058,.058]),.03),_("head",0,fe([0,1.662,.092],[0,1.632,.106],.007,.011),.012),["short","full","bun","ponytail"].includes(t))for(let F of[1,-1])_("head",0,ie([.079*F,1.642,-.006],[.011,.027,.018]),.004);if(_("head",t==="short"||t==="full"?(F,P,D)=>P<1.685&&(D<.05||Math.abs(F)>.05)?13:4:4,ie([0,1.685,-.012],[.082,.088,.096]),.004),t==="short"&&(_("head",4,fe([-.034,1.758,.04],[.04,1.752,.052],.026,.02),.022),_("head",4,ie([0,1.752,-.02],[.066,.036,.074]),.02)),t==="bun"||t==="ponytail")for(let F of[1,-1])_("head",4,fe([.012*F,1.758,.052],[.07*F,1.69,.034],.018,.013),.012);if(t==="bob"&&_("head",4,ie([0,1.625,-.042],[.088,.115,.07]),.02),t==="shoulder"){_("head",4,ie([0,1.6,-.05],[.09,.135,.062]),.02);for(let F of[1,-1])_("head",4,fe([.072*F,1.69,.004],[.09*F,1.525,-.012],.03,.026),.02)}if(t==="full"&&_("head",4,ie([.008,1.742,.016],[.076,.05,.086]),.014),t==="ponytail"&&(_("head",4,ie([0,1.715,-.095],[.032,.032,.032]),.012),_("head",4,fe([0,1.7,-.115],[0,1.5,-.135],.032,.014),.012)),t==="long"){_("head",4,ie([0,1.575,-.058],[.1,.175,.062]),.02);for(let F of[1,-1])_("head",4,fe([.07*F,1.7,.01],[.1*F,1.54,-.004],.032,.036),.02),_("head",4,fe([.1*F,1.54,-.004],[.105*F,1.385,.05],.036,.022),.02)}if(t==="curly"){_("head",4,ie([0,1.64,-.055],[.105,.13,.07]),.02);for(let F of[1,-1])for(let[P,D,X,nt]of[[.05,1.755,.02,.042],[.085,1.705,-.005,.042],[.104,1.64,-.012,.042],[.112,1.575,-.02,.042],[.1,1.51,-.02,.038],[.05,1.77,-.05,.045]])_("head",4,ie([P*F,D,X],[nt,nt,nt]),.012)}if(r){_("head",6,ie([0,1.598,.036],[.06,.056,.06]),.006);for(let F of[1,-1])_("head",6,fe([.064*F,1.665,.022],[.05*F,1.6,.034],.014,.022),.008)}a&&_("chest",5,ie([0,1.22,.034],[.098,.24,.088]),.006),t==="bun"&&_("head",4,ie([0,1.735,-.09],[.042,.042,.042]),.012),i==="sun"&&(_("head",4,Gx([0,1.708,.004],.168,.006),.012),_("head",4,ie([0,1.73,0],[.092,.082,.102]),.012)),i==="cap"&&(_("head",8,ie([0,1.728,-.012],[.086,.064,.098]),.006),_("head",7,ie([0,1.708,.118],[.074,.013,.075]),.004),_("head",7,ie([0,1.79,-.012],[.012,.008,.012]),.003));for(let[F,P]of[["L",1],["R",-1]]){let D=$e["arm"+F],X=$e["fore"+F],nt=[.455*P,1.035,.012],st=[nt[0]-D[0],nt[1]-D[1]],z=Math.hypot(...st),$=(j,ht)=>((j-D[0])*st[0]+(ht-D[1])*st[1])/z,J=(j,ht)=>((j-D[0])*st[1]-(ht-D[1])*st[0])/z,at=(j,ht,rt)=>{let ut=$(j,ht);return(s==="short"?ut>.17:ut>z-.034)?10:M&&Math.abs(ut-.17)<.016?9:p?N(ut,J(j,ht),0):d&&ut<.05?7:1};_("arm"+F,s==="short"?(j,ht,rt)=>$(j,ht)>.2?0:at(j,ht,rt):at,fe(D,X,.058*T,.046*T)),s==="short"&&_("arm"+F,at,fe(D,[D[0]+(X[0]-D[0])*.62,D[1]+(X[1]-D[1])*.62,D[2]],.061*T,.06*T),.006),_("fore"+F,s==="long"?at:0,fe(X,nt,.044*T,.033*T)),_("fore"+F,0,fe(nt,Mh(P),.027,.03),.01),_("fore"+F,0,fe([.494*P,.99,.022],[.512*P,.935,.034],.028,.016),.014),_("fore"+F,0,fe([.474*P,1.004,.036],[.47*P,.962,.066],.014,.011),.01),_("thigh"+F,O,fe([.088*P,.9,0],$e["shin"+F],.088*T,.064)),_("shin"+F,O,fe($e["shin"+F],[.124*P,.11,-.008],.063,.053)),h&&_("shin"+F,15,fe([.115*P,.375,.006],[.115*P,.355,.006],.08,.08),.004),h&&_("shin"+F,3,fe([.117*P,.36,.006],[.124*P,.1,-.006],.077,.064),.008),_("foot"+F,(j,ht,rt)=>ht<.018?15:3,fe([.125*P,.05,-.02],[.142*P,.036,.135],.05,.036),.014)}return fd(v,Sh,[[-.6,-.03,-.24],[.6,1.85,.26]],E,.05)}var yh=new Map,ld=(i,t)=>{let e=JSON.stringify([i,t]);return yh.has(e)||yh.set(e,Vx(i,t)),yh.get(e)},Es=new k(1,0,0),cd=new k(0,1,0),ji=i=>new k(...i),hd={armL:ji($e.foreL).sub(ji($e.armL)).normalize(),armR:ji($e.foreR).sub(ji($e.armR)).normalize(),foreL:ji(Mh(1)).sub(ji($e.foreL)).normalize(),foreR:ji(Mh(-1)).sub(ji($e.foreR)).normalize()},ud=new k,Cl=new Se,dr=class{constructor(t,e,n,{height:s=1.76,phase:r=0,outline:a=null,fine:o=.0145}={}){this.group=new Ft,this.phase=r,this.bones={};let c=ld(t,o).clone(),l=new Float32Array(c.attributes.position.count*3),h=[...e];h[7]??=h[5]??h[1],h[8]??=h[4],h[9]??=h[7];let f=Array.from({length:10},(p,x)=>new It(h[x]??h[1])),u=(p,x)=>{let m=f[p].clone();return Math.max(m.r,m.g,m.b)<.05?m.lerp(new It("#ffffff"),.09):m.multiplyScalar(x)};f.push(u(1,.72),u(2,.62),u(5,.66),u(4,.72),u(0,.84),u(3,.6)),ld(t,o).userData.tone.forEach((p,x)=>{if(typeof p=="number")return f[p].toArray(l,x*3);for(let[m,d]of p)l[x*3]+=f[m].r*d,l[x*3+1]+=f[m].g*d,l[x*3+2]+=f[m].b*d}),c.setAttribute("color",new Dt(l,3));let g=Sh.map(p=>{let x=this.bones[p]=new Hi,m=la[p]?$e[la[p]]:[0,0,0];return x.position.set($e[p][0]-m[0],$e[p][1]-m[1],$e[p][2]-m[2]),la[p]&&this.bones[la[p]].add(x),x});this.root=new Ft,this.root.add(this.bones.hips),this.root.scale.setScalar(s/1.78),this.group.add(this.root),this.root.updateMatrixWorld(!0),this.skeleton=new ir(g,Sh.map(p=>new Wt().makeTranslation(-$e[p][0],-$e[p][1],-$e[p][2]))),this.meshes=[n,a].filter(Boolean).map(p=>{let x=new nr(c,p);return x.bind(this.skeleton,new Wt),x.frustumCulled=!1,this.root.add(x),x}),this.meshes[0].castShadow=!0,this.geometry=c}arm(t,e,n){let s=t==="L"?1:-1,r=this.bones["arm"+t],a=this.bones["fore"+t];r.quaternion.setFromUnitVectors(hd["arm"+t],ud.set(e[0]*s,e[1],e[2]).normalize()),Cl.setFromUnitVectors(hd["fore"+t],ud.set(n[0]*s,n[1],n[2]).normalize()),a.quaternion.copy(r.quaternion).invert().multiply(Cl)}head(t,e=0){this.bones.head.quaternion.setFromAxisAngle(cd,e).multiply(Cl.setFromAxisAngle(Es,t))}lean(t,e=0){this.bones.chest.quaternion.setFromAxisAngle(cd,e).multiply(Cl.setFromAxisAngle(Es,t))}leg(t,e,n){this.bones["thigh"+t].quaternion.setFromAxisAngle(Es,-e),this.bones["shin"+t].quaternion.setFromAxisAngle(Es,n),this.bones["foot"+t].quaternion.setFromAxisAngle(Es,(e-n)*.8)}walk(t,e=!1){let n=t/1.45*2*Math.PI,s=Math.sin(n);for(let[r,a]of[["L",0],["R",Math.PI]])this.leg(r,.42*Math.sin(n+a)+.04,.1+.75*Math.max(0,Math.cos(n+a))**1.5);e?(this.arm("L",[.16,-1,.02],[.1,-1,.06]),this.arm("R",[.16,-1,.02],[.1,-1,.06])):(this.arm("L",[.14,-1,-.42*s],[.04,-1,-.45*s+.3]),this.arm("R",[.14,-1,.42*s],[.04,-1,.45*s+.3])),this.lean(.05,.07*s),this.head(0),this.root.position.y=(.02*Math.abs(Math.cos(n))-.028)*this.root.scale.y}still(t){let e=Math.sin(t*.5+this.phase);this.leg("L",.03,.04),this.leg("R",-.02,.05),this.lean(.01+.008*e,.05*e)}talk(t){this.still(t);let e=Math.min(1,Math.max(0,.45+1.4*Math.sin(t*.42+this.phase))),n=Math.sin(t*1.7+this.phase);this.arm("R",[.2,-1,.15+.25*e],[-.1+.25*e+.1*e*n,-.75+.85*e+.12*e*n,.5+.5*e]),this.arm("L",[.2,-1,.1+.1*e],[-.15,-.8+.55*e+.06*n*e,.4+.4*e]),this.head(.03*Math.sin(t*1.3),.16*Math.sin(t*.45+this.phase))}listen(t){this.still(t),this.arm("L",[.22,-1,.1],[-.75,-.12,.75]),this.arm("R",[.22,-1,.1],[-.75,-.02,.7]),this.head(.06+.04*Math.sin(t*.9+this.phase),.12*Math.sin(t*.37+this.phase))}tablet(t){this.still(t),this.arm("L",[.12,-1,.22],[-.32,.1,1]),this.arm("R",[.16,-1,.2],[-.3+.03*Math.sin(t*2.2),.22+.04*Math.sin(t*3),.9]);let e=Math.min(1,Math.max(0,2*Math.sin(t*.35+this.phase)));this.head(.42-.38*e,.25*e)}point(t){this.still(t);let e=Math.min(1,Math.max(0,.6+1.6*Math.sin(t*.3+this.phase)));this.arm("R",[.25,-1+.92*e,.1+.9*e],[.12,-1+1.02*e,.35+.65*e]),this.arm("L",[.16,-1,.02],[.02,-1,.2]),this.head(0,-.14*e)}crouch(t){let e=Math.sin(t*.8+this.phase);this.leg("L",1.55,1.75),this.leg("R",.35,1.9),this.bones.footR.quaternion.setFromAxisAngle(Es,.7),this.root.position.y=-.47*this.root.scale.y,this.lean(.32+.03*e),this.head(.22,.1*e),this.arm("L",[.1,-.6,.8],[-.12,-.15+.1*e,1]),this.arm("R",[.12,-.75,.7],[-.1,-.35-.1*e,1])}},Ts=null,Hx=["trunk","neck"];function Il(i,t,e=null){if(!Ts){let f=[],u=(p,x,m,d)=>f.push({bone:p,tone:x,sdf:m,k:d});u("trunk",0,ie([0,1.02,-.05],[.31,.36,.74])),u("trunk",0,ie([0,1.13,-.62],[.26,.25,.26])),u("trunk",0,ie([0,1.07,.55],[.23,.31,.27])),u("trunk",1,ie([0,.66,-.4],[.15,.12,.19])),u("trunk",0,fe([0,1.24,-.85],[0,.62,-.95],.032,.022),.03),u("trunk",2,ie([0,.55,-.955],[.035,.09,.035]),.02),u("neck",0,fe([0,1.14,.62],[0,1.28,1.04],.19,.125)),u("neck",0,fe([0,1.31,1.06],[0,1.1,1.36],.118,.078)),u("neck",1,ie([0,1.075,1.4],[.08,.07,.07]),.02);for(let p of[1,-1])u("neck",0,ie([.19*p,1.35,1.02],[.11,.045,.03]),.03),u("neck",2,fe([.075*p,1.42,1.03],[.15*p,1.52,1.07],.024,.01),.01),u("trunk",0,fe([.17*p,.85,.52],[.165*p,.42,.5],.115,.06)),u("trunk",0,fe([.165*p,.42,.5],[.165*p,.1,.5],.055,.045)),u("trunk",0,fe([.17*p,.95,-.62],[.17*p,.48,-.76],.16,.065)),u("trunk",0,fe([.17*p,.48,-.76],[.17*p,.1,-.7],.058,.046)),u("trunk",2,fe([.165*p,.04,.5],[.165*p,.04,.53],.055,.05),.01),u("trunk",2,fe([.17*p,.04,-.7],[.17*p,.04,-.67],.055,.05),.01);Ts=fd(f,Hx,[[-.42,-.04,-1.05],[.42,1.6,1.52]],.027,.11);let g=Ts.attributes.position;Ts.userData.tone=Ts.userData.tone.map((p,x)=>{let[m,d,y]=[g.getX(x),g.getY(x),g.getZ(x)];return p===0&&Math.sin(m*5+1)+Math.sin(d*4.4+y*3.1)+Math.sin(y*5.2+m*2)>.95?3:p})}let n=Ts.clone(),s=new Float32Array(n.attributes.position.count*3),r=i.map(f=>new It(f));Ts.userData.tone.forEach((f,u)=>r[f].toArray(s,u*3)),n.setAttribute("color",new Dt(s,3));let a=new Ft,o=new Hi,c=new Hi,l=[0,1.12,.58];o.add(c),c.position.set(...l),a.add(o),a.updateMatrixWorld(!0);let h=new ir([o,c],[new Wt,new Wt().makeTranslation(-l[0],-l[1],-l[2])]);for(let f of[t,e].filter(Boolean)){let u=new nr(n,f);u.bind(h,new Wt),u.frustumCulled=!1,u.castShadow=f===t,a.add(u)}return{group:a,graze(f){c.quaternion.setFromAxisAngle(Es,.55+.45*Math.sin(f*.35)+.03*Math.sin(f*3))}}}var dd={farm:[{look:{hair:"short",hat:"cap",bib:!0,boots:!0,check:!0},tones:["#d3a78a","#b9574a","#41634a","#33422f","#5b4a3c",null,null,"#2c4434","#3f6249","#e4ddd0"],pose:"hips"},{look:{hair:"ponytail",vest:!0,work:!0,slim:!0,check:!0},tones:["#dcb297","#6f8fae","#59636d","#4a3a2e","#8a6238","#3e5a48",null,null,null,"#dfe6ea"],pose:"bucket"}],trade:[{look:{hair:"short",apron:!0,sleeves:"short"},tones:["#c9976f","#f1efe8","#4a5058","#3c4044","#2f2823","#7f3a34"],pose:"crate",things:["crate"]},{look:{hair:"bun",apron:!0,sleeves:"short",slim:!0},tones:["#e0b89e","#e9edf0","#5b6470","#3c4044","#b98a4e","#34505c"],pose:"crate",things:["bread"]}],policy:[{look:{hair:"bob",blazer:!0,slim:!0},tones:["#dcb297","#2f4160","#2b3442","#23282e","#8d8a85","#f4f2ec",null,"#202d45"],pose:"folder"},{look:{hair:"short",blazer:!0,tie:!0},tones:["#c99f84","#46505f","#3a424e","#23282e","#6e6a66","#e6eef5",null,"#333b47",null,"#2f5f55"],pose:"folder"}],association:[{look:{hair:"full",pack:!0,zip:!0,yoke:!0,hood:!0},tones:["#d8b095","#d09a3a","#6d6a58","#5a4636","#6b4a33",null,null,"#46564f"],pose:"straps",things:["binoculars"]},{look:{hair:"shoulder",pack:!0,slim:!0,zip:!0,yoke:!0,hood:!0},tones:["#a97a5c","#4c8fa0","#5c5a50","#5a4636","#2d2522",null,null,"#2d5461"],pose:"straps"}],owner:[{look:{hair:"short",vest:!0,check:!0},tones:["#d6ad90","#a9b8a4","#6b5a48","#3a3029","#7a7068","#3f4a5a",null,null,null,"#e9e5d8"],pose:"map"},{look:{hair:"bob",slim:!0,open:!0},tones:["#e3bda4","#5f6a48","#3e4752","#2f2a26","#c9c3b8","#e8e2d6"],pose:"roll"}],research:[{look:{hair:"bun",coat:!0,slim:!0},tones:["#b98a6c","#fbfbf8","#4b5a6b","#3f444a","#2f2622","#7fa9b5",null,"#b9c4c2"],pose:"clipboard"},{look:{hair:"short",coat:!0},tones:["#e2bda3","#fbfbf8","#5a6067","#3f444a","#a9855a","#6b87a8",null,"#b9c4c2"],pose:"auger",things:["auger"]}]},Ke=(i,t,e,n,s,r)=>K(new ci(i,t,e),n,{at:s,turn:r}),Pi=(i,t,e,n,s,r,a=12)=>K(new ke(i,t,e,a),n,{at:s,turn:r}),ca=(i,t,e,n)=>K(new dn(i,12,9),t,{at:e,size:n}),pd=(...i)=>ce([Ke(.42,.018,.28,"#a57a4c",[0,-.2,.33]),...[.19,.47].flatMap(t=>[-.165,-.11,-.055].map(e=>Ke(.43,.04,.014,"#c9a26c",[0,e,t]))),...[-.208,.208].flatMap(t=>[-.165,-.11,-.055].map(e=>Ke(.014,.04,.28,"#b98d57",[t,e,.33]))),...[-1,1].flatMap(t=>[-1,1].map(e=>Ke(.022,.16,.022,"#a57a4c",[.198*t,-.115,.33+.128*e]))),...i]),md={crate:()=>pd(ca(.082,"#a9c47c",[-.115,-.05,.39]),ca(.068,"#c3d69a",[-.115,-.02,.4]),...[[-.15,.27],[-.08,.255],[-.115,.31]].map(([i,t],e)=>ca(.042,["#c0473c","#cf5f3f","#b8a23c"][e],[i,-.03-.01*e,t])),...[-2,-1,0,1,2].map(i=>Pi(.012,.014,.25,i%2?"#f6f1dc":"#efe6c8",[.055+i*.024,-.03+.012*(2-Math.abs(i)),.33],[Math.PI/2-.12,0,0],8)),Ke(.13,.05,.03,"#7f9a4e",[.055,-.026,.33]),...[0,1,2].map(i=>Pi(.006,.022,.2,"#d97a35",[.155,-.04+.02*(i%2),.26+i*.05],[0,.2,1.2],8))),bread:()=>pd(...[[-.11,.27],[-.11,.4],[.06,.385]].flatMap(([i,t],e)=>[ca(.085,e===1?"#8d5a30":"#9f6a3a",[i,-.035,t],[1.12,.72,.78]),...[-.03,.02].map(n=>Ke(.012,.012,.075,"#ecdcbb",[i+n,.022,t],[0,.35,0]))]),...[[.02,.255],[.09,.27],[.155,.25],[.165,.33],[.165,.42]].map(([i,t])=>ca(.04,"#d19a58",[i,-.035,t],[1,.75,1]))),binoculars:()=>ce([...[-.026,.026].flatMap(i=>[Pi(.02,.026,.085,"#2f3a38",[i,.02,.135],[.25,0,0]),Pi(.027,.027,.012,"#55625f",[i,-.024,.124],[.25,0,0])]),Ke(.03,.03,.02,"#2f3a38",[0,.03,.137]),...[-1,1].map(i=>Pi(.005,.005,.27,"#2f3a38",[.05*i,.185,.115],[-.16,0,.19*-i],6))]),auger:()=>ce([Pi(.012,.012,.62,"#9aa4a8",[-.31,-.32,.17]),Pi(.018,.016,.6,"#7c868b",[-.31,-.84,.17]),Ke(.016,.52,.012,"#6b4c35",[-.31,-.84,.187]),Pi(.017,.017,.27,"#a5753f",[-.31,0,.17],[0,0,Math.PI/2])]),clipboard:()=>ce([Ke(.25,.33,.014,"#8a6a48",[.05,0,.35],[-.75,0,0]),Ke(.21,.28,.014,"#ffffff",[.05,.004,.341],[-.75,0,0])]),folder:()=>ce([Ke(.066,.31,.27,"#6f777c",[.245,-.03,.1],[.15,0,.1]),Ke(.07,.31,.02,"#2d3235",[.247,-.009,.24],[.15,0,.1]),Ke(.05,.15,.006,"#ffffff",[.249,.026,.257],[.15,0,.1]),Pi(.014,.014,.006,"#c9ced0",[.243,-.1,.24],[Math.PI/2+.15,0,0]),...[[-.06,-.08],[.05,-.03],[-.02,.05],[.07,.09],[-.08,.1],[.02,-.11]].map(([i,t],e)=>Ke(.0675,.03+.01*(e%3),.05,e%2?"#59616a":"#868e93",[.245-i*.1,-.03+i,.1+t],[.15+.6*e,0,.1]))]),map:()=>ce([Ke(.46,.32,.012,"#f4f1e6",[0,0,0]),...[[-.15,.08,"#c9d79a"],[0,.08,"#e6d48d"],[.15,.08,"#a9c98c"],[-.15,-.08,"#e6d48d"],[0,-.08,"#9fc4c8"],[.15,-.08,"#c9d79a"]].map(([i,t,e])=>Ke(.13,.13,.006,e,[i,t,.008]))]).rotateX(-.9).translate(0,-.1,.34),roll:()=>ce([K(new ke(.036,.036,.62,12),"#efe9d8",{at:[-.31,-.5,.1]}),K(new ke(.039,.039,.03,12),"#b5433a",{at:[-.31,-.42,.1]})]),bucket:()=>ce([K(new ke(.135,.105,.24,18),"#39424a",{at:[-.31,-.66,.08]}),K(new ke(.122,.122,.02,18),"#d7b565",{at:[-.31,-.545,.08]}),Ke(.012,.19,.012,"#6c757b",[-.42,-.46,.08],[0,0,-.5]),Ke(.012,.19,.012,"#6c757b",[-.2,-.46,.08],[0,0,.5])])},ti=(i,t)=>{i.still(t),i.root.position.y=0;let e=.02*Math.sin(t*.7+i.phase);i.arm("L",[.12,-1,.02+e],[.04,-1,.18]),i.arm("R",[.12,-1,.02-e],[.04,-1,.18]),i.head(.02+.03*Math.sin(t*.8+i.phase),.22*Math.sin(t*.33+i.phase))},Pe={relaxed:ti,hips(i,t){ti(i,t),i.arm("R",[.62,-1,-.12],[-.85,-.42,.4])},crate(i,t){ti(i,t),i.arm("L",[.16,-1,.12],[.06,.02,1]),i.arm("R",[.16,-1,.12],[.06,.02,1])},clipboard(i,t){ti(i,t),i.arm("L",[.14,-1,.2],[-.25,.2,1]),i.arm("R",[.16,-1,.22],[-.45+.04*Math.sin(t*5),.32+.03*Math.sin(t*7),.9]),i.head(.22+.12*Math.sin(t*.5+i.phase),.12*Math.sin(t*.33+i.phase))},auger(i,t){ti(i,t),i.arm("R",[.3,-1,.1],[.12,-.02,1])},folder(i,t){ti(i,t),i.arm("L",[.24,-1,0],[-.12,-.55,.85])},straps(i,t){ti(i,t),i.arm("L",[.3,-1,.12],[-.62,.72,.42]),i.arm("R",[.3,-1,.12],[-.62,.72,.42])},map(i,t){ti(i,t),i.arm("L",[.18,-1,.15],[-.3,.12,1]),i.arm("R",[.18,-1,.15],[-.3,.12,1]),i.head(.4+.06*Math.sin(t*.6+i.phase),.05*Math.sin(t*.3))},roll(i,t){ti(i,t),i.arm("R",[.16,-1,.02],[.02,-1,.1])},bucket(i,t){ti(i,t),i.arm("R",[.16,-1,.02],[.02,-1,.1])},speak(i,t,e){if((Pe[e]||ti)(i,t),e==="crate")return i.head(.05*Math.sin(t*2.3),.1*Math.sin(t*1.1));let n=Math.sin(t*2.1+i.phase),s=Math.sin(t*3.3+i.phase);i.arm("R",[.2,-1,.3],[.05+.18*n,.35+.22*s,.95]),i.head(.06*Math.sin(t*2.3),.08*Math.sin(t*1.1))}};function ts(i,t,e,{phase:n=0,outline:s=null,head:r=1.14,fine:a=.02,things:o=null}={}){let c=dd[i][t%dd[i].length],l=new dr(c.look,c.tones,e,{height:1.78,phase:n,outline:s,fine:a});l.bones.head.scale.setScalar(r);for(let h of o||c.things||(md[c.pose]?[c.pose]:[]))l.bones.chest.add(new Ht(md[h](),e));return l.pose=c.pose,l}var Pl="#33443f",Ll=64,ha=Math.sin(Ll*Math.PI/180),gd=Math.cos(Ll*Math.PI/180),ua=(i,t,e)=>{let n=new ae;return n.setAttribute("position",new Dt(i,3)),t&&n.setAttribute("color",new Dt(t,3)),e&&n.setIndex(e),n.computeVertexNormals(),n},bh=(i,t)=>i.slice(0,-1).flatMap(([e,n],s)=>{let[r,a]=i[s+1],o=Math.max(1,Math.ceil(Math.hypot(r-e,a-n)/t));return Array.from({length:o},(c,l)=>[ye(e,r,l/o),ye(n,a,l/o)])}).concat([i[i.length-1]]),vS=new Ne({vertexColors:!0,side:Ee});function _d(i,t,e,n,s=.12,r=.5){let a=[],o=[];for(let c of i){let l=bh(c,s).slice(0,-1),h=l.length,f=Math.min(Math.floor(h/6),Math.round(r/s)),u=c.reduce((x,[m,d],y)=>{let[S,M]=c[(y+1)%c.length];return x+m*M-S*d},0)>0?1:-1,g=l.map((x,m)=>{let d=0,y=0;for(let S=-f;S<=f;S++){let M=l[(m+S+h)%h];d+=M[0],y+=M[1]}return[d/(2*f+1),y/(2*f+1)]}),p=g.map((x,m)=>{let[d,y]=[g[(m+h-2)%h],g[(m+2)%h]],S=Math.hypot(y[0]-d[0],y[1]-d[1])||1;return .93-.11*((y[1]-d[1])/S*u)});for(let x=0;x<h;x++){let m=(x+1)%h,d=0,y=(S,M)=>{let E=n(...l[S]),T=Math.max(e,E-M),v=Math.min(1,(E-T)/(E-e||1));return[ye(l[S][0],g[S][0],v),T,ye(l[S][1],g[S][1],v)]};for(let[S,M]of t){let E=new It(S),T=y(x,d),v=y(m,d),_=y(x,M),I=y(m,M);for(let[R,C]of[[T,x],[_,x],[v,m],[v,m],[_,x],[I,m]])a.push(...R),o.push(E.r*p[C],E.g*p[C],E.b*p[C]);d=M}}}return ua(a,o)}var xd=(i,t,e=.12,n=.5)=>{let s=[];for(let r of i){let a=bh(r,e).slice(0,-1),o=a.length,c=Math.min(Math.floor(o/6),Math.round(n/e)),l=a.map((h,f)=>{let u=0,g=0;for(let p=-c;p<=c;p++){let x=a[(f+p+o)%o];u+=x[0],g+=x[1]}return[u/(2*c+1),g/(2*c+1)]});l.forEach((h,f)=>{let u=l[(f+1)%o];s.push(h[0],t,h[1],u[0],t,u[1])})}return ua(s)},vd=(i,t,e=.12)=>{let n=[];for(let s of i){let r=bh(s,e);for(let a=0;a<r.length-1;a++)n.push(r[a][0],t(...r[a]),r[a][1],r[a+1][0],t(...r[a+1]),r[a+1][1])}return ua(n)},yd=(i,{x0:t,z0:e,step:n,nx:s,nz:r},a=1)=>{let o=document.createElement("canvas");o.width=s*a,o.height=r*a;let c=o.getContext("2d",{willReadFrequently:!0});c.beginPath();for(let h of i)h.forEach(([f,u],g)=>c[g?"lineTo":"moveTo"]((f-t)/n*a,(u-e)/n*a)),c.closePath();c.fill(),c.lineWidth=.6,c.stroke();let l=c.getImageData(0,0,o.width,o.height).data;return(h,f)=>l[(f*o.width+h)*4+3]>60};var wh=(i,t,e,n=[0,0,0])=>{let s=new Ht(i,new pn({color:t}));return s.position.set(...e),s.rotation.set(...n),s};function fa(i,t,{height:e=1.95,phase:n=0,outline:s=null,head:r=1.22,fine:a=.0145}={}){let o=new dr(i.look,i.tones,t,{height:e,phase:n,outline:s,fine:a});if(o.bones.head.scale.setScalar(r),i.glasses){let c=new Ft;for(let l of[1,-1])c.add(wh(new Wr(.029,.0062,8,24),i.glasses,[.036*l,0,.008])),c.add(wh(new ke(.005,.005,.085,6),i.glasses,[.07*l,.004,-.035],[Math.PI/2,0,0]));c.add(wh(new ke(.005,.005,.02,6),i.glasses,[0,.006,.01],[0,0,Math.PI/2])),c.position.set(0,.165,.098),o.bones.head.add(c)}return o}var Sd="#ec4518",Cs="#2f5f55",bd="#a9c6bc",sn=i=>Math.min(1,Math.max(0,i)),de=(i,t,e)=>{let n=sn((e-i)/(t-i));return n*n*(3-2*n)},Wx=new k(1,0,0),Xx=new k(0,1,0),qx=new Se().setFromAxisAngle(Wx,-.6),Md=i=>i>=1?1:1+1.9*(i-1)**3+.9*(i-1)**2,wd=(i,t,e,n)=>Math.max(i(t,e),...[0,1,2,3,4,5,6,7].map(s=>i(t+n*Math.cos(s*Math.PI/4),e+n*Math.sin(s*Math.PI/4))));function es(i){let t=new li(new Uint8Array([184,226,255]),3,1,Ki);t.minFilter=t.magFilter=Le,t.needsUpdate=!0;let e=new _s({vertexColors:!0,gradientMap:t}),n=new Ne({color:Pl,side:Ge});n.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.013;")};let s=new Xi(1,36),r=(c,l)=>{let h=new Ht(s,new Ne({color:c}));return h.rotation.x=-Math.PI/2,h.position.y=l,h},a=[],o=[];return{people:a,wires:o,toon:e,hull:n,person({who:c,kind:l,n:h=0,px:f=46,r:u=9,color:g=Cs,phase:p=a.length*1.7,turn:x=0,lean:m=qx,fine:d=.02}){let y=new Ft,S=c?fa(c,e,{height:1.78,outline:n,phase:p,head:1.16,fine:d}):ts(l,h,e,{outline:n,phase:p,fine:d}),M=r("#ffffff",1.2),E=r(g,1.8),T=new Ft,v=new Se;y.add(M,E,T),T.add(S.group),T.position.y=2.4,i.add(y),y.visible=!1;let _={g:y,fig:S,rim:M,base:E,px:f,r:u,turn:x,lean:m,k:0,pose:c?"relaxed":S.pose,act:null,wide:1,draw(I,R,C){if(y.visible=this.k>.002,!y.visible)return;y.position.copy(I),y.scale.setScalar(R);let L=Md(sn(this.k/.45)),N=Md(sn((this.k-.3)/.7));M.scale.setScalar(Math.max(.01,(this.r*this.wide+2)*L)),E.scale.setScalar(Math.max(.01,this.r*this.wide*L)),T.visible=this.k>.3,T.visible&&(T.scale.setScalar(Math.max(.01,N*this.px/1.78)),S.group.quaternion.copy(v.setFromAxisAngle(Xx,this.turn)).premultiply(this.lean),this.act?this.act(S,C):Pe[this.pose](S,C))}};return a.push(_),_},wire(c=Cs,l=26,h=6){let f=new Float32Array((l+1)*h*3),u=[];for(let y=0;y<l;y++)for(let S=0;S<h;S++){let M=y*h+S,E=y*h+(S+1)%h;u.push(M,E,M+h,E,E+h,M+h)}let g=new ae,p=new tn(f,3);g.setAttribute("position",p),g.setIndex(u);let x=new Ht(g,new Ne({color:c}));x.frustumCulled=!1,x.visible=!1,i.add(x);let m="",d={m:x,draw(y,S,M,E,T){if(x.visible=T>.01,!x.visible)return;g.setDrawRange(0,Math.floor(l*T)*h*6);let v=[y.x,y.y,y.z,S.x,S.y,S.z,M,E].map(L=>L.toFixed(4)).join();if(v===m)return;m=v;let _=[(y.x+S.x)/2,Math.max(y.y,S.y)+M*2,(y.z+S.z)/2],I=Math.hypot(S.x-y.x,S.z-y.z)||1,R=-(S.z-y.z)/I,C=(S.x-y.x)/I;for(let L=0;L<=l;L++){let N=L/l,w=1-N,O=w*w,V=2*w*N,H=N*N,F=O*y.x+V*_[0]+H*S.x,P=O*y.y+V*_[1]+H*S.y,D=O*y.z+V*_[2]+H*S.z,X=2*w*(_[0]-y.x)+2*N*(S.x-_[0]),nt=2*w*(_[1]-y.y)+2*N*(S.y-_[1]),st=2*w*(_[2]-y.z)+2*N*(S.z-_[2]),z=Math.hypot(X,nt,st)||1;X/=z,nt/=z,st/=z;let $=C*nt,J=st*R-X*C,at=-R*nt;for(let j=0;j<h;j++){let ht=j/h*2*Math.PI,rt=Math.cos(ht)*E,ut=Math.sin(ht)*E,Et=(L*h+j)*3;f[Et]=F+R*rt+$*ut,f[Et+1]=P+J*ut,f[Et+2]=D+C*rt+at*ut}}p.needsUpdate=!0}};return o.push(d),d}}}function Li(i,t,e,n,s=0,r=0,a=5){let o=[],c=h=>[i*(h-.12*h*h),r+e*2.4*h*(1-.72*h),t*.5*Math.sin(Math.PI*Math.min(1,.18+.82*h))**.8];for(let h=0;h<a;h++){let[f,u,g]=c(h/a),[p,x,m]=c((h+1)/a);o.push(f,u,-g,f,u,g,p,x,m,f,u,-g,p,x,m,p,x,-m)}let l=new ae;return l.setAttribute("position",new Dt(o,3)),l.computeVertexNormals(),K(l,n,{turn:[0,s,0]})}var gn=i=>ce([0,1,2,3,4].flatMap(t=>{let e=t*1.256+.3,n=.07*Math.cos(e),s=.07*Math.sin(e),r=[n*2.4,.82+.05*(t%3),s*2.4];return[K(Gt(.007,.01,.8,4),i.stem,{at:[n*1.5,.4,s*1.5],turn:[s*1.6,0,-n*1.6]}),K(new dn(1,5,5),i.ear,{at:r,size:[.026,.085,.026],turn:[s*4,0,-n*4]}),Li(.3,.035,.2,i.leaf,e+.6,.12+.07*t,4)]})),Nl=i=>ce([K(Gt(.014,.026,1.6,6),i.stem,{at:[0,.8,0]}),...[0,1,2,3,4,5,6].map(t=>Li(.62-.03*Math.abs(t-3),.09,.22,i.leaf,t*Math.PI+t*.22,.22+t*.19)),K(Gt(.03,.022,.2,6),i.ear,{at:[.05,.82,.02],turn:[0,0,-.3]}),...[0,1,2].map(t=>Li(.2,.03,.28,i.ear,t*2.1,1.55,3))]),Dl=i=>ce([K(Gt(.014,.024,1.5,6),i.stem,{at:[0,.75,0]}),...[0,1,2,3,4,5].map(t=>Li(.4,.24,.14,i.leaf,t*2.4,.3+t*.18)),K(Gt(.12,.1,.035,12),i.seed,{at:[.07,1.53,0],turn:[0,0,-1.05]}),...Array.from({length:14},(t,e)=>{let n=e/14*Math.PI*2,s=Li(.15,.06,.02,i.petal,0,0,2);return s.translate(.1,0,0),s.rotateY(n),s.rotateZ(-1.05),s.translate(.085,1.54,0),s})]),Ni=i=>ce([0,1,2,3,4,5,6].map(t=>Li(.2+.03*(t%3),.13,.2+.05*(t%2),t%2?i.leaf:i.leaf2||i.leaf,t*.9,.03*t,3)));var Ah=new Map,Fl=i=>(Ah.has(i)||Ah.set(i,[1,3,5].map(t=>parseInt(i.slice(t,t+2),16))),Ah.get(i)),Yx=i=>"#"+i.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),pr=(i,t=i,e=0)=>{let n=Fl(i),s=Fl(t);return e<=0?i:e>=1?t:Yx(n.map((r,a)=>r+(s[a]-r)*e))},Ul=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},da=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Ul(e,n)*(1-a)+Ul(e+1,n)*a)*(1-o)+(Ul(e,n+1)*(1-a)+Ul(e+1,n+1)*a)*o};function Ad(i,t,e=1280){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=e/(2*i),a=f=>(f+i)*r,o=As(5),c=(f,u=1)=>{let[g,p,x]=Fl(f);return`rgba(${g},${p},${x},${u})`};{let u=document.createElement("canvas");u.width=u.height=320;let g=u.getContext("2d"),p=g.createImageData(320,320);for(let x=0;x<320;x++)for(let m=0;m<320;m++){let d=Fl(pr(t(-i+(m+.5)*2*i/320,-i+(x+.5)*2*i/320))),y=(x*320+m)*4;p.data[y]=d[0],p.data[y+1]=d[1],p.data[y+2]=d[2],p.data[y+3]=255}g.putImageData(p,0,0),s.imageSmoothingQuality="high",s.drawImage(u,0,0,e,e)}s.lineCap="round",s.lineJoin="round";let l=(f,u,g,p)=>{s.strokeStyle=c(g,p),s.lineWidth=u*r,s.beginPath(),f.forEach(([x,m],d)=>{if(!d)return s.moveTo(a(x),a(m));let[y,S]=f[d-1];if(f.length>2&&d<f.length-1){let[M,E]=f[d+1];s.quadraticCurveTo(a(x),a(m),a((x+M)/2),a((m+E)/2))}else s.lineTo(a(x),a(m))}),s.stroke()},h=(f,u,g,p,x)=>{s.save(),s.beginPath(),s.rect(a(f),a(g),(u-f)*r,(p-g)*r),s.clip(),x(),s.restore()};return{canvas:n,done(){},line:l,furrows(f,u,g,p,x,m,d=.4,y=.06){h(f,u,g,p,()=>{for(let S=f+x/2;S<u;S+=x)l([[S,g-1],[S+.02,p+1]],y,m,d),l([[S+y,g-1],[S+y+.02,p+1]],.025,"#fff6dc",d*.45)})},ruts(f,u,g,p,x){for(let m of[-.5,.5]){let[d,y]=[f[0],f[f.length-1]],S=Math.hypot(y[0]-d[0],y[1]-d[1]),M=-(y[1]-d[1])/S*u*m,E=(y[0]-d[0])/S*u*m;l(f.map(([T,v])=>[T+M,v+E]),g,p,x)}},edge(f,u,g,p=.8){let[x,m]=f,d=Math.round(Math.hypot(m[0]-x[0],m[1]-x[1])*5);for(let y=0;y<=d;y++){let S=x[0]+(m[0]-x[0])*y/d+(o()-.5)*g*.7,M=x[1]+(m[1]-x[1])*y/d+(o()-.5)*g*.7;s.fillStyle=c(u,p*(.5+.5*o())),s.beginPath(),s.ellipse(a(S),a(M),g*r*(.4+.5*o()),g*r*(.4+.5*o()),0,0,7),s.fill()}},band(f,u,g,p,x,m){s.fillStyle=c(x,m),s.fillRect(a(f),a(g),(u-f)*r,(p-g)*r)},tufts(f,u,g,p,x,m){for(let d=0;d<x;d++){let y=f+o()*(u-f),S=g+o()*(p-g),M=.05+o()*.09;da(y*.8+40,S*.8)<.42||l([[y,S],[y+M*.7,S-M*.7]],.022,m[d%m.length],.55)}},ripples(f,u,g,p,x,m){for(let d=0;d<x;d++){let y=f+o()*(u-f),S=g+o()*(p-g),M=.15+o()*.45;l(m?[[y,S],[y,Math.min(p,S+M)]]:[[y,S],[Math.min(u,y+M),S]],.022,d%3?"#e6f1f0":"#6f9ba0",.55)}},pavers(f,u,g,p,x){h(f,u,g,p,()=>{for(let m=g,d=0;m<p;m+=.2,d++){l([[f,m],[u,m]],.018,x,.5);for(let y=f+d%2*.17;y<u;y+=.34)l([[y,m],[y,m+.2]],.018,x,.5)}})},dashes(f,u,g){s.setLineDash([.3*r,.3*r]),s.lineCap="butt",l(f,u,g,.9),s.setLineDash([]),s.lineCap="round"},wall(f,u,g,p){h(f,u,g,p,()=>{let m=(p-g)/4;for(let d=0;d<4;d++)for(let y=f-o()*.2;y<u;){let S=.14+o()*.24;s.fillStyle=c(["#cfc6b4","#b5ab98","#c3baa7","#a69d8c","#bfb29a"][Math.floor(o()*5)]),s.fillRect(a(y)+.7,a(g+d*m)+.5,S*r-1.2,m*r-.8),y+=S}})},steps(f,u,g,p,x){s.fillStyle=c(x,.95),s.fillRect(a(f-u/2),a(g),u*r,(p-g)*r);for(let m=g;m<p;m+=.13)l([[f-u/2,m],[f+u/2,m]],.02,"#8d8676",.7)},shadow(f,u,{r:g=0,w:p=0,d:x=0,turn:m=0,tall:d}){let[y,S]=this.turned?[-.45*d,.26*d]:[.26*d,-.45*d];if(s.save(),s.globalCompositeOperation="multiply",s.filter=`blur(${(p?.05:.09)*r}px)`,s.fillStyle="rgba(52,72,66,0.34)",p){let M=[[-p/2,-x/2],[p/2,-x/2],[p/2,x/2],[-p/2,x/2]].map(([v,_])=>[f+v*Math.cos(m)+_*Math.sin(m),u-v*Math.sin(m)+_*Math.cos(m)]),E=M.concat(M.map(([v,_])=>[v+y,_+S])).sort((v,_)=>v[0]-_[0]||v[1]-_[1]),T=v=>{let _=[];for(let I of v){for(;_.length>1&&(_[_.length-1][0]-_[_.length-2][0])*(I[1]-_[_.length-2][1])-(_[_.length-1][1]-_[_.length-2][1])*(I[0]-_[_.length-2][0])<=0;)_.pop();_.push(I)}return _.slice(0,-1)};s.beginPath();for(let[v,_]of T(E).concat(T([...E].reverse())))s.lineTo(a(v),a(_));s.fill()}else s.beginPath(),s.ellipse(a(f+y*.62),a(u+S*.62),(g*.95+d*.14)*r,g*.82*r,Math.atan2(S,y),0,7),s.fill();s.restore()}}}var Jt=8,Lh="#33443f",ss="#9fc0c0",Re=new Ft,pa=Re,ge=As(7),Ps=[],mr=null,_i=()=>{let i=new vs("#fffaf0",1.5);return i.position.set(-4,9,7),[new xs("#ffffff","#e4ded2",2.1),i]},Ol=new li(new Uint8Array([176,222,255]),3,1,Ki);Ol.minFilter=Ol.magFilter=Le;Ol.needsUpdate=!0;var gi=new pn({vertexColors:!0,flatShading:!0,side:Ee}),Ls=new _s({vertexColors:!0,gradientMap:Ol}),ma=new pn({vertexColors:!0,side:Ee}),Td=new Ln({color:Lh,transparent:!0,opacity:.55}),Zx=new Ln({color:Lh,transparent:!0,opacity:.2}),zl=i=>{let t=new Ne({color:Lh,side:Ge});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position + normal * ${i.toFixed(4)};`)},t.customProgramCacheKey=()=>"hull"+i,t},kl=zl(.018),Ed=zl(.034),he=(i,t,e=!0)=>{i.add(new Ht(t,gi)),e&&i.add(new Mn(new Hr(t,28),Td))},_a=(i,t)=>{for(let e of[Ls,Ed]){let n=new Ht(i,e);n.position.set(...t),Re.add(n)}},ga=(i,t,e,...n)=>{let s=new It(e);for(let r of n)i.push(...r),t.push(s.r,s.g,s.b)},Bl=(i,t)=>{let e=new ae;return e.setAttribute("position",new Dt(i,3)),e.setAttribute("color",new Dt(t,3)),e.computeVertexNormals(),e};function Jx({h:i,ground:t,soil:e,deep:n,paint:s,stones:r=[],sink:a=0}){let o=[],c=[],l=[],h=[],f=[],u=[],p=2*Jt/110,x=.04,m=(_,I)=>{o.push(_,i(_,I),I),l.push((_+Jt)/(2*Jt),1-(I+Jt)/(2*Jt));let R=i(_-x,I)-i(_+x,I),C=i(_,I-x)-i(_,I+x),L=Math.hypot(R,2*x,C);h.push(R/L,2*x/L,C/L)};for(let _=0;_<110;_++)for(let I=0;I<110;I++){let R=-Jt+_*p,C=-Jt+I*p,L=new It(pr(t(R+p/2,C+p/2)));m(R,C),m(R,C+p),m(R+p,C),m(R+p,C),m(R,C+p),m(R+p,C+p);for(let N=0;N<6;N++)c.push(L.r,L.g,L.b)}let d=Ad(Jt,t);s&&s(d);let y=new kr(d.canvas);y.colorSpace=je,y.anisotropy=4,d.done=()=>{y.needsUpdate=!0};let S=(_,I)=>_>8?_:_*(1+.09*Math.sin(I*1.1+_*5)+.05*Math.sin(I*2.7+_*9));for(let[_,I]of[R=>[R,Jt],R=>[Jt,-R]].entries())for(let R=0;R<110;R++){let C=-Jt+R*p,L=C+p,N=_*2*Jt,[w,O]=I(C),[V,H]=I(L),F=i(w,O),P=i(V,H),D=0,X=e((w+V)/2,(O+H)/2),nt=X[0][0]===ss||X[0][0]==="#8fb6bb",st=nt?a:0;for(let[z,$]of X){let J=(Et,$t,pt)=>Math.max(-n,$t===0||nt&&$t===X[0][1]?Et-$t:Et+st-S($t+st,pt)),at=[w,J(F,D,C+N),O],j=[V,J(P,D,L+N),H],ht=[w,J(F,$,C+N),O],rt=[V,J(P,$,L+N),H],ut=pr(z,"#ffffff",.05+.07*(da((C+N)*.9+$*7,$*3)-.5));ga(f,u,ut,at,ht,j),ga(f,u,ut,j,ht,rt),D=$}}let M=new Ht(Bl(o,c),new pn({map:y,side:Ee}));M.geometry.setAttribute("uv",new Dt(l,2)),M.geometry.setAttribute("normal",new Dt(h,3)),M.userData.painter=d,Re.add(M),pa.add(new Ht(Bl(f,u),gi));for(let[_,I,R,C,L]of r){let N=[];for(let w=0;w<R;w++){let O=-Jt+.3+ge()*(2*Jt-.6),[V,H]=w%2?[O,Jt]:[Jt,O],F=i(V,H)-_-ge()*(I-_),P=C*(.5+ge());F-P>-n&&F+P<i(V,H)-.1&&N.push({at:[V,F,H],turn:ge()*3,size:w%2?[P*1.5,P*.8,.03]:[.03,P*.8,P*1.5],tint:new It(L[w%L.length])})}N.forEach(w=>{w.turn=0}),pa.add(An(new Nn(1,1),new pn({flatShading:!1}),N))}let E=[],T=[],v=(_,I)=>{for(let R=0;R<110;R++)I.push(..._(-Jt+R*p),..._(-Jt+(R+1)*p))};v(_=>[_,i(_,Jt)+.01,Jt+.01],E),v(_=>[Jt+.01,i(Jt,_)+.01,_],E),v(_=>[_,i(_,-Jt),-Jt],T),v(_=>[-Jt,i(-Jt,_),_],T),v(_=>[_,-n,Jt],E),v(_=>[Jt,-n,_],E);for(let[_,I]of[[-Jt,Jt],[Jt,Jt],[Jt,-Jt]])E.push(_,i(_,I),I,_,-n,I);for(let[_,I]of[[E,pa],[T,Re]]){let R=new ae;R.setAttribute("position",new Dt(_,3)),I.add(new Mn(R,Td))}return M}var De=()=>0,$x=new Ne({color:"#2f4038",transparent:!0,opacity:.2,depthWrite:!1}),_n=(i,t,e)=>{if(mr)return mr.shadow(i,t,e);if(!e.w)return;let n=6,s=[],r=.26*e.tall,a=-.45*e.tall,o=Math.cos(e.turn||0),c=Math.sin(e.turn||0),l=(u,g,p)=>{let x=i+u*e.w*o+g*e.d*c+r*p,m=t-u*e.w*c+g*e.d*o+a*p;return[x,De(x,m)+.045,m]};for(let u=0;u<n;u++)for(let[g,p]of[[[.5,-.5],[.5,.5]],[[-.5,-.5],[.5,-.5]]]){let x=l(...g,u/n),m=l(...p,u/n),d=l(...g,(u+1)/n),y=l(...p,(u+1)/n);s.push(...x,...d,...m,...m,...d,...y)}let h=new ae;h.setAttribute("position",new Dt(s,3));let f=new Ht(h,$x.clone());f.material.side=Ee,Re.add(f)},_r=(i,t=.8,e=1.13)=>{let n=i.attributes.position,s=i.attributes.color;i.computeBoundingBox();let{min:r,max:a}=i.boundingBox;for(let o=0;o<n.count;o++){let c=t+(e-t)*((n.getY(o)-r.y)/(a.y-r.y));s.setXYZ(o,Math.min(1,s.getX(o)*c),Math.min(1,s.getY(o)*c),Math.min(1,s.getZ(o)*c))}return i},Fn=(i,t,e,n=[1,1,1])=>K(new Nn(i,3),t,{at:e,size:n}),Th=new Map,gr=(i,t)=>(Th.has(i)||Th.set(i,t()),Th.get(i)),Kx=[[[0,0,0,1.2],[.85,-.25,.2,.82],[-.8,-.2,.3,.85],[.1,.7,-.15,.86],[.15,-.3,.85,.78],[-.45,.45,.4,.7],[.6,.4,.3,.66]],[[0,0,0,1.15],[.75,-.15,.45,.8],[-.85,-.3,.1,.8],[-.1,.8,0,.8],[-.2,-.35,.85,.75],[.5,.5,-.1,.72],[-.5,.35,.45,.64]],[[0,.05,0,1.18],[.9,-.3,0,.78],[-.75,-.1,.45,.82],[.2,.75,.05,.8],[.35,-.25,.8,.8],[-.4,.55,.1,.72]]],Qx=(i,t=0)=>gr("crown"+i+t,()=>_r(ce(Kx[t].map(([e,n,s,r])=>Fn(r,i,[e,n,s]))))),Gl=0,Di=(i,t,e,n="#8b9f7a")=>{let s=De(i,t),r=new Ft;he(r,K(Gt(.11*e,.17*e,1.8*e),"#7a6250",{at:[i,s+.9*e,t]}),!1),Re.add(r),_a(Qx(n,Gl++%3).clone().scale(e,e,e),[i,s+2.5*e,t]),_n(i,t,{r:1.25*e,tall:2.6*e})},Rd=(i,t,e,n="#587363")=>{let s=De(i,t),r=new Ft;he(r,K(Gt(.07*e,.13*e,1.4*e),"#7a5f4c",{at:[i,s+.7*e,t]}),!1),Re.add(r),_a(gr("spruce"+n,()=>_r(ce([[1.35,1,1.3],[2.05,.84,1.2],[2.7,.66,1.1],[3.3,.48,1],[3.85,.3,.9]].map(([a,o,c],l)=>K(new $n(o,c,11,1),n,{at:[0,a,0],turn:[0,l*.5,0]}))),.78,1.2)).clone().scale(e,e,e),[i,s,t]),_n(i,t,{r:.85*e,tall:3.4*e})},Cd=(i,t,e)=>{let n=De(i,t),s=Gl++%2,r=new Ft,a=s?1:-1;he(r,K(Gt(.1*e,.15*e,2.1*e),"#7f6a58",{at:[i,n+1.05*e,t]}),!1),he(r,K(Gt(.07*e,.1*e,2.1*e),"#bd7c55",{at:[i,n+3.1*e,t]}),!1),he(r,K(Gt(.035*e,.05*e,.8*e),"#bd7c55",{at:[i+.3*e*a,n+3.1*e,t],turn:[0,0,-.95*a]}),!1),Re.add(r),_a(gr("pine"+s,()=>_r(ce([[0,4.35,0,.8],[.6*a,3.95,.25,.62],[-.55*a,4.05,.2,.6],[.1,4.8,-.1,.56],[.62*a,3.4,.05,.38]].map(([o,c,l,h])=>Fn(h,"#66836a",[o,c,l],[1.1,.62,1.1]))),.76,1.16)).clone().scale(e,e,e),[i,n,t]),_n(i,t,{r:.8*e,tall:4.2*e})},Id=(i,t,e)=>{let n=De(i,t),s=new Ft;s.position.set(i,n,t),s.rotation.y=Gl++*1.3,s.scale.setScalar(e),Re.add(s);let r=gr("willow",()=>ce([K(Gt(.19,.27,1.15,9),"#8a7864",{at:[0,.56,0],turn:[0,0,.05]}),K(new Nn(.33,2),"#7f6d5b",{at:[-.03,1.2,0],size:[1,.75,1]})])),a=gr("twigs",()=>_r(ce([Fn(.62,"#a3b584",[0,1.95,0],[1,.92,1]),Fn(.42,"#a3b584",[.4,1.8,.15]),Fn(.42,"#a3b584",[-.35,1.82,-.2]),Fn(.4,"#a3b584",[-.1,1.8,.42]),Fn(.36,"#a3b584",[.2,2.3,-.1]),Fn(.34,"#a3b584",[-.25,2.28,.15])]),.8,1.1));for(let[o,c]of[[r,Ls],[r,kl],[a,Ls],[a,Ed]])s.add(new Ht(o,c));_n(i,t,{r:.75*e,tall:1.9*e})},Eh=(i,t,e,n="#7f9868")=>{_a(gr("bush"+n,()=>_r(ce([Fn(.8,n,[0,0,0]),Fn(.55,n,[.55,-.12,.1]),Fn(.52,n,[-.45,-.1,.3]),Fn(.5,n,[.05,.3,-.3])]),.82,1.12)).clone().scale(e,e*.95,e),[i,De(i,t)+e*.55,t]),_n(i,t,{r:e*.9,tall:e*.9})},is=(i,t,e,n,s,r,a,o,c=0,{timber:l=!1,chimney:h=!1,stone:f="#b3aa9b",corner:u=null,plain:g=!1}={})=>{let p=new Ft;p.position.set(i,De(i,t),t),p.rotation.y=c,Re.add(p),he(p,K(Rt(e,s+.6,n),a,{at:[0,s/2-.3,0]})),f&&he(p,K(Rt(e+.05,.6+s*.13,n+.05),f,{at:[0,s*.065-.3,0]}),!1);let x=e*.56,m=n*.54,d=s+r,y=[],S=[],M=(R,C,L,N)=>{ga(y,S,o,R,C,L),ga(y,S,o,R,L,N)},E=s-r*.06/.56;M([-x,E,-m],[-x,E,m],[0,d,m],[0,d,-m]),M([x,E,m],[x,E,-m],[0,d,-m],[0,d,m]),he(p,Bl(y,S));let T=[],v=[];for(let R of[1,-1])ga(T,v,a,[-e/2,s,n/2*R],[e/2,s,n/2*R],[0,d-.04,n/2*R]);p.add(new Ht(Bl(T,v),gi));let _=[];for(let R of[1,-1])_.push(-x,E-.02,m*R,0,d,m*R,x,E-.02,m*R,0,d,m*R);if(!g)for(let R of[1,-1])for(let C=1;C<8;C++)_.push(x*R*(1-C/8),E+(d-E)*C/8+.012,-m,x*R*(1-C/8),E+(d-E)*C/8+.012,m);let I=new ae;if(I.setAttribute("position",new Dt(_,3)),p.add(new Mn(I,Zx)),g||he(p,K(Rt(.1,.07,m*2),"#"+new It(o).multiplyScalar(.8).getHexString(),{at:[0,d+.01,0]}),!1),h&&(he(p,K(Rt(.26,.75,.26),"#a8695a",{at:[x*.38,s+r*.72+.1,-n*.2]})),he(p,K(Rt(.34,.07,.34),"#8b8a86",{at:[x*.38,s+r*.72+.5,-n*.2]}),!1)),u)for(let[R,C]of[[1,1],[-1,1],[1,-1]])he(p,K(Rt(.2,s,.2),u,{at:[R*(e/2-.08),s/2,C*(n/2-.08)]}),!1);if(l){let R="#6e4a38",C=[],L=(w,O,V,H,F)=>{let P=Math.hypot(V-w,H-O),D=(w+V)/2,X=(O+H)/2,nt=Math.atan2(H-O,V-w);C.push(K(Rt(P,.085,.05),R,F?{at:[e/2+.01,X,-D],turn:[0,Math.PI/2,nt,"YXZ"].slice(0,3)}:{at:[D,X,n/2+.01],turn:[0,0,nt]}))};for(let[w,O]of[[e,!1],[n,!0]]){let V=w/2-.04,H=s*.16,F=s*.58,P=Math.max(2,Math.round(w/.75));for(let D of[H,F,s-.04])L(-V,D,V,D,O);for(let D=0;D<=P;D++)L(-V+2*V*D/P,H,-V+2*V*D/P,s,O);L(-V,s,-V+2*V/P,H,O),L(V,s,V-2*V/P,H,O)}let N=e/2;L(0,s,0,d-.08,!1);for(let w of[.36,.68])L(-N*(1-w),s+r*w,N*(1-w),s+r*w,!1);L(-N*.55,s,-N*.14,s+r*.68,!1),L(N*.55,s,N*.14,s+r*.68,!1),p.add(new Ht(ce(C),gi))}return _n(i,t,{w:e*1.08,d:n*1.05,turn:c,tall:s+r*.6}),p},ei=(i,t,e,n="#6d7f82",s=0)=>{for(let[r,a,o,c]of e){let l=a-c/2<.2,h=(f,u,g,p,x=0,m=0)=>i.add(new Ht(K(Rt(f,u,.04),p,s?{at:[s/2+g,a+m,-(r+x)],turn:[0,Math.PI/2,0]}:{at:[r+x,a+m,t/2+g]}),gi));h(o+.12,c+(l?.06:.12),.03,"#fbf8ef"),h(o,c,.045,l?"#6b7f6e":n),l?o>.9&&h(.03,c,.055,"#4e6154"):(h(.035,c,.055,"#fbf8ef"),c>.45&&h(o,.035,.055,"#fbf8ef",0,c*.16),h(o+.2,.06,.07,"#cfc8ba",0,-c/2-.07))}},mi=(i,t,e,n,s,r,a,o,c)=>{let l=[];for(let h=t;h<=e+1e-6;h+=n)for(let f=s;f<=r+1e-6;f+=a){let u=h+(ge()-.5)*.08,g=f+(ge()-.5)*.08;l.push({at:[u,De(u,g)+.02,g],turn:c??ge()*6.3,size:o*(.88+ge()*.24)})}Re.add(An(i,ma,l))},ns=(i,t,e,n,s,r,a=0,o=[],c=!1)=>{let l=ts(n,s,Ls,{phase:a,outline:kl,things:o});if(l.root.scale.setScalar(1.95/1.78),c){let h=new Ht(new Xi(.42,20),new Ne({color:"#24332e",transparent:!0,opacity:.2,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.03,l.group.add(h)}else _n(i,t,{r:.24,tall:1.5});l.group.position.set(i,De(i,t)+.02,t),l.group.rotation.y=e,Re.add(l.group),l[r](a+2),Ps.push(h=>l[r](h+a+2))},Rh=(i,t)=>i.forEach(([e,n,s],r)=>{let a=Il(r%3===1?t.b:t.a,Ls,zl(.02));a.group.position.set(e,De(e,n),n),a.group.rotation.y=s,a.group.scale.setScalar(1.3),Re.add(a.group),_n(e,n,{r:.75,tall:1.2}),a.graze(r*4),Ps.push(o=>a.graze(o+r*4))}),pi=(i,t,e)=>i>t&&i<e,jx=(i,t,e)=>pr(i,t,Math.min(1,Math.max(0,e+(ge()-.5)*.45))),rn=(i,t,e,n,s=.5,r=.3)=>pr(i,t,Tl(s-r,s+r,da(e*.55,n*.55)*.65+da(e*2.1+9,n*2.1)*.35)),tv=new Ln({color:"#5a4a3a",transparent:!0,opacity:.7}),Ch=(i,t=.85,e=.75)=>{let n=[],s=[];for(let a=0;a<i.length-1;a++){let[o,c]=[i[a],i[a+1]],l=Math.max(1,Math.round(Math.hypot(c[0]-o[0],c[1]-o[1])/t));for(let h=0;h<=l;h++){let f=p=>[o[0]+(c[0]-o[0])*p/l,o[1]+(c[1]-o[1])*p/l],[u,g]=f(h);if(s.push(K(Gt(.03,.04,e,5),"#7a6250",{at:[u,De(u,g)+e/2,g]})),h<l){let[p,x]=f(h+1);for(let m of[.5,.75,.96])n.push(u,De(u,g)+m*e,g,p,De(p,x)+m*e,x)}}}let r=new ae;r.setAttribute("position",new Dt(n,3)),Re.add(new Ht(ce(s),gi),new Mn(r,tv))},xa=(i,t,e,n,s,r)=>{let a=new Ft;return a.position.set(i,De(i,t),t),a.rotation.y=e,a.scale.setScalar(n),he(a,ce(s)),Re.add(a),r&&_n(i,t,{...r,turn:e}),a},Pd=(i,t,e,n=1,s="#4d7a45")=>{let r=(a,o,c,l,h)=>[K(Gt(a,a,o,18),"#3a3f42",{at:[c,l,h],turn:[0,0,Math.PI/2]}),K(Gt(a*.56,a*.56,o+.03,12),"#b5483c",{at:[c,l,h],turn:[0,0,Math.PI/2]})];return xa(i,t,e,n,[K(Rt(.5,.42,1.05),s,{at:[0,.78,.55]}),K(Rt(.42,.08,1),"#5d8b54",{at:[0,1.02,.55]}),K(Rt(.44,.3,.04),"#33443f",{at:[0,.76,1.09]}),K(Rt(.72,.36,.7),s,{at:[0,.72,-.3]}),K(Rt(.74,.72,.72),"#b9d0d4",{at:[0,1.26,-.32]}),K(Rt(.86,.08,.86),"#e9ebe6",{at:[0,1.66,-.32]}),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([a,o])=>K(Rt(.05,.74,.05),"#33443f",{at:[.36*a,1.27,-.32+.35*o]})),K(Gt(.03,.03,.6,6),"#5a6063",{at:[.2,1.28,.32]}),...r(.52,.24,.52,.52,-.42),...r(.52,.24,-.52,.52,-.42),...r(.33,.2,.44,.33,.82),...r(.33,.2,-.44,.33,.82)],{w:1.1*n,d:2.1*n,tall:1.4*n})},Ld=(i,t,e)=>xa(i,t,e,1,[K(Gt(.42,.42,.72,18),"#d8c184",{at:[0,.41,0],turn:[0,0,Math.PI/2]}),K(Gt(.24,.24,.735,14),"#c7ac6b",{at:[0,.41,0],turn:[0,0,Math.PI/2]})],{w:.75,d:.8,tall:.7}),Nd=(i,t,e)=>xa(i,t,e,1,[...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([n,s])=>K(Gt(.04,.05,2.1,6),"#7a6250",{at:[.42*n,1.05,.42*s],turn:[-.08*s,0,.08*n]})),K(Rt(.86,.07,.86),"#8a6f58",{at:[0,2.05,0]}),K(Rt(.8,.5,.8),"#9a7d62",{at:[0,2.32,0]}),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([n,s])=>K(Rt(.06,.5,.06),"#7a6250",{at:[.37*n,2.8,.37*s]})),K(Rt(1.02,.07,1.06),"#5f6f66",{at:[0,3.08,0],turn:[.14,0,0]}),...[-.13,.13].map(n=>K(Gt(.025,.025,2.3,5),"#7a6250",{at:[n,1.02,.86],turn:[-.38,0,0]})),...[.35,.7,1.05,1.4,1.75].map(n=>K(Rt(.28,.035,.035),"#7a6250",{at:[0,n,1.26-n*.4]}))],{w:.9,d:.9,tall:2.6}),Dd=(i,t,e=1)=>{let n=xa(i,t,.6,e,[K(Gt(.06,.08,3.3,8),"#8a7460",{at:[0,1.65,0]}),K(Gt(.52,.36,.26,14),"#8d7355",{at:[0,3.4,0]}),K(Gt(.42,.42,.05,14),"#a78e6b",{at:[0,3.54,0]})],{r:.3,tall:3}),s=_r(ce([K(new dn(.2,14,10),"#fbfbf7",{at:[0,4.06,0],size:[.85,.8,1.35]}),K(new dn(.17,12,8),"#33393b",{at:[0,4.05,-.2],size:[.8,.5,1.25],turn:[.25,0,0]}),K(Gt(.045,.07,.4,8),"#fbfbf7",{at:[0,4.32,.27],turn:[.35,0,0]}),K(new dn(.085,10,8),"#fbfbf7",{at:[0,4.52,.35]}),K(new $n(.035,.36,7),"#d2573c",{at:[0,4.46,.58],turn:[1.8,0,0]}),...[-.07,.07].map(r=>K(Gt(.014,.014,.42,5),"#d2573c",{at:[r,3.74,0]}))]),.95,1.05);for(let r of[Ls,kl])n.add(new Ht(s,r))},Ih=(i,t,e,n=0)=>{let s=is(i,t,1.7*e,2.7*e,1.5*e,1.15*e,"#f3eee1","#77828a",n,{stone:"#b3aa9b"});return he(s,K(Rt(1.15*e,3.1*e,1.15*e),"#efe8d8",{at:[0,1.55*e,1.75*e]})),he(s,K(new $n(.88*e,2.5*e,4),"#6f7a82",{at:[0,4.35*e,1.75*e],turn:[0,Math.PI/4,0]})),he(s,K(new dn(.07*e,8,6),"#c9a54a",{at:[0,5.65*e,1.75*e]}),!1),he(s,ce([K(Rt(.03*e,.36*e,.03*e),"#c9a54a",{at:[0,5.85*e,1.75*e]}),K(Rt(.2*e,.03*e,.03*e),"#c9a54a",{at:[0,5.9*e,1.75*e]})]),!1),ei(s,4.65*e,[[0,.42*e,.42*e,.8*e],[0,2.45*e,.34*e,.5*e]]),ei(s,0,[-.75,0,.7].map(r=>[r*e,.95*e,.26*e,.75*e]),"#7f97a0",1.7*e),s.add(new Ht(K(Gt(.2*e,.2*e,.03,18),"#fdfcf7",{at:[.585*e,2.45*e,1.75*e],turn:[0,0,Math.PI/2]}),gi)),_n(i,t+1.75*e,{w:1.2*e,d:1.2*e,tall:4*e}),s},ev={stem:"#8aa065",leaf:"#748c62",petal:"#dcbd5c",seed:"#6b4f35"},Ph={stem:"#d2bd80",leaf:"#b9b066",ear:"#c79f4b"},Is=(i,t,e,n,s,r)=>i.tufts(t,e,n,s,r,["#7f9566","#c2cc9c"]),Ns={"east-brandenburg":{deep:2.6,h:(i,t)=>.12*Math.sin(i*.35)+.08*Math.cos(t*.4),soil:()=>[["#8d7657",.22],["#e6d8b6",1.15],["#dccba3",2],["#d0bd92",9]],ground:(i,t)=>t<-4.6?rn("#b3b48f","#a5ab84",i,t):pi(i,2.1,2.9)||pi(t,-4.6,-3.9)?rn("#e9ddc0","#dfd0ab",i,t):i<-2.6?"#cfbb8a":i<2.1?rn("#dfcea6","#d3c094",i,t,.55):"#a38c69",stones:[[.5,2.2,34,.09,["#b9ac93","#a89c88","#c7bda8"]]],paint(i){i.furrows(-7.9,-2.7,-3.8,8,.34,"#a8925f",.4),i.ruts([[-5.3,-3.8],[-5.3,8]],.62,.17,"#8f7a52",.55),i.furrows(-2.5,2.05,-3.8,8,.95,"#b39d70",.55,.16),i.furrows(3,8,-3.8,8,.8,"#7d674b",.5,.2),i.ruts([[2.5,-3.9],[2.5,8]],.46,.13,"#bfa97e",.8),i.ruts([[-8,-4.25],[8,-4.25]],.36,.12,"#bfa97e",.8),i.edge([[2.1,-3.9],[2.1,8]],"#a9ac80",.14),i.edge([[2.9,-3.9],[2.9,8]],"#a9ac80",.14),i.edge([[-2.6,-3.9],[-2.6,8]],"#a9ac80",.18),Is(i,-8,8,-8,-4.7,900)},put(){for(let[t,e,n]of[[-7,-7.1,.95],[-5.6,-6.2,1.05],[-4.2,-7.2,.95],[-2.7,-6.4,1],[-1.2,-7.2,1],[.3,-6.3,.9],[-6.9,-5.4,.8],[-3.7,-5.4,.85]])Cd(t,e,n);for(let t=0;t<7;t++)t!==5&&Di(-7.2+t*2.35,-4.85,.46,"#8fa678"),t<4&&Di(-6.1+t*2.35,-3.68,.44,"#9bb083");ei(is(3.1,-6.5,2.2,2.6,1.35,1.25,"#bdb3a2","#b5715a",0,{stone:null,corner:"#b5715a"}),2.6,[[0,.62,.95,1.2]]),mi(gn(Ph),-7.7,-2.8,.34,-3.6,7.8,.36,1.1),mi(Ni({leaf:"#93a56c",leaf2:"#a5b37c"}),-2,1.8,.95,-3.4,7.6,.75,1.1),mi(Dl(ev),3.5,7.6,.8,-3.5,7.6,.7,1.15,-.75);let i=new Ft;i.position.set(5.6,De(5.6,-6.3),-6.3),Re.add(i),_n(5.6,-6.3,{r:.24,tall:5}),he(i,K(Gt(.09,.2,7.6,14),"#eef0ec",{at:[0,3.8,0]}),!1),he(i,K(Rt(.34,.34,.8),"#eef0ec",{at:[0,7.7,.2]}));for(let t of[.4,2.49,4.59])i.add(new Ht(K(new $n(.17,3.1,4),"#e3e7e2",{at:[-1.55*Math.sin(t),7.7+1.55*Math.cos(t),.66],turn:[0,0,t],size:[1,1,.3]}),gi));ns(.2,4.6,.6,"farm",0,"talk",0,[],!0),ns(1.3,5.2,-1.6,"research",0,"listen",1,[],!0)}},havelland:{deep:2.6,sink:.32,h:(i,t)=>pi(i,-2.7,-1.5)||pi(t,2.2,3.4)?-.28:.04*Math.sin(i+t),soil:(i,t)=>pi(i,-2.7,-1.5)||pi(t,2.2,3.4)?[[ss,.5],["#33312e",1.23],["#5c564a",1.53],["#b3b29d",9]]:[["#5a4a35",.16],["#46362b",.75],["#33312e",1.55],["#5c564a",1.85],["#b3b29d",9]],ground:(i,t)=>pi(i,-2.7,-1.5)||pi(t,2.2,3.4)?ss:t>3.4?rn("#95aa7e","#839c84",i,t):i<-2.7?rn("#a0b386","#93a87c",i,t):rn("#adbd8f","#a2b485",i,t),stones:[],paint(i){for(let t=0;t<9;t+=2)i.band(-1.4+t*1.05,-1.4+(t+1)*1.05,-8,2.1,"#c3cf9f",.38);i.furrows(-1.3,8,-8,2.1,1.05,"#93a878",.35,.05),Is(i,-1.3,8,-8,2.1,900),Is(i,-8,-2.8,-8,2.1,700),Is(i,-8,8,3.5,8,700);for(let[t,e,n,s]of[[-2.7,-8,-2.7,2.2],[-1.5,-8,-1.5,2.2],[-2.7,3.4,-2.7,8],[-1.5,3.4,-1.5,8],[-8,2.2,-2.7,2.2],[-1.5,2.2,8,2.2],[-8,3.4,-2.7,3.4],[-1.5,3.4,8,3.4]])i.edge([[t,e],[n,s]],"#6d7a58",.2,.6);i.ripples(-2.6,-1.6,-8,8,70,!0),i.ripples(-8,8,2.3,3.3,110,!1)},put(){let i=gn({stem:"#8a9a62",leaf:"#7f9862",ear:"#9c7f52"}),t=[];for(let n=-7.8;n<7.8;n+=.16)for(let[s,r]of[[-2.85,n],[-1.35,n],[n,2.05],[n,3.55]]){let a=s+(ge()-.5)*.2,o=r+(ge()-.5)*.2;ge()<.62&&De(a,o)>-.1&&t.push({at:[a,0,o],turn:ge()*6,size:1+ge()*.7})}Re.add(An(i,ma,t));let e=[];for(let n=0;n<420;n++){let s=-7.8+ge()*15.6,r=3.8+ge()*4;De(s,r)>-.1&&e.push({at:[s,0,r],turn:ge()*6,size:.8+ge()*.7})}Re.add(An(i,ma,e)),Rh([[1.4,-1,2.4],[3.6,.6,.5],[5.6,-2.2,-2.2],[.4,-4.4,1.2],[4,-5.2,3]],{a:["#f4f2ea","#d9b9a8","#4f4a44","#3a3e40"],b:["#3f4446","#cbb0a2","#5b605a","#f1efe7"]});for(let[n,s,r]of[[-3.25,-6.4,1.05],[-3.25,-4.3,1.1],[-3.25,-2.2,1],[-3.25,-.1,1.08],[-5.2,1.6,1]])Id(n,s,r);for(let[n,s,r]of[[-6.6,-6.4,1.05],[-5.9,-3.6,.9],[6.9,-7.1,.8]])Di(n,s,r,"#9aab86");Dd(-5.7,-.9,.95),Ch([[-1.05,1.75],[7.7,1.75],[7.7,-7.7]]),xa(-2.1,-3.2,0,1,[K(Rt(1.75,.08,.62),"#a58a6c",{at:[0,.4,0]}),...[-.29,.29].flatMap(n=>[K(Rt(1.75,.05,.05),"#8a7056",{at:[0,.88,n]}),...[-.75,0,.75].map(s=>K(Rt(.06,.5,.06),"#8a7056",{at:[s,.66,n]}))])]),ns(6.6,.6,-2.2,"association",0,"listen",0,["binoculars"])}},"north-hessian-loess":{deep:2.6,h:(i,t)=>.5*Math.sin(i*.24+.6)+.35*Math.cos(t*.28),soil:()=>[["#5d4938",.6],["#a98655",.95],["#d6b273",2],["#cda665",9]],ground:(i,t)=>t<-3.8?i>1?rn("#ddd0ba","#d3c4aa",i,t):rn("#a9b696","#9bab86",i,t):[-5.4,-2.6,.2,3,5.6].some(e=>Math.abs(i-e)<.2)?rn("#b9c19d","#a9b48b",i,t):rn("#775e49","#6b5341",i,t),stones:[],paint(i){i.furrows(-7.9,-5.65,-3.7,8,.375,"#503c2e",.5,.12),i.furrows(-5.15,-2.85,-3.7,8,.34,"#55402f",.4),i.furrows(-2.35,0,-3.7,8,.42,"#503c2e",.5,.12),i.furrows(.45,2.8,-3.7,8,.55,"#503c2e",.5,.14),i.furrows(3.25,5.4,-3.7,8,.375,"#503c2e",.5,.12),Is(i,-8,1,-8,-3.9,700),i.pavers(1.1,8,-8,-3.9,"#b9a88c")},put(){let i=ce([Ni({leaf:"#8fb0a0",leaf2:"#a9c2b0"}),K(new dn(.1,10,8),"#b9cfb4",{at:[0,.1,0]})]);mi(i,-7.5,-5.9,.75,-3.4,7.6,.72,1.35),mi(gn(Ph),-5,-2.9,.34,-3.5,7.8,.36,1.1),mi(Ni({leaf:"#7f9f55",leaf2:"#8fae62"}),-2.2,-.1,.42,-3.5,7.7,.42,1.2),mi(Nl({stem:"#8f9e5c",leaf:"#6f9450",ear:"#7d9a55"}),.6,2.7,.55,-3.4,7.7,.6,1.05),mi(Ni({leaf:"#a34f5c",leaf2:"#7c9a5c"}),3.5,5.3,.75,-3.4,7.6,.6,1.2),mi(gn({stem:"#a9b56c",leaf:"#9cad62",ear:"#b3b872"}),6,7.7,.34,-3.5,7.8,.36,.95);let t=is(5.5,-6.1,3.6,3.2,1.75,1.5,"#f1ebdd","#b2705a",0,{timber:!0});ei(t,3.3,[[0,.78,1.2,1.5]]);let e=is(2.2,-6.3,2.1,2.5,1.9,1.35,"#f6f1e4","#a9654f",0,{timber:!0,chimney:!0});ei(e,2.6,[[-.52,1.4,.34,.46],[.52,1.4,.34,.46],[-.02,.55,.42,.95]]),ei(e,0,[[-.62,1.4,.34,.46],[.62,1.4,.34,.46]],"#6d7f82",2.2),Pd(3.9,-4.15,1.9,.72),Ih(-3.6,-6.5,.82,0);for(let[n,s,r]of[[-7,-7,1.05],[-5.5,-6.9,.85],[-1.5,-7.1,1],[-.3,-6,.75],[-6.6,-4.9,.72]])Di(n,s,r,"#8aa07a");ns(-5.4,4.6,2,"farm",1,"crouch"),ns(.2,5.4,-.6,"farm",0,"point",2)}},"hessian-low-mountain":{deep:2.4,h:(i,t)=>4.4*Tl(9,-15,i+t)+.35*Math.sin(i*.55-t*.3)+.2*Math.cos(t*.7),soil:()=>[["#6d5a44",.28],["#a89272",.75],["#8e908a",1.7],["#7c807c",2.7],["#8a8d88",9]],ground:(i,t)=>i+t<-9?rn("#8b9c78","#7d8f6e",i,t):pi(i,3.4,7.2)&&pi(t,-6.6,-2.2)?["#d3bf8e","#97855f","#b3b98a"][Math.floor((i-3.4)/1.27)%3]:i<0?rn("#a6b888","#95aa77",i,t):t>1?rn("#b4c190","#a4b481",i,t):rn("#a0b382","#adbb8d",i,t),stones:[[.9,2.3,46,.17,["#a3a49d","#7f837e","#989a93"]]],paint(i){i.furrows(3.45,4.65,-6.6,-2.2,.2,"#a58f5f",.45),i.furrows(4.7,5.9,-6.6,-2.2,.2,"#6f5f43",.5,.08),i.furrows(5.95,7.15,-6.6,-2.2,.2,"#8f9a68",.5),Is(i,-8,8,-8,8,2600),i.line([[2.4,-2.9],[1.3,-.4],[1.1,.9],[2.4,2.2],[3.4,5],[3.2,8]],.3,"#d6caa9",.85),i.line([[2.4,-2.9],[1.3,-.4],[1.1,.9],[2.4,2.2],[3.4,5],[3.2,8]],.08,"#a6b585",.7),i.line([[-6.5,.8],[-4,2.6],[-2.2,5.8],[-3,8]],.1,"#c3bd93",.7)},put(){let i=[];for(let e=0;e<400&&i.length<13;e++){let n=-7.6+ge()*7,s=-7.6+ge()*7;n+s<-8.8&&i.every(([r,a])=>Math.hypot(r-n,a-s)>1.25)&&i.push([n,s])}for(let[e,[n,s]]of i.entries())Math.hypot(n+3.7,s+3.9)>1.2&&(e%4?Rd(n,s,.75+ge()*.3):Di(n,s,.8,"#84996f"));for(let e=-3.5;e<7.6;e+=.62)Eh(.1+.25*Math.sin(e*1.7),e,.42+ge()*.2,["#7f9868","#8da274","#748c62"][Math.floor(ge()*3)]);for(let e=.8;e<7.6;e+=.62)Eh(e,.5+.2*Math.sin(e*2),.4+ge()*.2,["#7f9868","#8da274","#748c62"][Math.floor(ge()*3)]);Rh([[-3,3.4,2.2],[-5.4,5,.6],[-2,6.4,-2],[-5.6,1.4,1.5],[3.2,4,-.8],[5.6,5.6,2.6],[5,2.4,1]],{a:["#8c5a45","#cdb09f","#4f4640","#84523e"],b:["#9a6750","#cdb09f","#4f4640","#93604a"]});let t=is(1.9,-4.6,2,3,1.5,1.25,"#f3eee0","#7f878d",0,{timber:!0,chimney:!0});ei(t,3.1,[[0,.62,.6,1.1],[-.62,1.05,.3,.4],[.62,1.05,.3,.4]]),ei(t,0,[[-.7,1.05,.34,.42],[.7,1.05,.34,.42]],"#6d7f82",2.1),Nd(-3.7,-3.9,.7),Ch([[.7,7.75],[7.75,7.75],[7.75,1.1]]);for(let[e,n,s]of[[4,-5.4,.3],[4.05,-3.2,1.2],[6.5,3.9,.5]])Ld(e,n,s);Di(7,-.8,.9),Di(2.2,-1.6,.8,"#98aa82"),ns(-.9,4.9,-1.4,"farm",1,"listen")}},rheingau:{deep:2,h(i,t){if(t>5)return-.35;let e=(5-t)/1.75,n=Math.floor(e),s=e-n;return Math.min(7,.15+(n+Tl(0,.16,s))*.74+s*.12)+.12*Math.sin(i*.5)},soil:(i,t)=>t>5?[["#8fb6bb",.75],["#b9b49c",1.1],["#7a7f86",9]]:[["#9a8566",.3],["#9aa0a3",1],["#858b91",2.2],["#767c84",3.6],["#6b7179",9]],ground(i,t){if(t>5)return"#8fb6bb";let e=(5-t)/1.75;return e-Math.floor(e)<.17&&e>.9?"#bdb39f":e>6.6?rn("#8f9f7c","#829470",i,t):e<1?rn("#dccfb6","#cfc4a4",i,t):rn("#b9ab85","#a9b080",i,t)},stones:[[.5,5,80,.2,["#aab0b2","#7a8087","#949a9e"]]],paint(i){i.ripples(-8,8,5.1,8,260,!1),i.wall(-8,8,4.7,5),i.edge([[-8,4.62],[8,4.62]],"#a3ac80",.2,.7),i.line([[-8,3.55],[8,3.55]],.42,"#b9b6ad",.95),i.dashes([[-8,3.55],[8,3.55]],.04,"#fbfaf4");for(let t=1;t<7;t++){let e=5-t*1.75;i.wall(-8,8,e-.3,e);for(let n of[.36,.6,.86])i.line([[-8,e-n*1.75],[8,e-n*1.75]],.16,"#8f7f5e",.4)}i.steps(2.6,.5,-6.4,3.2,"#cfc8b8"),Is(i,-8,8,-8,-6.6,500)},put(){let i=ce([K(Gt(.03,.04,.6,5),"#6b5844",{at:[0,.3,0]}),K(Gt(.018,.018,1.15,4),"#a8a393",{at:[.2,.57,0]}),...[[0,.68,0,.23],[.2,.86,.03,.2],[-.17,.84,-.03,.2],[.03,1.04,0,.17],[-.2,.62,.03,.15],[.24,.62,-.02,.14]].map(([a,o,c,l],h)=>K(new Nn(l,1),["#7f9c58","#8ba765","#75924f"][h%3],{at:[a,o,c],size:[1.2,1.05,.5]}))]),t=[];for(let a=1;a<6.5;a++)for(let o of[.36,.6,.86]){let c=5-(a+o)*1.75;if(!((5-c)/1.75>6.5))for(let l=-7.7;l<7.8;l+=.5)Math.abs(l-2.6)<.45||t.push({at:[l,De(l,c),c],turn:0,size:1.12})}Re.add(An(i,ma,t));for(let a=-7.3;a<7.8;a+=1.35)Math.abs(a-5.4)>1.5&&Di(a,-7.3+(ge()-.5)*.5,.75+ge()*.2,["#7f9571","#8b9f7a"][Math.floor(ge()*2)]);let e=is(-5.3,4.25,2.2,1.3,1.45,1.1,"#f6f1e4","#69737c",0,{timber:!0,chimney:!0});ei(e,1.4,[[-.66,1.08,.3,.4],[.66,1.08,.3,.4],[0,.48,.42,.84]]),Ih(-2.6,3.2,.52,0),ei(is(-.7,4.3,1.4,1.1,1.15,.85,"#eadfc8","#69737c"),1.1,[[0,.5,.42,.85],[-.45,.72,.22,.34],[.45,.72,.22,.34]]);let n=De(5.4,-7),s=new Ft;s.position.set(5.4,n,-7),Re.add(s),_n(5.4,-7,{r:.8,tall:2.6}),he(s,K(Gt(.72,.8,3,20),"#c4b8a2",{at:[0,1.5,0]})),he(s,K(Gt(.82,.82,.22,20),"#b5a992",{at:[0,2.95,0]}),!1);for(let a=0;a<8;a++)he(s,K(Rt(.3,.32,.18),"#c4b8a2",{at:[.74*Math.sin(a*.785),3.2,.74*Math.cos(a*.785)],turn:[0,a*.785,0]}));for(let[a,o]of[[.5,1.9],[1.1,1]])he(s,K(Rt(.12,.36,.06),"#59605f",{at:[.77*Math.sin(a),o,.77*Math.cos(a)],turn:[0,a,0]}),!1);for(let[a,o]of[[-1.15,1.25],[-1.75,.85],[1.15,1],[1.7,.6]])he(s,K(Rt(.62,o,.3),"#b9ad97",{at:[a,o/2,.1]}));let r=new Ft;r.position.set(2.6,-.35,6.6),Re.add(r),_n(2.6,6.6,{w:4.2,d:1,tall:.5}),he(r,K(Rt(4.2,.36,.95),"#4f5f62",{at:[0,.18,0]})),he(r,K(Rt(4.1,.06,.85),"#8d9a9a",{at:[0,.38,0]}),!1);for(let a of[-.55,.3,1.15])he(r,K(Rt(.78,.2,.68),"#c9b892",{at:[a,.46,0]}));he(r,K(Rt(.62,.42,.72),"#f1ede2",{at:[-1.6,.58,0]})),he(r,K(Rt(.42,.26,.56),"#f8f5ec",{at:[-1.58,.92,0]})),he(r,K(Rt(.44,.13,.58),"#7f97a0",{at:[-1.57,.95,0]}),!1),he(r,K(Gt(.018,.018,.75,5),"#5b6664",{at:[-2,.72,0]}),!1);for(let[a,o]of[[1.04,"#2b2b2b"],[.96,"#b5342c"],[.88,"#e2b23c"]])he(r,K(Rt(.36,.08,.02),o,{at:[-2.19,a,0]}),!1);ns(2.6,1,.4,"farm",1,"point",1)}}};function xr(i){let t=Ns[i],e=new Ft;Re=e,pa=new Ft,ge=As(7),Ps=[],Gl=0,De=t.h;let n=Jx(t),s=n.userData.painter;return mr=s,t.put(),mr=null,s.done(),{R:t,top:e,ground:n,sides:pa,h:De,move:Ps}}function On(i,t,e=null){let n=new Ft;return Re=n,Ps=[],mr=e,De=i,t(),mr=null,{g:n,move:Ps}}var et={cast:_n,spruce:Rd,pine:Cd,willow:Id,fence:Ch,tractor:Pd,bale:Ld,hide:Nd,stork:Dd,church:Ih,tree:Di,bush:Eh,house:is,open:ei,rows:mi,cattle:Rh,person:ns,solid:he,round:_a,toon:Ls,leafy:ma,thin:kl,hull:zl,speck:jx,STRAW:Ph,random:()=>ge(),add:(i,t)=>(Re.add(i),t&&Ps.push(t),i)};var vr={"east-brandenburg":{name:"Julia Gunnoltz",glasses:"#8e3040",look:{hair:"long",slim:!0,coat:!1,open:!0},tones:["#ecc7ad","#7fa9a4","#46525f","#3f444a","#6e3b2c","#f6f3ec"]},havelland:{name:"Sebastian Rogga",glasses:"#2c2a2a",look:{hair:"full",beard:!0},tones:["#e3b99d","#e2e6e6","#4b5560","#5a4636","#6a4f3b","#e2e6e6","#b98f72"]},"north-hessian-loess":{name:"Silke Fl\xF6rke",glasses:"#7d3a35",look:{hair:"shoulder",slim:!0,print:!0},tones:["#ecc3a9","#fbf6f4","#47566b","#4a4038","#96673c","#fbf6f4",null,"#dc6c98"]},"hessian-low-mountain":{name:"vacant",neutral:!0,look:{hair:"short"},tones:["#c3d0cb","#b3c3bd","#a6b8b1","#9aada6","#b3c3bd","#b3c3bd"]},rheingau:{name:"Kristina Heilemann",look:{hair:"bob",slim:!0,sleeves:"short"},tones:["#efcdb5","#d9544f","#4d5866","#4a4038","#d3b57e","#d9544f"]}};var Nh="havelland",Bn={px:99,x:322,y:330},ni=[{at:[312,312]},{at:[214,268],kind:"farm",n:0,from:0},{at:[206,356],kind:"association",n:1,from:0},{at:[404,374],kind:"policy",n:0,from:0},{at:[118,240],kind:"farm",n:1,from:1},{at:[112,320],kind:"trade",n:1,from:1},{at:[284,222],kind:"association",n:0,from:1},{at:[116,396],kind:"policy",n:1,from:2},{at:[164,446],kind:"research",n:1,from:2},{at:[446,438],kind:"farm",n:1,from:3},{at:[500,332],kind:"farm",n:0,from:3},{at:[578,394],kind:"trade",n:0,from:3},{at:[396,304],kind:"trade",n:1,from:3,late:1},{at:[558,326],kind:"association",n:0,from:10,late:2},{at:[546,440],kind:"policy",n:1,from:11,late:2},{at:[496,400],kind:"farm",n:0,from:9,late:3},{at:[450,290],kind:"association",n:1,from:12,late:3}],nv=[[1,2]],Fd=[[4,5],[5,7],[7,8],[6,12],[16,10],[15,14],[13,11],[2,3],[15,10]],iv=[{who:0,side:-1,talk:.5},{who:1,side:1,talk:1.7},{who:2,side:1,talk:1.7},{who:3,side:-1,talk:1.7}],Vl=As(11),rs={manager:84,other:63,researcher:71},sv={1:"#8fb9c0",2:"#93ab88",4:"#9dbcae",5:"#d6d3a4",7:"#cbb9a6",8:"#d8ccb0",11:"#bccb9a"},rv={"east-brandenburg":["#6f5b49","#d8c08d","#c9ad78","#b8a88c"],havelland:["#4a3a2e","#3a322c","#8d8069","#b3b29d"],"north-hessian-loess":["#5d4938","#a98655","#d6b273","#cda665"],"hessian-low-mountain":["#6d5a44","#a89272","#8e908a","#7c807c"],rheingau:["#7d6a50","#9aa0a3","#858b91","#767c84"]},Ud=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),as=(()=>{let i=[],t={},e=.6,n=null;for(let r of iv){let a=ni[r.who].at,o=[a[0]+r.side*(r.who?44:52),a[1]+5],c=n?Math.hypot(o[0]-n[0],(o[1]-n[1])*1.2)/140+.2:0;i.push({...r,at:o,from:n||o,start:e,arrive:e+c,leave:e+c+r.talk});let l=0;ni.forEach((h,f)=>{h.from===r.who&&!h.late&&r.who&&(t[f]=e+c+.5+.25*l++)}),e+=c+r.talk,n=o}ni.forEach((r,a)=>{r.late&&(t[a]=e-.9+(r.late-1)*.55+.04*a)});let s=Fd.map((r,a)=>e+.7+a*.1);return{stops:i,named:t,links:s,end:e,all:e+3}})(),Dh=(i,t)=>(i.onBeforeCompile=e=>{e.uniforms.uTint=t.tint,e.uniforms.uNatural=t.natural,e.fragmentShader=`uniform vec3 uTint;
uniform float uNatural;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(uTint, diffuseColor.rgb, uNatural);`)},i);function av(i,{up:t,deep:e,fine:n,trees:s,keep:r=[]}){let a=window.LANDS[i],o=Ud(a.cover),c=Ud(a.relief),l=-(a.nx-1)/2*a.step,h=-(a.nz-1)/2*a.step,f=(J,at,j)=>J[Math.min(a.nz-1,Math.max(0,j))*a.nx+Math.min(a.nx-1,Math.max(0,at))],u=Float32Array.from(c);for(let J=0;J<2;J++){let at=new Float32Array(u.length);for(let j=0;j<a.nz;j++)for(let ht=0;ht<a.nx;ht++){let rt=0;for(let ut=-1;ut<2;ut++)for(let Et=-1;Et<2;Et++)rt+=f(u,ht+Et,j+ut);at[j*a.nx+ht]=rt/9}u=at}let g=(J,at)=>{let j=(J-l)/a.step,ht=(at-h)/a.step,rt=Math.floor(j),ut=Math.floor(ht);return[rt,ut,j-rt,ht-ut]},p=(J,at,j)=>{let[ht,rt,ut,Et]=g(at,j);return(J(ht,rt)*(1-ut)+J(ht+1,rt)*ut)*(1-Et)+(J(ht,rt+1)*(1-ut)+J(ht+1,rt+1)*ut)*Et},x=(J,at)=>p((j,ht)=>f(u,j,ht),J,at)/255*(a.high-a.low)*t,m=Object.fromEntries(Object.entries(sv).map(([J,at])=>[J,new It(at)])),d=(J,at)=>m[f(o,J,at)]||m[5],y={tint:{value:new It("#356259")},natural:{value:1}},S=new Ft,M=Dh(new pn({vertexColors:!0,side:Ee}),y),E=yd(a.outline,{x0:l,z0:h,step:a.step,nx:a.nx,nz:a.nz},n),T=a.nx*n,v=a.nz*n,_=a.step/n,I=new Map,R=[],C=[],L=[],N=[],w=(J,at)=>{let j=at*T+J;if(!I.has(j)){let ht=l+J*_,rt=h+at*_;I.set(j,R.length/3),R.push(ht,x(ht,rt),rt),N.push((ht-l)/((a.nx-1)*a.step),1-(rt-h)/((a.nz-1)*a.step));for(let ut of["r","g","b"])C.push(p((Et,$t)=>d(Et,$t)[ut],ht,rt))}return I.get(j)};for(let J=0;J<v-1;J++)for(let at=0;at<T-1;at++)if(E(at,J)){let j=w(at,J),ht=w(at+1,J),rt=w(at,J+1),ut=w(at+1,J+1);L.push(j,rt,ht,ht,rt,ut)}let[O,V,H,F]=rv[i],P=J=>new Ln({color:Pl,transparent:!0,opacity:J}),D=ua(R,C,L);D.setAttribute("uv",new Dt(N,2));let X=M;if(a.picture){let J=new en(new Image);J.colorSpace=je,J.anisotropy=4,J.image.onload=()=>{J.needsUpdate=!0},J.image.src=a.picture,X=Dh(new Ne({map:J,side:Ee}),y)}S.add(new Ht(D,X),new Ht(_d(a.outline,[[O,e*.12],[V,e*.45],[H,e*.8],[F,9]],-e,x,.05,.3),Dh(new Ne({vertexColors:!0,side:Ee}),y)),new Mn(vd(a.outline,(J,at)=>x(J,at)+.012,.05),P(.85)),new Mn(xd(a.outline,-e,.05,.3),P(.4)));let nt=(J,at)=>E(Math.floor((J-l)/_),Math.floor((at-h)/_)),st=(J,at,j)=>[[0,0],[j,0],[-j,0],[0,j],[0,-j]].every(([ht,rt])=>nt(J+ht,at+rt)),z=[];for(let J=0;J<3e4&&z.length<s;J++){let at=Math.floor(Vl()*a.nx),j=Math.floor(Vl()*a.nz),ht=l+at*a.step,rt=h+j*a.step;f(o,at,j)===2&&st(ht,rt,.06)&&!r.some(([ut,Et])=>Math.abs(ut-ht)<.26&&rt-Et<.18&&rt-Et>-.62)&&z.push({at:[ht,x(ht,rt),rt],turn:Vl()*6,size:(.75+Vl()*.5)*78/Bn.px})}let $=An(ce([K(new $n(.045,.13,6),"#7b9880",{at:[0,.09,0]}),K(new $n(.032,.1,6),"#88a48c",{at:[0,.16,0]})]),new pn({vertexColors:!0}),z);return S.add($),{g:S,h:x,forest:$,natural:y.natural}}function Od(i,t,e){let n=new ze;n.add(new xs("#ffffff","#e4ded2",2));let s=new vs("#fffaf0",1.7);s.position.set(-6,8,2),n.add(s);let r=([_,I])=>[(_-Bn.x)/Bn.px,(I-Bn.y)/(Bn.px*ha)],a=av(Nh,{up:.003,deep:.95,fine:4,trees:650,keep:ni.map(_=>r(_.at))});n.add(a.g);let o=es(n),c=ni.map((_,I)=>o.person({who:I?null:vr[Nh],kind:_.kind,n:_.n,phase:I*1.7,color:I?Cs:Sd,turn:.3*Math.sin(I*2.4)})),l=o.person({kind:"research",n:0,color:"#ffffff",r:11});l.ring=!0;let h=ni.map((_,I)=>I?{w:o.wire(Cs),a:_.from,b:I}:null).filter(Boolean),f=nv.map(([_,I])=>({w:o.wire(Cs),a:_,b:I})),u=Fd.map(([_,I])=>({w:o.wire("#5f8d81"),a:_,b:I})),g=ni.map((_,I)=>h.concat(f,u).filter(R=>R.a===I||R.b===I).length),p=new It(Cs),x=new It(bd),m=new di({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});m.setClearColor(0,0),m.setPixelRatio(Math.min(2,devicePixelRatio*(i.clientWidth?i.getBoundingClientRect().width/i.clientWidth:1))),m.setSize(t,e,!1);let d=new Je(-1,1,1,-1,-100,200),y=Ll*Math.PI/180,S=new k,M=new k,E=new k,T=(_,I)=>Math.atan2(I[0]-_[0],(I[1]-_[1])/ha)*.72,v={HOME:Nh,BLOCK:Bn,PLAN:as,time:1,bubble:null,draw(_,{view:I,near:R,first:C,lift:L,talks:N}){let w=v.time+=_,{px:O,x:V,y:H}=I,F=1/O,P=de(.1,.95,R);d.left=-V/O,d.right=(t-V)/O,d.top=H/O,d.bottom=(H-e)/O,d.position.set(0,50*Math.sin(y),50*Math.cos(y)),d.lookAt(0,0,0),d.updateProjectionMatrix(),d.updateMatrixWorld(!0),a.natural.value=de(.02,.4,R),a.forest.scale.y=Math.max(.001,de(.25,.7,R)),a.forest.visible=R>.25,a.g.position.y=ye(L,0,de(0,.8,R));let D=(pt,kt,re=0)=>{let be=pt[0]*F,pe=pt[1]*F/ha;return kt.set(be,a.g.position.y+wd(a.h,be,pe,.12)+re*F,pe)},X=pt=>{let kt=ni[pt].at,re=[kt[0]-Bn.x,kt[1]-Bn.y];return pt<4?[ye(C[pt][0],re[0],P),ye(C[pt][1],re[1],P)]:re},nt=as.stops,st=nt.findIndex(pt=>N<pt.leave),z=nt[st<0?nt.length-1:st],$=sn((N-z.start)/Math.max(.01,z.arrive-z.start)),J=$<1&&z.arrive>z.start,at=de(0,1,$),j=[ye(z.from[0],z.at[0],at),ye(z.from[1],z.at[1],at)],ht=N>z.arrive&&N>.9&&(st>=0||!0);l.k=sn(N/.8),l.px=rs.researcher;let rt=Math.hypot(z.at[0]-z.from[0],z.at[1]-z.from[1]);l.turn=J?Math.atan2(z.at[0]-z.from[0],(z.at[1]-z.from[1])/ha):T(z.at,ni[z.who].at),l.act=(pt,kt)=>{J?(pt.walk(at*rt/(rs.researcher/1.78)+.36),pt.arm("L",[.14,-1,.2],[-.25,.2,1])):(pt.root.position.y=0,ht&&Math.sin(kt*1.9)>.2?Hl.ask(pt,kt):Hl.note(pt,kt))},D([j[0]-Bn.x,j[1]-Bn.y],M),l.k>0?l.draw(M,F,w):l.g.visible=!1,c.forEach((pt,kt)=>{let re=as.named[kt];pt.k=kt<4?1:sn((N-re-.35)/.7);let be=ht&&z.who===kt,pe=nt.some(we=>we.who===kt&&N>we.arrive+.4)||N>as.end+1;pt.px=ye(kt?kt<4?47:rs.other:68,kt?rs.other:rs.manager,P),pt.r=ye(kt?7.5:10,kt?11.5:14,P),pt.wide=ye(1,.78+.11*g[kt],de(.6,2.4,N-as.end)),kt&&(pt.know=pe?Math.min(1,(pt.know??0)+_*3+(_?0:1)):0,pt.base.material.color.copy(p).lerp(x,(kt<4?de(0,.6,N):1)*(1-pt.know)));let Tn=be?T(ni[kt].at,j):.3*Math.sin(kt*2.4);pt.turn+=(Tn-pt.turn)*Math.min(1,_*6+(_?0:1)),pt.act=be?(we,an)=>Math.sin(an*1.9)>.2?Hl.listen(we,an,pt.pose):Hl.speak(we,an,pt.pose):null,pt.draw(D(X(kt),S),F,w)});let ut=(pt,kt)=>{let re=X(pt.a),be=X(pt.b),pe=Math.hypot(be[0]-re[0],be[1]-re[1]);pt.w.draw(D(re,M,3),D(be,E,3),(5+pe*.1)/gd*F,ye(1.35,1.7,P)*F,kt)};h.forEach(pt=>ut(pt,pt.b<4?1:de(0,.55,N-as.named[pt.b]))),f.forEach(pt=>ut(pt,1)),u.forEach((pt,kt)=>ut(pt,de(0,.6,N-as.links[kt])));let Et=Math.sin(w*1.9)>.2;if(ht&&N<as.end+60&&R>.99){let pt=Et?j:ni[z.who].at,kt=Et?rs.researcher:z.who?rs.other:rs.manager;D([pt[0]-Bn.x,pt[1]-Bn.y],S);let re=v.screen(S);v.bubble={x:re[0],y:re[1]-kt*.95-8,side:Et?z.side:-z.side}}else v.bubble=null;m.render(n,d)},screen(_){let I=_.clone().project(d);return[(I.x+1)*t/2,(1-I.y)*e/2]}};return v}var Hl={note:(i,t)=>{Pe.clipboard(i,t),i.head(.3+.1*Math.sin(t*1.4),0)},ask:(i,t)=>{Pe.speak(i,t,"clipboard")},listen:(i,t,e)=>{(Pe[e]||Pe.relaxed)(i,t),i.head(.05+.07*Math.sin(t*2.6),0)},speak:(i,t,e)=>Pe.speak(i,t,e)};var Uh=1;var Bd="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ov=`varying vec2 vUv; uniform sampler2D map; uniform vec2 d;
void main() { gl_FragColor = texture2D(map, vUv) * 0.2042 + (texture2D(map, vUv + d) + texture2D(map, vUv - d)) * 0.1802 + (texture2D(map, vUv + 2.0 * d) + texture2D(map, vUv - 2.0 * d)) * 0.1238
  + (texture2D(map, vUv + 3.0 * d) + texture2D(map, vUv - 3.0 * d)) * 0.0663 + (texture2D(map, vUv + 4.0 * d) + texture2D(map, vUv - 4.0 * d)) * 0.0276; }`,lv=(i,t)=>`varying vec2 vUv; uniform sampler2D m0, m1, m2, m3, m4, m5, mask; uniform vec2 size; uniform vec4 spots[${i}]; uniform vec2 lands[${t}]; uniform float mist;
float tent(float s, float a, float b, float c) { return s <= b ? clamp((s - a) / (b - a), 0.0, 1.0) : clamp((c - s) / (c - b), 0.0, 1.0); }
void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * size; float s = lands[0].y, near = abs(p.x - lands[0].x);
  for (int i = 1; i < ${t}; i++) { float q = abs(p.x - lands[i].x); if (q < near) { near = q; s = lands[i].y; } }
  float open = 1.0; for (int i = 0; i < ${i}; i++) { float q = length((p - spots[i].xy) / vec2(1.0, 0.72)) / max(spots[i].z, 1.0); open *= 1.0 - spots[i].w * (1.0 - smoothstep(0.6, 1.2, q)); }
  s = min(s * open, 36.9);
  vec4 c = texture2D(m0, vUv) * (s < 1.6 ? 1.0 - s / 1.6 : 0.0) + texture2D(m1, vUv) * tent(s, 0.0, 1.6, 4.3) + texture2D(m2, vUv) * tent(s, 1.6, 4.3, 9.1) + texture2D(m3, vUv) * tent(s, 4.3, 9.1, 18.4) + texture2D(m4, vUv) * tent(s, 9.1, 18.4, 37.0) + texture2D(m5, vUv) * tent(s, 18.4, 37.0, 99.0);
  float a = mix(c.a, max(texture2D(mask, vUv).a, smoothstep(0.35, 0.95, c.a)), smoothstep(0.0, 3.0, s));
  gl_FragColor = vec4(mix(c.rgb / max(c.a, 0.001), vec3(1.0), mist * smoothstep(0.0, 16.0, s)), 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a);
}`;function zd(i,t,e,n,s,r){let a=(d,y,S={})=>new Be(Math.round(d),Math.round(y),{type:nn,minFilter:Ye,magFilter:Ye,depthBuffer:!1,...S}),o=a(t*n,e*n,{samples:4,depthBuffer:!0}),c=a(t*n,e*n,{samples:4}),l=[1,2,4,8,16].map(d=>({a:a(t/d,e/d),b:a(t/d,e/d),x:d/t,y:d/e})),h=new ze,f=new Je,u=new Ht(new Kn(2,2));u.frustumCulled=!1,h.add(u);let g=new Sn({vertexShader:Bd,fragmentShader:ov,uniforms:{map:{value:null},d:{value:new Yt}},depthTest:!1,depthWrite:!1}),p={m0:{value:o.texture},mask:{value:c.texture},size:{value:new Yt(t,e)},spots:{value:Array.from({length:s},()=>new le(0,0,1,0))},lands:{value:Array.from({length:r},()=>new Yt(-9999,0))},mist:{value:0}};l.forEach((d,y)=>{p[`m${y+1}`]={value:d.b.texture}});let x=new Sn({vertexShader:Bd,fragmentShader:lv(s,r),uniforms:p,depthTest:!1,depthWrite:!1,transparent:!0,blending:$i,blendSrc:Qn,blendDst:Dn,blendSrcAlpha:Qn,blendDstAlpha:Dn}),m=(d,y)=>{u.material=d,i.setRenderTarget(y),i.render(h,f)};return{spots:p.spots.value,lands:p.lands.value,mist:p.mist,take(d,y){i.setRenderTarget(o),i.clear(),i.render(d,y);let S=y.layers.mask;if(y.layers.set(Uh),i.setRenderTarget(c),i.clear(),i.render(d,y),y.layers.mask=S,p.lands.value.some(M=>M.y>0)){let M=o.texture;for(let E of l)g.uniforms.map.value=M,g.uniforms.d.value.set(E.x,0),m(g,E.a),g.uniforms.map.value=E.a.texture,g.uniforms.d.value.set(0,E.y),m(g,E.b),M=E.b.texture}i.setRenderTarget(null)},put(){m(x,null)}}}var cv=(i,t)=>i>-2.7&&i<-1.5||t>2.2&&t<3.4,Wl=(i,t,e)=>et.speck(i,t,e),Gd=(i,t)=>Math.abs(i+5.2)<1.9&&Math.abs(t-5.8)<2.4,Vd=(i,t)=>cv(i,t)?ss:t>3.4?i<-2.7&&Gd(i,t)?"#d9cfb8":Wl("#8fae83","#9fb285",.35):i<-2.7?i>-3.05?Wl("#9fb285","#93a87c",.3):i>-6.05&&i<-4.75?"#b9ad7c":"#9a7b5c":t<-2.5?i<.5?"#d8c48c":i<3.2?"#8a6f52":t<-6.2?Wl("#a9b98c","#b4c096",.3):"#dfd3bb":Wl("#a5b987","#b4c496",.3),kd=()=>ce([K(Gt(.012,.02,1.25,6),"#9aa060",{at:[0,.62,0]}),...[0,1,2,3,4].map(i=>Li(.42,.07,.17,i%2?"#7f9450":"#8a9d58",i*2.4,.18+i*.19,4)),K(new Nn(.075,1),"#a07548",{at:[0,1.34,0],size:[.85,1.6,.85]}),K(new Nn(.05,1),"#8f6640",{at:[.03,1.26,.02]})]),hv=()=>ce([...[0,1,2,3,4,5].map(i=>Li(.24,.13,.15,i%2?"#5f8a4c":"#6d9656",i*1.05,.02+.03*(i%3),3)),...[[.05,.36,.02],[-.06,.33,-.05]].map(i=>K(new dn(.035,6,5),"#e9e4f0",{at:i}))]),Fh=(i,t,e)=>{let n=new Ft;n.position.set(i,-.28,t),n.rotation.y=e?Math.PI/2:0;let s="#cfccc3";for(let r of[-1,1])et.solid(n,K(Rt(.32,.78,.55),s,{at:[.76*r,.33,0]}));return et.solid(n,K(Rt(1.22,.5,.09),"#6f655a",{at:[0,.25,0]})),et.solid(n,K(Rt(1.9,.09,.16),"#8a8f92",{at:[0,.76,0]})),et.solid(n,K(Gt(.025,.025,.36,6),"#33443f",{at:[0,.96,0]}),!1),et.solid(n,K(Gt(.17,.17,.035,16),"#33443f",{at:[0,1.14,0]}),!1),et.add(n)},uv=(i,{w:t,d:e,H1:n,up:s})=>{let r=t*.56,a=e*.54,o=Math.atan2(s,r),c=Math.hypot(s,r),l=[Math.cos(o),-Math.sin(o)],h=[Math.sin(o),Math.cos(o)],f=n+s;for(let u of[c*.29,c*.71])for(let g=-1;g<=1;g++){let p=x=>[l[0]*u+h[0]*x,f+l[1]*u+h[1]*x,g*a*.62];et.solid(i,K(Rt(c*.4,.03,a*.58),"#c9ced2",{at:p(.03),turn:[0,0,-o]}),!1),et.solid(i,K(Rt(c*.36,.03,a*.54),"#34475f",{at:p(.05),turn:[0,0,-o]}),!1)}},fv=(i,t,e,n,s,r)=>{let a=ts(i,t,et.toon,{outline:et.thin,phase:e});a.group.position.set(e,.02,n),a.group.rotation.y=s,a.group.scale.setScalar(1.12),et.add(a.group,o=>{a.still(o),r(a,o)})},zn=[{text:"Crops adapted<br>to the climate",baustein:"Klimaangepasste Landwirtschaft",goal:"Pflanzenarten anbauen, die klimaangepasst sind (7/0/0)",at:[-5.4,-2.8],r:5.6,up:.7,by:3,put(){et.rows(kd(),-7.75,-6.3,.42,-7.7,1.9,.42,1),et.rows(kd(),-4.5,-3.25,.42,-7.7,1.9,.42,1),et.rows(Ni({leaf:"#a3a865",leaf2:"#b3b476"}),-5.85,-4.95,.45,-7.7,1.9,.45,1.15)}},{text:"Our staple foods<br>grown in the region",baustein:"Ern\xE4hrungssicherheit",goal:"Erzeugung unserer Grundnahrungsmittel in der Region (7/0/0)",at:[.9,-5.2],r:4.6,up:.6,by:5,put(){et.rows(gn(et.STRAW),-1.25,.3,.32,-7.7,-2.8,.36,1.05),et.rows(hv(),.8,2.95,.55,-7.6,-2.9,.42,1.15)}},{text:"More farm shops, with<br>products from the Havelland",baustein:"Wertsch\xF6pfung in der Region",goal:"mehr Hofl\xE4den (6/0/0); Produkte aus dem Havelland etablieren und sichtbar machen, z. B. Havelland-Gurke (6/0/0)",at:[5.7,-4.3],r:4.6,up:1.2,by:6,put(){et.open(et.house(5.6,-5.3,3.3,2.3,1.55,1.2,"#efe9db","#b07e68"),2.3,[[-.95,.75,.75,1.3],[.65,.95,1.3,.7]]);let i=new Ft;i.position.set(6.3,0,-3.3),et.solid(i,K(Rt(1.5,.08,.6),"#c49a63",{at:[0,.75,0]}));for(let t of[-.65,.65])et.solid(i,K(Rt(.08,.75,.5),"#a57a4c",{at:[t,.37,0]}),!1);for(let[t,e,n]of[[-.55,"#4f7d3b",[.55,.55,2]],[-.38,"#5d8a45",[.55,.55,2]],[-.05,"#c8a870",[1,.8,1.1]],[.25,"#b8433a",[1,.85,1]],[.52,"#e0b13f",[1,.8,1]]])et.solid(i,K(new Nn(.12,1),e,{at:[t,.86,0],size:n}),!1);for(let[t,e]of[[-.5,"#b5563f"],[0,"#f4efe2"],[.5,"#b5563f"]])et.solid(i,K(Rt(.5,.05,.9),e,{at:[t,1.95,.05],turn:[.22,0,0]}),!1);for(let t of[-.7,.7])et.solid(i,K(Gt(.03,.03,1.95,6),"#8a6a48",{at:[t,.97,-.3]}),!1);et.add(i),fv("trade",1,4.6,-3.2,.9,(t,e)=>{t.arm("L",[.16,-1,.12],[.06,.02,1]),t.arm("R",[.16,-1,.12],[.06,.02,1]),t.head(0,.2*Math.sin(e*.5))})}},{text:"Weirs that control<br>the water in the ditches",baustein:"Wasser in der Landschaft",goal:"steuerbares Wassermanagement mit Ert\xFCchtigung und Neubau von Stauanlagen (6/1/0)",at:[-.6,3.1],r:6.4,up:.3,by:7,put(){Fh(-2.1,.2,!1),Fh(-2.1,6.3,!1),Fh(4.9,2.8,!0);let i=[];for(let t=-7.8;t<7.8;t+=.2)for(let[e,n]of[[-2.85,t],[-1.35,t],[t,2.05],[t,3.55]]){let s=e+(et.random()-.5)*.2,r=n+(et.random()-.5)*.2;et.random()<.3&&!Gd(s,r)&&(r>3.4||s>-1.5||s<-3.2||r<-7.5)&&i.push({at:[s,0,r],turn:et.random()*6,size:.9+et.random()*.6})}et.add(An(gn({stem:"#8a9a62",leaf:"#7f9862",ear:"#9c7f52"}),et.leafy,i))}},{text:"Energy owned by<br>the community",baustein:"Regenerative Energieproduktion in der Landwirtschaft",goal:"B\xFCrgerenergie und Genossenschaften (7/0/0); Energiegenossenschaften (6/0/0). Names no technology: panels on a roof are our picture",at:[-5.2,5.7],r:3.9,up:1.4,by:2,put(){let i={w:2.6,d:3.8,H1:1.5,up:1.1},t=et.house(-5.2,5.8,i.w,i.d,i.H1,i.up,"#e9e3d4","#a78778");et.open(t,i.d,[[0,.7,1.3,1.25]]),uv(t,i)}}];var Oh={px:26,x:330,y:379},Bh={px:9.55,x:833,y:378},Zl=["rheingau","hessian-low-mountain","north-hessian-loess","havelland","east-brandenburg"],Xl=Zl.indexOf("havelland"),dv=24.4,Hd=.9,pv=.17,mv=.42,gv=[["farm",1,"left",5.9],["research",1,"left",2.2],["association",0,"left",-1.5],["owner",0,"left",-5.2],["manager",0,"back",0],["farm",0,"right",-5.2],["policy",0,"right",-1.5],["association",1,"right",2.2],["owner",1,"right",5.9]],_v={rheingau:[["trade",1],["farm",1],["association",0],["policy",1]],"hessian-low-mountain":[["farm",0],["research",1],["policy",0],["association",1]],"north-hessian-loess":[["research",0],["farm",1],["trade",0],["association",0]],"east-brandenburg":[["policy",0],["trade",0],["farm",1],["research",0]]},xv={rheingau:1.9,"north-hessian-loess":2.2},ql=6.2,Yl=1.25,Ce={arrive:2.7,first:3.5,each:2.5,says:2.35,lands:1.15};Ce.end=Ce.first+zn.length*Ce.each;Ce.all=Ce.end+2;var vv=`float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`;function yv(i,t){let e=new pn({map:t,side:Ee});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=`attribute vec3 later;
varying vec3 vLater;
varying vec2 vAt;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLater = later; vAt = position.xz;`),n.fragmentShader=`varying vec3 vLater;
varying vec2 vAt;
uniform float uTime, uFuture, uAll;
uniform vec4 uIdea[${zn.length}];
uniform vec3 uOpen[4];
${vv}
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float a = noise(vAt * 0.22 + vec2(uTime * 0.09, -uTime * 0.05)), b = noise(vAt * 0.2 + 31.0 + vec2(-uTime * 0.07, uTime * 0.08)), c = noise(vAt * 0.26 + 77.0 + vec2(uTime * 0.05, uTime * 0.1));
      vec3 open = mix(uOpen[0], uOpen[1], smoothstep(0.42, 0.62, a)); open = mix(open, uOpen[2], smoothstep(0.56, 0.72, b)); open = mix(open, uOpen[3], smoothstep(0.58, 0.76, c));
      float k = uAll; for (int i = 0; i < ${zn.length}; i++) k = max(k, uIdea[i].w * (1.0 - smoothstep(0.75, 1.15, length(vAt - uIdea[i].xy) / uIdea[i].z)));
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(open, vLater, k), uFuture);`)},e}var Mv=["#a9b98c","#e0cf95","#9fc4c8","#7f9f7c"].map(i=>new It(i));function Sv(i){let t={value:0},e=new Map,n=s=>{if(!e.has(s)){let r=s.clone(),a=s.onBeforeCompile;r.onBeforeCompile=(o,c)=>{a.call(s,o,c),o.uniforms.uWhite=t,o.fragmentShader=`uniform float uWhite;
`+o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0), uWhite);`)},r.customProgramCacheKey=()=>"white"+s.type,e.set(s,r)}return e.get(s)};return i.g.traverse(s=>{s.isMesh&&(s.material=n(s.material))}),t}function zh(i,t,e,n={}){let s=new ze,r=new ze,a=new ze;for(let y of[s,r,a])y.add(..._i());El(et.leafy,.06);let o=new k(Math.SQRT1_2,0,-Math.SQRT1_2),c=new k,l=new k,h=Zl.map((y,S)=>{let M=xr(y),E=o.clone().multiplyScalar((S-Xl)*dv),T=[s,r,a].map(F=>{let P=new Ft;return P.position.copy(E),F.add(P),P}),v=S===Xl,_={uTime:{value:S*40},uFuture:{value:0},uAll:{value:0},uIdea:{value:zn.map(F=>new le(F.at[0],F.at[1],F.r,0))},uOpen:{value:Mv}},I=M.ground.geometry.attributes.position,R=2*Jt/110,C=v?new Float32Array(I.count*3):M.ground.geometry.attributes.color.array.slice(),L=new It;v&&On(M.h,()=>{for(let F=0;F<I.count;F+=6){let P=I.getX(F)+R/2,D=I.getZ(F)+R/2;L.set(Vd(P,D));for(let X=0;X<6;X++)L.toArray(C,(F+X)*3)}}),M.ground.geometry.setAttribute("later",new Dt(C,3)),M.ground.material=yv(_,M.ground.material.map),M.ground.layers.enable(Uh);let N=new Ft;N.add(...M.top.children.slice(2)),M.top.add(N),T[0].add(M.top),T[1].add(M.sides);let w=es(T[2]),O=(F,P)=>F==="left"?[-Jt-Yl,P,-Jt,P]:F==="right"?[P,-Jt-Yl,P,-Jt]:[-Jt-Yl,-Jt-Yl,-Jt,-Jt],H=(v?gv:[..._v[y].map(([F,P],D)=>[F,P,D<2?"left":"right",[4.6,-1.2,-1.2,4.6][D]]),["manager",0,"back",0]]).map(([F,P,D,X],nt)=>{let[st,z,$,J]=O(D,X),at=w.person({who:F==="manager"?vr[y]:null,kind:F,n:P,px:ql*Oh.px,r:.01,fine:v?.0165:.02,phase:nt*1.7+S,turn:Math.atan2(-st,-z)});return at.rim.visible=at.base.visible=!1,at.lean=new Se,{p:at,x:st,z,y:M.h($,J)-2.8+(D==="back"&&xv[y]||0),from:D==="left"?[-1,0]:D==="right"?[0,-1]:[-.7,-.7],look:0,nod:0,white:v?Sv(at):null,delay:v?.12*(nt*5%9):0}});return{name:y,home:v,groups:T,today:N,people:H,u:_,move:M.move,at:E,k:v?1:0}}),f=h[Xl],u=zn.map(y=>{let S=On(()=>0,y.put);return f.groups[0].add(S.g),{...y,g:S.g,move:S.move,k:0}}),g=Math.min(2,devicePixelRatio*(i.clientWidth?i.getBoundingClientRect().width/i.clientWidth:1)),p=new di({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});p.setClearColor(0,0),p.setPixelRatio(g),p.setSize(t,e,!1),p.autoClear=!1;let x=new Je(-1,1,1,-1,-300,500);x.position.set(100,100,100),x.lookAt(0,0,0);let m=zd(p,t,e,g,zn.length+(n.spots||0),Zl.length);for(let y of h)if(!y.home){let T=new ze,v=new Je(-25/2,25/2,26/2+3,-26/2+3,-300,500),_=new Be(25*Bh.px*g*1.5,26*Bh.px*g*1.5,{samples:4,type:nn});v.position.set(100,100,100),v.lookAt(0,0,0),y.move.forEach(R=>R(0)),T.add(..._i(),y.today),p.setRenderTarget(_),p.clear(),p.render(T,v),p.setRenderTarget(null),y.move=[];let I=new Ht(new Kn(25,26),new Ne({map:_.texture,transparent:!0,depthTest:!1,depthWrite:!1,blending:$i,blendSrc:Qn,blendDst:Dn,blendSrcAlpha:Qn,blendDstAlpha:Dn}));I.quaternion.copy(v.quaternion),I.position.set(0,3,0).applyQuaternion(v.quaternion),y.groups[0].add(I)}let d={NEAR:Oh,WIDE:Bh,PLAN:Ce,IDEAS:zn,ROW:Zl,time:0,says:null,dots:null,drop:null,blocks:h,camera:x,renderer:p,soft:m,before:null,after:null,screen(y,S=f){let M=c.copy(y).add(S.at).project(x);return[(M.x+1)*t/2,(1-M.y)*e/2]},head:(y,S)=>d.screen(l.set(S.x,S.y+ql*1.02,S.z),y),draw(y,{view:S,future:M,talks:E,others:T,leave:v=0}){let _=d.time+=y,{px:I,x:R,y:C}=S;oa.value=_,x.left=-R/I,x.right=(t-R)/I,x.top=C/I,x.bottom=(C-e)/I,x.updateProjectionMatrix(),x.updateMatrixWorld(!0);let L=P=>Ce.first+P*Ce.each,N=E>Ce.first&&E<Ce.end?Math.floor((E-Ce.first)/Ce.each):-1,w=N<0?0:E-L(N),O=N>=0&&w<Ce.says?u[N].by:-1,V=de(0,1.8,E-Ce.end+.4),H=de(.45,.95,M);f.today.visible=H<.99,f.today.scale.y=Math.max(.001,1-H),f.u.uFuture.value=de(.15,.9,M),f.u.uAll.value=V,u.forEach((P,D)=>{P.k=de(0,1.1,E-L(D)-Ce.lands),f.u.uIdea.value[D].w=P.k,P.g.visible=P.k>.01,P.g.scale.y=Math.max(.001,P.k<1?P.k*(1+.35*Math.sin(P.k*Math.PI)):1),P.g.visible&&P.move.forEach(st=>st(_));let[X,nt]=d.screen(l.set(P.at[0],P.up,P.at[1]));m.spots[D].set(X,nt,P.r*I,P.k)}),h.forEach((P,D)=>{if(P.home)P.k=1;else{let st=[1,.7,.35,0,.35][D];P.k=de(0,.9,T-.7-st),P.u.uFuture.value=.5}let X=P.k>.01;P.groups.forEach(st=>{st.visible=X,st.position.copy(P.at),st.scale.setScalar(Math.max(.01,P.k))}),P.u.uTime.value=D*40+_,X&&(!P.home||f.today.visible)&&P.move.forEach(st=>st(_));let nt=P.home?ye(Hd*de(0,.75,M),pv,V):ye(Hd,mv,de(1.5,7,T-D*.4));m.lands[D].set(X?d.screen(l.set(0,0,0),P)[0]:-9999,nt*I),X&&P.people.forEach((st,z)=>{let $=st.p,J=P.home?1-de(0,Ce.arrive-.9,E-st.delay):0,at=J*7.5,j=P.home&&J>0&&J<1;$.k=P.home?E-st.delay>0?1:0:sn((T-1.5-.3*Math.abs(D-Xl)-z*.12)/.6),v>0&&($.k=Math.min($.k,1-sn((v-.05*D-.07*z)/.5))),st.white&&(st.white.value=de(.1,.95,J));let ht=P.home?z===O:Math.floor(_/2.2+D*1.7)%P.people.length===z,rt=P.home&&O>=0?P.people[O]:null,ut=rt&&!ht?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(rt.x-st.x,rt.z-st.z)-$.turn),Math.cos(Math.atan2(rt.x-st.x,rt.z-st.z)-$.turn))))*(w<1.3?1:0):0;st.look+=(ut-st.look)*Math.min(1,y*5),st.nod=P.home&&N>=0&&!ht&&(z+N)%2===0?Math.max(0,1-Math.abs(w-1.9)/.5):0,$.act=(Et,$t)=>{if(j){Et.walk((1-J)*7.5/(ql/1.78)+z*.3);return}Et.root.position.y=0,ht?(Pe.speak(Et,$t,$.pose),P.home&&w>.9&&Et.arm("R",[.2,-.75,.8],[.05,-.12,1])):(Pe[$.pose]||Pe.relaxed)(Et,$t),Et.head(.2+.05*Math.sin($t*.9+z)+st.nod*.2*Math.sin($t*11),st.look+.08*Math.sin($t*.4+z*2))},$.draw(l.set(st.x+st.from[0]*at,st.y,st.z+st.from[1]*at),1/Oh.px,_)})}),m.mist.value=.22*(1-V);let F=N>=0?u[N]:null;d.says=F&&w<Ce.says?{i:N,side:F.by<4?-1:1,at:d.head(f,f.people[F.by]),k:de(0,.25,w)*(1-de(Ce.says-.25,Ce.says,w))}:null,d.drop=F&&w>.75&&w<2.1?{from:d.screen(l.set(f.people[F.by].x,f.people[F.by].y+ql*.62,f.people[F.by].z)),to:d.screen(l.set(F.at[0],.2,F.at[1])),k:de(0,Ce.lands-.65,w-.75),ring:sn((w-Ce.lands)/.85)}:null,d.dots=E>Ce.arrive&&E<Ce.first?d.head(f,f.people[E<Ce.arrive+.45?7:1]):null,d.before&&d.before(_),m.take(s,x),p.clear(),E>0&&p.render(a,x),m.put(),p.clearDepth(),p.render(r,x),d.after&&d.after(_)}};return d}window.makeVision=zh;window.makeNetwork=Od;var Wd=[{id:"livestock",name:"Sustainable livestock systems",slot:185},{id:"agroforestry",name:"Agroforestry systems",slot:240},{id:"value",name:"New (regional) value networks",slot:355},{id:"cropping",name:"Climate resilient (mixed) cropping systems",slot:300},{id:"agripv",name:"Agriphotovoltaic systems",slot:125},{id:"water",name:"Landscape water management",slot:55}],va={px:7,x:600,y:280},bv={px:11,x:600,y:515},wv=[[175,380],[390,302],[600,272],[810,302],[1025,380]],kn={first:.6,each:.85,model:.55,line:.3,every:.3,draw:.8,plot:.9,people:1,apart:.22,walk:2.2},Av={stem:"#8aa065",leaf:"#748c62",petal:"#dcbd5c",seed:"#6b4f35"},Tv={stem:"#8f9e5c",leaf:"#6f9450",ear:"#7d9a55"},qd={stem:"#a9b56c",leaf:"#9cad62",ear:"#b3b872"},Yd=()=>gn({stem:"#8a9a62",leaf:"#7f9862",ear:"#9c7f52"}),Ev=()=>Ni({leaf:"#7f9f55",leaf2:"#8fae62"}),Zd=[(i,t,e,n,s)=>et.rows(gn(et.STRAW),i,t,.3*s,e,n,.32*s,1.05*s),(i,t,e,n,s)=>et.rows(Ev(),i,t,.4*s,e,n,.4*s,1.2*s),(i,t,e,n,s)=>et.rows(Dl(Av),i,t,.55*s,e,n,.55*s,1.05*s,-.75),(i,t,e,n,s)=>et.rows(Nl(Tv),i,t,.5*s,e,n,.5*s,1*s),(i,t,e,n,s)=>et.rows(gn(qd),i,t,.3*s,e,n,.32*s,.95*s)];function kh(i,t,e,n,s,r,a=.03,o=20){let c=[],l=[],h=new It,f=(e-t)/o,u=(s-n)/o,g=(x,m)=>[x,i(x,m)+a,m];for(let x=0;x<o;x++)for(let m=0;m<o;m++){let d=t+x*f,y=n+m*u;h.set(r(d+f/2,y+u/2));for(let S of[g(d,y),g(d,y+u),g(d+f,y),g(d+f,y),g(d,y+u),g(d+f,y+u)])c.push(...S),l.push(h.r,h.g,h.b)}let p=new ae;return p.setAttribute("position",new Dt(c,3)),p.setAttribute("color",new Dt(l,3)),p.computeVertexNormals(),et.add(new Ht(p,gi))}function Rv(i,t,e,n,s,r=.38){let a=et.add(new Ft),o=e-t,c=(t+e)/2;for(let l of n){let h=Math.max(i(t,l),i(c,l),i(e,l))+s;for(let f of[t+.15,c,e-.15]){let u=i(f,l);et.solid(a,K(Gt(.045,.06,h-u,6),"#8a8f92",{at:[f,(h+u)/2,l]}),!1)}et.solid(a,K(Rt(o+.3,.05,1.2),"#c9ced2",{at:[c,h,l],turn:[r,0,0]})),et.solid(a,K(Rt(o+.2,.05,1.08),"#34475f",{at:[c,h+.03,l],turn:[r,0,0]}),!1);for(let f=1;f<4;f++)et.solid(a,K(Rt(.03,.06,1.08),"#6f8299",{at:[t+f*o/4,h+.035,l],turn:[r,0,0]}),!1)}}function Gh(i,t,e=.8,n=.75){let s=et.add(new Ft),r=[];t.forEach((o,c)=>{let l=t[(c+1)%t.length],h=Math.max(1,Math.round(Math.hypot(l[0]-o[0],l[1]-o[1])/e));for(let f=0;f<h;f++){let u=ye(o[0],l[0],f/h),g=ye(o[1],l[1],f/h),p=ye(o[0],l[0],(f+1)/h),x=ye(o[1],l[1],(f+1)/h);et.solid(s,K(Gt(.035*n,.045*n,n,5),"#7a6250",{at:[u,i(u,g)+n/2,g]}),!1);for(let m of[.55,.88])r.push(u,i(u,g)+m*n,g,p,i(p,x)+m*n,x)}});let a=new ae;a.setAttribute("position",new Dt(r,3)),s.add(new Mn(a,new Ln({color:"#5a4a3a"})))}var Cv=(i,t,e,n,s=1)=>{let r=new Ft;r.position.set(i,t,e),r.rotation.y=n?Math.PI/2:0,r.scale.setScalar(s);let a="#cfccc3";for(let o of[-1,1])et.solid(r,K(Rt(.32,.78,.55),a,{at:[.76*o,.33,0]}));return et.solid(r,K(Rt(1.22,.5,.09),"#6f655a",{at:[0,.25,0]})),et.solid(r,K(Rt(1.9,.09,.16),"#8a8f92",{at:[0,.76,0]})),et.solid(r,K(Gt(.025,.025,.36,6),"#33443f",{at:[0,.96,0]}),!1),et.solid(r,K(Gt(.17,.17,.035,16),"#33443f",{at:[0,1.14,0]}),!1),et.add(r)},Vh={a:["#9a6f55","#c2a594","#4f4640","#8f664d"],b:["#e6e3d6","#b9a99a","#5b605a","#8c9a90"]},$l=[{lab:"rheingau",at:[5.2,.5],r:3.4,up:.4,put(i){let t=(n,s)=>((n-5.1)/1.55)**2+((s-.5)/.48)**2<1;kh(i,3.05,7.75,-.22,1.2,(n,s)=>t(n,s)?ss:et.speck("#a3b585","#b7bd8c",.35),.03,28);let e=[];for(let n=0;n<6.28;n+=.16){let s=5.1+1.72*Math.cos(n)+(et.random()-.5)*.15,r=.5+.6*Math.sin(n)+(et.random()-.5)*.08;et.random()<.65&&e.push({at:[s,i(s,r),r],turn:et.random()*6,size:.75+et.random()*.5})}et.add(An(Yd(),et.leafy,e)),et.bush(3.5,.95,.38),et.bush(7.2,.05,.42,"#8da274"),et.bush(7,1,.3),et.tree(3.55,.05,.5,"#8b9f7a")}},{lab:"hessian-low-mountain",at:[-3.9,4.2],r:4.4,up:.9,put(i){kh(i,-6.9,-1,1,7.4,t=>t<-3.95?et.speck("#97b077","#8ca970",.3):et.speck("#bdbb8e","#b3b386",.3)),Gh(i,[[-6.9,1],[-1,1],[-1,7.4],[-6.9,7.4]]),Gh(i,[[-3.95,1],[-3.95,7.4]],.8),et.cattle([[-5.8,2.3,1.5],[-5.3,4.5,.6],[-4.8,6.4,2.2],[-6.2,6.1,-.8],[-5,3.1,-2.4]],Vh),et.house(-2.3,6.3,1.7,1.2,.95,.5,"#cbb994","#7d6a55")}},{lab:"north-hessian-loess",at:[1.6,2.3],r:5.6,up:1.6,put(){for(let i of[.2,3])for(let t=-3;t<7.6;t+=1.15)et.tree(i+(et.random()-.5)*.1,t,.42+et.random()*.06,["#86a070","#7f9a68"][Math.floor(et.random()*2)])}},{lab:"havelland",at:zn[3].at,r:4.2,up:.4,vision:!0},{lab:"east-brandenburg",at:[-5.3,4.8],r:3.9,up:.6,put(i){let t=[-7.6,-6.07,-4.53,-3],e=[2.1,3.9,5.7,7.5],n=[[0,1,2],[3,4,1],[2,0,3]];kh(i,-7.6,-3,2.1,7.5,(s,r)=>["#8d7657","#9a8162","#85704f"][(Math.min(2,Math.floor((s+7.6)/1.534))+Math.min(2,Math.floor((r-2.1)/1.8)))%3]);for(let s=0;s<3;s++)for(let r=0;r<3;r++)Zd[n[s][r]](t[s]+.2,t[s+1]-.2,e[r]+.2,e[r+1]-.2,1)}}],Ds=4,Gn=.3,yr=i=>{let t=et.add(new Ft);et.solid(t,K(Rt(Ds,Gn,Ds),i,{at:[0,Gn/2,0]}))},Hh=()=>Gn,os=Ds/2-.2,Iv={livestock(){yr("#a3b585"),Gh(Hh,[[-os,-os],[os,-os],[os,os],[-os,os]],.6,.5),et.house(-1,-1,1.1,.8,.6,.35,"#cbb994","#7d6a55");for(let[i,t,e,n]of[[-.3,.8,.7,0],[.9,-.2,2.6,1]]){let s=Il(n?Vh.b:Vh.a,et.toon,et.hull(.02));s.group.position.set(i,Gn,t),s.group.rotation.y=e,s.group.scale.setScalar(.85),et.add(s.group,r=>s.graze(r+n*3))}},agroforestry(){yr("#7a604a");for(let[i,t]of[[-1.75,-1.35],[-.6,.6],[1.35,1.75]])et.rows(gn(qd),i,t,.26,-1.75,1.75,.28,.75);for(let i of[-1,1])for(let t of[-1.3,0,1.3])et.tree(i,t,.33,["#86a070","#7f9a68"][Math.floor(et.random()*2)])},value(){yr("#d9cfb8");let i=et.add(new Ft);i.position.set(.5,Gn,-.6),et.solid(i,K(Rt(1.5,.08,.6),"#c49a63",{at:[0,.75,0]}));for(let t of[-.65,.65])et.solid(i,K(Rt(.08,.75,.5),"#a57a4c",{at:[t,.37,0]}),!1);for(let[t,e,n]of[[-.55,"#4f7d3b",[.55,.55,2]],[-.38,"#5d8a45",[.55,.55,2]],[-.05,"#c8a870",[1,.8,1.1]],[.25,"#b8433a",[1,.85,1]],[.52,"#e0b13f",[1,.8,1]]])et.solid(i,K(new ke(.11,.11,.2,8),e,{at:[t,.88,0],size:n}),!1);for(let[t,e]of[[-.5,"#b5563f"],[0,"#f4efe2"],[.5,"#b5563f"]])et.solid(i,K(Rt(.5,.05,.9),e,{at:[t,1.95,.05],turn:[.22,0,0]}),!1);for(let t of[-.7,.7])et.solid(i,K(Gt(.03,.03,1.95,6),"#8a6a48",{at:[t,.97,-.3]}),!1);for(let[t,e,n]of[[-1.1,.9,0],[-.45,.9,0],[-.78,.9,.3]]){let s=et.add(new Ft);s.position.set(t,Gn+n,e),et.solid(s,K(Rt(.6,.3,.42),"#c49a63",{at:[0,.15,0]}))}for(let[t,e]of[[.2,.12],[.5,.12],[.35,.36]])et.solid(et.add(new Ft),K(Gt(.13,.13,1.3,10),"#c8b27a",{at:[1.2,Gn+e,t],turn:[0,0,Math.PI/2]}))},cropping(){yr("#8d7657");let i=[[0,1,2],[3,4,1],[2,0,3]],t=(Ds-.3)/3;for(let e=0;e<3;e++)for(let n=0;n<3;n++){let s=-Ds/2+.15+e*t,r=-Ds/2+.15+n*t;et.solid(et.add(new Ft),K(Rt(t-.12,.04,t-.12),["#9a8162","#85704f","#a08868"][(e+n)%3],{at:[s+t/2,Gn+.02,r+t/2]}),!1),Zd[i[e][n]](s+.15,s+t-.15,r+.15,r+t-.15,.75)}},agripv(){yr("#d5c296"),et.rows(gn(et.STRAW),-1.8,1.8,.26,-1.8,1.8,.28,.8),Rv(Hh,-1.6,1.6,[-.75,.95],1.35)},water(){yr("#a9b98c"),et.solid(et.add(new Ft),K(Rt(.9,.04,Ds-.02),ss,{at:[-.3,Gn+.005,0]}),!1),Cv(-.3,Gn-.1,.2,!1,.75);let i=[];for(let t=-1.9;t<1.9;t+=.13)for(let e of[-.85,.25])et.random()<.6&&Math.abs(t-.2)>.45&&i.push({at:[e+(et.random()-.5)*.1,Gn,t],turn:et.random()*6,size:.7+et.random()*.4});et.add(An(Yd(),et.leafy,i)),et.bush(1.2,-1.2,.32),et.bush(1.4,1.1,.28,"#8da274")}},Pv=[["farm",0,146,132],["research",0,117,112],["farm",1,84,90],["owner",0,63,68],["research",1,34,48]],ls=11,Jl=-2.85,Xd=5.6;function Lv(i,t,e,n){let s=zh(i,e,n,{spots:$l.filter(D=>!D.vision).length}),{blocks:r,camera:a,renderer:o,soft:c}=s,l=new k(Math.SQRT1_2,0,-Math.SQRT1_2),h=new k(-Math.SQRT1_2,0,-Math.SQRT1_2),f=.57735,u=new k,g=new k,p=new k,x=(D,X)=>l.clone().multiplyScalar(X*Math.cos(D*Math.PI/180)).addScaledVector(h,X*Math.sin(D*Math.PI/180)),m=r.map(D=>D.at.clone()),d=wv.map(([D,X])=>l.clone().multiplyScalar((D-va.x)/va.px).addScaledVector(h,(va.y-X)/va.px/f)),y=new ze;y.add(..._i());let S=r.map(()=>{let D=new Ft;return y.add(D),D}),M=s.IDEAS.length,E=$l.map(D=>{let X=s.ROW.indexOf(D.lab),nt=Ns[D.lab].h,st={...D,n:X,h:nt,k:0,spot:D.vision?-1:M++};if(!D.vision){let z=On(nt,()=>D.put(nt));S[X].add(z.g),st.g=z.g,st.move=z.move}return st}),T=new ze;T.add(..._i());let v=new Je(-1,1,1,-1,-300,500);v.position.set(100,100,100),v.lookAt(0,0,0);let _=bv;v.left=-_.x/_.px,v.right=(e-_.x)/_.px,v.top=_.y/_.px,v.bottom=(_.y-n)/_.px,v.updateProjectionMatrix(),v.updateMatrixWorld(!0);let I=o.getPixelRatio(),R=new di({canvas:t,antialias:!0,alpha:!0});R.setClearColor(0,0),R.setPixelRatio(I),R.setSize(e,n,!1);let C=new Ft;T.add(C),et.solid(C,K(new ke(ls,ls,.45,96),"#eee8da",{at:[0,-.225,0]})),et.solid(C,K(new ke(ls*.42,ls*.5,-Jl-.45,48),"#d6cfbf",{at:[0,(Jl-.45)/2,0]}));let L=Wd.map((D,X)=>{let nt=On(Hh,Iv[D.id]),st=new Ft;return st.add(nt.g),T.add(st),st.position.copy(x(D.slot,6.8)),{f:D,i:X,g:st,move:nt.move,k:0}}),N=es(T),w=Pv.map(([D,X,nt,st],z)=>{let $=x(nt,ls+1.1).setY(Jl),J=x(st,ls+9).setY(Jl),at=N.person({kind:D,n:X,px:Xd*_.px,phase:z*2.1,fine:.02});return at.rim.visible=at.base.visible=!1,at.lean=new Se,{p:at,stand:$,from:J,face:Math.atan2(-$.x,-$.z),go:Math.atan2($.x-J.x,$.z-J.z),start:kn.people+z*kn.apart}});for(let D of[1,0]){for(let X of w)X.p.k=D,X.p.draw(X.stand,1/_.px,0);D&&R.render(T,v)}let O=D=>kn.first+D*kn.each,V=D=>kn.line+D*kn.every,H=0,F={...s.WIDE};return s.before=()=>{for(let D of E)if(D.spot>=0){let[X,nt]=s.screen(g.set(D.at[0],D.h(D.at[0],D.at[1]),D.at[1]),r[D.n]);c.spots[D.spot].set(X,nt,D.r*F.px,D.k)}},s.after=()=>{S.forEach((D,X)=>D.position.copy(r[X].at)),o.clearDepth(),o.render(y,a)},{FIELDS:Wd,PLAN:kn,begins:O,starts:V,people:w.map(D=>D.start),draw(D,{go:X,grow:nt,meet:st,leave:z}){H+=D;let $=de(0,1,X),J=s.WIDE,at=va;r.forEach((rt,ut)=>rt.at.lerpVectors(m[ut],d[ut],$));let j=de(.3,1,X);C.visible=j>.01,C.scale.setScalar(Math.max(.01,j)),F={px:Math.exp(ye(Math.log(J.px),Math.log(at.px),$)),x:ye(J.x,at.x,$),y:ye(J.y,at.y,$)},E.forEach((rt,ut)=>{rt.line=sn((st-V(ut))/kn.draw),rt.k=de(0,kn.plot,st-V(ut)-.85*kn.draw),rt.g&&(rt.g.visible=rt.k>.01,rt.g.scale.y=Math.max(.001,rt.k<1?rt.k*(1+.3*Math.sin(rt.k*Math.PI)):1),rt.g.visible&&rt.move.forEach(Et=>Et(H)))}),s.draw(D,{view:F,future:1,talks:99,others:99,leave:z});for(let rt of L){rt.k=de(0,kn.model,nt-O(rt.i));let ut=Math.max(.01,rt.k<1?rt.k*(1+.25*Math.sin(rt.k*Math.PI)):1);rt.g.visible=rt.k>.01,rt.g.scale.setScalar(ut),rt.g.visible&&rt.move.forEach(Et=>Et(H))}for(let rt of w){let ut=de(0,1,(st-rt.start)/kn.walk),Et=rt.p,$t=ut>0&&ut<1;Et.k=sn((st-rt.start)*4),Et.turn=ut>=1?rt.face:rt.go,Et.act=(pt,kt)=>{if($t){pt.walk(ut*rt.from.distanceTo(rt.stand)/(Xd/1.78));return}pt.root.position.y=0,(Pe[Et.pose]||Pe.relaxed)(pt,kt)},Et.draw(g.lerpVectors(rt.from,rt.stand,ut),1/_.px,H)}R.clear(),R.render(T,v);let ht=(rt,ut)=>(u.copy(rt).project(ut),[(u.x+1)*e/2,(1-u.y)*n/2]);return{px:F.px,table:{x:_.x,y:_.y,rx:ls*_.px,ry:ls*_.px*f},blocks:r.map(rt=>s.screen(p,rt)),models:L.map(rt=>({id:rt.f.id,name:rt.f.name,k:rt.k,slot:rt.f.slot,at:ht(g.copy(rt.g.position).setY(Gn),v)})),plots:E.map(rt=>({lab:rt.lab,k:rt.k,line:rt.line,r:rt.r*F.px,at:s.screen(g.set(rt.at[0],rt.h(rt.at[0],rt.at[1])+rt.up,rt.at[1]),r[rt.n])}))}}}}window.makeFields=Lv;var Jd="east-brandenburg",ii={px:18,x:640,y:418},Nv=11.5,ya={x0:-2.3,x1:1.9,zs:[-2.2,0,2.2],high:1.35},Dv={x0:-2.55,x1:2.05,z0:-3,z1:3},Wh=6.2,Xh=-2.6,Uv=[["farm",0,"left",1.4,-1],["research",0,"left",3,.7],["manager",0,"right",1.4,.7],["farm",1,"right",3,-.9],["owner",0,"right",4.6,.5],["policy",0,"left",4.6,-.5,!0],["policy",1,"right",6.2,-.4,!0]],Ma={come:.1,apart:.35,walk:2.6};function Fv(i,t,e,n,s,r=.38){let a=et.add(new Ft),o=e-t,c=(t+e)/2;for(let l of n){let h=Math.max(i(t,l),i(c,l),i(e,l))+s;for(let f of[t+.15,c,e-.15]){let u=i(f,l);et.solid(a,K(Gt(.045,.06,h-u,6),"#8a8f92",{at:[f,(h+u)/2,l]}),!1)}et.solid(a,K(Rt(o+.3,.05,1.2),"#c9ced2",{at:[c,h,l],turn:[r,0,0]})),et.solid(a,K(Rt(o+.2,.05,1.08),"#34475f",{at:[c,h+.03,l],turn:[r,0,0]}),!1);for(let f=1;f<4;f++)et.solid(a,K(Rt(.03,.06,1.08),"#6f8299",{at:[t+f*o/4,h+.035,l],turn:[r,0,0]}),!1)}}function qh(i,t,e){let n=new ze;n.add(..._i()),El(et.leafy,.06);let s=xr(Jd);n.add(s.top,s.sides);let r=On(s.h,()=>Fv(s.h,ya.x0,ya.x1,ya.zs,ya.high));n.add(r.g);let a=Math.min(2,devicePixelRatio*(i.clientWidth?i.getBoundingClientRect().width/i.clientWidth:1)),o=new di({canvas:i,antialias:!0,alpha:!0});o.setClearColor(0,0),o.setPixelRatio(a),o.setSize(t,e,!1);let c=new Je(-ii.x/ii.px,(t-ii.x)/ii.px,ii.y/ii.px,(ii.y-e)/ii.px,-300,500);c.position.set(100,100,100),c.lookAt(0,0,0),c.updateMatrixWorld(!0);let l=new k,h=new k,f=(S,M,E)=>(l.set(S,M,E).project(c),[(l.x+1)*t/2,(1-l.y)*e/2]),u=Math.SQRT1_2,g=(S,M,E)=>S==="left"?new k(-8-u*M-u*E,Xh,8+u*M-u*E):new k(8+u*M-u*E,Xh,-8-u*M-u*E),p=es(n),x=Uv.map(([S,M,E,T,v,_],I)=>{let R=p.person({who:S==="manager"?vr[Jd]:null,kind:S,n:M,px:Wh*ii.px,phase:I*1.9,fine:.02});R.rim.visible=R.base.visible=!1,R.lean=new Se;let C=g(E,T,v),L=_?g(E,T+21,v):C,N=new k,w=Math.atan2(-C.x,-C.z);return{p:R,i:I,stand:C,from:L,at:N,face:w,come:!!_,go:Math.atan2(C.x-L.x,C.z-L.z),start:_?Ma.come+(I-5)*Ma.apart:0,look:0}}),m=x.filter(S=>S.come),d=0,y={screen:f,PLAN:Ma,PV:ya,FOOT:Dv,SHEET:Nv,VIEW:ii,scene:n,camera:c,renderer:o,R:s,count:x.length,head:S=>f(x[S].stand.x,Xh+Wh*1.04,x[S].stand.z),draw(S,{up:M,come:E,talk:T,who:v=null,leave:_=0}){d+=S,oa.value=d,s.move.forEach(I=>I(d)),r.move.forEach(I=>I(d));for(let I of x){let R=I.p,C=I.come?de(0,1,(E-I.start)/Ma.walk):1,L=C>0&&C<1;R.k=(I.come?E>I.start?1:0:1)*(1-sn((_-.06*I.i)/.5)),R.turn=C>=1?I.face:I.go;let N=v!==null?I.i===v:T>.5&&Math.floor(d/2.3)%x.length===I.i;R.act=(w,O)=>{if(L){w.walk(C*I.from.distanceTo(I.stand)/(Wh/1.78));return}w.root.position.y=0,N?Pe.speak(w,O,R.pose):(Pe[R.pose]||Pe.relaxed)(w,O),!(I.come&&C<1)&&w.head(Ov(.1,-.42,M)+.04*Math.sin(O*.7+I.i),.15*Math.sin(O*.3+I.i*2)*(1-M))},R.draw(I.at.lerpVectors(I.from,I.stand,C),1/ii.px,d)}return o.render(n,c),{arrived:m.every(I=>E-I.start>Ma.walk)}}};for(let S of[1,0])y.draw(0,{up:S,come:S?99:0,talk:0});return y}var Ov=(i,t,e)=>i+(t-i)*sn(e);window.makePolicy=qh;var Kl=["rheingau","hessian-low-mountain","north-hessian-loess","havelland","east-brandenburg"],Ui=4,jl=24.4,$d={px:26,x:600,y:385},Yh={px:8.4,x:600+2*jl*8.4,y:452},Bv={x0:-2.55,x1:2.05,z0:3.6,z1:7.6},zv={x0:-7.75,x1:2.4,z0:-3.6,z1:7.75},Kd=[[.6,1.1],[-.4,5.6]],Qd=1.8,jd=[-1.1,6.2,1.9],tp=[-4.6,.6,.15],ep=[[-5.9,2.1,2.2],[-6,.3,1.36]],kv=[{look:{hair:"ponytail",vest:!0},tones:["#d6a585","#7d8f6a","#4a4f45","#3a332c","#6b4a2e","#b98d57",null]},{look:{hair:"short",open:!0},tones:["#e0b597","#9c5b3c","#3e4752","#2f2a26","#2f2622","#e8e2d6",null]}],[Gv,Vv]=kv,Ql=2.6,Hv=[[.2,4.6],[1.3,5.2]];function Wv(i,t,e){let n=et.add(new Ft);return n.position.set(t,i(t,e),e),et.solid(n,K(Gt(.035,.045,1.25,6),"#33443f",{at:[0,.62,0]}),!1),et.solid(n,K(Rt(.26,.3,.18),"#eef0ec",{at:[0,.84,.1]})),et.solid(n,K(Rt(.4,.03,.3),"#356259",{at:[0,1.3,0],turn:[.5,0,0]})),et.solid(n,K(Gt(.012,.012,.5,4),"#33443f",{at:[.15,1.5,-.08]}),!1),n}var np=i=>Math.min(1,Math.max(0,i)),Zh=i=>i<=0?.001:i<1?i*(1+.3*Math.sin(i*Math.PI)):1;function Xv(i,t,e){let n=qh(i,t,e),{scene:s,camera:r,renderer:a,R:o}=n,c=o.h,l=new k(Math.SQRT1_2,0,-Math.SQRT1_2),h=C=>{let L=On(c,C);return s.add(L.g),L.g.visible=!1,L},f=Kd.map(([C,L])=>{let N;return{...h(()=>{N=Wv(c,C,L)}),item:N,size:Qd}}),u=(C,[L,N,w])=>(C.group.position.set(L,c(L,N)+.02,N),C.group.rotation.y=w,et.add(C.group),C),g=et.hull(.015),p,x,m=h(()=>{p=u(fa(Gv,et.toon,{height:Ql,outline:g,phase:.4}),jd)});m.item=p.group,m.move.push(C=>{p.crouch(C),p.head(.3,.1*Math.sin(C*.6))});let d=[],y=h(()=>{x=u(fa(Vv,et.toon,{height:Ql,outline:g,phase:1.3}),tp);let C=new Ht(K(Rt(.3,.02,.22),"#33443f"),et.toon);C.position.set(-.02,1.2,.42),C.rotation.x=.45,x.root.add(C),ep.forEach((L,N)=>{let w=ts("farm",N,et.toon,{outline:g,phase:2+N*1.7,head:1.22});w.root.scale.setScalar(Ql/1.78),d.push(u(w,L))})});y.parts=[x,...d];let S=o.top.children.filter(C=>Hv.some(([L,N])=>Math.abs(C.position.x-L)<.01&&Math.abs(C.position.z-N)<.01)),M=a.getPixelRatio(),E=zn.find(C=>C.baustein==="Wasser in der Landschaft"),T=Kl.map((C,L)=>{if(L===Ui)return null;let N=xr(C),w=$l.find($=>$.lab===C),O=w.vision?On(()=>0,E.put):On(N.h,()=>w.put(N.h)),V=new ze;V.add(..._i(),N.top,N.sides,O.g),N.move.forEach($=>$(0)),O.move.forEach($=>$(0));let H=25,F=27,P=3.5,D=new Je(-H/2,H/2,F/2+P,-F/2+P,-300,500),X=Yh.px*M*2.2,nt=new Be(H*X,F*X,{samples:4,type:nn});D.position.set(100,100,100),D.lookAt(0,0,0),a.setRenderTarget(nt),a.clear(),a.render(V,D),a.setRenderTarget(null);let st=new Ht(new Kn(H,F),new Ne({map:nt.texture,transparent:!0,depthTest:!1,depthWrite:!1,blending:$i,blendSrc:Qn,blendDst:Dn,blendSrcAlpha:Qn,blendDstAlpha:Dn}));st.quaternion.copy(D.quaternion),st.position.set(0,P,0).applyQuaternion(D.quaternion);let z=new Ft;return z.add(st),z.position.copy(l).multiplyScalar((L-Ui)*jl),z.visible=!1,s.add(z),{name:C,n:L,g:z,h:N.h,at:w.at,r:w.r,drop:Ns[Kl[Ui]].deep-Ns[C].deep}}),v=(C,L,N)=>{C.g.visible=L>.01,C.g.visible&&(C.item?C.item.scale.setScalar(Zh(L)*(C.size||1)):C.g.scale.set(1,Zh(L),1),C.move.forEach(w=>w(N)))},_=(C,L,N)=>{y.g.visible=C>.01,y.g.visible&&(y.parts.forEach((w,O)=>{w.group.scale.setScalar(Zh(np(C*2-O*.5)))}),x.tablet(L+1.3),d.forEach((w,O)=>{O===N?Pe.speak(w,L,w.pose):Pe[w.pose](w,L)}))},I=0,R={NEAR:$d,WIDE:Yh,ROW:Kl,HOME:Ui,GAP:jl,FLOOR:-Ns[Kl[Ui]].deep,drops:T.map(C=>C?C.drop:0),COMPARE:Bv,FARM:zv,SENSORS:Kd,SENSOR:Qd,KNEEL_AT:jd,TABLET_AT:tp,FARMERS:ep,TEAM:Ql,FOOT:n.FOOT,PV:n.PV,SHEET:n.SHEET,count:n.count,others:T.map(C=>C&&{name:C.name,at:C.at,r:C.r}),screen:(C,L,N,w=Ui)=>{let O=(w-Ui)*jl*Math.SQRT1_2;return n.screen(C+O,L,N-O)},ground:(C,L,N=Ui)=>N===Ui?c(C,L):T[N].h(C,L),draw(C,{view:L,up:N=0,come:w=99,talk:O=0,who:V=null,leave:H=0,sensors:F=[0,0],field:P=0,farm:D=0,speaker:X=null,lands:nt=[0,0,0,0],settle:st=0}){I+=C;let{px:z,x:$,y:J}=L;r.left=-$/z,r.right=(t-$)/z,r.top=J/z,r.bottom=(J-e)/z,r.updateProjectionMatrix(),r.updateMatrixWorld(!0),f.forEach((j,ht)=>v(j,F[ht],I)),v(m,P,I),_(D,I,X);let at=1-np(H/.4);return S.forEach(j=>{j.visible=at>.01,j.scale.setScalar(Math.max(.01,at))}),T.forEach((j,ht)=>{if(!j)return;let rt=nt[ht];j.g.visible=rt>.01,j.g.position.y=-st*j.drop,j.g.scale.setScalar(Math.max(.01,rt<1?rt*(1+.25*Math.sin(rt*Math.PI)):1))}),n.draw(C,{up:N,come:w,talk:O,who:V,leave:H})}};for(let C of[1,0])R.draw(0,{view:C?Yh:$d,up:1,talk:1,sensors:[C,C],field:C,farm:C,speaker:0,lands:[C,C,C,C]});return R}window.makeMonitoring=Xv;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
