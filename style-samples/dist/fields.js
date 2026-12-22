(()=>{var wu=0,Sc=1,Au=2;var Hr=1,Tu=2,Qs=3,Hi=0,Be=1,Te=2,ds=0,js=1,bc=2,wc=3,Ac=4,tr=5;var ps=100,Eu=101,Ru=102,Cu=103,Iu=104,Pu=200,Wi=201,Lu=202,Du=203,Tc=204,Si=205,Nu=206,Uu=207,Fu=208,Ou=209,Bu=210,zu=211,ku=212,Gu=213,Vu=214,Xa=0,qa=1,Ya=2,Vs=3,Za=4,Ja=5,$a=6,Ka=7,To=0,Hu=1,Wu=2,si=0,Ec=1,Rc=2,Cc=3,Ic=4,Pc=5,Lc=6,Dc=7,pc="attached",Xu="detached",Nc=300,ms=301,er=302,Eo=303,Ro=304,Qa=1e3,jn=1001,ja=1002,Pe=1003,qu=1004;var Wr=1005;var We=1006,Co=1007;var bi=1008;var pn=1009,Uc=1010,Fc=1011,nr=1012,Io=1013,Zn=1014,wn=1015,fn=1016,Po=1017,Lo=1018,gs=1020,Oc=35902,Bc=35899,zc=1021,kc=1022,Nn=1023,vi=1026,wi=1027,Xi=1028,Do=1029,qi=1030,No=1031;var Uo=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Fo=35840,Oo=35841,Bo=35842,zo=35843,ko=36196,Go=37492,Vo=37496,Ho=37488,Wo=37489,Jr=37490,Xo=37491,qo=37808,Yo=37809,Zo=37810,Jo=37811,$o=37812,Ko=37813,Qo=37814,jo=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,cl=36283,hl=36284,$r=36285,ul=36286;var Tr=2300,to=2301,Va=2302,mc=2303,gc=2400,_c=2401,xc=2402;var Yu=3200;var Kr=0,Zu=1,Ai="",Je="srgb",Er="srgb-linear",Rr="linear",pe="srgb";var Ha=7680;var Ju=519,$u=512,Ku=513,Qu=514,Gc=515,ju=516,tf=517,Vc=518,Hc=519,ef=35044;var Wc="300 es",Pn=2e3,Hs=2001;function Vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=Cr("canvas");return i.style.display="block",i}var Wh={},Ws=null;function Xc(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=sf(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=sf(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ar(...i){let t=i.join(" ");t in Wh||(Wh[t]=!0,Ot(...i))}function rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var af={[Xa]:Xa,[Ya]:$a,[Za]:Za,[Vs]:Ja,[qa]:qa,[$a]:Ya,[Ka]:Ka,[Ja]:Vs},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wa=Math.PI/180,eo=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Wd(i,t){return(i%t+t)%t}function Hl(i,t,e){return(1-e)*i+e*t}function of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xd(i,t){if(t.constructor===Float32Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qd(i,t){if(t.constructor===Float32Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],g=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==u||l!==g||h!==p){let m=c*u+l*g+h*p+f*x;m<0&&(u=-u,g=-g,p=-p,x=-x,m=-m);let d=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);d=Math.sin(d*v)/S,o=Math.sin(o*v)/S,c=c*d+u*o,l=l*d+g*o,h=h*d+p*o,f=f*d+x*o}else{c=c*d+u*o,l=l*d+g*o,h=h*d+p*o,f=f*d+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],g=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*g-l*u,t[e+1]=c*p+h*u+l*f-o*g,t[e+2]=l*p+h*g+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),g=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*g*p,this._y=l*g*f-u*h*p,this._z=l*h*p+u*g*f,this._w=l*h*f-u*g*p;break;case"YXZ":this._x=u*h*f+l*g*p,this._y=l*g*f-u*h*p,this._z=l*h*p-u*g*f,this._w=l*h*f+u*g*p;break;case"ZXY":this._x=u*h*f-l*g*p,this._y=l*g*f+u*h*p,this._z=l*h*p+u*g*f,this._w=l*h*f-u*g*p;break;case"ZYX":this._x=u*h*f-l*g*p,this._y=l*g*f+u*h*p,this._z=l*h*p-u*g*f,this._w=l*h*f+u*g*p;break;case"YZX":this._x=u*h*f+l*g*p,this._y=l*g*f+u*h*p,this._z=l*h*p-u*g*f,this._w=l*h*f-u*g*p;break;case"XZY":this._x=u*h*f-l*g*p,this._y=l*g*f-u*h*p,this._z=l*h*p+u*g*f,this._w=l*h*f+u*g*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new G,Xh=new Ie,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],g=n[5],p=n[8],x=s[0],m=s[3],d=s[6],v=s[1],S=s[4],M=s[7],T=s[2],A=s[5],y=s[8];return r[0]=a*x+o*v+c*T,r[3]=a*m+o*S+c*A,r[6]=a*d+o*M+c*y,r[1]=l*x+h*v+f*T,r[4]=l*m+h*S+f*A,r[7]=l*d+h*M+f*y,r[2]=u*x+g*v+p*T,r[5]=u*m+g*S+p*A,r[8]=u*d+g*M+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,g=l*r-a*c,p=e*f+n*u+s*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=g*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new Ht,qh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var ne=Yd();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,no=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Cr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zd=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ql(s[a].image)):r.push(ql(s[a]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Jd=0,Yl=new G,Ke=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=We,a=bi,o=Nn,c=pn,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ir(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qa:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qa:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Nc;Ke.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],g=c[5],p=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(g+1)/2,T=(d+1)/2,A=(h+u)/4,y=(f+x)/4,_=(p+m)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=y/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=_/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,f,u,g,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,g,p,x,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,g,p,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=g,d[7]=p,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=g+p*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=p+g*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,g=c*f,p=l*h,x=l*f;e[0]=u+x*o,e[4]=p*o-g,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=g*o-p,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,g=c*f,p=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+g*o,e[1]=g+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,g=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=p*l-g,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=g*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,g=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=p*f+g,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=g*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,g=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=g*f-p,e[2]=p*f-g,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Kd)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Li.crossVectors(n,xn),Li.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Li.crossVectors(n,xn)),Li.normalize(),ma.crossVectors(xn,Li),s[0]=Li.x,s[4]=ma.x,s[8]=xn.x,s[1]=Li.y,s[5]=ma.y,s[9]=xn.y,s[2]=Li.z,s[6]=ma.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],g=n[13],p=n[2],x=n[6],m=n[10],d=n[14],v=n[3],S=n[7],M=n[11],T=n[15],A=s[0],y=s[4],_=s[8],I=s[12],R=s[1],N=s[5],P=s[9],U=s[13],E=s[2],B=s[6],V=s[10],H=s[14],F=s[3],C=s[7],D=s[11],X=s[15];return r[0]=a*A+o*R+c*E+l*F,r[4]=a*y+o*N+c*B+l*C,r[8]=a*_+o*P+c*V+l*D,r[12]=a*I+o*U+c*H+l*X,r[1]=h*A+f*R+u*E+g*F,r[5]=h*y+f*N+u*B+g*C,r[9]=h*_+f*P+u*V+g*D,r[13]=h*I+f*U+u*H+g*X,r[2]=p*A+x*R+m*E+d*F,r[6]=p*y+x*N+m*B+d*C,r[10]=p*_+x*P+m*V+d*D,r[14]=p*I+x*U+m*H+d*X,r[3]=v*A+S*R+M*E+T*F,r[7]=v*y+S*N+M*B+T*C,r[11]=v*_+S*P+M*V+T*D,r[15]=v*I+S*U+M*H+T*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],g=t[14],p=t[3],x=t[7],m=t[11],d=t[15],v=c*g-l*u,S=o*g-l*f,M=o*u-c*f,T=a*g-l*h,A=a*u-c*h,y=a*f-o*h;return e*(x*v-m*S+d*M)-n*(p*v-m*T+d*A)+s*(p*S-x*T+d*y)-r*(p*M-x*A+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],g=t[11],p=t[12],x=t[13],m=t[14],d=t[15],v=e*o-n*a,S=e*c-s*a,M=e*l-r*a,T=n*c-s*o,A=n*l-r*o,y=s*l-r*c,_=h*x-f*p,I=h*m-u*p,R=h*d-g*p,N=f*m-u*x,P=f*d-g*x,U=u*d-g*m,E=v*U-S*P+M*N+T*R-A*I+y*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/E;return t[0]=(o*U-c*P+l*N)*B,t[1]=(s*P-n*U-r*N)*B,t[2]=(x*y-m*A+d*T)*B,t[3]=(u*A-f*y-g*T)*B,t[4]=(c*R-a*U-l*I)*B,t[5]=(e*U-s*R+r*I)*B,t[6]=(m*M-p*y-d*S)*B,t[7]=(h*y-u*M+g*S)*B,t[8]=(a*P-o*R+l*_)*B,t[9]=(n*R-e*P-r*_)*B,t[10]=(p*A-x*M+d*v)*B,t[11]=(f*M-h*A-g*v)*B,t[12]=(o*I-a*N-c*_)*B,t[13]=(e*N-n*I+s*_)*B,t[14]=(x*S-p*T-m*v)*B,t[15]=(h*T-f*S+u*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,g=r*h,p=r*f,x=a*h,m=a*f,d=o*f,v=c*l,S=c*h,M=c*f,T=n.x,A=n.y,y=n.z;return s[0]=(1-(x+d))*T,s[1]=(g+M)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(g-M)*A,s[5]=(1-(u+d))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(p+S)*y,s[9]=(m-v)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),c=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let l=1/a,h=1/o,f=1/c;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Pn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Pn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Pn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new G,kn=new Vt,$d=new G(0,0,0),Kd=new G(1,1,1),Li=new G,ma=new G,xn=new G,Zh=new Vt,Jh=new Ie,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qd=0,$h=new G,Cs=new Ie,fi=new Vt,ga=new G,_r=new G,jd=new G,tp=new Ie,Kh=new G(1,0,0),Qh=new G(0,1,0),jh=new G(0,0,1),tu={type:"added"},ep={type:"removed"},Is={type:"childadded",child:null},Zl={type:"childremoved",child:null},Xe=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Wn,n=new Ie,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Ht}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(_r,ga,this.up):fi.lookAt(ga,_r,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(fi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),Is.child=t,this.dispatchEvent(Is),Is.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ep),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),g=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new G(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),g=.02,p=.005;l.inputState.pinching&&u>g+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Wd(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jl(a,r,t+1/3),this.g=Jl(a,r,t),this.b=Jl(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ne.workingToColorSpace(rn.copy(this),t),Math.round(se(rn.r*255,0,255))*65536+Math.round(se(rn.g*255,0,255))*256+Math.round(se(rn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Je){ne.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(_a);let n=Hl(Di.h,_a.h,e),s=Hl(Di.s,_a.s,e),r=Hl(Di.l,_a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ct;Ct.NAMES=lf;var cn=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new G,di=new G,$l=new G,pi=new G,Ps=new G,Ls=new G,eu=new G,Kl=new G,Ql=new G,jl=new G,tc=new le,ec=new le,nc=new le,_i=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),di.subVectors(n,e),$l.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(di),c=Gn.dot($l),l=di.dot(di),h=di.dot($l),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-g-p,p,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(a,pi.y),c.addScaledVector(o,pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),di.subVectors(t,e),Gn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Gn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Ls.subVectors(r,n),Kl.subVectors(t,n);let c=Ps.dot(Kl),l=Ls.dot(Kl);if(c<=0&&l<=0)return e.copy(n);Ql.subVectors(t,s);let h=Ps.dot(Ql),f=Ls.dot(Ql);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ps,a);jl.subVectors(t,r);let g=Ps.dot(jl),p=Ls.dot(jl);if(p>=0&&g<=p)return e.copy(r);let x=g*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Ls,o);let m=h*p-g*f;if(m<=0&&f-h>=0&&g-p>=0)return eu.subVectors(r,s),o=(f-h)/(f-h+(g-p)),e.copy(s).addScaledVector(eu,o);let d=1/(m+x+u);return a=x*d,o=u*d,e.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),va.subVectors(this.max,xr),Ds.subVectors(t.a,xr),Ns.subVectors(t.b,xr),Us.subVectors(t.c,xr),Ni.subVectors(Ns,Ds),Ui.subVectors(Us,Ns),rs.subVectors(Ds,Us);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-rs.z,rs.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,rs.z,0,-rs.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-rs.y,rs.x,0];return!ic(e,Ds,Ns,Us,va)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,Ds,Ns,Us,va))?!1:(ya.crossVectors(Ni,Ui),e=[ya.x,ya.y,ya.z],ic(e,Ds,Ns,Us,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new G,new G,new G,new G,new G,new G,new G,new G],Vn=new G,xa=new Xn,Ds=new G,Ns=new G,Us=new G,Ni=new G,Ui=new G,rs=new G,xr=new G,va=new G,ya=new G,as=new G;function ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=t.dot(as),l=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ne=new G,Ma=new Xt,ip=0,$e=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qd(t,this.array)}};var cs=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},sp=new Xn,vr=new G,sc=new G,qn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(sc)),this.expandByPoint(vr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rp=0,In=new Vt,rc=new Xe,Fs=new G,vn=new Xn,yr=new Xn,He=new G,ae=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?Lr:cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(vn.min,yr.min),vn.expandByPoint(He),He.addVectors(vn.max,yr.max),vn.expandByPoint(He)):(vn.expandByPoint(yr.min),vn.expandByPoint(yr.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(t,l),He.add(Fs)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new G,c[I]=new G;let h=new G,f=new G,u=new G,g=new Xt,p=new Xt,x=new Xt,m=new G,d=new G;function v(I,R,N){l[I]=l[R]=l[N]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),g.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(g),x.sub(g);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),d.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(P),o[I].add(m),o[R].add(m),o[N].add(m),c[I].add(d),c[R].add(d),c[N].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,R=S.length;I<R;++I){let N=S[I],P=N.start,U=N.count;for(let E=P,B=P+U;E<B;E+=3)v(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let M=new G,T=new G,A=new G,y=new G;function _(I){A.fromBufferAttribute(s,I),y.copy(A);let R=o[I];M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),T.crossVectors(y,R);let P=T.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,R=n.count;I<R;++I)l[I]&&_(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let u=0,g=t.count;u<g;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),g=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?g=c[x]*o.data.stride+o.offset:g=c[x]*h;for(let d=0;d<h;d++)u[p++]=l[g++]}return new $e(u,h,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let g=l[f];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,g=f.length;u<g;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new G,ap=new G,op=new Ht,Hn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||op.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lp=0,ei=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=js,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Si,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new G,oc=new G,Sa=new G,ba=new G,Ys=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=ba.dot(this.direction),c=-ba.dot(Sa),l=ba.lengthSq(),h=Math.abs(1-a*a),f,u,g,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,g=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oc).addScaledVector(Sa,u),g}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,g=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,d=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(c),T=Math.abs(l),A=Math.abs(h),y,_,I,R,N,P,U,E,B,V,H,F;if(M>=T&&M>=A?(I=c,P=f,B=p,F=d,c>=0?(y=l,_=h,R=u,N=g,U=x,E=m,V=v,H=S):(y=h,_=l,R=g,N=u,U=m,E=x,V=S,H=v)):T>=A?(I=l,P=u,B=x,F=v,l>=0?(y=h,_=c,R=g,N=f,U=m,E=p,V=S,H=d):(y=c,_=h,R=f,N=g,U=p,E=m,V=d,H=S)):(I=h,P=g,B=m,F=S,h>=0?(y=c,_=l,R=f,N=u,U=p,E=x,V=d,H=v):(y=l,_=c,R=u,N=f,U=x,E=p,V=v,H=d)),I===0)return null;let C=y/I,D=_/I,X=1/I,nt=R-C*P,ot=N-D*P,k=U-C*B,K=E-D*B,J=V-C*F,rt=H-D*F,j=J*K-rt*k,ut=nt*rt-ot*J,at=k*ot-K*nt;if(s){if(j<0||ut<0||at<0)return null}else if((j<0||ut<0||at<0)&&(j>0||ut>0||at>0))return null;let ht=j+ut+at;if(ht===0)return null;let Et=X*(j*P+ut*B+at*F);return(ht>0?Et<0:Et>0)?null:this.at(Et/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nu=new Vt,os=new Ys,wa=new qn,iu=new G,Aa=new G,Ta=new G,Ea=new G,lc=new G,Ra=new G,su=new G,Ca=new G,Zt=class extends Xe{constructor(t=new ae,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(lc.fromBufferAttribute(f,t),a?Ra.addScaledVector(lc,h):Ra.addScaledVector(lc.sub(e),h))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(wa.containsPoint(os.origin)===!1&&(os.intersectSphere(wa,iu)===null||os.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),os.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],d=a[m.materialIndex],v=Math.max(m.start,g.start),S=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let M=v,T=S;M<T;M+=3){let A=o.getX(M),y=o.getX(M+1),_=o.getX(M+2);s=Ia(this,d,t,n,l,h,f,A,y,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let m=p,d=x;m<d;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Ia(this,a,t,n,l,h,f,v,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],d=a[m.materialIndex],v=Math.max(m.start,g.start),S=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let M=v,T=S;M<T;M+=3){let A=M,y=M+1,_=M+2;s=Ia(this,d,t,n,l,h,f,A,y,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let m=p,d=x;m<d;m+=3){let v=m,S=m+1,M=m+2;s=Ia(this,a,t,n,l,h,f,v,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cp(i,t,e,n,s,r,a,o){let c;if(t.side===Be?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Hi,o),c===null)return null;Ca.copy(o),Ca.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ca);return l<e.near||l>e.far?null:{distance:l,point:Ca.clone(),object:i}}function Ia(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Aa),i.getVertexPosition(c,Ta),i.getVertexPosition(l,Ea);let h=cp(i,t,e,n,Aa,Ta,Ea,su);if(h){let f=new G;_i.getBarycoord(su,Aa,Ta,Ea,f),s&&(h.uv=_i.getInterpolatedAttribute(s,o,c,l,f,new Xt)),r&&(h.uv1=_i.getInterpolatedAttribute(r,o,c,l,f,new Xt)),a&&(h.normal=_i.getInterpolatedAttribute(a,o,c,l,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new G,materialIndex:0};_i.getNormal(Aa,Ta,Ea,u.normal),h.face=u,h.barycoord=f}return h}var Mr=new le,ru=new le,au=new le,hp=new le,ou=new Vt,Pa=new G,cc=new qn,lu=new Vt,hc=new Ys,Zs=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pc,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(s),t.ray.intersectsSphere(cc)!==!1&&(lu.copy(s).invert(),hc.copy(t.ray).applyMatrix4(lu),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,hc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ot("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ru.fromBufferAttribute(s.attributes.skinIndex,t),au.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Mr.copy(e),e.set(0,0,0,0)):(Mr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Mr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=au.getComponent(r);if(a!==0){let o=ru.getComponent(r);ou.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(hp.copy(Mr).applyMatrix4(ou),a)}}return e.isVector4&&(e.w=Mr.w),e.applyMatrix4(this.bindMatrixInverse)}},Oi=class extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ni=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Pe,h=Pe,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cu=new Vt,up=new Vt,Js=class i{constructor(t=[],e=[]){this.uuid=ir(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ot("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:up;cu.multiplyMatrices(o,e[r]),cu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ni(e,t,t,Nn,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ot("Skeleton: No bone found with UUID:",r),a=new Oi),this.bones.push(a),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},$s=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new Vt,hu=new Vt,La=[],uu=new Xn,fp=new Vt,Sr=new Zt,br=new qn,Dr=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),uu.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),br.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),hu.multiplyMatrices(n,Os),Sr.matrixWorld=hu,Sr.raycast(t,La);for(let a=0,o=La.length;a<o;a++){let c=La[a];c.instanceId=r,c.object=this,e.push(c)}La.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(s*this.count),s,this.count,Xi,wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ls=new qn,dp=new Xt(.5,.5),Da=new G,Bi=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],g=r[7],p=r[8],x=r[9],m=r[10],d=r[11],v=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,g-h,d-p,T-v).normalize(),s[1].setComponents(l+a,g+h,d+p,T+v).normalize(),s[2].setComponents(l+o,g+f,d+x,T+S).normalize(),s[3].setComponents(l-o,g-f,d-x,T-S).normalize(),n)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,g-u,d-m,T-M).normalize();else if(s[4].setComponents(l-c,g-u,d-m,T-M).normalize(),e===Pn)s[5].setComponents(l+c,g+u,d+m,T+M).normalize();else if(e===Hs)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=dp.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new Vt,ro=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ln=class extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ao=new G,oo=new G,du=new Vt,wr=new Ys,Na=new qn,uc=new G,pu=new G,lo=class extends Xe{constructor(t=new ae,e=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ao.fromBufferAttribute(e,s-1),oo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ao.distanceTo(oo);t.setAttribute("lineDistance",new Nt(n,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;du.copy(s).invert(),wr.copy(t.ray).applyMatrix4(du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=g,m=p-1;x<m;x+=l){let d=h.getX(x),v=h.getX(x+1),S=Ua(this,t,wr,c,d,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(g),d=Ua(this,t,wr,c,x,m,p-1);d&&e.push(d)}}else{let g=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=g,m=p-1;x<m;x+=l){let d=Ua(this,t,wr,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=Ua(this,t,wr,c,p-1,g,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ua(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ao.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),e.distanceSqToSegment(ao,oo,uc,pu)>n)return;uc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(uc);if(!(l<t.near||l>t.far))return{distance:l,point:pu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var mu=new G,gu=new G,Mn=class extends lo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)mu.fromBufferAttribute(e,s),gu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mu.distanceTo(gu);t.setAttribute("lineDistance",new Nt(n,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nr=class extends Ke{constructor(t=[],e=ms,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ur=class extends Ke{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends Ke{constructor(t,e,n=Zn,s,r,a,o=Pe,c=Pe,l,h=vi,f=1){if(h!==vi&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fr=class extends yi{constructor(t,e=Zn,n=ms,s,r,a=Pe,o=Pe,c,l=vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ii=class i extends ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,g=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2));function p(x,m,d,v,S,M,T,A,y,_,I){let R=M/y,N=T/_,P=M/2,U=T/2,E=A/2,B=y+1,V=_+1,H=0,F=0,C=new G;for(let D=0;D<V;D++){let X=D*N-U;for(let nt=0;nt<B;nt++){let ot=nt*R-P;C[x]=ot*v,C[m]=X*S,C[d]=E,l.push(C.x,C.y,C.z),C[x]=0,C[m]=0,C[d]=A>0?1:-1,h.push(C.x,C.y,C.z),f.push(nt/y),f.push(1-D/_),H+=1}}for(let D=0;D<_;D++)for(let X=0;X<y;X++){let nt=u+X+B*D,ot=u+X+B*(D+1),k=u+(X+1)+B*(D+1),K=u+(X+1)+B*D;c.push(nt,ot,K),c.push(ot,k,K),F+=6}o.addGroup(g,F,I),g+=F,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zi=class i extends ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new G,h=new Xt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let g=n+f/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class i extends ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],g=[],p=0,x=[],m=n/2,d=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(g,2));function v(){let M=new G,T=new G,A=0,y=(e-t)/n;for(let _=0;_<=r;_++){let I=[],R=_/r,N=R*(e-t)+t;for(let P=0;P<=s;P++){let U=P/s,E=U*c+o,B=Math.sin(E),V=Math.cos(E);T.x=N*B,T.y=-R*n+m,T.z=N*V,f.push(T.x,T.y,T.z),M.set(B,y,V).normalize(),u.push(M.x,M.y,M.z),g.push(U,1-R),I.push(p++)}x.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let R=x[I][_],N=x[I+1][_],P=x[I+1][_+1],U=x[I][_+1];(t>0||I!==0)&&(h.push(R,N,U),A+=3),(e>0||I!==r-1)&&(h.push(N,P,U),A+=3)}l.addGroup(d,A,0),d+=A}function S(M){let T=p,A=new Xt,y=new G,_=0,I=M===!0?t:e,R=M===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,m*R,0),u.push(0,R,0),g.push(.5,.5),p++;let N=p;for(let P=0;P<=s;P++){let E=P/s*c+o,B=Math.cos(E),V=Math.sin(E);y.x=I*V,y.y=m*R,y.z=I*B,f.push(y.x,y.y,y.z),u.push(0,R,0),A.x=B*.5+.5,A.y=V*.5*R+.5,g.push(A.x,A.y),p++}for(let P=0;P<s;P++){let U=T+P,E=N+P;M===!0?h.push(E,E+1,U):h.push(E+1,E,U),_+=3}l.addGroup(d,_,M===!0?1:2),d+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yn=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class i extends ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new G,M=new G,T=new G;for(let A=0;A<e.length;A+=3)g(e[A+0],S),g(e[A+1],M),g(e[A+2],T),c(S,M,T,v)}function c(v,S,M,T){let A=T+1,y=[];for(let _=0;_<=A;_++){y[_]=[];let I=v.clone().lerp(M,_/A),R=S.clone().lerp(M,_/A),N=A-_;for(let P=0;P<=N;P++)P===0&&_===A?y[_][P]=I:y[_][P]=I.clone().lerp(R,P/N)}for(let _=0;_<A;_++)for(let I=0;I<2*(A-_)-1;I++){let R=Math.floor(I/2);I%2===0?(u(y[_][R+1]),u(y[_+1][R]),u(y[_][R])):(u(y[_][R+1]),u(y[_+1][R+1]),u(y[_+1][R]))}}function l(v){let S=new G;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new G;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,T=d(v)/Math.PI+.5;a.push(M,1-T)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],T=a[v+4],A=Math.max(S,M,T),y=Math.min(S,M,T);A>.9&&y<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function g(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let v=new G,S=new G,M=new G,T=new G,A=new Xt,y=new Xt,_=new Xt;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),A.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),T.copy(v).add(S).add(M).divideScalar(3);let N=m(T);x(A,R+0,v,N),x(y,R+2,S,N),x(_,R+4,M,N)}}function x(v,S,M,T){T<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fa=new G,Oa=new G,fc=new G,Ba=new _i,Br=class extends ae{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Wa*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,g=[];for(let p=0;p<c;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:m,c:d}=Ba;if(x.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),d.fromBufferAttribute(o,l[2]),Ba.getNormal(fc),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let S=(v+1)%3,M=f[v],T=f[S],A=Ba[h[v]],y=Ba[h[S]],_=`${M}_${T}`,I=`${T}_${M}`,R=u.get(I);R?(fc.dot(R.normal)<=r&&(g.push(A.x,A.y,A.z),g.push(y.x,y.y,y.z)),u.set(I,null)):u.has(_)||u.set(_,{index0:l[v],index1:l[S],normal:fc.clone()})}}for(let p of u.values())if(p){let{index0:x,index1:m}=p;Fa.fromBufferAttribute(o,x),Oa.fromBufferAttribute(o,m),g.push(Fa.x,Fa.y,Fa.z),g.push(Oa.x,Oa.y,Oa.z)}this.setAttribute("position",new Nt(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Dn=class i extends co{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Mi=class i extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,g=[],p=[],x=[],m=[];for(let d=0;d<h;d++){let v=d*u-a;for(let S=0;S<l;S++){let M=S*f-r;p.push(M,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<o;v++){let S=v+l*d,M=v+l*(d+1),T=v+1+l*(d+1),A=v+1+l*d;g.push(S,M,A),g.push(M,T,A)}this.setIndex(g),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hn=class i extends ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new G,u=new G,g=[],p=[],x=[],m=[];for(let d=0;d<=n;d++){let v=[],S=d/n,M=a+S*o,T=t*Math.cos(M),A=Math.sqrt(t*t-T*T),y=0;d===0&&a===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let I=_/e,R=s+I*r;f.x=-A*Math.cos(R),f.y=T,f.z=A*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(I+y,1-S),v.push(l++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let S=h[d][v+1],M=h[d][v],T=h[d+1][v],A=h[d+1][v+1];(d!==0||a>0)&&g.push(S,M,A),(d!==n-1||c<Math.PI)&&g.push(M,T,A)}this.setIndex(g),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zr=class i extends ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new G,g=new G,p=new G;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let d=0;d<=s;d++){let v=d/s*r;g.x=(t+e*Math.cos(m))*Math.cos(v),g.y=(t+e*Math.cos(m))*Math.sin(v),g.z=e*Math.sin(m),l.push(g.x,g.y,g.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(g,u).normalize(),h.push(p.x,p.y,p.z),f.push(d/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let d=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,M=(s+1)*x+m;c.push(d,v,M),c.push(v,S,M)}this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_u(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var cf={clone:_s,merge:an},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ho=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hs=class extends ei{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ct(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var un=class extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=To,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uo=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},po=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=t,o=2*e-n;break;case xc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _c:a=t,c=2*n-e;break;case xc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,d=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,S=(-1-g)*m+(1.5+g)*x+.5*p,M=g*m-g*x;for(let T=0;T!==o;++T)r[T]=d*a[h+T]+v*a[l+T]+S*a[c+T]+M*a[f+T];return r}},mo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},go=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_o=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let u=o*2,g=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],d=g*u+p*2,v=f[d],S=f[d+1],M=t*u+p*2,T=h[M],A=h[M+1],y=xp(n,e,v,T,s);r[p]=hf(y,x,S,A,m)}return r}};function hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _p(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=_p(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),za(t.settings)&&(n.settings={inTangents:Bs(t.settings.inTangents,Array),outTangents:Bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case to:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break;case mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;za(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;za(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Gt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Hd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,g=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[g+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=to;var Gi=class extends bn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Tr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="color";var vo=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="number";var yo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ie.slerpFlat(r,0,a,l-o,a,l,c);return r}},kr=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends bn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Tr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="vector";var So=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let g=l[f],p=l[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new So,bo=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},us=class extends Gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dc=new Vt,yu=new G,Mu=new G,wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Hs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ka=new G,Ga=new Ie,Qn=new G,Vr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ka,Ga,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ka,Ga,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new G,Su=new Xt,bu=new Xt,yn=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Su,bu),e.subVectors(bu,Su)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dn=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vc=class extends wo{constructor(){super(new dn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zs=-90,ks=1,Ks=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new yn(zs,ks,t,e);r.layers=this.layers,this.add(r);let a=new yn(zs,ks,t,e);a.layers=this.layers,this.add(a);let o=new yn(zs,ks,t,e);o.layers=this.layers,this.add(o);let c=new yn(zs,ks,t,e);c.layers=this.layers,this.add(c);let l=new yn(zs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,g),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ao=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",vp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",yp="[^"+Zc.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Sp=/(WCOD+)?/.source.replace("WCOD",yp),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Ap=new RegExp("^"+Mp+Sp+bp+wp+"$"),Tp=["material","materials","bones","map"],yc=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=Ap.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=yc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var Mc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function $c(i,t,e,n){let s=Ep(n);switch(e){case zc:return i*t;case Xi:return i*t/s.components*s.byteLength;case Do:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case No:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Uo:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case zo:return Math.max(i,16)*Math.max(t,8)/4;case Fo:case Bo:return Math.max(i,8)*Math.max(t,8)/2;case ko:case Go:case Ho:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Jr:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case al:case ol:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $r:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ep(i){switch(i){case pn:case Uc:return{byteLength:1,components:1};case nr:case Fc:case fn:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case Zn:case Io:case wn:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Df(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Up(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((g,p)=>g.start-p.start);let u=0;for(let g=1;g<f.length;g++){let p=f[u],x=f[g];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let g=0,p=f.length;g<p;g++){let x=f[g];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E0=`#ifdef USE_ENVMAP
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`uniform sampler2D dfgLUT;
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
}`,N0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,og=`#define TOON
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
}`,lg=`#define TOON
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:zp,alphatest_fragment:kp,alphatest_pars_fragment:Gp,aomap_fragment:Vp,aomap_pars_fragment:Hp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:E0,envmap_vertex:_0,fog_vertex:x0,fog_pars_vertex:v0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:b0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:A0,lights_pars_begin:T0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:F0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:H0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:j0,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:om,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:wm,specularmap_fragment:Am,specularmap_pars_fragment:Tm,tonemapping_fragment:Em,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Im,uv_pars_fragment:Pm,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Nm,background_vert:Um,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:km,depth_vert:Gm,depth_frag:Vm,distance_vert:Hm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Qm,meshmatcap_vert:jm,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:ag,meshtoon_vert:og,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:ug,shadow_frag:fg,sprite_vert:dg,sprite_frag:pg},At={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ai={basic:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:an([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:an([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ct(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:an([At.points,At.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:an([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:an([At.common,At.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:an([At.sprite,At.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:an([At.common,At.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:an([At.lights,At.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ai.physical={uniforms:an([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var fl={r:0,b:0,g:0},mg=new Vt,Nf=new Ht;Nf.set(-1,0,0,0,1,0,0,0,1);function gg(i,t,e,n,s,r){let a=new Ct(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function g(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=t.get(S,M)}return S}function p(v){let S=!1,M=g(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,S){let M=g(S);M&&M.isCubeTexture?(l===void 0&&(l=new Zt(new ii(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:_s(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nf),l.material.toneMapped=ne.getTransfer(M.colorSpace)!==pe,(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Zt(new Mi(2,2),new Sn({name:"BackgroundMaterial",uniforms:_s(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ne.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,S){v.getRGB(fl,Yc(i)),e.buffers.color.setClear(fl.r,fl.g,fl.b,S,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:d}}function _g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,P,U,E,B){let V=!1,H=f(N,E,U,P);r!==H&&(r=H,l(r.object)),V=g(N,E,U,B),V&&p(N,E,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(N,P,U,E),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,P,U,E){let B=E.wireframe===!0,V=n[P.id];V===void 0&&(V={},n[P.id]=V);let H=N.isInstancedMesh===!0?N.id:0,F=V[H];F===void 0&&(F={},V[H]=F);let C=F[U.id];C===void 0&&(C={},F[U.id]=C);let D=C[B];return D===void 0&&(D=u(c()),C[B]=D),D}function u(N){let P=[],U=[],E=[];for(let B=0;B<e;B++)P[B]=0,U[B]=0,E[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:E,object:N,attributes:{},index:null}}function g(N,P,U,E){let B=r.attributes,V=P.attributes,H=0,F=U.getAttributes();for(let C in F)if(F[C].location>=0){let X=B[C],nt=V[C];if(nt===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),X===void 0||X.attribute!==nt||nt&&X.data!==nt.data)return!0;H++}return r.attributesNum!==H||r.index!==E}function p(N,P,U,E){let B={},V=P.attributes,H=0,F=U.getAttributes();for(let C in F)if(F[C].location>=0){let X=V[C];X===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(X=N.instanceColor));let nt={};nt.attribute=X,X&&X.data&&(nt.data=X.data),B[C]=nt,H++}r.attributes=B,r.attributesNum=H,r.index=E}function x(){let N=r.newAttributes;for(let P=0,U=N.length;P<U;P++)N[P]=0}function m(N){d(N,0)}function d(N,P){let U=r.newAttributes,E=r.enabledAttributes,B=r.attributeDivisors;U[N]=1,E[N]===0&&(i.enableVertexAttribArray(N),E[N]=1),B[N]!==P&&(i.vertexAttribDivisor(N,P),B[N]=P)}function v(){let N=r.newAttributes,P=r.enabledAttributes;for(let U=0,E=P.length;U<E;U++)P[U]!==N[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function S(N,P,U,E,B,V,H){H===!0?i.vertexAttribIPointer(N,P,U,B,V):i.vertexAttribPointer(N,P,U,E,B,V)}function M(N,P,U,E){x();let B=E.attributes,V=U.getAttributes(),H=P.defaultAttributeValues;for(let F in V){let C=V[F];if(C.location>=0){let D=B[F];if(D===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(D=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(D=N.instanceColor)),D!==void 0){let X=D.normalized,nt=D.itemSize,ot=t.get(D);if(ot===void 0)continue;let k=ot.buffer,K=ot.type,J=ot.bytesPerElement,rt=K===i.INT||K===i.UNSIGNED_INT||D.gpuType===Io;if(D.isInterleavedBufferAttribute){let j=D.data,ut=j.isInterleavedBuffer===!0?j.stride:j.itemSize,at=D.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let ht=0;ht<C.locationSize;ht++)d(C.location+ht,j.meshPerAttribute);N.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ht=0;ht<C.locationSize;ht++)m(C.location+ht);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ht=0;ht<C.locationSize;ht++)S(C.location+ht,nt/C.locationSize,K,X,ut*J,(at+nt/C.locationSize*ht)*J,rt)}else{if(D.isInstancedBufferAttribute){for(let j=0;j<C.locationSize;j++)d(C.location+j,D.meshPerAttribute);N.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let j=0;j<C.locationSize;j++)m(C.location+j);i.bindBuffer(i.ARRAY_BUFFER,k);for(let j=0;j<C.locationSize;j++)S(C.location+j,nt/C.locationSize,K,X,nt*J,nt/C.locationSize*j*J,rt)}}else if(H!==void 0){let X=H[F];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(C.location,X);break;case 3:i.vertexAttrib3fv(C.location,X);break;case 4:i.vertexAttrib4fv(C.location,X);break;default:i.vertexAttrib1fv(C.location,X)}}}}v()}function T(){I();for(let N in n){let P=n[N];for(let U in P){let E=P[U];for(let B in E){let V=E[B];for(let H in V)h(V[H].object),delete V[H];delete E[B]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let P=n[N.id];for(let U in P){let E=P[U];for(let B in E){let V=E[B];for(let H in V)h(V[H].object),delete V[H];delete E[B]}}delete n[N.id]}function y(N){for(let P in n){let U=n[P];for(let E in U){let B=U[E];if(B[N.id]===void 0)continue;let V=B[N.id];for(let H in V)h(V[H].object),delete V[H];delete B[N.id]}}}function _(N){for(let P in n){let U=n[P],E=N.isInstancedMesh===!0?N.id:0,B=U[E];if(B!==void 0){for(let V in B){let H=B[V];for(let F in H)h(H[F].object),delete H[F];delete B[V]}delete U[E],Object.keys(U).length===0&&delete n[P]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function xg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let g=0;g<h;g++)u+=l[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Nn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let _=y===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==pn&&y!==wn&&!_&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:A}}function yg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,g){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,S=v*4,M=d.clippingState||null;c.value=M,M=h(p,u,S,g);for(let T=0;T!==S;++T)M[T]=e[T];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,g,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let d=g+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,M=g;S!==x;++S,M+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ta=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:ds});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=We),new Ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ff=256,Mg=3,Sg=20,Uf=256,Ff=16,bg=3,wg=new G,Ag=new Ct,pl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Zt(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Ag));let m=new Ks(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ff,of(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===er?this._setSize(t.image.length===0?ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=df(t,!1,!1),n=Math.log2(t)-Mg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=df(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ms||t.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=Eg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ff);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-bg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Uf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function df(i,t,e){return new ta(i,{minFilter:bi,generateMipmaps:t,type:fn,colorSpace:Er,depthBuffer:e})}function ea(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Be,blending:ds,depthTest:!1,depthWrite:!1})}function Tg(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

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
	`)}function Eg(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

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
	`)}function Rg(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function pf(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Eo||g===Ro)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ta(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,p=g===Eo||g===Ro,x=g===ms||g===er;if(p||x){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new pl(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new pl(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===Eo?u.mapping=ms:g===Ro&&(u.mapping=er),u}function c(u){let g=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&g++;return g===p}function l(u){let g=u.target;g.removeEventListener("dispose",l);let p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ig(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ar("WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,d=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?Lr:cs,M=new S(Math.ceil(v/3)*6,1),T=M.array;if(x!==null){let y=x.array;d=x.version;for(let _=0,I=0;_<v;_+=3){let R=y[_+0],N=y[_+1],P=y[_+2];T[I++]=R,T[I++]=N,T[I++]=N,T[I++]=P,T[I++]=P,T[I++]=R}}else{d=m.version;for(let y=0,_=0;y<v;y+=3){let I=y+0,R=y+1,N=y+2;T[_++]=I,T[_++]=R,T[_++]=R,T[_++]=N,T[_++]=N,T[_++]=I}}M.version=d;let A=r.get(p);A&&t.remove(A),r.set(p,M)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function g(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:g}}function Lg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let x=0;for(let m=0;m<g;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Dg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,t,e){let n=new WeakMap,s=new le;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;g===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*T*4*f),y=new Ir(A,M,T,f);y.type=wn,y.needsUpdate=!0;let _=S*4;for(let R=0;R<f;R++){let N=m[R],P=d[R],U=v[R],E=M*T*4*R;for(let B=0;B<N.count;B++){let V=B*_;g===!0&&(s.fromBufferAttribute(N,B),A[E+V+0]=s.x,A[E+V+1]=s.y,A[E+V+2]=s.z,A[E+V+3]=0),p===!0&&(s.fromBufferAttribute(P,B),A[E+V+4]=s.x,A[E+V+5]=s.y,A[E+V+6]=s.z,A[E+V+7]=0),x===!0&&(s.fromBufferAttribute(U,B),A[E+V+8]=s.x,A[E+V+9]=s.y,A[E+V+10]=s.z,A[E+V+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new Xt(M,T)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let x=0;x<l.length;x++)g+=l[x];let p=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ug(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Fg={[Ec]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function Og(i,t,e,n,s,r){let a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ae;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Zt(h,f),g=new dn(-1,1,1,-1,0,1),p=null,x=null,m=!1,d,v=null,S=[],M=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),c!==null&&c.setSize(T,A);for(let y=0;y<S.length;y++){let _=S[y];_.setSize&&_.setSize(T,A)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let A=a.width,y=a.height;S.length>0&&o===null&&(o=new Qe(A,y,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new Qe(A,y,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&S.some(I=>I.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&l===null&&(l=new yi(A,y),r===!0&&(l.format=wi,l.type=gs)),a.dispose(),a.depthTexture=_?l:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(A,y),_&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,A){if(m||T.toneMapping===si&&S.length===0)return!1;if(v=A,A!==null){let y=A.width,_=A.height;(a.width!==y||a.height!==_)&&this.setSize(y,_)}return M===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=d,m=!0;let y=a,_=o;for(let I=0;I<S.length;I++){let R=S[I];R.enabled!==!1&&(R.render(T,_,y,A),R.needsSwap!==!1&&(y=_,_=_===o?c:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,f.defines={},ne.getTransfer(p)===pe&&(f.defines.SRGB_TRANSFER="");let I=Fg[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(v),T.render(u,g),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Of=new Ke,Bf=new yi(1,1),zf=new Fr(1),kf=new Ir,Gf=new so,Vf=new Nr,gf=[],_f=[],xf=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ml(i,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),ke(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),ke(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),ke(e,n)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function gl(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gl(Bf):r=Of,e.setTexture2D(t||r,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gl(zf):r=Vf,e.setTextureCube(t||r,s)}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kf,s)}function i_(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Gg;case 35674:return Vg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return $g;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(i,t){i.uniform1fv(this.addr,t)}function r_(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function a_(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function o_(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function l_(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c_(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u_(i,t){i.uniform1iv(this.addr,t)}function f_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function p_(i,t){i.uniform4iv(this.addr,t)}function m_(i,t){i.uniform1uiv(this.addr,t)}function g_(i,t){i.uniform2uiv(this.addr,t)}function __(i,t){i.uniform3uiv(this.addr,t)}function x_(i,t){i.uniform4uiv(this.addr,t)}function v_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gl(Bf):a=Of;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function y_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function M_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gl(zf):a=Vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function S_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kf,r[a])}function b_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return __;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}var jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function w_(i,t,e){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),a=Kc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Mf(e,l===void 0?new jc(o,i,t):new th(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new eh(o),Mf(e,f)),e=f}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);w_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var A_=37297,T_=0;function E_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bf=new Ht;function R_(i){ne._getMatrix(bf,ne.workingColorSpace,i);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Rr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+E_(i.getShaderSource(t),o)}else return r}function C_(i,t){let e=R_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I_={[Ec]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[Ic]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Pc]:"Custom"};function P_(i,t){let e=I_[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dl=new G;function L_(){ne.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function N_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function jr(i){return i!==""}function Af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(F_,O_)}function O_(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nh(e)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(B_,z_)}function z_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var k_={[Hr]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function G_(i){return k_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V_={[er]:"ENVMAP_MODE_REFRACTION"};function H_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[To]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function X_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W_[i.combine]||"ENVMAP_BLENDING_NONE"}function q_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=G_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H_(e),f=X_(e),u=D_(e),g=N_(r),p=s.createProgram(),x,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(jr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(x=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?jt.tonemapping_pars_fragment:"",e.toneMapping!==si?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=nh(a),a=Af(a,e),a=Tf(a,e),o=nh(o),o=Af(o,e),o=Tf(o,e),a=Ef(a),o=Ef(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+x+a,S=d+m+o,M=Sf(s,s.VERTEX_SHADER,v),T=Sf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(T)||"",E=N.trim(),B=P.trim(),V=U.trim(),H=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let C=wf(s,M,"vertex"),D=wf(s,T,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+E+`
`+C+`
`+D)}else E!==""?Ot("WebGLProgram: Program Info Log:",E):(B===""||V==="")&&(F=!1);F&&(R.diagnostics={runnable:H,programLog:E,vertexShader:{log:B,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(T),y=new sr(s,p),_=U_(s,p)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,A_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var Y_=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sh(t),e.set(t,n)),n}},sh=class{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}};function Z_(i){return i===qi||i===Jr||i===$r}function J_(i,t,e,n,s,r){let a=new Pr,o=new ih,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,_,I,R,N,P){let U=R.fog,E=N.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||B,V),F=u[y.type],C=n.precision;y.precision!==null&&(C=n.getMaxPrecision(y.precision),C!==y.precision&&Ot("WebGLProgram.getParameters:",y.precision,"not supported, using",C,"instead."));let D=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,X=D!==void 0?D.length:0,nt=0;E.morphAttributes.position!==void 0&&(nt=1),E.morphAttributes.normal!==void 0&&(nt=2),E.morphAttributes.color!==void 0&&(nt=3);let ot,k,K,J;if(F){let wt=ai[F];ot=wt.vertexShader,k=wt.fragmentShader}else{ot=y.vertexShader,k=y.fragmentShader;let wt=o.getVertexShaderStage(y),ge=o.getFragmentShaderStage(y);o.update(y,wt,ge),K=wt.id,J=ge.id}let rt=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),ut=N.isInstancedMesh===!0,at=N.isBatchedMesh===!0,ht=!!y.map,Et=!!y.matcap,$t=!!H,pt=$t&&H.isPMREMTexture===!0,kt=!!y.aoMap,re=!!y.lightMap,Se=!!y.bumpMap&&y.wireframe===!1,de=!!y.normalMap,Tn=!!y.displacementMap,be=!!y.emissiveMap,tn=!!y.metalnessMap,En=!!y.roughnessMap,Rn=y.anisotropy>0,W=y.clearcoat>0,Cn=y.diffuseRoughness>0,we=y.dispersion>0,Ae=y.retroreflectivity>0,bt=y.iridescence>0,Fe=y.sheen>0,Bt=y.transmission>0,Wt=Rn&&!!y.anisotropyMap,L=W&&!!y.clearcoatMap,b=W&&!!y.clearcoatNormalMap,Y=W&&!!y.clearcoatRoughnessMap,ft=Cn&&!!y.diffuseRoughnessMap,lt=bt&&!!y.iridescenceMap,gt=bt&&!!y.iridescenceThicknessMap,Mt=Fe&&!!y.sheenColorMap,et=Fe&&!!y.sheenRoughnessMap,it=!!y.specularMap,xt=!!y.specularColorMap,O=!!y.specularIntensityMap,st=Bt&&!!y.transmissionMap,tt=Bt&&!!y.thicknessMap,vt=!!y.gradientMap,mt=!!y.alphaMap,_t=y.alphaTest>0,Ut=!!y.alphaHash,Qt=!!y.extensions,dt=si;y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Ft=pt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Kt={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:ot,fragmentShader:k,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:C,batching:at,batchingColor:at&&N._colorsTexture!==null,instancing:ut,instancingColor:ut&&N.instanceColor!==null,instancingMorph:ut&&N.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ht,matcap:Et,envMap:$t,envMapMode:$t&&H.mapping,envMapPMREM:pt,envMapMaxLod:pt?Ft.length-1:null,envMapSize:pt?Ft[0].width:null,aoMap:kt,lightMap:re,bumpMap:Se,normalMap:de,displacementMap:Tn,emissiveMap:be,normalMapObjectSpace:de&&y.normalMapType===Zu,normalMapTangentSpace:de&&y.normalMapType===Kr,packedNormalMap:de&&y.normalMapType===Kr&&Z_(y.normalMap.format),metalnessMap:tn,roughnessMap:En,anisotropy:Rn,anisotropyMap:Wt,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:Cn,diffuseRoughnessMap:ft,dispersion:we,retroreflection:Ae,iridescence:bt,iridescenceMap:lt,iridescenceThicknessMap:gt,sheen:Fe,sheenColorMap:Mt,sheenRoughnessMap:et,specularMap:it,specularColorMap:xt,specularIntensityMap:O,transmission:Bt,transmissionMap:st,thicknessMap:tt,gradientMap:vt,opaque:y.transparent===!1&&y.blending===js&&y.alphaToCoverage===!1,alphaMap:mt,alphaTest:_t,alphaHash:Ut,combine:y.combine,mapUv:ht&&g(y.map.channel),aoMapUv:kt&&g(y.aoMap.channel),lightMapUv:re&&g(y.lightMap.channel),bumpMapUv:Se&&g(y.bumpMap.channel),normalMapUv:de&&g(y.normalMap.channel),displacementMapUv:Tn&&g(y.displacementMap.channel),emissiveMapUv:be&&g(y.emissiveMap.channel),metalnessMapUv:tn&&g(y.metalnessMap.channel),roughnessMapUv:En&&g(y.roughnessMap.channel),anisotropyMapUv:Wt&&g(y.anisotropyMap.channel),clearcoatMapUv:L&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&g(y.sheenRoughnessMap.channel),specularMapUv:it&&g(y.specularMap.channel),specularColorMapUv:xt&&g(y.specularColorMap.channel),specularIntensityMapUv:O&&g(y.specularIntensityMap.channel),transmissionMapUv:st&&g(y.transmissionMap.channel),thicknessMapUv:tt&&g(y.thicknessMap.channel),alphaMapUv:mt&&g(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(de||Rn),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!E.attributes.uv&&(ht||mt),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&de===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:nt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:P.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:ht&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:be&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Te,flipSided:y.side===Be,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&y.extensions.multiDraw===!0||at)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function x(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)_.push(I),_.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(_,y),d(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function m(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapPMREM),y.push(_.envMapMaxLod),y.push(_.envMapSize),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.diffuseRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.numSunLights),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numSunLightShadows),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.numLightProbeGrids),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function d(y,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let _=u[y.type],I;if(_){let R=ai[_];I=cf.clone(R.uniforms)}else I=y.uniforms;return I}function S(y,_){let I=h.get(_);return I!==void 0?++I.usedTimes:(I=new q_(i,_,y,s),l.push(I),h.set(_,I)),I}function M(y){if(--y.usedTimes===0){let _=l.indexOf(y);l[_]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:A}}function $_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function K_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,p,x,m,d){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:g,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:d},i[t]=v):(v.id=u.id,v.object=u,v.geometry=g,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=d),t++,v}function c(u,g,p,x,m,d,v){v.reversedDepth===!0&&(m=-m);let S=o(u,g,p,x,m,d);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(u,g,p,x,m,d){let v=o(u,g,p,x,m,d);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,g){e.length>1&&e.sort(u||K_),n.length>1&&n.sort(g||Cf),s.length>1&&s.sort(g||Cf)}function f(){for(let u=t,g=i.length;u<g;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Q_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new If,i.set(n,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Ct};break;case"SpotLight":e={position:new G,direction:new G,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ex=0;function nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ix(i){let t=new j_,e=tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new Vt,a=new Vt;function o(l){let h=0,f=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let g=0,p=0,x=0,m=0,d=0,v=0,S=0,M=0,T=0,A=0,y=0,_=0,I=0,R=0;l.sort(nx);for(let P=0,U=l.length;P<U;P++){let E=l[P],B=E.color,V=E.intensity,H=E.distance,F=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===qi?F=E.shadow.map.texture:F=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=B.r*V,f+=B.g*V,u+=B.b*V;else if(E.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(E.sh.coefficients[C],V);R++}else if(E.isSunLight){let C=t.get(E);if(C.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let D=E.shadow,X=e.get(E);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=F;let nt=D.getViewportCount();for(let ot=0;ot<nt;ot++)n.sunShadowMatrix[x+ot]=D.getMatrix(ot),n.sunShadowCascade[x+ot]=D._cascadeData[ot];x+=nt,p++}n.sun[g]=C,g++}else if(E.isDirectionalLight){let C=t.get(E);if(C.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let D=E.shadow,X=e.get(E);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=E.shadow.matrix,T++}n.directional[m]=C,m++}else if(E.isSpotLight){let C=t.get(E);C.position.setFromMatrixPosition(E.matrixWorld),C.color.copy(B).multiplyScalar(V),C.distance=H,C.coneCos=Math.cos(E.angle),C.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),C.decay=E.decay,n.spot[v]=C;let D=E.shadow;if(E.map&&(n.spotLightMap[_]=E.map,_++,D.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[v]=D.matrix,E.castShadow){let X=e.get(E);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=F,y++}v++}else if(E.isRectAreaLight){let C=t.get(E);C.color.copy(B).multiplyScalar(V),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=C,S++}else if(E.isPointLight){let C=t.get(E);if(C.color.copy(E.color).multiplyScalar(E.intensity),C.distance=E.distance,C.decay=E.decay,E.castShadow){let D=E.shadow,X=e.get(E);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,X.shadowCameraNear=D.camera.near,X.shadowCameraFar=D.camera.far,n.pointShadow[d]=X,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=E.shadow.matrix,A++}n.point[d]=C,d++}else if(E.isHemisphereLight){let C=t.get(E);C.skyColor.copy(E.color).multiplyScalar(V),C.groundColor.copy(E.groundColor).multiplyScalar(V),n.hemi[M]=C,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==g||N.directionalLength!==m||N.pointLength!==d||N.spotLength!==v||N.rectAreaLength!==S||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==T||N.numPointShadows!==A||N.numSpotShadows!==y||N.numSpotMaps!==_||N.numLightProbes!==R)&&(n.sun.length=g,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=d,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,N.sunLength=g,N.directionalLength=m,N.pointLength=d,N.spotLength=v,N.rectAreaLength=S,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=T,N.numPointShadows=A,N.numSpotShadows=y,N.numSpotMaps=_,N.numLightProbes=R,n.version=ex++)}function c(l,h){let f=0,u=0,g=0,p=0,x=0,m=0,d=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let M=l[v];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),u++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),p++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),g++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:n}}function Pf(i){let t=new ix(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function sx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pf(i),t.set(s,[o])):r>=a.length?(o=new Pf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`,ox=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],lx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Lf=new Vt,Qr=new G,Qc=new G;function cx(i,t,e){let n=new Bi,s=new Xt,r=new Xt,a=new le,o=new uo,c=new fo,l={},h=e.maxTextureSize,f={[Hi]:Be,[Be]:Hi,[Te]:Te},u=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let p=new ae;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let d=this.type;this.render=function(A,y,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Tu&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ds),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=d!==this.type;U&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(B=>B.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,B=A.length;E<B;E++){let V=A[E],H=V.shadow;if(H===void 0){Ot("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let F=H.getFrameExtents();s.multiply(F),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,H.mapSize.y=r.y));let C=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=C,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Qs){if(V.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qe(s.x,s.y,{format:qi,type:fn,minFilter:We,magFilter:We,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new yi(s.x,s.y,wn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=vi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Pe,H.map.depthTexture.magFilter=Pe}else V.isPointLight?(H.map=new ta(s.x),H.map.depthTexture=new Fr(s.x,Zn)):(H.map=new Qe(s.x,s.y),H.map.depthTexture=new yi(s.x,s.y,Zn)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=vi,this.type===Hr?(H.map.depthTexture.compareFunction=C?Vc:Gc,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Pe,H.map.depthTexture.magFilter=Pe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let D=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,_);let X=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:_.layers;for(let nt=0;nt<D;nt++){let ot=H.getCamera(nt);if(V.isPointLight){let k=H.camera,K=H.matrix,J=V.distance||k.far;J!==k.far&&(k.far=J,k.updateProjectionMatrix()),Qr.setFromMatrixPosition(V.matrixWorld),k.position.copy(Qr),Qc.copy(k.position),Qc.add(ox[nt]),k.up.copy(lx[nt]),k.lookAt(Qc),k.updateMatrixWorld(),K.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Lf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Lf,k.coordinateSystem,k.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(H.map),i.clear());let k=H.getViewport(nt);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),P.viewport(a)}n=H.getFrustum(nt),M(y,_,ot,V,X,this.type)}H.isPointLightShadow!==!0&&this.type===Qs&&v(H,_),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,N)};function v(A,y){let _=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Qe(s.x,s.y,{format:qi,type:fn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,_,u,x,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,_,g,x,null)}function S(A,y,_,I){let R=null,N=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)R=N;else if(R=_.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=R.uuid,U=y.uuid,E=l[P];E===void 0&&(E={},l[P]=E);let B=E[U];B===void 0&&(B=R.clone(),E[U]=B,y.addEventListener("dispose",T)),R=B}if(R.visible=y.visible,R.wireframe=y.wireframe,I===Qs?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=i.properties.get(R);P.light=_}return R}function M(A,y,_,I,R,N){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Qs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let E=t.update(A),B=A.material;if(Array.isArray(B)){let V=E.groups;for(let H=0,F=V.length;H<F;H++){let C=V[H],D=B[C.materialIndex];if(D&&D.visible){let X=S(A,D,I,N);A.onBeforeShadow(i,A,y,_,E,X,C),i.renderBufferDirect(_,null,E,X,A,C),A.onAfterShadow(i,A,y,_,E,X,C)}}}else if(B.visible){let V=S(A,B,I,N);A.onBeforeShadow(i,A,y,_,E,V,null),i.renderBufferDirect(_,null,E,V,A,null),A.onAfterShadow(i,A,y,_,E,V,null)}}let U=A.children;for(let E=0,B=U.length;E<B;E++)M(U[E],y,_,I,R,N)}function T(A){A.target.removeEventListener("dispose",T);for(let _ in l){let I=l[_],R=A.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function hx(i,t){function e(){let O=!1,st=new le,tt=null,vt=new le(0,0,0,0);return{setMask:function(mt){tt!==mt&&!O&&(i.colorMask(mt,mt,mt,mt),tt=mt)},setLocked:function(mt){O=mt},setClear:function(mt,_t,Ut,Qt,dt){dt===!0&&(mt*=Qt,_t*=Qt,Ut*=Qt),st.set(mt,_t,Ut,Qt),vt.equals(st)===!1&&(i.clearColor(mt,_t,Ut,Qt),vt.copy(st))},reset:function(){O=!1,tt=null,vt.set(-1,0,0,0)}}}function n(){let O=!1,st=!1,tt=null,vt=null,mt=null;return{setReversed:function(_t){if(st!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),st=_t;let Qt=mt;mt=null,this.setClear(Qt)}},getReversed:function(){return st},setTest:function(_t){_t?j(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(_t){tt!==_t&&!O&&(i.depthMask(_t),tt=_t)},setFunc:function(_t){if(st&&(_t=af[_t]),vt!==_t){switch(_t){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=_t}},setLocked:function(_t){O=_t},setClear:function(_t){mt!==_t&&(mt=_t,st&&(_t=1-_t),i.clearDepth(_t))},reset:function(){O=!1,tt=null,vt=null,mt=null,st=!1}}}function s(){let O=!1,st=null,tt=null,vt=null,mt=null,_t=null,Ut=null,Qt=null,dt=null;return{setTest:function(Ft){O||(Ft?j(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Ft){st!==Ft&&!O&&(i.stencilMask(Ft),st=Ft)},setFunc:function(Ft,Kt,wt){(tt!==Ft||vt!==Kt||mt!==wt)&&(i.stencilFunc(Ft,Kt,wt),tt=Ft,vt=Kt,mt=wt)},setOp:function(Ft,Kt,wt){(_t!==Ft||Ut!==Kt||Qt!==wt)&&(i.stencilOp(Ft,Kt,wt),_t=Ft,Ut=Kt,Qt=wt)},setLocked:function(Ft){O=Ft},setClear:function(Ft){dt!==Ft&&(i.clearStencil(Ft),dt=Ft)},reset:function(){O=!1,st=null,tt=null,vt=null,mt=null,_t=null,Ut=null,Qt=null,dt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},g=new WeakMap,p=[],x=null,m=!1,d=null,v=null,S=null,M=null,T=null,A=null,y=null,_=new Ct(0,0,0),I=0,R=!1,N=null,P=null,U=null,E=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,F=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(C)[1]),H=F>=1):C.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),H=F>=2);let D=null,X={},nt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),k=new le().fromArray(nt),K=new le().fromArray(ot);function J(O,st,tt,vt){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(O,_t),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<tt;Ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(st+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let rt={};rt[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Vs),Se(!1),de(Sc),j(i.CULL_FACE),kt(ds);function j(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ut(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function at(O,st){return u[O]!==st?(i.bindFramebuffer(O,st),u[O]=st,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function ht(O,st){let tt=p,vt=!1;if(O){tt=g.get(st),tt===void 0&&(tt=[],g.set(st,tt));let mt=O.textures;if(tt.length!==mt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ut=mt.length;_t<Ut;_t++)tt[_t]=i.COLOR_ATTACHMENT0+_t;tt.length=mt.length,vt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(tt)}function Et(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let $t={[ps]:i.FUNC_ADD,[Eu]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};$t[Cu]=i.MIN,$t[Iu]=i.MAX;let pt={[Pu]:i.ZERO,[Wi]:i.ONE,[Lu]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Nu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[Si]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Uu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(O,st,tt,vt,mt,_t,Ut,Qt,dt,Ft){if(O===ds){m===!0&&(ut(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),O!==tr){if(O!==d||Ft!==R){if((v!==ps||T!==ps)&&(i.blendEquation(i.FUNC_ADD),v=ps,T=ps),Ft)switch(O){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bc:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",O);break}else switch(O){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",O);break}S=null,M=null,A=null,y=null,_.set(0,0,0),I=0,d=O,R=Ft}return}mt=mt||st,_t=_t||tt,Ut=Ut||vt,(st!==v||mt!==T)&&(i.blendEquationSeparate($t[st],$t[mt]),v=st,T=mt),(tt!==S||vt!==M||_t!==A||Ut!==y)&&(i.blendFuncSeparate(pt[tt],pt[vt],pt[_t],pt[Ut]),S=tt,M=vt,A=_t,y=Ut),(Qt.equals(_)===!1||dt!==I)&&(i.blendColor(Qt.r,Qt.g,Qt.b,dt),_.copy(Qt),I=dt),d=O,R=!1}function re(O,st){O.side===Te?ut(i.CULL_FACE):j(i.CULL_FACE);let tt=O.side===Be;st&&(tt=!tt),Se(tt),O.blending===js&&O.transparent===!1?kt(ds):kt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let vt=O.stencilWrite;o.setTest(vt),vt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),be(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function de(O){O!==wu?(j(i.CULL_FACE),O!==P&&(O===Sc?i.cullFace(i.BACK):O===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),P=O}function Tn(O){O!==U&&(H&&i.lineWidth(O),U=O)}function be(O,st,tt){O?(j(i.POLYGON_OFFSET_FILL),(E!==st||B!==tt)&&(E=st,B=tt,a.getReversed()&&(st=-st,tt=-tt),i.polygonOffset(st,tt))):ut(i.POLYGON_OFFSET_FILL)}function tn(O){O?j(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function En(O){O===void 0&&(O=i.TEXTURE0+V-1),D!==O&&(i.activeTexture(O),D=O)}function Rn(O,st,tt){tt===void 0&&(D===null?tt=i.TEXTURE0+V-1:tt=D);let vt=X[tt];vt===void 0&&(vt={type:void 0,texture:void 0},X[tt]=vt),(vt.type!==O||vt.texture!==st)&&(D!==tt&&(i.activeTexture(tt),D=tt),i.bindTexture(O,st||rt[O]),vt.type=O,vt.texture=st)}function W(){let O=X[D];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Cn(){try{i.compressedTexImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function bt(){try{i.texSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Wt(){try{i.texStorage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function L(){try{i.texStorage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function b(){try{i.texImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Y(){try{i.texImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function ft(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function lt(O,st){f[O]!==st&&(i.pixelStorei(O,st),f[O]=st)}function gt(O){k.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),k.copy(O))}function Mt(O){K.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function et(O,st){let tt=l.get(st);tt===void 0&&(tt=new WeakMap,l.set(st,tt));let vt=tt.get(O);vt===void 0&&(vt=i.getUniformBlockIndex(st,O.name),i.uniformBlockBinding(st,vt,vt),tt.set(O,vt))}function it(O,st,tt){let mt=l.get(st).get(O);c[mt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,tt),c[mt]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},D=null,X={},u={},c={},g=new WeakMap,p=[],x=null,m=!1,d=null,v=null,S=null,M=null,T=null,A=null,y=null,_=new Ct(0,0,0),I=0,R=!1,N=null,P=null,U=null,E=null,B=null,k.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ut,bindFramebuffer:at,drawBuffers:ht,useProgram:Et,setBlending:kt,setMaterial:re,setFlipSided:Se,setCullFace:de,setLineWidth:Tn,setPolygonOffset:be,setScissorTest:tn,activeTexture:En,bindTexture:Rn,unbindTexture:W,compressedTexImage2D:Cn,compressedTexImage3D:we,texImage2D:b,texImage3D:Y,pixelStorei:lt,getParameter:ft,updateUBOMapping:et,uniformBlockBinding:it,texStorage2D:Wt,texStorage3D:L,texSubImage2D:Ae,texSubImage3D:bt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Bt,scissor:gt,viewport:Mt,reset:xt}}function ux(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap,f=new Set,u,g=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,b){return m?new OffscreenCanvas(L,b):Cr("canvas")}function v(L,b,Y){let ft=1,lt=Wt(L);if((lt.width>Y||lt.height>Y)&&(ft=Y/Math.max(lt.width,lt.height)),ft<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let gt=Math.floor(ft*lt.width),Mt=Math.floor(ft*lt.height);u===void 0&&(u=d(gt,Mt));let et=b?d(gt,Mt):u;return et.width=gt,et.height=Mt,et.getContext("2d").drawImage(L,0,0,gt,Mt),Ot("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+gt+"x"+Mt+")."),et}else return"data"in L&&Ot("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function S(L){return L.generateMipmaps}function M(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(L,b,Y,ft,lt,gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Mt;ft&&(Mt=t.get("EXT_texture_norm16"),Mt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=b;if(b===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8),Y===i.UNSIGNED_SHORT&&Mt&&(et=Mt.R16_EXT),Y===i.SHORT&&Mt&&(et=Mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8),Y===i.UNSIGNED_SHORT&&Mt&&(et=Mt.RG16_EXT),Y===i.SHORT&&Mt&&(et=Mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_SHORT&&Mt&&(et=Mt.RGB16_EXT),Y===i.SHORT&&Mt&&(et=Mt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),b===i.RGBA){let it=gt?Rr:ne.getTransfer(lt);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=it===pe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Mt&&(et=Mt.RGBA16_EXT),Y===i.SHORT&&Mt&&(et=Mt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(L,b){let Y;return L?b===null||b===Zn||b===gs?Y=i.DEPTH24_STENCIL8:b===wn?Y=i.DEPTH32F_STENCIL8:b===nr&&(Y=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zn||b===gs?Y=i.DEPTH_COMPONENT24:b===wn?Y=i.DEPTH_COMPONENT32F:b===nr&&(Y=i.DEPTH_COMPONENT16),Y}function _(L,b){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pe&&L.minFilter!==We?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function I(L){let b=new WeakRef(L);n.get(L).__ref=b,p.add(b),x.register(L,b,b)}function R(L){let b=n.get(L).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function N(L){U(L.target)}function P(L){E(L.target)}function U(L){L.removeEventListener("dispose",N),R(L),V(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function E(L){L.removeEventListener("dispose",P),R(L),F(L)}function B(){for(let L of p){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?E(b):U(b))}p.clear(),f.clear()}function V(L){let b=n.get(L);if(b.__webglInit===void 0)return;let Y=L.source,ft=g.get(Y);if(ft){let lt=ft[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&H(L),Object.keys(ft).length===0&&g.delete(Y)}n.remove(L)}function H(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let Y=L.source,ft=g.get(Y);delete ft[b.__cacheKey],a.memory.textures--}function F(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&U(Y),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(b.__webglFramebuffer[lt]))for(let gt=0;gt<b.__webglFramebuffer[lt].length;gt++)i.deleteFramebuffer(b.__webglFramebuffer[lt][gt]);else i.deleteFramebuffer(b.__webglFramebuffer[lt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let lt=0;lt<b.__webglFramebuffer.length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[lt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let lt=0;lt<b.__webglColorRenderbuffer.length;lt++)b.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[lt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ft=L.textures;for(let lt=0,gt=ft.length;lt<gt;lt++){let Mt=n.get(ft[lt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ft[lt])}n.remove(L)}let C=0;function D(){C=0}function X(){return C}function nt(L){C=L}function ot(){let L=C;return L>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function k(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function K(L,b){let Y=n.get(L);if(L.isVideoTexture&&Fe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let ft=L.image;if(ft===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{re(Y,L,b);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function J(L,b){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){re(Y,L,b);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function rt(L,b){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){re(Y,L,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function j(L,b){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){Se(Y,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let ut={[Qa]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},at={[Pe]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},ht={[$u]:i.NEVER,[Hc]:i.ALWAYS,[Ku]:i.LESS,[Gc]:i.LEQUAL,[Qu]:i.EQUAL,[Vc]:i.GEQUAL,[ju]:i.GREATER,[tf]:i.NOTEQUAL};function Et(L,b){if(b.type===wn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===We||b.magFilter===Co||b.magFilter===Wr||b.magFilter===bi||b.minFilter===We||b.minFilter===Co||b.minFilter===Wr||b.minFilter===bi)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ut[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ut[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ut[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pe||b.minFilter!==Wr&&b.minFilter!==bi||b.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $t(L,b){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",N),I(b));let ft=b.source,lt=g.get(ft);lt===void 0&&(lt={},g.set(ft,lt));let gt=k(b);if(gt!==L.__cacheKey){lt[gt]===void 0&&(lt[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),lt[gt].usedTimes++;let Mt=lt[L.__cacheKey];Mt!==void 0&&(lt[L.__cacheKey].usedTimes--,Mt.usedTimes===0&&H(b)),L.__cacheKey=gt,L.__webglTexture=lt[gt].texture}return Y}function pt(L,b,Y){return Math.floor(Math.floor(L/Y)/b)}function kt(L,b,Y,ft){let gt=L.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,ft,b.data);else{gt.sort((O,st)=>O.start-st.start);let Mt=0;for(let O=1;O<gt.length;O++){let st=gt[Mt],tt=gt[O],vt=st.start+st.count,mt=pt(tt.start,b.width,4),_t=pt(st.start,b.width,4);tt.start<=vt+1&&mt===_t&&pt(tt.start+tt.count-1,b.width,4)===mt?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++Mt,gt[Mt]=tt)}gt.length=Mt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,st=gt.length;O<st;O++){let tt=gt[O],vt=Math.floor(tt.start/4),mt=Math.ceil(tt.count/4),_t=vt%b.width,Ut=Math.floor(vt/b.width),Qt=mt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,_t,Ut,Qt,dt,Y,ft,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function re(L,b,Y){let ft=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ft=i.TEXTURE_3D);let lt=$t(L,b),gt=b.source;e.bindTexture(ft,L.__webglTexture,i.TEXTURE0+Y);let Mt=n.get(gt);if(gt.version!==Mt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let dt=ne.getPrimaries(ne.workingColorSpace),Ft=b.colorSpace===Ai?null:ne.getPrimaries(b.colorSpace),Kt=b.colorSpace===Ai||dt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let it=v(b.image,!1,s.maxTextureSize);it=Bt(b,it);let xt=r.convert(b.format,b.colorSpace),O=r.convert(b.type),st=A(b.internalFormat,xt,O,b.normalized,b.colorSpace,b.isVideoTexture);Et(ft,b);let tt,vt=b.mipmaps,mt=b.isVideoTexture!==!0,_t=Mt.__version===void 0||lt===!0,Ut=gt.dataReady,Qt=_(b,it);if(b.isDepthTexture)st=y(b.format===wi,b.type),_t&&(mt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,xt,O,null));else if(b.isDataTexture)if(vt.length>0){mt&&_t&&e.texStorage2D(i.TEXTURE_2D,Qt,st,vt[0].width,vt[0].height);for(let dt=0,Ft=vt.length;dt<Ft;dt++)tt=vt[dt],mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,xt,O,tt.data):e.texImage2D(i.TEXTURE_2D,dt,st,tt.width,tt.height,0,xt,O,tt.data);b.generateMipmaps=!1}else mt?(_t&&e.texStorage2D(i.TEXTURE_2D,Qt,st,it.width,it.height),Ut&&kt(b,it,xt,O)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,xt,O,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){mt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,st,vt[0].width,vt[0].height,it.depth);for(let dt=0,Ft=vt.length;dt<Ft;dt++)if(tt=vt[dt],b.format!==Nn)if(xt!==null)if(mt){if(Ut)if(b.layerUpdates.size>0){let Kt=$c(tt.width,tt.height,b.format,b.type);for(let wt of b.layerUpdates){let ge=tt.data.subarray(wt*Kt/tt.data.BYTES_PER_ELEMENT,(wt+1)*Kt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,wt,tt.width,tt.height,1,xt,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,it.depth,xt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,st,tt.width,tt.height,it.depth,0,tt.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,it.depth,xt,O,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,st,tt.width,tt.height,it.depth,0,xt,O,tt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{mt&&_t&&e.texStorage2D(i.TEXTURE_2D,Qt,st,vt[0].width,vt[0].height);for(let dt=0,Ft=vt.length;dt<Ft;dt++)tt=vt[dt],b.format!==Nn?xt!==null?mt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,xt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,st,tt.width,tt.height,0,tt.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,xt,O,tt.data):e.texImage2D(i.TEXTURE_2D,dt,st,tt.width,tt.height,0,xt,O,tt.data)}else if(b.isDataArrayTexture)if(mt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,st,it.width,it.height,it.depth),Ut)if(b.layerUpdates.size>0){let dt=$c(it.width,it.height,b.format,b.type);for(let Ft of b.layerUpdates){let Kt=it.data.subarray(Ft*dt/it.data.BYTES_PER_ELEMENT,(Ft+1)*dt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,it.width,it.height,1,xt,O,Kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,O,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,xt,O,it.data);else if(b.isData3DTexture)mt?(_t&&e.texStorage3D(i.TEXTURE_3D,Qt,st,it.width,it.height,it.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,O,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,xt,O,it.data);else if(b.isFramebufferTexture){if(_t)if(mt)e.texStorage2D(i.TEXTURE_2D,Qt,st,it.width,it.height);else{let dt=it.width,Ft=it.height;for(let Kt=0;Kt<Qt;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,st,dt,Ft,0,xt,O,null),dt>>=1,Ft>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),it.parentNode!==dt){dt.appendChild(it),f.add(b),dt.onpaint=Ft=>{let Kt=Ft.changedElements;for(let wt of f)Kt.includes(wt.image)&&(wt.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let Kt=i.RGBA,wt=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Kt,wt,ge,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(mt&&_t){let dt=Wt(vt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,st,dt.width,dt.height)}for(let dt=0,Ft=vt.length;dt<Ft;dt++)tt=vt[dt],mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,xt,O,tt):e.texImage2D(i.TEXTURE_2D,dt,st,xt,O,tt);b.generateMipmaps=!1}else if(mt){if(_t){let dt=Wt(it);e.texStorage2D(i.TEXTURE_2D,Qt,st,dt.width,dt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,O,it)}else e.texImage2D(i.TEXTURE_2D,0,st,xt,O,it);S(b)&&b.mipmapsAutoUpdate===!0&&M(ft),Mt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Se(L,b,Y){if(b.image.length!==6)return;let ft=$t(L,b),lt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let gt=n.get(lt);if(lt.version!==gt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Y);let Mt=ne.getPrimaries(ne.workingColorSpace),et=b.colorSpace===Ai?null:ne.getPrimaries(b.colorSpace),it=b.colorSpace===Ai||Mt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let xt=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,st=[];for(let wt=0;wt<6;wt++)!xt&&!O?st[wt]=v(b.image[wt],!0,s.maxCubemapSize):st[wt]=O?b.image[wt].image:b.image[wt],st[wt]=Bt(b,st[wt]);let tt=st[0],vt=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),_t=A(b.internalFormat,vt,mt,b.normalized,b.colorSpace),Ut=b.isVideoTexture!==!0,Qt=gt.__version===void 0||ft===!0,dt=lt.dataReady,Ft=_(b,tt);Et(i.TEXTURE_CUBE_MAP,b);let Kt;if(b.isDepthTexture){if(_t=y(b.format===wi,b.type),Qt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,tt.width,tt.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,tt.width,tt.height,0,vt,mt,null)}else if(xt){Ut&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,_t,tt.width,tt.height);for(let wt=0;wt<6;wt++){Kt=st[wt].mipmaps;for(let ge=0;ge<Kt.length;ge++){let Ge=Kt[ge];b.format!==Nn?vt!==null?Ut?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ge,0,0,Ge.width,Ge.height,vt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ge,_t,Ge.width,Ge.height,0,Ge.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ge,0,0,Ge.width,Ge.height,vt,mt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ge,_t,Ge.width,Ge.height,0,vt,mt,Ge.data)}}}else{if(Kt=b.mipmaps,Ut&&Qt){Kt.length>0&&Ft++;let wt=Wt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(O){Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,st[wt].width,st[wt].height,vt,mt,st[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,st[wt].width,st[wt].height,0,vt,mt,st[wt].data);for(let ge=0;ge<Kt.length;ge++){let Ii=Kt[ge].image[wt].image;Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ge+1,0,0,Ii.width,Ii.height,vt,mt,Ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ge+1,_t,Ii.width,Ii.height,0,vt,mt,Ii.data)}}else{Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,vt,mt,st[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,vt,mt,st[wt]);for(let ge=0;ge<Kt.length;ge++){let Ge=Kt[ge];Ut?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ge+1,0,0,vt,mt,Ge.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ge+1,_t,vt,mt,Ge.image[wt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function de(L,b,Y,ft,lt,gt){let Mt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),it=A(Y.internalFormat,Mt,et,Y.normalized,Y.colorSpace),xt=n.get(b),O=n.get(Y);if(O.__renderTarget=b,!xt.__hasExternalTextures){let st=Math.max(1,b.width>>gt),tt=Math.max(1,b.height>>gt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,gt,it,st,tt,b.depth,0,Mt,et,null):e.texImage2D(lt,gt,it,st,tt,0,Mt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,lt,O.__webglTexture,0,Ae(b)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,lt,O.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(L,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let ft=b.depthTexture,lt=ft&&ft.isDepthTexture?ft.type:null,gt=y(b.stencilBuffer,lt),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(b),gt,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(b),gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,L)}else{let ft=b.textures;for(let lt=0;lt<ft.length;lt++){let gt=ft[lt],Mt=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),it=A(gt.internalFormat,Mt,et,gt.normalized,gt.colorSpace);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(b),it,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(b),it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(L,b,Y){let ft=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(b.depthTexture);lt.__renderTarget=b;let gt=ft?b.depthTexture.image[0]:b.depthTexture.image;(!lt.__webglTexture||gt.width!==b.width||gt.height!==b.height)&&(gt.width=b.width,gt.height=b.height,b.depthTexture.needsUpdate=!0),ft?j(b.depthTexture,0):K(b.depthTexture,0);let Mt=lt.__webglTexture,et=Ae(b),it=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,xt=b.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===vi)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,it,Mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,xt,it,Mt,0);else if(b.depthTexture.format===wi)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,it,Mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,xt,it,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(L){let b=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ft=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ft){let lt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ft.removeEventListener("dispose",lt)};ft.addEventListener("dispose",lt),b.__depthDisposeCallback=lt}b.__boundDepthTexture=ft}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let ft=0;ft<6;ft++)be(b.__webglFramebuffer[ft],L,ft);else L.texture.mipmaps.length>0?be(b.__webglFramebuffer[0],L,0):be(b.__webglFramebuffer,L,0);else if(Y){b.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ft]),b.__webglDepthbuffer[ft]===void 0)b.__webglDepthbuffer[ft]=i.createRenderbuffer(),Tn(b.__webglDepthbuffer[ft],L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,gt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Tn(b.__webglDepthbuffer,L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(L,b,Y){let ft=n.get(L);b!==void 0&&de(ft.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&tn(L)}function Rn(L){let b=L.texture,Y=n.get(L),ft=n.get(b);L.addEventListener("dispose",P),I(L);let lt=L.textures,gt=L.isWebGLCubeRenderTarget===!0,Mt=lt.length>1;if(Mt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=b.version,a.memory.textures++),gt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(b.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let it=0;it<b.mipmaps.length;it++)Y.__webglFramebuffer[et][it]=i.createFramebuffer()}else Y.__webglFramebuffer[et]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<b.mipmaps.length;et++)Y.__webglFramebuffer[et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let et=0,it=lt.length;et<it;et++){let xt=n.get(lt[et]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&bt(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<lt.length;et++){let it=lt[et];Y.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let xt=r.convert(it.format,it.colorSpace),O=r.convert(it.type),st=A(it.internalFormat,xt,O,it.normalized,it.colorSpace,L.isXRRenderTarget===!0),tt=Ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,st,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Tn(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Et(i.TEXTURE_CUBE_MAP,b);for(let et=0;et<6;et++)if(b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)de(Y.__webglFramebuffer[et][it],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else de(Y.__webglFramebuffer[et],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let et=0,it=lt.length;et<it;et++){let xt=lt[et],O=n.get(xt),st=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,O.__webglTexture),Et(st,xt),de(Y.__webglFramebuffer,L,xt,i.COLOR_ATTACHMENT0+et,st,0),S(xt)&&M(st)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ft.__webglTexture),Et(et,b),b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)de(Y.__webglFramebuffer[it],L,b,i.COLOR_ATTACHMENT0,et,it);else de(Y.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,et,0);S(b)?M(et):b.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&tn(L)}function W(L){let b=L.textures;for(let Y=0,ft=b.length;Y<ft;Y++){let lt=b[Y];if(S(lt)&&lt.mipmapsAutoUpdate===!0){let gt=T(L),Mt=n.get(lt).__webglTexture;e.bindTexture(gt,Mt),M(gt),e.unbindTexture()}}}let Cn=[];function we(L){if(L.samples>0){if(bt(L)===!1){let b=L.textures,Y=L.width,ft=L.height,lt=i.COLOR_BUFFER_BIT,gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(L),et=b.length>1;if(et)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let O=n.get(b[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,Y,ft,0,0,Y,ft,lt,i.NEAREST),c===!0&&(Cn.length=0,Cn.push(i.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Cn.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let O=n.get(b[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ae(L){return Math.min(s.maxSamples,L.samples)}function bt(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Fe(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Bt(L,b){let Y=L.colorSpace,ft=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Er&&Y!==Ai&&(ne.getTransfer(Y)===pe?(ft!==Nn||lt!==pn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",Y)),b}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=ot,this.resetTextureUnits=D,this.getTextureUnits=X,this.setTextureUnits=nt,this.setTexture2D=K,this.setTexture2DArray=J,this.setTexture3D=rt,this.setTextureCube=j,this.rebindTextures=En,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=de,this.useMultisampledRTT=bt,this.dispose=B}function fx(i,t){function e(n,s=Ai){let r,a=ne.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===kc)return i.RGB;if(n===Nn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Xi)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Oo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===Go||n===Vo||n===Ho||n===Wo||n===Jr||n===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===Go)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ho)return r.COMPRESSED_R11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===$r||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:dx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,g=null,p=null,x=typeof XRWebGLBinding<"u",m=new rh,d={},v=e.getContextAttributes(),S=null,M=null,T=[],A=[],y=new Xt,_=null,I=null,R=new yn;R.viewport=new le;let N=new yn;N.viewport=new le;let P=[R,N],U=new Ao,E=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=T[k];return K===void 0&&(K=new qs,T[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=T[k];return K===void 0&&(K=new qs,T[k]=K),K.getGripSpace()},this.getHand=function(k){let K=T[k];return K===void 0&&(K=new qs,T[k]=K),K.getHandSpace()};function V(k){let K=A.indexOf(k.inputSource);if(K===-1)return;let J=T[K];J!==void 0&&(J.update(k.inputSource,k.frame,l||a),J.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",F);for(let k=0;k<T.length;k++){let K=A[k];K!==null&&(A[k]=null,T[k].disconnect(K))}E=null,B=null,m.reset();for(let k in d)delete d[k];if(t.setRenderTarget(S),g=null,u=null,f=null,s=null,M=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(y.width,y.height,!1),I!==null){let k=I.camera;k.fov=I.fov,k.zoom=I.zoom,k.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,rt=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=v.stencil?wi:vi,rt=v.stencil?gs:Zn);let ut={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Qe(u.textureWidth,u.textureHeight,{format:Nn,type:pn,depthTexture:new yi(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Qe(g.framebufferWidth,g.framebufferHeight,{format:Nn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(k){for(let K=0;K<k.removed.length;K++){let J=k.removed[K],rt=A.indexOf(J);rt>=0&&(A[rt]=null,T[rt].disconnect(J))}for(let K=0;K<k.added.length;K++){let J=k.added[K],rt=A.indexOf(J);if(rt===-1){for(let ut=0;ut<T.length;ut++)if(ut>=A.length){A.push(J),rt=ut;break}else if(A[ut]===null){A[ut]=J,rt=ut;break}if(rt===-1)break}let j=T[rt];j&&j.connect(J)}}function C(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let K=k.near,J=k.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(J=m.depthFar)),U.near=N.near=R.near=K,U.far=N.far=R.far=J,(E!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),E=U.near,B=U.far),U.layers.mask=k.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let rt=k.parent,j=U.cameras;C(U,rt);for(let ut=0;ut<j.length;ut++)C(j[ut],rt);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&k.isPerspectiveCamera&&(I={camera:k,fov:k.fov,zoom:k.zoom}),D(k,U,rt)};function D(k,K,J){J===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(J.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=eo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(k){return d[k]};let X=null;function nt(k,K){if(h=K.getViewerPose(l||a),p=K,h!==null){let J=h.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let rt=!1;J.length!==U.cameras.length&&(U.cameras.length=0,rt=!0);for(let ht=0;ht<J.length;ht++){let Et=J[ht],$t=null;if(g!==null)$t=g.getViewport(Et);else{let kt=f.getViewSubImage(u,Et);$t=kt.viewport,ht===0&&(t.setRenderTargetTextures(M,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(M))}let pt=P[ht];pt===void 0&&(pt=new yn,pt.layers.enable(ht),pt.viewport=new le,P[ht]=pt),pt.matrix.fromArray(Et.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Et.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set($t.x,$t.y,$t.width,$t.height),ht===0&&(U.matrix.copy(pt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),rt===!0&&U.cameras.push(pt)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ht=f.getDepthInformation(J[0]);ht&&ht.isValid&&ht.texture&&m.init(ht,s.renderState)}if(j&&j.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let ht=0;ht<J.length;ht++){let Et=J[ht].camera;if(Et){let $t=d[Et];$t||($t=new Or,d[Et]=$t);let pt=f.getCameraImage(Et);$t.sourceTexture=pt}}}}for(let J=0;J<T.length;J++){let rt=A[J],j=T[J];rt!==null&&j!==void 0&&j.update(rt,K,l||a)}X&&X(k,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let ot=new Df;ot.setAnimationLoop(nt),this.setAnimationLoop=function(k){X=k},this.dispose=function(){}}},mx=new Vt,Hf=new Ht;Hf.set(-1,0,0,0,1,0,0,0,1);function gx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Yc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,S,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&g(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),p(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,v,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Be&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Be&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Be&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _x(i,t,e,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(p(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(v,T);let A=t.render.frame;r[v.id]!==A&&(l(v),r[v.id]=A)}function c(v){let S=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,y=M.length;A<y;A++){let _=M[A];if(Array.isArray(_))for(let I=0,R=_.length;I<R;I++)h(_[I],A,I,T);else h(_,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,T){if(u(v,S,M,T)===!0){let A=v.__offset,y=v.value;if(Array.isArray(y)){let _=0;for(let I=0;I<y.length;I++){let R=y[I],N=x(R,!0);f(R,v.__data,_),_+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function f(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function u(v,S,M,T){let A=v.value,y=S+"_"+M;if(Array.isArray(A)){T[y]===void 0&&(T[y]=[]);let _=T[y],I=!1;for(let R=0;R<A.length;R++)g(A[R],_,R)===!0&&(I=!0);return I}return g(A,T,y)}function g(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let T=S[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,T=16;for(let y=0,_=S.length;y<_;y++){let I=Array.isArray(S[y])?S[y]:[S[y]];for(let R=0,N=I.length;R<N;R++){let P=I[R],U=Array.isArray(P.value)?P.value:[P.value],E=Array.isArray(S[y])||Array.isArray(P.value),B=M;for(let H=0,F=U.length;H<F;H++){let C=U[H],D=x(C,E),X=M%T,nt=X%D.boundary,ot=X+nt;M+=nt,ot!==0&&T-ot<D.storage&&(M+=T-ot),H===0&&(B=M),M+=D.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((M-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let A=M%T;return A>0&&(M+=T-A),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:d}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function vx(){return ri===null&&(ri=new ni(xx,16,16,qi,fn),ri.name="DFG_LUT",ri.minFilter=We,ri.magFilter=We,ri.wrapS=jn,ri.wrapT=jn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Yi=class{constructor(t={}){let{canvas:e=nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=g,m=new Set([Uo,No,Do]),d=new Set([pn,Zn,nr,gs,Po,Lo]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,A=null,y=[],_=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,P=null,U=null,E=null,B=null;this._outputColorSpace=Je;let V=0,H=0,F=null,C=-1,D=null,X=new le,nt=new le,ot=null,k=new Ct(0),K=0,J=e.width,rt=e.height,j=1,ut=null,at=null,ht=new le(0,0,J,rt),Et=new le(0,0,J,rt),$t=!1,pt=new Bi,kt=new ro,re=!1,Se=!1,de=new Vt,Tn=new G,be=new le,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function Rn(){return F===null?j:1}let W=n;function Cn(w,z){return e.getContext(w,z)}let we,Ae,bt,Fe,Bt,Wt,L,b,Y,ft,lt,gt,Mt,et,it,xt,O,st,tt,vt,mt,_t,Ut;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),W===null){let z="webgl2";if(W=Cn(z,w),W===null)throw Cn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(w){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Gt("WebGLRenderer: "+w.message),w}function Qt(){we=new Ig(W),we.init(),mt=new fx(W,we),Ae=new vg(W,we,t,mt),bt=new hx(W,we),Ae.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),U=W.createFramebuffer(),E=W.createFramebuffer(),B=W.createFramebuffer(),Fe=new Dg(W),Bt=new $_,Wt=new ux(W,we,bt,Bt,Ae,mt,Fe),L=new Cg(R),b=new Up(W),_t=new _g(W,b),Y=new Pg(W,b,Fe,_t),ft=new Ug(W,Y,b,_t,Fe),st=new Ng(W,Ae,Wt),it=new yg(Bt),lt=new J_(R,L,we,Ae,_t,it),gt=new gx(R,Bt),Mt=new Q_,et=new sx(we),O=new gg(R,L,bt,ft,p,c),xt=new cx(R,ft,Ae),Ut=new _x(W,Fe,Ae,bt),tt=new xg(W,we,Fe),vt=new Lg(W,we,Fe),Fe.programs=lt.programs,R.capabilities=Ae,R.extensions=we,R.properties=Bt,R.renderLists=Mt,R.shadowMap=xt,R.state=bt,R.info=Fe}x!==pn&&(I=new Og(x,e.width,e.height,o,s,r));let dt=new ah(R,W);this.xr=dt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let w=we.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=we.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(J,rt,!1))},this.getSize=function(w){return w.set(J,rt)},this.setSize=function(w,z,$=!0){if(dt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,rt=z,e.width=Math.floor(w*j),e.height=Math.floor(z*j),$===!0&&(e.style.width=w+"px",e.style.height=z+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(J*j,rt*j).floor()},this.setDrawingBufferSize=function(w,z,$){J=w,rt=z,j=$,e.width=Math.floor(w*$),e.height=Math.floor(z*$),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(x===pn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(X)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,z,$,q){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,z,$,q),bt.viewport(X.copy(ht).multiplyScalar(Rn()).round())},this.getScissor=function(w){return w.copy(Et)},this.setScissor=function(w,z,$,q){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,z,$,q),bt.scissor(nt.copy(Et).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(w){bt.setScissorTest($t=w)},this.setOpaqueSort=function(w){ut=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,$=!0){let q=0;if(w){let Z=!1;if(F!==null){let St=F.texture.format;Z=m.has(St)}if(Z){let St=F.texture.type,Rt=d.has(St),yt=O.getClearColor(),Tt=O.getClearAlpha(),Dt=yt.r,Yt=yt.g,te=yt.b;Rt?(v[0]=Dt,v[1]=Yt,v[2]=te,v[3]=Tt,W.clearBufferuiv(W.COLOR,0,v)):(S[0]=Dt,S[1]=Yt,S[2]=te,S[3]=Tt,W.clearBufferiv(W.COLOR,0,S))}else q|=W.COLOR_BUFFER_BIT}z&&(q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&W.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),O.dispose(),Mt.dispose(),et.dispose(),Wt.dispose(),Bt.dispose(),L.dispose(),ft.dispose(),Y.dispose(),_t.dispose(),Ut.dispose(),lt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Nh),dt.removeEventListener("sessionend",Uh),ns.stop()};function Ft(w){w.preventDefault(),Xc("WebGLRenderer: Context Lost."),N=!0}function Kt(){Xc("WebGLRenderer: Context Restored."),N=!1;let w=Fe.autoReset,z=xt.enabled,$=xt.autoUpdate,q=xt.needsUpdate,Z=xt.type;Qt(),Fe.autoReset=w,xt.enabled=z,xt.autoUpdate=$,xt.needsUpdate=q,xt.type=Z}function wt(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let z=w.target;z.removeEventListener("dispose",ge),Ge(z)}function Ge(w){Ii(w),Bt.remove(w)}function Ii(w){let z=Bt.get(w).programs;z!==void 0&&(z.forEach(function($){lt.releaseProgram($)}),w.isShaderMaterial&&lt.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,$,q,Z,St){z===null&&(z=tn);let Rt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,yt=zd(w,z,$,q,Z);bt.setMaterial(q,Rt);let Tt=$.index,Dt=1;if(q.wireframe===!0){if(Tt=Y.getWireframeAttribute($),Tt===void 0)return;Dt=2}let Yt=$.drawRange,te=$.attributes.position,It=Yt.start*Dt,ee=(Yt.start+Yt.count)*Dt;St!==null&&(It=Math.max(It,St.start*Dt),ee=Math.min(ee,(St.start+St.count)*Dt)),Tt!==null?(It=Math.max(It,0),ee=Math.min(ee,Tt.count)):te!=null&&(It=Math.max(It,0),ee=Math.min(ee,te.count));let De=ee-It;if(De<0||De===1/0)return;_t.setup(Z,q,yt,$,Tt);let ve,xe=tt;if(Tt!==null&&(ve=b.get(Tt),xe=vt,xe.setIndex(ve)),Z.isMesh)q.wireframe===!0?(bt.setLineWidth(q.wireframeLinewidth*Rn()),xe.setMode(W.LINES)):xe.setMode(W.TRIANGLES);else if(Z.isLine){let en=q.linewidth;en===void 0&&(en=1),bt.setLineWidth(en*Rn()),Z.isLineSegments?xe.setMode(W.LINES):Z.isLineLoop?xe.setMode(W.LINE_LOOP):xe.setMode(W.LINE_STRIP)}else Z.isPoints?xe.setMode(W.POINTS):Z.isSprite&&xe.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(we.get("WEBGL_multi_draw"))xe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let en=Z._multiDrawStarts,Pt=Z._multiDrawCounts,ln=Z._multiDrawCount,ue=Tt?b.get(Tt).bytesPerElement:1,is=Bt.get(q).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)is.setValue(W,"_gl_DrawID",nn),xe.render(en[nn]/ue,Pt[nn])}else if(Z.isInstancedMesh)xe.renderInstances(It,De,Z.count);else if($.isInstancedBufferGeometry){let en=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pt=Math.min($.instanceCount,en);xe.renderInstances(It,De,Pt)}else xe.render(It,De)};function Dh(w,z,$,q){P!==null&&w.isNodeMaterial&&P.setObject(q,w),re===!0&&it.setState(w,$,!1),w.transparent===!0&&w.side===Te&&w.forceSinglePass===!1?(w.side=Be,w.needsUpdate=!0,gr(w,z,q),w.side=Hi,w.needsUpdate=!0,gr(w,z,q),w.side=Te):gr(w,z,q)}this.compile=function(w,z,$=null){$===null&&($=w),P!==null&&P.renderStart(w,z,$),A=et.get($),A.init(z),_.push(A),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),w!==$&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),Se=this.localClippingEnabled,re=it.init(this.clippingPlanes,Se),re===!0&&it.setGlobalState(this.clippingPlanes,z),P!==null&&xt.render(A.state.shadowsArray,$,z);let q=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let St=Z.material;if(St)if(Array.isArray(St))for(let Rt=0;Rt<St.length;Rt++){let yt=St[Rt];Dh(yt,$,z,Z),q.add(yt)}else Dh(St,$,z,Z),q.add(St)}),A=_.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(w,z,$=null){let q=this.compile(w,z,$);return new Promise(Z=>{function St(){if(q.forEach(function(Rt){let Tt=Bt.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&q.delete(Rt)}),q.size===0){Z(w);return}setTimeout(St,10)}we.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Gl=null;function Od(w){Gl&&Gl(w)}function Nh(){ns.stop()}function Uh(){ns.start()}let ns=new Df;ns.setAnimationLoop(Od),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(w){Gl=w,dt.setAnimationLoop(w),w===null?ns.stop():ns.start()},dt.addEventListener("sessionstart",Nh),dt.addEventListener("sessionend",Uh),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;P!==null&&P.renderStart(w,z);let $=dt.enabled===!0&&dt.isPresenting===!0,q=I!==null&&(F===null||$)&&I.begin(R,F);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,z,F),A=et.get(w,_.length),A.init(z),A.state.textureUnits=Wt.getTextureUnits(),_.push(A),de.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?kt.setFromArrayCamera(z):pt.setFromProjectionMatrix(de,Pn,z.reversedDepth),Se=this.localClippingEnabled,re=it.init(this.clippingPlanes,Se),T=Mt.get(w,y.length),T.init(),y.push(T),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&Vl(Rt,z,-1/0,R.sortObjects)}Vl(w,z,0,R.sortObjects),T.finish(),P!==null&&P.updateLights(A.state.lightsArray),R.sortObjects===!0&&T.sort(ut,at),En=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,En&&O.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),re===!0&&it.beginShadows();let Z=A.state.shadowsArray;if(xt.render(Z,w,z),re===!0&&it.endShadows(),(q&&I.hasRenderPass())===!1){let Rt=T.opaque,yt=T.transmissive;if(A.setupLights(),z.isArrayCamera){let Tt=z.cameras;if(yt.length>0)for(let Dt=0,Yt=Tt.length;Dt<Yt;Dt++){let te=Tt[Dt];Oh(Rt,yt,w,te)}En&&O.render(w);for(let Dt=0,Yt=Tt.length;Dt<Yt;Dt++){let te=Tt[Dt];Fh(T,w,te,te.viewport)}}else yt.length>0&&Oh(Rt,yt,w,z),En&&O.render(w),Fh(T,w,z)}F!==null&&H===0&&(Wt.updateMultisampleRenderTarget(F),Wt.updateRenderTargetMipmap(F)),q&&I.end(R),w.isScene===!0&&w.onAfterRender(R,w,z),_t.resetDefaultState(),C=-1,D=null,_.pop(),_.length>0?(A=_[_.length-1],Wt.setTextureUnits(A.state.textureUnits),re===!0&&it.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,P!==null&&P.renderEnd()};function Vl(w,z,$,q){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Rt=z.isArrayCamera?kt:pt;if(!w.frustumCulled||w.intersectsFrustum(Rt)){q&&be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(de);let yt=ft.update(w),Tt=w.material;Tt.visible&&T.push(w,yt,Tt,$,be.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let Rt=z.isArrayCamera?kt:pt;if(!w.frustumCulled||w.intersectsFrustum(Rt)){let yt=ft.update(w),Tt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),be.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),be.copy(yt.boundingSphere.center)),be.applyMatrix4(w.matrixWorld).applyMatrix4(de)),Array.isArray(Tt)){let Dt=yt.groups;for(let Yt=0,te=Dt.length;Yt<te;Yt++){let It=Dt[Yt],ee=Tt[It.materialIndex];ee&&ee.visible&&T.push(w,yt,ee,$,be.z,It,z)}}else Tt.visible&&T.push(w,yt,Tt,$,be.z,null,z)}}}let St=w.children;for(let Rt=0,yt=St.length;Rt<yt;Rt++)Vl(St[Rt],z,$,q)}function Fh(w,z,$,q){let{opaque:Z,transmissive:St,transparent:Rt}=w;A.setupLightsView($),re===!0&&it.setGlobalState(R.clippingPlanes,$),q&&bt.viewport(X.copy(q)),Z.length>0&&da(Z,z,$),St.length>0&&da(St,z,$),Rt.length>0&&da(Rt,z,$),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Oh(w,z,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let It=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Qe(1,1,{generateMipmaps:!0,type:It?fn:pn,minFilter:bi,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let St=A.state.transmissionRenderTarget[q.id],Rt=q.viewport||X;St.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(St),R.getClearColor(k),K=R.getClearAlpha(),K<1&&R.setClearColor(16777215,.5),R.clear(),En&&O.render($);let Yt=R.toneMapping;R.toneMapping=si;let te=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),re===!0&&it.setGlobalState(R.clippingPlanes,q),da(w,$,q),Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St),we.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ee=0,De=z.length;ee<De;ee++){let ve=z[ee],{object:xe,geometry:en,material:Pt,group:ln}=ve;if(Pt.side===Te&&xe.layers.test(q.layers)){let ue=Pt.side;Pt.side=Be,Pt.needsUpdate=!0,Bh(xe,$,q,en,Pt,ln),Pt.side=ue,Pt.needsUpdate=!0,It=!0}}It===!0&&(Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St))}R.setRenderTarget(yt,Tt,Dt),R.setClearColor(k,K),te!==void 0&&(q.viewport=te),R.toneMapping=Yt}function da(w,z,$){let q=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,St=w.length;Z<St;Z++){let Rt=w[Z],{object:yt,geometry:Tt,group:Dt}=Rt,Yt=Rt.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),yt.layers.test($.layers)&&Bh(yt,z,$,Tt,Yt,Dt)}}function Bh(w,z,$,q,Z,St){P!==null&&Z.isNodeMaterial&&P.setObject(w,Z),w.onBeforeRender(R,z,$,q,Z,St),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(R,z,$,q,w,St),Z.transparent===!0&&Z.side===Te&&Z.forceSinglePass===!1?(Z.side=Be,Z.needsUpdate=!0,R.renderBufferDirect($,z,q,Z,w,St),Z.side=Hi,Z.needsUpdate=!0,R.renderBufferDirect($,z,q,Z,w,St),Z.side=Te):R.renderBufferDirect($,z,q,Z,w,St),w.onAfterRender(R,z,$,q,Z,St)}function zh(w){let z=0;for(let $ of w)$.texture!==null&&z++;return z}function gr(w,z,$){z.isScene!==!0&&(z=tn);let q=Bt.get(w),Z=A.state.lights,St=A.state.shadowsArray,Rt=Z.state.version,yt=lt.getParameters(w,Z.state,St,z,$,A.state.lightProbeGridArray),Tt=lt.getProgramCacheKey(yt),Dt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=L.get(w.envMap||q.environment,Yt),q.envMapRotation=q.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",ge),Dt=new Map,q.programs=Dt,q.programVariants=new Map);let te=Dt.get(Tt);if(te!==void 0){if(q.currentProgram===te&&q.lightsStateVersion===Rt)return Gh(w,yt),te}else yt.uniforms=lt.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,$,yt),w.onBeforeCompile(yt,R),te=lt.acquireProgram(yt,Tt),Dt.set(Tt,te),q.uniforms=yt.uniforms;let It=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=it.uniform),Gh(w,yt),q.needsLights=Gd(w),q.lightsStateVersion=Rt,q.needsLights&&(It.ambientLightColor.value=Z.state.ambient,It.lightProbe.value=Z.state.probe,It.sunLights.value=Z.state.sun,It.sunLightShadows.value=Z.state.sunShadow,It.directionalLights.value=Z.state.directional,It.directionalLightShadows.value=Z.state.directionalShadow,It.spotLights.value=Z.state.spot,It.spotLightShadows.value=Z.state.spotShadow,It.rectAreaLights.value=Z.state.rectArea,It.ltc_1.value=Z.state.rectAreaLTC1,It.ltc_2.value=Z.state.rectAreaLTC2,It.pointLights.value=Z.state.point,It.pointLightShadows.value=Z.state.pointShadow,It.hemisphereLights.value=Z.state.hemi,It.sunShadowMatrix.value=Z.state.sunShadowMatrix,It.sunShadowCascade.value=Z.state.sunShadowCascade,It.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,It.spotLightMatrix.value=Z.state.spotLightMatrix,It.spotLightMap.value=Z.state.spotLightMap,It.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=zh(A.state.lightProbeGridArray),q.currentProgram=te,q.uniformsList=null,te}function Bd(w,z,$,q,Z){let St=Bt.get(w),Rt=St.currentProgram.id+","+q+","+Z,yt=St.programVariants.get(Rt);return yt===void 0?(yt=gr(w,z,$),St.programVariants.set(Rt,yt)):(St.currentProgram=yt,St.uniformsList=null,St.outputColorSpace=q,St.toneMapping=Z),yt}function kh(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=sr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Gh(w,z){let $=Bt.get(w);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function zd(w,z,$,q,Z){z.isScene!==!0&&(z=tn),Wt.resetTextureUnits();let St=z.fog,Rt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,yt=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ne.workingColorSpace,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Dt=L.get(q.envMap||Rt,Tt),Yt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,te=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!$.morphAttributes.position,ee=!!$.morphAttributes.normal,De=!!$.morphAttributes.color,ve=si;q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ve=R.toneMapping);let xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,en=xe!==void 0?xe.length:0,Pt=Bt.get(q),ln=A.state.lights;if(re===!0&&(Se===!0||w!==D)){let Ce=w===D&&q.id===C;it.setState(q,w,Ce)}let ue=!1,is=!1;q.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ln.state.version||Z.isBatchedMesh&&Pt.batching===!1||!Z.isBatchedMesh&&Pt.batching===!0||Z.isBatchedMesh&&Pt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Pt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Pt.instancing===!1||!Z.isInstancedMesh&&Pt.instancing===!0||Z.isSkinnedMesh&&Pt.skinning===!1||!Z.isSkinnedMesh&&Pt.skinning===!0||Z.isInstancedMesh&&Pt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Pt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Pt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Pt.instancingMorph===!1&&Z.morphTexture!==null||Pt.envMap!==Dt||q.fog===!0&&Pt.fog!==St||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==it.numPlanes||Pt.numIntersection!==it.numIntersection)||Pt.vertexAlphas!==Yt||Pt.vertexTangents!==te||Pt.morphTargets!==It||Pt.morphNormals!==ee||Pt.morphColors!==De||Pt.morphTargetsCount!==en||Pt.numLightProbeGrids!==zh(A.state.lightProbeGridArray)?ue=!0:(Pt.outputColorSpace!==yt||Pt.toneMapping!==ve)&&(is=!0):(ue=!0,Pt.__version=q.version);let nn=Pt.currentProgram;(ue===!0||is===!0)&&(nn=is===!0?Bd(q,z,Z,yt,ve):gr(q,z,Z),P&&q.isNodeMaterial&&P.onUpdateProgram(q,nn,Pt));let pa=!1,Pi=!1,ss=!1,oe=nn.getUniforms(),Ze=Pt.uniforms;if(bt.useProgram(nn.program)&&(pa=!0,Pi=!0,ss=!0),q.id!==C&&(C=q.id,Pi=!0),pa||D!==w){bt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),oe.setValue(W,"projectionMatrix",w.projectionMatrix),oe.setValue(W,"viewMatrix",w.matrixWorldInverse);let Ve=oe.map.cameraPosition;Ve!==void 0&&Ve.setValue(W,Tn.setFromMatrixPosition(w.matrixWorld)),Ae.logarithmicDepthBuffer&&oe.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&oe.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),D!==w&&(D=w,Pi=!0,ss=!0)}if(Pt.needsLights&&(ln.state.sunShadowMap.length>0&&oe.setValue(W,"sunShadowMap",ln.state.sunShadowMap,Wt),ln.state.directionalShadowMap.length>0&&oe.setValue(W,"directionalShadowMap",ln.state.directionalShadowMap,Wt),ln.state.spotShadowMap.length>0&&oe.setValue(W,"spotShadowMap",ln.state.spotShadowMap,Wt),ln.state.pointShadowMap.length>0&&oe.setValue(W,"pointShadowMap",ln.state.pointShadowMap,Wt)),Z.isSkinnedMesh){oe.setOptional(W,Z,"bindMatrix"),oe.setOptional(W,Z,"bindMatrixInverse");let Ce=Z.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),oe.setValue(W,"boneTexture",Ce.boneTexture,Wt))}Z.isBatchedMesh&&(oe.setOptional(W,Z,"batchingTexture"),oe.setValue(W,"batchingTexture",Z._matricesTexture,Wt),oe.setOptional(W,Z,"batchingIdTexture"),oe.setValue(W,"batchingIdTexture",Z._indirectTexture,Wt),oe.setOptional(W,Z,"batchingColorTexture"),Z._colorsTexture!==null&&oe.setValue(W,"batchingColorTexture",Z._colorsTexture,Wt));let zn=$.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&st.update(Z,$,nn),(Pi||Pt.receiveShadow!==Z.receiveShadow)&&(Pt.receiveShadow=Z.receiveShadow,oe.setValue(W,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(Ze.envMapIntensity.value=z.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=vx()),Pi){if(oe.setValue(W,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&kd(Ze,ss),St&&q.fog===!0&&gt.refreshFogUniforms(Ze,St),gt.refreshMaterialUniforms(Ze,q,j,rt,A.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ce=M,Ve=0;for(let ui of A.state.lightProbeGridArray)ui.texture!==null&&(Ce.textures[Ve]=ui.texture,Ce.min[Ve]=ui.boundingBox.min,Ce.max[Ve]=ui.boundingBox.max,Ce.resolution[Ve]=ui.resolution,Ve++);for(let ui in Ce)Ce[ui].length=Ve;Ze.probesSH.value=Ce.textures,Ze.probesMin.value=Ce.min,Ze.probesMax.value=Ce.max,Ze.probesResolution.value=Ce.resolution}sr.upload(W,kh(Pt),Ze,Wt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(sr.upload(W,kh(Pt),Ze,Wt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&oe.setValue(W,"center",Z.center),oe.setValue(W,"modelViewMatrix",Z.modelViewMatrix),oe.setValue(W,"normalMatrix",Z.normalMatrix),oe.setValue(W,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ce=q.uniformsGroups;for(let Ve=0,ui=Ce.length;Ve<ui;Ve++){let Hh=Ce[Ve];Ut.update(Hh,nn),Ut.bind(Hh,nn)}}return nn}function kd(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Gd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,z,$){let q=Bt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=z,Bt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let $=Bt.get(w);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,$=0){F=w,V=z,H=$;let q=null,Z=!1,St=!1;if(w){let yt=Bt.get(w);if(yt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(W.FRAMEBUFFER,yt.__webglFramebuffer),X.copy(w.viewport),nt.copy(w.scissor),ot=w.scissorTest,bt.viewport(X),bt.scissor(nt),bt.setScissorTest(ot),C=-1;return}else if(yt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(yt.__hasExternalTextures)Wt.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(yt.__boundDepthTexture!==Yt){if(Yt!==null&&Bt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}let Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(St=!0);let Dt=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[z])?q=Dt[z][$]:q=Dt[z],Z=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?q=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?q=Dt[$]:q=Dt,X.copy(w.viewport),nt.copy(w.scissor),ot=w.scissorTest}else X.copy(ht).multiplyScalar(j).floor(),nt.copy(Et).multiplyScalar(j).floor(),ot=$t;if($!==0&&(q=U),bt.bindFramebuffer(W.FRAMEBUFFER,q)&&bt.drawBuffers(w,q),bt.viewport(X),bt.scissor(nt),bt.setScissorTest(ot),Z){let yt=Bt.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,yt.__webglTexture,$)}else if(St){let yt=z;for(let Tt=0;Tt<w.textures.length;Tt++){let Dt=Bt.get(w.textures[Tt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Tt,Dt.__webglTexture,$,yt)}}else if(w!==null&&$!==0){let yt=Bt.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yt.__webglTexture,$)}C=-1};function Vh(w){let z=Bt.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=Ae.textureFormatReadable(w.format),z.__typeReadable=Ae.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,$,q,Z,St,Rt,yt=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){bt.bindFramebuffer(W.FRAMEBUFFER,Tt);try{let Dt=w.textures[yt],Yt=Dt.format,te=Dt.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+yt);let It=Vh(Dt);if(It.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-q&&$>=0&&$<=w.height-Z&&W.readPixels(z,$,q,Z,mt.convert(Yt),mt.convert(te),St)}finally{let Dt=F!==null?Bt.get(F).__webglFramebuffer:null;bt.bindFramebuffer(W.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,z,$,q,Z,St,Rt,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(z>=0&&z<=w.width-q&&$>=0&&$<=w.height-Z){bt.bindFramebuffer(W.FRAMEBUFFER,Tt);let Dt=w.textures[yt],Yt=Dt.format,te=Dt.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+yt);let It=Vh(Dt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ee),W.bufferData(W.PIXEL_PACK_BUFFER,St.byteLength,W.STREAM_READ),W.readPixels(z,$,q,Z,mt.convert(Yt),mt.convert(te),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let De=F!==null?Bt.get(F).__webglFramebuffer:null;bt.bindFramebuffer(W.FRAMEBUFFER,De);let ve=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await rf(W,ve,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ee),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,St),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ee),W.deleteSync(ve),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(w.image.width*q),St=Math.floor(w.image.height*q),Rt=z!==null?z.x:0,yt=z!==null?z.y:0;Wt.setTexture2D(w,0),W.copyTexSubImage2D(W.TEXTURE_2D,$,0,0,Rt,yt,Z,St),bt.unbindTexture()},this.copyTextureToTexture=function(w,z,$=null,q=null,Z=0,St=0){let Rt,yt,Tt,Dt,Yt,te,It,ee,De,ve=w.isCompressedTexture?w.mipmaps[St]:w.image;if($!==null)Rt=$.max.x-$.min.x,yt=$.max.y-$.min.y,Tt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,Yt=$.min.y,te=$.isBox3?$.min.z:0;else{let oe=Math.pow(2,-Z);Rt=Math.floor(ve.width*oe),yt=Math.floor(ve.height*oe),w.isDataArrayTexture?Tt=ve.depth:w.isData3DTexture?Tt=Math.floor(ve.depth*oe):Tt=1,Dt=0,Yt=0,te=0}q!==null?(It=q.x,ee=q.y,De=q.z):(It=0,ee=0,De=0);let xe=mt.convert(z.format),en=mt.convert(z.type),Pt;z.isData3DTexture?(Wt.setTexture3D(z,0),Pt=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Wt.setTexture2DArray(z,0),Pt=W.TEXTURE_2D_ARRAY):(Wt.setTexture2D(z,0),Pt=W.TEXTURE_2D),bt.activeTexture(W.TEXTURE0),bt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),bt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),bt.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);let ln=bt.getParameter(W.UNPACK_ROW_LENGTH),ue=bt.getParameter(W.UNPACK_IMAGE_HEIGHT),is=bt.getParameter(W.UNPACK_SKIP_PIXELS),nn=bt.getParameter(W.UNPACK_SKIP_ROWS),pa=bt.getParameter(W.UNPACK_SKIP_IMAGES);bt.pixelStorei(W.UNPACK_ROW_LENGTH,ve.width),bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ve.height),bt.pixelStorei(W.UNPACK_SKIP_PIXELS,Dt),bt.pixelStorei(W.UNPACK_SKIP_ROWS,Yt),bt.pixelStorei(W.UNPACK_SKIP_IMAGES,te);let Pi=w.isDataArrayTexture||w.isData3DTexture,ss=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let oe=Bt.get(w),Ze=Bt.get(z),zn=Bt.get(oe.__renderTarget),Ce=Bt.get(Ze.__renderTarget);bt.bindFramebuffer(W.READ_FRAMEBUFFER,zn.__webglFramebuffer),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ve=0;Ve<Tt;Ve++)Pi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,Z,te+Ve),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,St,De+Ve)),W.blitFramebuffer(Dt,Yt,Dt+Rt,Yt+yt,It,ee,It+Rt,ee+yt,W.DEPTH_BUFFER_BIT,W.NEAREST);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||Bt.has(w)){let oe=Bt.get(w),Ze=Bt.get(z);bt.bindFramebuffer(W.READ_FRAMEBUFFER,E),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,B);for(let zn=0;zn<Tt;zn++)Pi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,oe.__webglTexture,Z,te+zn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,oe.__webglTexture,Z),ss?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ze.__webglTexture,St,De+zn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ze.__webglTexture,St),Z!==0?W.blitFramebuffer(Dt,Yt,Dt+Rt,Yt+yt,It,ee,It+Rt,ee+yt,W.COLOR_BUFFER_BIT,W.NEAREST):ss?W.copyTexSubImage3D(Pt,St,It,ee,De+zn,Dt,Yt,Rt,yt):W.copyTexSubImage2D(Pt,St,It,ee,Dt,Yt,Rt,yt);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ss?w.isDataTexture||w.isData3DTexture?W.texSubImage3D(Pt,St,It,ee,De,Rt,yt,Tt,xe,en,ve.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(Pt,St,It,ee,De,Rt,yt,Tt,xe,ve.data):W.texSubImage3D(Pt,St,It,ee,De,Rt,yt,Tt,xe,en,ve):w.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,St,It,ee,Rt,yt,xe,en,ve.data):w.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,St,It,ee,ve.width,ve.height,xe,ve.data):W.texSubImage2D(W.TEXTURE_2D,St,It,ee,Rt,yt,xe,en,ve);bt.pixelStorei(W.UNPACK_ROW_LENGTH,ln),bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ue),bt.pixelStorei(W.UNPACK_SKIP_PIXELS,is),bt.pixelStorei(W.UNPACK_SKIP_ROWS,nn),bt.pixelStorei(W.UNPACK_SKIP_IMAGES,pa),St===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(Pt),bt.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),bt.unbindTexture()},this.resetState=function(){V=0,H=0,F=null,bt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};function Xf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ae;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let g=i[u].index;for(let p=0;p<g.count;++p)f.push(g.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Wf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let g=[];for(let x=0;x<a[h].length;++x)g.push(a[h][x][u]);let p=Wf(g);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Wf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new $e(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,g=h.count;u<g;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ye=(i,t,e)=>i+(t-i)*e,yx=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),_l=(i,t,e)=>{let n=yx((e-i)/(t-i));return n*n*(3-2*n)};function xs(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Q(i,t,{at:e=[0,0,0],turn:n=[0,0,0],size:s=[1,1,1]}={}){let r=i.index?i.toNonIndexed():i.clone();for(let l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);r.applyMatrix4(new Vt().compose(new G(...e),new Ie().setFromEuler(new Wn(...n)),new G(...s)));let a=r.attributes.position.count,o=new Float32Array(a*3),c=new Ct(t);for(let l=0;l<a;l++)c.toArray(o,l*3);return r.setAttribute("color",new $e(o,3)),r}var ce=i=>Xf(i),Lt=(i,t,e)=>new ii(i,t,e),qt=(i,t,e,n=8)=>new Oe(i,t,e,n);function An(i,t,e,{cast:n=!0,receive:s=!1}={}){let r=new Dr(i,t,e.length),a=new Vt,o=new Ie,c=new G,l=new G,h=new G(0,1,0),f=e.some(g=>g.tint),u=new Ct(1,1,1);return e.forEach((g,p)=>{let x=g.size??1;Array.isArray(x)?c.set(...x):c.setScalar(x),r.setMatrixAt(p,a.compose(l.set(...g.at),o.setFromAxisAngle(h,g.turn||0),c)),f&&r.setColorAt(p,g.tint||u)}),r.castShadow=n,r.receiveShadow=s,r.frustumCulled=!1,r}var oh={value:0};function qf(i,t=.05){return i.onBeforeCompile=e=>{e.uniforms.uTime=oh,e.vertexShader=`uniform float uTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 w = instanceMatrix[3].xz;
      float h = position.y * position.y;
      transformed.x += h * ${t.toFixed(3)} * (sin(uTime * 1.3 + w.x * 0.35 + w.y * 0.2) + 0.4 * sin(uTime * 2.9 + w.y * 1.7));
      transformed.z += h * ${(t*.6).toFixed(3)} * sin(uTime * 1.1 + w.y * 0.3 + w.x * 0.13);
      #endif`)},i.customProgramCacheKey=()=>"sway"+t,i}var Ms=Math.hypot,ie=(i,t)=>(e,n,s)=>{let r=(e-i[0])/t[0],a=(n-i[1])/t[1],o=(s-i[2])/t[2],c=Ms(r,a,o),l=Ms(r/t[0],a/t[1],o/t[2]);return l<1e-9?-Math.min(...t):c*(c-1)/l},fe=(i,t,e,n)=>{let s=[t[0]-i[0],t[1]-i[1],t[2]-i[2]],r=s[0]**2+s[1]**2+s[2]**2;return(a,o,c)=>{let l=Math.min(1,Math.max(0,((a-i[0])*s[0]+(o-i[1])*s[1]+(c-i[2])*s[2])/r));return Ms(a-i[0]-l*s[0],o-i[1]-l*s[1],c-i[2]-l*s[2])-(e+(n-e)*l)}},Mx=(i,t,e)=>(n,s,r)=>{let a=Ms(n-i[0],r-i[2])-t,o=Math.abs(s-i[1])-e;return Math.min(Math.max(a,o),0)+Ms(Math.max(a,0),Math.max(o,0))-.006},xl=(i,t,e,n,s,r)=>(a,o,c)=>{let l=Math.min(1,Math.max(0,(o-i)/(t-i))),h=e+(s-e)*l,f=n+(r-n)*l;return Math.max((Ms(a/h,c/f)-1)*Math.min(h,f),i-o,o-t)};function Kf(i,t,e,n,s){let[r,a]=e,o=[0,1,2].map(P=>Math.ceil((a[P]-r[P])/n)+1),c=(P,U,E)=>P+o[0]*(U+o[1]*E),l=new Float32Array(o[0]*o[1]*o[2]),h=(P,U,E,B=i)=>{let V=1e9;for(let H of B){let F=H.sdf(P,U,E),C=H.k??s,D=Math.max(C-Math.abs(V-F),0)/C;V=Math.min(V,F)-D*D*C*.25}return V},f=4,u=f*n*.9+s*.5,g=new Map,p=(P,U,E)=>Math.floor(P/f)+1e3*(Math.floor(U/f)+1e3*Math.floor(E/f));for(let P=0;P<o[2];P+=f)for(let U=0;U<o[1];U+=f)for(let E=0;E<o[0];E+=f){let B=h(r[0]+(E+1.5)*n,r[1]+(U+1.5)*n,r[2]+(P+1.5)*n),V=Math.abs(B)>u*1.6,H=V?null:i.filter(F=>F.sdf(r[0]+(E+1.5)*n,r[1]+(U+1.5)*n,r[2]+(P+1.5)*n)<s+f*n*2.4);H&&g.set(p(E,U,P),H);for(let F=P;F<Math.min(P+f,o[2]);F++)for(let C=U;C<Math.min(U+f,o[1]);C++)for(let D=E;D<Math.min(E+f,o[0]);D++)l[c(D,C,F)]=V?B:h(r[0]+D*n,r[1]+C*n,r[2]+F*n,H)}let x=new Int32Array(l.length).fill(-1),m=[],d=[],v=[0,1,2,3,4,5,6,7].map(P=>[P&1,P>>1&1,P>>2&1]),S=[];for(let P=0;P<8;P++)for(let U of[1,2,4])P&U||S.push([P,P|U]);for(let P=0;P<o[2]-1;P++)for(let U=0;U<o[1]-1;U++)for(let E=0;E<o[0]-1;E++){let B=E+o[0]*(U+o[1]*P),V=o[0],H=o[0]*o[1],F=l[B]>0;if(l[B+1]>0===F&&l[B+V]>0===F&&l[B+V+1]>0===F&&l[B+H]>0===F&&l[B+H+1]>0===F&&l[B+H+V]>0===F&&l[B+H+V+1]>0===F)continue;let C=v.map(([nt,ot,k])=>l[c(E+nt,U+ot,P+k)]);if(C.every(nt=>nt>0)||C.every(nt=>nt<=0))continue;let D=[0,0,0],X=0;for(let[nt,ot]of S){if(C[nt]>0==C[ot]>0)continue;let k=C[nt]/(C[nt]-C[ot]);for(let K=0;K<3;K++)D[K]+=v[nt][K]+k*(v[ot][K]-v[nt][K]);X++}x[c(E,U,P)]=m.length/3,m.push(r[0]+(E+D[0]/X)*n,r[1]+(U+D[1]/X)*n,r[2]+(P+D[2]/X)*n)}let M=(P,U,E,B,V)=>V?d.push(P,E,U,P,B,E):d.push(P,U,E,P,E,B);for(let P=1;P<o[2]-1;P++)for(let U=1;U<o[1]-1;U++)for(let E=1;E<o[0]-1;E++){let B=l[c(E,U,P)]>0;B!==l[c(E+1,U,P)]>0&&M(x[c(E,U-1,P-1)],x[c(E,U,P-1)],x[c(E,U,P)],x[c(E,U-1,P)],B),B!==l[c(E,U+1,P)]>0&&M(x[c(E-1,U,P-1)],x[c(E-1,U,P)],x[c(E,U,P)],x[c(E,U,P-1)],B),B!==l[c(E,U,P+1)]>0&&M(x[c(E-1,U-1,P)],x[c(E,U-1,P)],x[c(E,U,P)],x[c(E-1,U,P)],B)}let T=m.length/3,A=[],y=[],_=[],I=[],R=n*.5;for(let P=0;P<T;P++){let[U,E,B]=[m[P*3],m[P*3+1],m[P*3+2]],V=g.get(p(...[U,E,B].map((k,K)=>Math.floor((k-r[K])/n))))||i,H=[h(U+R,E,B,V)-h(U-R,E,B,V),h(U,E+R,B,V)-h(U,E-R,B,V),h(U,E,B+R,V)-h(U,E,B-R,V)],F=Ms(...H)||1;A.push(H[0]/F,H[1]/F,H[2]/F);let C=1e9,D=0,X=new Map;for(let k of V){let K=k.sdf(U,E,B);K<C&&(C=K,D=k.tone);let J=t.indexOf(k.bone);X.set(J,Math.min(X.get(J)??1e9,K))}if(typeof D=="function"){let k=D,K={};for(let J of[-1,0,1])for(let rt of[-1,0,1]){let j=k(U+J*n*.5,E+rt*n*.5,B);K[j]=(K[j]||0)+1/9}D=Object.entries(K).map(([J,rt])=>[+J,rt])}I.push(D);let nt=[...X].map(([k,K])=>[k,Math.exp(-(K-C)/(s*.55))]).sort((k,K)=>K[1]-k[1]).slice(0,4),ot=nt.reduce((k,K)=>k+K[1],0);for(let k=0;k<4;k++)y.push(nt[k]?.[0]??0),_.push((nt[k]?.[1]??0)/ot)}let N=new ae;return N.setAttribute("position",new Nt(m,3)),N.setAttribute("normal",new Nt(A,3)),N.setAttribute("skinIndex",new cs(y,4)),N.setAttribute("skinWeight",new Nt(_,4)),N.setIndex(d),N.userData.tone=I,N}var qe={hips:[0,.95,0],chest:[0,1.14,0],head:[0,1.5,0]};for(let[i,t]of[["L",1],["R",-1]])Object.assign(qe,{["arm"+i]:[.182*t,1.425,0],["fore"+i]:[.335*t,1.2,-.01],["thigh"+i]:[.092*t,.92,0],["shin"+i]:[.112*t,.5,.012],["foot"+i]:[.124*t,.085,-.008]});var ch=i=>[.505*i,.98,.02],na={hips:null,chest:"hips",head:"chest",armL:"chest",armR:"chest",foreL:"armL",foreR:"armR",thighL:"hips",thighR:"hips",shinL:"thighL",shinR:"thighR",footL:"shinL",footR:"shinR"},hh=Object.keys(na);function Sx({hat:i=null,hair:t="short",vest:e=!1,slim:n=!1,sleeves:s="long",beard:r=!1,open:a=!1,coat:o=!1,blazer:c=!1,bib:l=!1,boots:h=!1,apron:f=!1,pack:u=!1,print:g=!1,check:p=!1,work:x=!1,zip:m=!1,yoke:d=!1,hood:v=!1,tie:S=!1,stripe:M=!1}={},T=.0145){let A=n?.9:1,y=[],_=(F,C,D,X)=>y.push({bone:F,tone:C,sdf:D,k:X}),I=(F,C,D)=>Math.abs(Math.abs(F)-C)<D,R=F=>F>.01,N=!o&&!c&&!l&&!f&&!m&&!a&&!g,P=(F,C)=>((F%.07+.07)%.07<.02?1:0)+((C%.07+.07)%.07<.02?1:0),U=(F,C,D)=>p?[1,9,10][P(F,C)]:d&&D>1.345?7:M&&Math.abs(D-1.2)<.017?9:1,E=(F,C,D)=>{if(u&&R(D)&&I(F,.098,.019)&&C>1.13)return 7;if(o){if(R(D)){let X=.034+Math.max(0,C-1.3)*.12+Math.max(0,1.1-C)*.06;if(Math.abs(F)<X)return C>.97?5:2;if(Math.abs(F)<X+.016)return 7;if(C>1.2&&Math.abs(F)<X+.05-Math.abs(C-1.33)*.28)return 10;if(I(F,.115,.045)&&Math.abs(C-.93)<.007||F>.07&&F<.125&&Math.abs(C-1.27)<.006)return 7}return 1}if(c){if(R(D)){let X=C>1.12?.008+(C-1.12)*.24:-1;if(S&&Math.abs(F)<.013+Math.max(0,1.4-C)*.03&&C>1.13)return 9;if(Math.abs(F)<X)return 5;if(C>1.12&&Math.abs(F)<X+.034-Math.abs(C-1.33)*.12)return 7;if(Math.abs(F)<.007&&C<1.12)return 10;if(Math.hypot(F,C-1.085)<.011||I(F,.105,.036)&&Math.abs(C-.985)<.008)return 7}return 1}return l&&(C<1.07||R(D)&&Math.abs(F)<.1&&C<1.31||I(F,.083,.019)&&C>1.29||!R(D)&&C<1.16)?R(D)&&C>1.17&&C<1.265&&Math.abs(F)<.056&&!(C<1.255&&C>1.18&&Math.abs(F)<.046)||Math.abs(C-1.055)<.009?11:2:f&&(R(D)&&Math.abs(F)<.118&&C<1.34||R(D)&&I(F,.075,.013)&&C>=1.34||Math.abs(C-1.05)<.016)?Math.abs(C-1.05)<.01?12:5:g&&Math.sin(F*46+Math.sin(C*31)*1.6)+Math.sin(C*52+D*30)>.75?7:N&&C<.985?2:N&&C<1.012?R(D)&&Math.abs(F)<.014?7:11:R(D)&&Math.abs(F)<(m?.009:.006)&&!g&&!a||m&&R(D)&&I(F,.1+(C-1.08)*.25,.008)&&C>1.04&&C<1.13?10:U(F,C,C)},B=(F,C,D)=>N&&C>1.012?1:N&&C>.985||x&&D>-.004&&C>.4&&C<.6?11:2;_("chest",E,ie([0,1.3,-.005],[.162*A,.185,.108*A])),_("chest",E,fe([-.13*A,1.425,-.005],[.13*A,1.425,-.005],.062,.062)),_("hips",E,ie([0,1.09,0],[n?.122:.142,.16,.1*A])),_("hips",B,ie([0,.935,-.004],[.152,.115,.113])),o&&_("hips",E,xl(.5,1.14,.212,.172,.16,.122),.02),c&&_("hips",E,xl(.84,1.14,.174,.134,.156,.118),.02),m&&_("hips",E,xl(.9,1.14,.17,.132,.158,.12),.02),f&&_("hips",(F,C,D)=>D<=.02?2:Math.abs(C-.88)<.007&&Math.abs(F)<.1?12:5,(F,C,D)=>Math.max(xl(.5,1.05,.19,.15,.158,.125)(F,C,D),.03-D),.015),u&&(_("chest",7,ie([0,1.27,-.165],[.135,.2,.095]),.01),_("chest",7,ie([0,1.15,-.2],[.1,.09,.08]),.01));let V=(F,C,D)=>R(D)&&Math.abs(F)<.009||R(D)&&I(F,.095,.034)&&Math.abs(C-1.085)<.008?12:5;if(e&&(_("chest",V,ie([0,1.27,-.002],[.17*A,.2,.122*A]),.012),_("chest",5,ie([0,1.468,-.012],[.078,.032,.07]),.012),_("hips",V,ie([0,1.06,0],[.152*A,.14,.117*A]),.012)),v&&_("chest",d?7:1,ie([0,1.452,-.082],[.108,.056,.05]),.014),e||_("chest",(F,C,D)=>c||o||a?R(D)&&Math.abs(F)<.05?5:o||c?7:10:d?7:10,ie([0,1.478,-.012],[.07,.026,.064]),.008),_("head",14,fe([0,1.45,-.012],[0,1.57,.004],.051,.049)),_("head",0,ie([0,1.655,.008],[.073,.104,.09]),.02),_("head",0,ie([0,1.605,.03],[.052,.058,.058]),.03),_("head",0,fe([0,1.662,.092],[0,1.632,.106],.007,.011),.012),["short","full","bun","ponytail"].includes(t))for(let F of[1,-1])_("head",0,ie([.079*F,1.642,-.006],[.011,.027,.018]),.004);if(_("head",t==="short"||t==="full"?(F,C,D)=>C<1.685&&(D<.05||Math.abs(F)>.05)?13:4:4,ie([0,1.685,-.012],[.082,.088,.096]),.004),t==="short"&&(_("head",4,fe([-.034,1.758,.04],[.04,1.752,.052],.026,.02),.022),_("head",4,ie([0,1.752,-.02],[.066,.036,.074]),.02)),t==="bun"||t==="ponytail")for(let F of[1,-1])_("head",4,fe([.012*F,1.758,.052],[.07*F,1.69,.034],.018,.013),.012);if(t==="bob"&&_("head",4,ie([0,1.625,-.042],[.088,.115,.07]),.02),t==="shoulder"){_("head",4,ie([0,1.6,-.05],[.09,.135,.062]),.02);for(let F of[1,-1])_("head",4,fe([.072*F,1.69,.004],[.09*F,1.525,-.012],.03,.026),.02)}if(t==="full"&&_("head",4,ie([.008,1.742,.016],[.076,.05,.086]),.014),t==="ponytail"&&(_("head",4,ie([0,1.715,-.095],[.032,.032,.032]),.012),_("head",4,fe([0,1.7,-.115],[0,1.5,-.135],.032,.014),.012)),t==="long"){_("head",4,ie([0,1.575,-.058],[.1,.175,.062]),.02);for(let F of[1,-1])_("head",4,fe([.07*F,1.7,.01],[.1*F,1.54,-.004],.032,.036),.02),_("head",4,fe([.1*F,1.54,-.004],[.105*F,1.385,.05],.036,.022),.02)}if(t==="curly"){_("head",4,ie([0,1.64,-.055],[.105,.13,.07]),.02);for(let F of[1,-1])for(let[C,D,X,nt]of[[.05,1.755,.02,.042],[.085,1.705,-.005,.042],[.104,1.64,-.012,.042],[.112,1.575,-.02,.042],[.1,1.51,-.02,.038],[.05,1.77,-.05,.045]])_("head",4,ie([C*F,D,X],[nt,nt,nt]),.012)}if(r){_("head",6,ie([0,1.598,.036],[.06,.056,.06]),.006);for(let F of[1,-1])_("head",6,fe([.064*F,1.665,.022],[.05*F,1.6,.034],.014,.022),.008)}a&&_("chest",5,ie([0,1.22,.034],[.098,.24,.088]),.006),t==="bun"&&_("head",4,ie([0,1.735,-.09],[.042,.042,.042]),.012),i==="sun"&&(_("head",4,Mx([0,1.708,.004],.168,.006),.012),_("head",4,ie([0,1.73,0],[.092,.082,.102]),.012)),i==="cap"&&(_("head",8,ie([0,1.728,-.012],[.086,.064,.098]),.006),_("head",7,ie([0,1.708,.118],[.074,.013,.075]),.004),_("head",7,ie([0,1.79,-.012],[.012,.008,.012]),.003));for(let[F,C]of[["L",1],["R",-1]]){let D=qe["arm"+F],X=qe["fore"+F],nt=[.455*C,1.035,.012],ot=[nt[0]-D[0],nt[1]-D[1]],k=Math.hypot(...ot),K=(j,ut)=>((j-D[0])*ot[0]+(ut-D[1])*ot[1])/k,J=(j,ut)=>((j-D[0])*ot[1]-(ut-D[1])*ot[0])/k,rt=(j,ut,at)=>{let ht=K(j,ut);return(s==="short"?ht>.17:ht>k-.034)?10:M&&Math.abs(ht-.17)<.016?9:p?U(ht,J(j,ut),0):d&&ht<.05?7:1};_("arm"+F,s==="short"?(j,ut,at)=>K(j,ut)>.2?0:rt(j,ut,at):rt,fe(D,X,.058*A,.046*A)),s==="short"&&_("arm"+F,rt,fe(D,[D[0]+(X[0]-D[0])*.62,D[1]+(X[1]-D[1])*.62,D[2]],.061*A,.06*A),.006),_("fore"+F,s==="long"?rt:0,fe(X,nt,.044*A,.033*A)),_("fore"+F,0,fe(nt,ch(C),.027,.03),.01),_("fore"+F,0,fe([.494*C,.99,.022],[.512*C,.935,.034],.028,.016),.014),_("fore"+F,0,fe([.474*C,1.004,.036],[.47*C,.962,.066],.014,.011),.01),_("thigh"+F,B,fe([.088*C,.9,0],qe["shin"+F],.088*A,.064)),_("shin"+F,B,fe(qe["shin"+F],[.124*C,.11,-.008],.063,.053)),h&&_("shin"+F,15,fe([.115*C,.375,.006],[.115*C,.355,.006],.08,.08),.004),h&&_("shin"+F,3,fe([.117*C,.36,.006],[.124*C,.1,-.006],.077,.064),.008),_("foot"+F,(j,ut,at)=>ut<.018?15:3,fe([.125*C,.05,-.02],[.142*C,.036,.135],.05,.036),.014)}return Kf(y,hh,[[-.6,-.03,-.24],[.6,1.85,.26]],T,.05)}var lh=new Map,Yf=(i,t)=>{let e=JSON.stringify([i,t]);return lh.has(e)||lh.set(e,Sx(i,t)),lh.get(e)},ys=new G(1,0,0),Zf=new G(0,1,0),Zi=i=>new G(...i),Jf={armL:Zi(qe.foreL).sub(Zi(qe.armL)).normalize(),armR:Zi(qe.foreR).sub(Zi(qe.armR)).normalize(),foreL:Zi(ch(1)).sub(Zi(qe.foreL)).normalize(),foreR:Zi(ch(-1)).sub(Zi(qe.foreR)).normalize()},$f=new G,vl=new Ie,ar=class{constructor(t,e,n,{height:s=1.76,phase:r=0,outline:a=null,fine:o=.0145}={}){this.group=new zt,this.phase=r,this.bones={};let c=Yf(t,o).clone(),l=new Float32Array(c.attributes.position.count*3),h=[...e];h[7]??=h[5]??h[1],h[8]??=h[4],h[9]??=h[7];let f=Array.from({length:10},(p,x)=>new Ct(h[x]??h[1])),u=(p,x)=>{let m=f[p].clone();return Math.max(m.r,m.g,m.b)<.05?m.lerp(new Ct("#ffffff"),.09):m.multiplyScalar(x)};f.push(u(1,.72),u(2,.62),u(5,.66),u(4,.72),u(0,.84),u(3,.6)),Yf(t,o).userData.tone.forEach((p,x)=>{if(typeof p=="number")return f[p].toArray(l,x*3);for(let[m,d]of p)l[x*3]+=f[m].r*d,l[x*3+1]+=f[m].g*d,l[x*3+2]+=f[m].b*d}),c.setAttribute("color",new Nt(l,3));let g=hh.map(p=>{let x=this.bones[p]=new Oi,m=na[p]?qe[na[p]]:[0,0,0];return x.position.set(qe[p][0]-m[0],qe[p][1]-m[1],qe[p][2]-m[2]),na[p]&&this.bones[na[p]].add(x),x});this.root=new zt,this.root.add(this.bones.hips),this.root.scale.setScalar(s/1.78),this.group.add(this.root),this.root.updateMatrixWorld(!0),this.skeleton=new Js(g,hh.map(p=>new Vt().makeTranslation(-qe[p][0],-qe[p][1],-qe[p][2]))),this.meshes=[n,a].filter(Boolean).map(p=>{let x=new Zs(c,p);return x.bind(this.skeleton,new Vt),x.frustumCulled=!1,this.root.add(x),x}),this.meshes[0].castShadow=!0,this.geometry=c}arm(t,e,n){let s=t==="L"?1:-1,r=this.bones["arm"+t],a=this.bones["fore"+t];r.quaternion.setFromUnitVectors(Jf["arm"+t],$f.set(e[0]*s,e[1],e[2]).normalize()),vl.setFromUnitVectors(Jf["fore"+t],$f.set(n[0]*s,n[1],n[2]).normalize()),a.quaternion.copy(r.quaternion).invert().multiply(vl)}head(t,e=0){this.bones.head.quaternion.setFromAxisAngle(Zf,e).multiply(vl.setFromAxisAngle(ys,t))}lean(t,e=0){this.bones.chest.quaternion.setFromAxisAngle(Zf,e).multiply(vl.setFromAxisAngle(ys,t))}leg(t,e,n){this.bones["thigh"+t].quaternion.setFromAxisAngle(ys,-e),this.bones["shin"+t].quaternion.setFromAxisAngle(ys,n),this.bones["foot"+t].quaternion.setFromAxisAngle(ys,(e-n)*.8)}walk(t,e=!1){let n=t/1.45*2*Math.PI,s=Math.sin(n);for(let[r,a]of[["L",0],["R",Math.PI]])this.leg(r,.42*Math.sin(n+a)+.04,.1+.75*Math.max(0,Math.cos(n+a))**1.5);e?(this.arm("L",[.16,-1,.02],[.1,-1,.06]),this.arm("R",[.16,-1,.02],[.1,-1,.06])):(this.arm("L",[.14,-1,-.42*s],[.04,-1,-.45*s+.3]),this.arm("R",[.14,-1,.42*s],[.04,-1,.45*s+.3])),this.lean(.05,.07*s),this.head(0),this.root.position.y=(.02*Math.abs(Math.cos(n))-.028)*this.root.scale.y}still(t){let e=Math.sin(t*.5+this.phase);this.leg("L",.03,.04),this.leg("R",-.02,.05),this.lean(.01+.008*e,.05*e)}talk(t){this.still(t);let e=Math.min(1,Math.max(0,.45+1.4*Math.sin(t*.42+this.phase))),n=Math.sin(t*1.7+this.phase);this.arm("R",[.2,-1,.15+.25*e],[-.1+.25*e+.1*e*n,-.75+.85*e+.12*e*n,.5+.5*e]),this.arm("L",[.2,-1,.1+.1*e],[-.15,-.8+.55*e+.06*n*e,.4+.4*e]),this.head(.03*Math.sin(t*1.3),.16*Math.sin(t*.45+this.phase))}listen(t){this.still(t),this.arm("L",[.22,-1,.1],[-.75,-.12,.75]),this.arm("R",[.22,-1,.1],[-.75,-.02,.7]),this.head(.06+.04*Math.sin(t*.9+this.phase),.12*Math.sin(t*.37+this.phase))}tablet(t){this.still(t),this.arm("L",[.12,-1,.22],[-.32,.1,1]),this.arm("R",[.16,-1,.2],[-.3+.03*Math.sin(t*2.2),.22+.04*Math.sin(t*3),.9]);let e=Math.min(1,Math.max(0,2*Math.sin(t*.35+this.phase)));this.head(.42-.38*e,.25*e)}point(t){this.still(t);let e=Math.min(1,Math.max(0,.6+1.6*Math.sin(t*.3+this.phase)));this.arm("R",[.25,-1+.92*e,.1+.9*e],[.12,-1+1.02*e,.35+.65*e]),this.arm("L",[.16,-1,.02],[.02,-1,.2]),this.head(0,-.14*e)}crouch(t){let e=Math.sin(t*.8+this.phase);this.leg("L",1.55,1.75),this.leg("R",.35,1.9),this.bones.footR.quaternion.setFromAxisAngle(ys,.7),this.root.position.y=-.47*this.root.scale.y,this.lean(.32+.03*e),this.head(.22,.1*e),this.arm("L",[.1,-.6,.8],[-.12,-.15+.1*e,1]),this.arm("R",[.12,-.75,.7],[-.1,-.35-.1*e,1])}},vs=null,bx=["trunk","neck"];function yl(i,t,e=null){if(!vs){let f=[],u=(p,x,m,d)=>f.push({bone:p,tone:x,sdf:m,k:d});u("trunk",0,ie([0,1.02,-.05],[.31,.36,.74])),u("trunk",0,ie([0,1.13,-.62],[.26,.25,.26])),u("trunk",0,ie([0,1.07,.55],[.23,.31,.27])),u("trunk",1,ie([0,.66,-.4],[.15,.12,.19])),u("trunk",0,fe([0,1.24,-.85],[0,.62,-.95],.032,.022),.03),u("trunk",2,ie([0,.55,-.955],[.035,.09,.035]),.02),u("neck",0,fe([0,1.14,.62],[0,1.28,1.04],.19,.125)),u("neck",0,fe([0,1.31,1.06],[0,1.1,1.36],.118,.078)),u("neck",1,ie([0,1.075,1.4],[.08,.07,.07]),.02);for(let p of[1,-1])u("neck",0,ie([.19*p,1.35,1.02],[.11,.045,.03]),.03),u("neck",2,fe([.075*p,1.42,1.03],[.15*p,1.52,1.07],.024,.01),.01),u("trunk",0,fe([.17*p,.85,.52],[.165*p,.42,.5],.115,.06)),u("trunk",0,fe([.165*p,.42,.5],[.165*p,.1,.5],.055,.045)),u("trunk",0,fe([.17*p,.95,-.62],[.17*p,.48,-.76],.16,.065)),u("trunk",0,fe([.17*p,.48,-.76],[.17*p,.1,-.7],.058,.046)),u("trunk",2,fe([.165*p,.04,.5],[.165*p,.04,.53],.055,.05),.01),u("trunk",2,fe([.17*p,.04,-.7],[.17*p,.04,-.67],.055,.05),.01);vs=Kf(f,bx,[[-.42,-.04,-1.05],[.42,1.6,1.52]],.027,.11);let g=vs.attributes.position;vs.userData.tone=vs.userData.tone.map((p,x)=>{let[m,d,v]=[g.getX(x),g.getY(x),g.getZ(x)];return p===0&&Math.sin(m*5+1)+Math.sin(d*4.4+v*3.1)+Math.sin(v*5.2+m*2)>.95?3:p})}let n=vs.clone(),s=new Float32Array(n.attributes.position.count*3),r=i.map(f=>new Ct(f));vs.userData.tone.forEach((f,u)=>r[f].toArray(s,u*3)),n.setAttribute("color",new Nt(s,3));let a=new zt,o=new Oi,c=new Oi,l=[0,1.12,.58];o.add(c),c.position.set(...l),a.add(o),a.updateMatrixWorld(!0);let h=new Js([o,c],[new Vt,new Vt().makeTranslation(-l[0],-l[1],-l[2])]);for(let f of[t,e].filter(Boolean)){let u=new Zs(n,f);u.bind(h,new Vt),u.frustumCulled=!1,u.castShadow=f===t,a.add(u)}return{group:a,graze(f){c.quaternion.setFromAxisAngle(ys,.55+.45*Math.sin(f*.35)+.03*Math.sin(f*3))}}}var Qf={farm:[{look:{hair:"short",hat:"cap",bib:!0,boots:!0,check:!0},tones:["#d3a78a","#b9574a","#41634a","#33422f","#5b4a3c",null,null,"#2c4434","#3f6249","#e4ddd0"],pose:"hips"},{look:{hair:"ponytail",vest:!0,work:!0,slim:!0,check:!0},tones:["#dcb297","#6f8fae","#59636d","#4a3a2e","#8a6238","#3e5a48",null,null,null,"#dfe6ea"],pose:"bucket"}],trade:[{look:{hair:"short",apron:!0,sleeves:"short"},tones:["#c9976f","#f1efe8","#4a5058","#3c4044","#2f2823","#7f3a34"],pose:"crate",things:["crate"]},{look:{hair:"bun",apron:!0,sleeves:"short",slim:!0},tones:["#e0b89e","#e9edf0","#5b6470","#3c4044","#b98a4e","#34505c"],pose:"crate",things:["bread"]}],policy:[{look:{hair:"bob",blazer:!0,slim:!0},tones:["#dcb297","#2f4160","#2b3442","#23282e","#8d8a85","#f4f2ec",null,"#202d45"],pose:"folder"},{look:{hair:"short",blazer:!0,tie:!0},tones:["#c99f84","#46505f","#3a424e","#23282e","#6e6a66","#e6eef5",null,"#333b47",null,"#2f5f55"],pose:"folder"}],association:[{look:{hair:"full",pack:!0,zip:!0,yoke:!0,hood:!0},tones:["#d8b095","#d09a3a","#6d6a58","#5a4636","#6b4a33",null,null,"#46564f"],pose:"straps",things:["binoculars"]},{look:{hair:"shoulder",pack:!0,slim:!0,zip:!0,yoke:!0,hood:!0},tones:["#a97a5c","#4c8fa0","#5c5a50","#5a4636","#2d2522",null,null,"#2d5461"],pose:"straps"}],owner:[{look:{hair:"short",vest:!0,check:!0},tones:["#d6ad90","#a9b8a4","#6b5a48","#3a3029","#7a7068","#3f4a5a",null,null,null,"#e9e5d8"],pose:"map"},{look:{hair:"bob",slim:!0,open:!0},tones:["#e3bda4","#5f6a48","#3e4752","#2f2a26","#c9c3b8","#e8e2d6"],pose:"roll"}],research:[{look:{hair:"bun",coat:!0,slim:!0},tones:["#b98a6c","#fbfbf8","#4b5a6b","#3f444a","#2f2622","#7fa9b5",null,"#b9c4c2"],pose:"clipboard"},{look:{hair:"short",coat:!0},tones:["#e2bda3","#fbfbf8","#5a6067","#3f444a","#a9855a","#6b87a8",null,"#b9c4c2"],pose:"auger",things:["auger"]}]},Ye=(i,t,e,n,s,r)=>Q(new ii(i,t,e),n,{at:s,turn:r}),Ti=(i,t,e,n,s,r,a=12)=>Q(new Oe(i,t,e,a),n,{at:s,turn:r}),ia=(i,t,e,n)=>Q(new hn(i,12,9),t,{at:e,size:n}),jf=(...i)=>ce([Ye(.42,.018,.28,"#a57a4c",[0,-.2,.33]),...[.19,.47].flatMap(t=>[-.165,-.11,-.055].map(e=>Ye(.43,.04,.014,"#c9a26c",[0,e,t]))),...[-.208,.208].flatMap(t=>[-.165,-.11,-.055].map(e=>Ye(.014,.04,.28,"#b98d57",[t,e,.33]))),...[-1,1].flatMap(t=>[-1,1].map(e=>Ye(.022,.16,.022,"#a57a4c",[.198*t,-.115,.33+.128*e]))),...i]),td={crate:()=>jf(ia(.082,"#a9c47c",[-.115,-.05,.39]),ia(.068,"#c3d69a",[-.115,-.02,.4]),...[[-.15,.27],[-.08,.255],[-.115,.31]].map(([i,t],e)=>ia(.042,["#c0473c","#cf5f3f","#b8a23c"][e],[i,-.03-.01*e,t])),...[-2,-1,0,1,2].map(i=>Ti(.012,.014,.25,i%2?"#f6f1dc":"#efe6c8",[.055+i*.024,-.03+.012*(2-Math.abs(i)),.33],[Math.PI/2-.12,0,0],8)),Ye(.13,.05,.03,"#7f9a4e",[.055,-.026,.33]),...[0,1,2].map(i=>Ti(.006,.022,.2,"#d97a35",[.155,-.04+.02*(i%2),.26+i*.05],[0,.2,1.2],8))),bread:()=>jf(...[[-.11,.27],[-.11,.4],[.06,.385]].flatMap(([i,t],e)=>[ia(.085,e===1?"#8d5a30":"#9f6a3a",[i,-.035,t],[1.12,.72,.78]),...[-.03,.02].map(n=>Ye(.012,.012,.075,"#ecdcbb",[i+n,.022,t],[0,.35,0]))]),...[[.02,.255],[.09,.27],[.155,.25],[.165,.33],[.165,.42]].map(([i,t])=>ia(.04,"#d19a58",[i,-.035,t],[1,.75,1]))),binoculars:()=>ce([...[-.026,.026].flatMap(i=>[Ti(.02,.026,.085,"#2f3a38",[i,.02,.135],[.25,0,0]),Ti(.027,.027,.012,"#55625f",[i,-.024,.124],[.25,0,0])]),Ye(.03,.03,.02,"#2f3a38",[0,.03,.137]),...[-1,1].map(i=>Ti(.005,.005,.27,"#2f3a38",[.05*i,.185,.115],[-.16,0,.19*-i],6))]),auger:()=>ce([Ti(.012,.012,.62,"#9aa4a8",[-.31,-.32,.17]),Ti(.018,.016,.6,"#7c868b",[-.31,-.84,.17]),Ye(.016,.52,.012,"#6b4c35",[-.31,-.84,.187]),Ti(.017,.017,.27,"#a5753f",[-.31,0,.17],[0,0,Math.PI/2])]),clipboard:()=>ce([Ye(.25,.33,.014,"#8a6a48",[.05,0,.35],[-.75,0,0]),Ye(.21,.28,.014,"#ffffff",[.05,.004,.341],[-.75,0,0])]),folder:()=>ce([Ye(.066,.31,.27,"#6f777c",[.245,-.03,.1],[.15,0,.1]),Ye(.07,.31,.02,"#2d3235",[.247,-.009,.24],[.15,0,.1]),Ye(.05,.15,.006,"#ffffff",[.249,.026,.257],[.15,0,.1]),Ti(.014,.014,.006,"#c9ced0",[.243,-.1,.24],[Math.PI/2+.15,0,0]),...[[-.06,-.08],[.05,-.03],[-.02,.05],[.07,.09],[-.08,.1],[.02,-.11]].map(([i,t],e)=>Ye(.0675,.03+.01*(e%3),.05,e%2?"#59616a":"#868e93",[.245-i*.1,-.03+i,.1+t],[.15+.6*e,0,.1]))]),map:()=>ce([Ye(.46,.32,.012,"#f4f1e6",[0,0,0]),...[[-.15,.08,"#c9d79a"],[0,.08,"#e6d48d"],[.15,.08,"#a9c98c"],[-.15,-.08,"#e6d48d"],[0,-.08,"#9fc4c8"],[.15,-.08,"#c9d79a"]].map(([i,t,e])=>Ye(.13,.13,.006,e,[i,t,.008]))]).rotateX(-.9).translate(0,-.1,.34),roll:()=>ce([Q(new Oe(.036,.036,.62,12),"#efe9d8",{at:[-.31,-.5,.1]}),Q(new Oe(.039,.039,.03,12),"#b5433a",{at:[-.31,-.42,.1]})]),bucket:()=>ce([Q(new Oe(.135,.105,.24,18),"#39424a",{at:[-.31,-.66,.08]}),Q(new Oe(.122,.122,.02,18),"#d7b565",{at:[-.31,-.545,.08]}),Ye(.012,.19,.012,"#6c757b",[-.42,-.46,.08],[0,0,-.5]),Ye(.012,.19,.012,"#6c757b",[-.2,-.46,.08],[0,0,.5])])},Jn=(i,t)=>{i.still(t),i.root.position.y=0;let e=.02*Math.sin(t*.7+i.phase);i.arm("L",[.12,-1,.02+e],[.04,-1,.18]),i.arm("R",[.12,-1,.02-e],[.04,-1,.18]),i.head(.02+.03*Math.sin(t*.8+i.phase),.22*Math.sin(t*.33+i.phase))},on={relaxed:Jn,hips(i,t){Jn(i,t),i.arm("R",[.62,-1,-.12],[-.85,-.42,.4])},crate(i,t){Jn(i,t),i.arm("L",[.16,-1,.12],[.06,.02,1]),i.arm("R",[.16,-1,.12],[.06,.02,1])},clipboard(i,t){Jn(i,t),i.arm("L",[.14,-1,.2],[-.25,.2,1]),i.arm("R",[.16,-1,.22],[-.45+.04*Math.sin(t*5),.32+.03*Math.sin(t*7),.9]),i.head(.22+.12*Math.sin(t*.5+i.phase),.12*Math.sin(t*.33+i.phase))},auger(i,t){Jn(i,t),i.arm("R",[.3,-1,.1],[.12,-.02,1])},folder(i,t){Jn(i,t),i.arm("L",[.24,-1,0],[-.12,-.55,.85])},straps(i,t){Jn(i,t),i.arm("L",[.3,-1,.12],[-.62,.72,.42]),i.arm("R",[.3,-1,.12],[-.62,.72,.42])},map(i,t){Jn(i,t),i.arm("L",[.18,-1,.15],[-.3,.12,1]),i.arm("R",[.18,-1,.15],[-.3,.12,1]),i.head(.4+.06*Math.sin(t*.6+i.phase),.05*Math.sin(t*.3))},roll(i,t){Jn(i,t),i.arm("R",[.16,-1,.02],[.02,-1,.1])},bucket(i,t){Jn(i,t),i.arm("R",[.16,-1,.02],[.02,-1,.1])},speak(i,t,e){if((on[e]||Jn)(i,t),e==="crate")return i.head(.05*Math.sin(t*2.3),.1*Math.sin(t*1.1));let n=Math.sin(t*2.1+i.phase),s=Math.sin(t*3.3+i.phase);i.arm("R",[.2,-1,.3],[.05+.18*n,.35+.22*s,.95]),i.head(.06*Math.sin(t*2.3),.08*Math.sin(t*1.1))}};function or(i,t,e,{phase:n=0,outline:s=null,head:r=1.14,fine:a=.02,things:o=null}={}){let c=Qf[i][t%Qf[i].length],l=new ar(c.look,c.tones,e,{height:1.78,phase:n,outline:s,fine:a});l.bones.head.scale.setScalar(r);for(let h of o||c.things||(td[c.pose]?[c.pose]:[]))l.bones.chest.add(new Zt(td[h](),e));return l.pose=c.pose,l}var Ml="#33443f",Sl=64,sa=Math.sin(Sl*Math.PI/180),ed=Math.cos(Sl*Math.PI/180),ra=(i,t,e)=>{let n=new ae;return n.setAttribute("position",new Nt(i,3)),t&&n.setAttribute("color",new Nt(t,3)),e&&n.setIndex(e),n.computeVertexNormals(),n},uh=(i,t)=>i.slice(0,-1).flatMap(([e,n],s)=>{let[r,a]=i[s+1],o=Math.max(1,Math.ceil(Math.hypot(r-e,a-n)/t));return Array.from({length:o},(c,l)=>[ye(e,r,l/o),ye(n,a,l/o)])}).concat([i[i.length-1]]),kM=new Ue({vertexColors:!0,side:Te});function nd(i,t,e,n,s=.12,r=.5){let a=[],o=[];for(let c of i){let l=uh(c,s).slice(0,-1),h=l.length,f=Math.min(Math.floor(h/6),Math.round(r/s)),u=c.reduce((x,[m,d],v)=>{let[S,M]=c[(v+1)%c.length];return x+m*M-S*d},0)>0?1:-1,g=l.map((x,m)=>{let d=0,v=0;for(let S=-f;S<=f;S++){let M=l[(m+S+h)%h];d+=M[0],v+=M[1]}return[d/(2*f+1),v/(2*f+1)]}),p=g.map((x,m)=>{let[d,v]=[g[(m+h-2)%h],g[(m+2)%h]],S=Math.hypot(v[0]-d[0],v[1]-d[1])||1;return .93-.11*((v[1]-d[1])/S*u)});for(let x=0;x<h;x++){let m=(x+1)%h,d=0,v=(S,M)=>{let T=n(...l[S]),A=Math.max(e,T-M),y=Math.min(1,(T-A)/(T-e||1));return[ye(l[S][0],g[S][0],y),A,ye(l[S][1],g[S][1],y)]};for(let[S,M]of t){let T=new Ct(S),A=v(x,d),y=v(m,d),_=v(x,M),I=v(m,M);for(let[R,N]of[[A,x],[_,x],[y,m],[y,m],[_,x],[I,m]])a.push(...R),o.push(T.r*p[N],T.g*p[N],T.b*p[N]);d=M}}}return ra(a,o)}var id=(i,t,e=.12,n=.5)=>{let s=[];for(let r of i){let a=uh(r,e).slice(0,-1),o=a.length,c=Math.min(Math.floor(o/6),Math.round(n/e)),l=a.map((h,f)=>{let u=0,g=0;for(let p=-c;p<=c;p++){let x=a[(f+p+o)%o];u+=x[0],g+=x[1]}return[u/(2*c+1),g/(2*c+1)]});l.forEach((h,f)=>{let u=l[(f+1)%o];s.push(h[0],t,h[1],u[0],t,u[1])})}return ra(s)},sd=(i,t,e=.12)=>{let n=[];for(let s of i){let r=uh(s,e);for(let a=0;a<r.length-1;a++)n.push(r[a][0],t(...r[a]),r[a][1],r[a+1][0],t(...r[a+1]),r[a+1][1])}return ra(n)},rd=(i,{x0:t,z0:e,step:n,nx:s,nz:r},a=1)=>{let o=document.createElement("canvas");o.width=s*a,o.height=r*a;let c=o.getContext("2d",{willReadFrequently:!0});c.beginPath();for(let h of i)h.forEach(([f,u],g)=>c[g?"lineTo":"moveTo"]((f-t)/n*a,(u-e)/n*a)),c.closePath();c.fill(),c.lineWidth=.6,c.stroke();let l=c.getImageData(0,0,o.width,o.height).data;return(h,f)=>l[(f*o.width+h)*4+3]>60};var fh=(i,t,e,n=[0,0,0])=>{let s=new Zt(i,new un({color:t}));return s.position.set(...e),s.rotation.set(...n),s};function ad(i,t,{height:e=1.95,phase:n=0,outline:s=null,head:r=1.22,fine:a=.0145}={}){let o=new ar(i.look,i.tones,t,{height:e,phase:n,outline:s,fine:a});if(o.bones.head.scale.setScalar(r),i.glasses){let c=new zt;for(let l of[1,-1])c.add(fh(new zr(.029,.0062,8,24),i.glasses,[.036*l,0,.008])),c.add(fh(new Oe(.005,.005,.085,6),i.glasses,[.07*l,.004,-.035],[Math.PI/2,0,0]));c.add(fh(new Oe(.005,.005,.02,6),i.glasses,[0,.006,.01],[0,0,Math.PI/2])),c.position.set(0,.165,.098),o.bones.head.add(c)}return o}var ld="#ec4518",Ss="#2f5f55",cd="#a9c6bc",mn=i=>Math.min(1,Math.max(0,i)),_e=(i,t,e)=>{let n=mn((e-i)/(t-i));return n*n*(3-2*n)},wx=new G(1,0,0),Ax=new G(0,1,0),Tx=new Ie().setFromAxisAngle(wx,-.6),od=i=>i>=1?1:1+1.9*(i-1)**3+.9*(i-1)**2,hd=(i,t,e,n)=>Math.max(i(t,e),...[0,1,2,3,4,5,6,7].map(s=>i(t+n*Math.cos(s*Math.PI/4),e+n*Math.sin(s*Math.PI/4))));function lr(i){let t=new ni(new Uint8Array([184,226,255]),3,1,Xi);t.minFilter=t.magFilter=Pe,t.needsUpdate=!0;let e=new hs({vertexColors:!0,gradientMap:t}),n=new Ue({color:Ml,side:Be});n.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.013;")};let s=new zi(1,36),r=(c,l)=>{let h=new Zt(s,new Ue({color:c}));return h.rotation.x=-Math.PI/2,h.position.y=l,h},a=[],o=[];return{people:a,wires:o,toon:e,hull:n,person({who:c,kind:l,n:h=0,px:f=46,r:u=9,color:g=Ss,phase:p=a.length*1.7,turn:x=0,lean:m=Tx,fine:d=.02}){let v=new zt,S=c?ad(c,e,{height:1.78,outline:n,phase:p,head:1.16,fine:d}):or(l,h,e,{outline:n,phase:p,fine:d}),M=r("#ffffff",1.2),T=r(g,1.8),A=new zt,y=new Ie;v.add(M,T,A),A.add(S.group),A.position.y=2.4,i.add(v),v.visible=!1;let _={g:v,fig:S,rim:M,base:T,px:f,r:u,turn:x,lean:m,k:0,pose:c?"relaxed":S.pose,act:null,wide:1,draw(I,R,N){if(v.visible=this.k>.002,!v.visible)return;v.position.copy(I),v.scale.setScalar(R);let P=od(mn(this.k/.45)),U=od(mn((this.k-.3)/.7));M.scale.setScalar(Math.max(.01,(this.r*this.wide+2)*P)),T.scale.setScalar(Math.max(.01,this.r*this.wide*P)),A.visible=this.k>.3,A.visible&&(A.scale.setScalar(Math.max(.01,U*this.px/1.78)),S.group.quaternion.copy(y.setFromAxisAngle(Ax,this.turn)).premultiply(this.lean),this.act?this.act(S,N):on[this.pose](S,N))}};return a.push(_),_},wire(c=Ss,l=26,h=6){let f=new Float32Array((l+1)*h*3),u=[];for(let v=0;v<l;v++)for(let S=0;S<h;S++){let M=v*h+S,T=v*h+(S+1)%h;u.push(M,T,M+h,T,T+h,M+h)}let g=new ae,p=new $e(f,3);g.setAttribute("position",p),g.setIndex(u);let x=new Zt(g,new Ue({color:c}));x.frustumCulled=!1,x.visible=!1,i.add(x);let m="",d={m:x,draw(v,S,M,T,A){if(x.visible=A>.01,!x.visible)return;g.setDrawRange(0,Math.floor(l*A)*h*6);let y=[v.x,v.y,v.z,S.x,S.y,S.z,M,T].map(P=>P.toFixed(4)).join();if(y===m)return;m=y;let _=[(v.x+S.x)/2,Math.max(v.y,S.y)+M*2,(v.z+S.z)/2],I=Math.hypot(S.x-v.x,S.z-v.z)||1,R=-(S.z-v.z)/I,N=(S.x-v.x)/I;for(let P=0;P<=l;P++){let U=P/l,E=1-U,B=E*E,V=2*E*U,H=U*U,F=B*v.x+V*_[0]+H*S.x,C=B*v.y+V*_[1]+H*S.y,D=B*v.z+V*_[2]+H*S.z,X=2*E*(_[0]-v.x)+2*U*(S.x-_[0]),nt=2*E*(_[1]-v.y)+2*U*(S.y-_[1]),ot=2*E*(_[2]-v.z)+2*U*(S.z-_[2]),k=Math.hypot(X,nt,ot)||1;X/=k,nt/=k,ot/=k;let K=N*nt,J=ot*R-X*N,rt=-R*nt;for(let j=0;j<h;j++){let ut=j/h*2*Math.PI,at=Math.cos(ut)*T,ht=Math.sin(ut)*T,Et=(P*h+j)*3;f[Et]=F+R*at+K*ht,f[Et+1]=C+J*ht,f[Et+2]=D+N*at+rt*ht}}p.needsUpdate=!0}};return o.push(d),d}}}function Ei(i,t,e,n,s=0,r=0,a=5){let o=[],c=h=>[i*(h-.12*h*h),r+e*2.4*h*(1-.72*h),t*.5*Math.sin(Math.PI*Math.min(1,.18+.82*h))**.8];for(let h=0;h<a;h++){let[f,u,g]=c(h/a),[p,x,m]=c((h+1)/a);o.push(f,u,-g,f,u,g,p,x,m,f,u,-g,p,x,m,p,x,-m)}let l=new ae;return l.setAttribute("position",new Nt(o,3)),l.computeVertexNormals(),Q(l,n,{turn:[0,s,0]})}var gn=i=>ce([0,1,2,3,4].flatMap(t=>{let e=t*1.256+.3,n=.07*Math.cos(e),s=.07*Math.sin(e),r=[n*2.4,.82+.05*(t%3),s*2.4];return[Q(qt(.007,.01,.8,4),i.stem,{at:[n*1.5,.4,s*1.5],turn:[s*1.6,0,-n*1.6]}),Q(new hn(1,5,5),i.ear,{at:r,size:[.026,.085,.026],turn:[s*4,0,-n*4]}),Ei(.3,.035,.2,i.leaf,e+.6,.12+.07*t,4)]})),bl=i=>ce([Q(qt(.014,.026,1.6,6),i.stem,{at:[0,.8,0]}),...[0,1,2,3,4,5,6].map(t=>Ei(.62-.03*Math.abs(t-3),.09,.22,i.leaf,t*Math.PI+t*.22,.22+t*.19)),Q(qt(.03,.022,.2,6),i.ear,{at:[.05,.82,.02],turn:[0,0,-.3]}),...[0,1,2].map(t=>Ei(.2,.03,.28,i.ear,t*2.1,1.55,3))]),wl=i=>ce([Q(qt(.014,.024,1.5,6),i.stem,{at:[0,.75,0]}),...[0,1,2,3,4,5].map(t=>Ei(.4,.24,.14,i.leaf,t*2.4,.3+t*.18)),Q(qt(.12,.1,.035,12),i.seed,{at:[.07,1.53,0],turn:[0,0,-1.05]}),...Array.from({length:14},(t,e)=>{let n=e/14*Math.PI*2,s=Ei(.15,.06,.02,i.petal,0,0,2);return s.translate(.1,0,0),s.rotateY(n),s.rotateZ(-1.05),s.translate(.085,1.54,0),s})]),Ri=i=>ce([0,1,2,3,4,5,6].map(t=>Ei(.2+.03*(t%3),.13,.2+.05*(t%2),t%2?i.leaf:i.leaf2||i.leaf,t*.9,.03*t,3)));var dh=new Map,Tl=i=>(dh.has(i)||dh.set(i,[1,3,5].map(t=>parseInt(i.slice(t,t+2),16))),dh.get(i)),Ex=i=>"#"+i.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),cr=(i,t=i,e=0)=>{let n=Tl(i),s=Tl(t);return e<=0?i:e>=1?t:Ex(n.map((r,a)=>r+(s[a]-r)*e))},Al=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},aa=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Al(e,n)*(1-a)+Al(e+1,n)*a)*(1-o)+(Al(e,n+1)*(1-a)+Al(e+1,n+1)*a)*o};function ud(i,t,e=1280){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=e/(2*i),a=f=>(f+i)*r,o=xs(5),c=(f,u=1)=>{let[g,p,x]=Tl(f);return`rgba(${g},${p},${x},${u})`};{let u=document.createElement("canvas");u.width=u.height=320;let g=u.getContext("2d"),p=g.createImageData(320,320);for(let x=0;x<320;x++)for(let m=0;m<320;m++){let d=Tl(cr(t(-i+(m+.5)*2*i/320,-i+(x+.5)*2*i/320))),v=(x*320+m)*4;p.data[v]=d[0],p.data[v+1]=d[1],p.data[v+2]=d[2],p.data[v+3]=255}g.putImageData(p,0,0),s.imageSmoothingQuality="high",s.drawImage(u,0,0,e,e)}s.lineCap="round",s.lineJoin="round";let l=(f,u,g,p)=>{s.strokeStyle=c(g,p),s.lineWidth=u*r,s.beginPath(),f.forEach(([x,m],d)=>{if(!d)return s.moveTo(a(x),a(m));let[v,S]=f[d-1];if(f.length>2&&d<f.length-1){let[M,T]=f[d+1];s.quadraticCurveTo(a(x),a(m),a((x+M)/2),a((m+T)/2))}else s.lineTo(a(x),a(m))}),s.stroke()},h=(f,u,g,p,x)=>{s.save(),s.beginPath(),s.rect(a(f),a(g),(u-f)*r,(p-g)*r),s.clip(),x(),s.restore()};return{canvas:n,done(){},line:l,furrows(f,u,g,p,x,m,d=.4,v=.06){h(f,u,g,p,()=>{for(let S=f+x/2;S<u;S+=x)l([[S,g-1],[S+.02,p+1]],v,m,d),l([[S+v,g-1],[S+v+.02,p+1]],.025,"#fff6dc",d*.45)})},ruts(f,u,g,p,x){for(let m of[-.5,.5]){let[d,v]=[f[0],f[f.length-1]],S=Math.hypot(v[0]-d[0],v[1]-d[1]),M=-(v[1]-d[1])/S*u*m,T=(v[0]-d[0])/S*u*m;l(f.map(([A,y])=>[A+M,y+T]),g,p,x)}},edge(f,u,g,p=.8){let[x,m]=f,d=Math.round(Math.hypot(m[0]-x[0],m[1]-x[1])*5);for(let v=0;v<=d;v++){let S=x[0]+(m[0]-x[0])*v/d+(o()-.5)*g*.7,M=x[1]+(m[1]-x[1])*v/d+(o()-.5)*g*.7;s.fillStyle=c(u,p*(.5+.5*o())),s.beginPath(),s.ellipse(a(S),a(M),g*r*(.4+.5*o()),g*r*(.4+.5*o()),0,0,7),s.fill()}},band(f,u,g,p,x,m){s.fillStyle=c(x,m),s.fillRect(a(f),a(g),(u-f)*r,(p-g)*r)},tufts(f,u,g,p,x,m){for(let d=0;d<x;d++){let v=f+o()*(u-f),S=g+o()*(p-g),M=.05+o()*.09;aa(v*.8+40,S*.8)<.42||l([[v,S],[v+M*.7,S-M*.7]],.022,m[d%m.length],.55)}},ripples(f,u,g,p,x,m){for(let d=0;d<x;d++){let v=f+o()*(u-f),S=g+o()*(p-g),M=.15+o()*.45;l(m?[[v,S],[v,Math.min(p,S+M)]]:[[v,S],[Math.min(u,v+M),S]],.022,d%3?"#e6f1f0":"#6f9ba0",.55)}},pavers(f,u,g,p,x){h(f,u,g,p,()=>{for(let m=g,d=0;m<p;m+=.2,d++){l([[f,m],[u,m]],.018,x,.5);for(let v=f+d%2*.17;v<u;v+=.34)l([[v,m],[v,m+.2]],.018,x,.5)}})},dashes(f,u,g){s.setLineDash([.3*r,.3*r]),s.lineCap="butt",l(f,u,g,.9),s.setLineDash([]),s.lineCap="round"},wall(f,u,g,p){h(f,u,g,p,()=>{let m=(p-g)/4;for(let d=0;d<4;d++)for(let v=f-o()*.2;v<u;){let S=.14+o()*.24;s.fillStyle=c(["#cfc6b4","#b5ab98","#c3baa7","#a69d8c","#bfb29a"][Math.floor(o()*5)]),s.fillRect(a(v)+.7,a(g+d*m)+.5,S*r-1.2,m*r-.8),v+=S}})},steps(f,u,g,p,x){s.fillStyle=c(x,.95),s.fillRect(a(f-u/2),a(g),u*r,(p-g)*r);for(let m=g;m<p;m+=.13)l([[f-u/2,m],[f+u/2,m]],.02,"#8d8676",.7)},shadow(f,u,{r:g=0,w:p=0,d:x=0,turn:m=0,tall:d}){let[v,S]=this.turned?[-.45*d,.26*d]:[.26*d,-.45*d];if(s.save(),s.globalCompositeOperation="multiply",s.filter=`blur(${(p?.05:.09)*r}px)`,s.fillStyle="rgba(52,72,66,0.34)",p){let M=[[-p/2,-x/2],[p/2,-x/2],[p/2,x/2],[-p/2,x/2]].map(([y,_])=>[f+y*Math.cos(m)+_*Math.sin(m),u-y*Math.sin(m)+_*Math.cos(m)]),T=M.concat(M.map(([y,_])=>[y+v,_+S])).sort((y,_)=>y[0]-_[0]||y[1]-_[1]),A=y=>{let _=[];for(let I of y){for(;_.length>1&&(_[_.length-1][0]-_[_.length-2][0])*(I[1]-_[_.length-2][1])-(_[_.length-1][1]-_[_.length-2][1])*(I[0]-_[_.length-2][0])<=0;)_.pop();_.push(I)}return _.slice(0,-1)};s.beginPath();for(let[y,_]of A(T).concat(A([...T].reverse())))s.lineTo(a(y),a(_));s.fill()}else s.beginPath(),s.ellipse(a(f+v*.62),a(u+S*.62),(g*.95+d*.14)*r,g*.82*r,Math.atan2(S,v),0,7),s.fill();s.restore()}}}var Jt=8,yh="#33443f",Ki="#9fc0c0",Ee=new zt,oa=Ee,me=xs(7),ws=[],hr=null,fr=()=>{let i=new fs("#fffaf0",1.5);return i.position.set(-4,9,7),[new us("#ffffff","#e4ded2",2.1),i]},El=new ni(new Uint8Array([176,222,255]),3,1,Xi);El.minFilter=El.magFilter=Pe;El.needsUpdate=!0;var ci=new un({vertexColors:!0,flatShading:!0,side:Te}),As=new hs({vertexColors:!0,gradientMap:El}),la=new un({vertexColors:!0,side:Te}),fd=new Ln({color:yh,transparent:!0,opacity:.55}),Rx=new Ln({color:yh,transparent:!0,opacity:.2}),Cl=i=>{let t=new Ue({color:yh,side:Be});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position + normal * ${i.toFixed(4)};`)},t.customProgramCacheKey=()=>"hull"+i,t},Il=Cl(.018),dd=Cl(.034),he=(i,t,e=!0)=>{i.add(new Zt(t,ci)),e&&i.add(new Mn(new Br(t,28),fd))},ha=(i,t)=>{for(let e of[As,dd]){let n=new Zt(i,e);n.position.set(...t),Ee.add(n)}},ca=(i,t,e,...n)=>{let s=new Ct(e);for(let r of n)i.push(...r),t.push(s.r,s.g,s.b)},Rl=(i,t)=>{let e=new ae;return e.setAttribute("position",new Nt(i,3)),e.setAttribute("color",new Nt(t,3)),e.computeVertexNormals(),e};function Cx({h:i,ground:t,soil:e,deep:n,paint:s,stones:r=[],sink:a=0}){let o=[],c=[],l=[],h=[],f=[],u=[],p=2*Jt/110,x=.04,m=(_,I)=>{o.push(_,i(_,I),I),l.push((_+Jt)/(2*Jt),1-(I+Jt)/(2*Jt));let R=i(_-x,I)-i(_+x,I),N=i(_,I-x)-i(_,I+x),P=Math.hypot(R,2*x,N);h.push(R/P,2*x/P,N/P)};for(let _=0;_<110;_++)for(let I=0;I<110;I++){let R=-Jt+_*p,N=-Jt+I*p,P=new Ct(cr(t(R+p/2,N+p/2)));m(R,N),m(R,N+p),m(R+p,N),m(R+p,N),m(R,N+p),m(R+p,N+p);for(let U=0;U<6;U++)c.push(P.r,P.g,P.b)}let d=ud(Jt,t);s&&s(d);let v=new Ur(d.canvas);v.colorSpace=Je,v.anisotropy=4,d.done=()=>{v.needsUpdate=!0};let S=(_,I)=>_>8?_:_*(1+.09*Math.sin(I*1.1+_*5)+.05*Math.sin(I*2.7+_*9));for(let[_,I]of[R=>[R,Jt],R=>[Jt,-R]].entries())for(let R=0;R<110;R++){let N=-Jt+R*p,P=N+p,U=_*2*Jt,[E,B]=I(N),[V,H]=I(P),F=i(E,B),C=i(V,H),D=0,X=e((E+V)/2,(B+H)/2),nt=X[0][0]===Ki||X[0][0]==="#8fb6bb",ot=nt?a:0;for(let[k,K]of X){let J=(Et,$t,pt)=>Math.max(-n,$t===0||nt&&$t===X[0][1]?Et-$t:Et+ot-S($t+ot,pt)),rt=[E,J(F,D,N+U),B],j=[V,J(C,D,P+U),H],ut=[E,J(F,K,N+U),B],at=[V,J(C,K,P+U),H],ht=cr(k,"#ffffff",.05+.07*(aa((N+U)*.9+K*7,K*3)-.5));ca(f,u,ht,rt,ut,j),ca(f,u,ht,j,ut,at),D=K}}let M=new Zt(Rl(o,c),new un({map:v,side:Te}));M.geometry.setAttribute("uv",new Nt(l,2)),M.geometry.setAttribute("normal",new Nt(h,3)),M.userData.painter=d,Ee.add(M),oa.add(new Zt(Rl(f,u),ci));for(let[_,I,R,N,P]of r){let U=[];for(let E=0;E<R;E++){let B=-Jt+.3+me()*(2*Jt-.6),[V,H]=E%2?[B,Jt]:[Jt,B],F=i(V,H)-_-me()*(I-_),C=N*(.5+me());F-C>-n&&F+C<i(V,H)-.1&&U.push({at:[V,F,H],turn:me()*3,size:E%2?[C*1.5,C*.8,.03]:[.03,C*.8,C*1.5],tint:new Ct(P[E%P.length])})}U.forEach(E=>{E.turn=0}),oa.add(An(new Dn(1,1),new un({flatShading:!1}),U))}let T=[],A=[],y=(_,I)=>{for(let R=0;R<110;R++)I.push(..._(-Jt+R*p),..._(-Jt+(R+1)*p))};y(_=>[_,i(_,Jt)+.01,Jt+.01],T),y(_=>[Jt+.01,i(Jt,_)+.01,_],T),y(_=>[_,i(_,-Jt),-Jt],A),y(_=>[-Jt,i(-Jt,_),_],A),y(_=>[_,-n,Jt],T),y(_=>[Jt,-n,_],T);for(let[_,I]of[[-Jt,Jt],[Jt,Jt],[Jt,-Jt]])T.push(_,i(_,I),I,_,-n,I);for(let[_,I]of[[T,oa],[A,Ee]]){let R=new ae;R.setAttribute("position",new Nt(_,3)),I.add(new Mn(R,fd))}return M}var Le=()=>0,Ix=new Ue({color:"#2f4038",transparent:!0,opacity:.2,depthWrite:!1}),_n=(i,t,e)=>{if(hr)return hr.shadow(i,t,e);if(!e.w)return;let n=6,s=[],r=.26*e.tall,a=-.45*e.tall,o=Math.cos(e.turn||0),c=Math.sin(e.turn||0),l=(u,g,p)=>{let x=i+u*e.w*o+g*e.d*c+r*p,m=t-u*e.w*c+g*e.d*o+a*p;return[x,Le(x,m)+.045,m]};for(let u=0;u<n;u++)for(let[g,p]of[[[.5,-.5],[.5,.5]],[[-.5,-.5],[.5,-.5]]]){let x=l(...g,u/n),m=l(...p,u/n),d=l(...g,(u+1)/n),v=l(...p,(u+1)/n);s.push(...x,...d,...m,...m,...d,...v)}let h=new ae;h.setAttribute("position",new Nt(s,3));let f=new Zt(h,Ix.clone());f.material.side=Te,Ee.add(f)},dr=(i,t=.8,e=1.13)=>{let n=i.attributes.position,s=i.attributes.color;i.computeBoundingBox();let{min:r,max:a}=i.boundingBox;for(let o=0;o<n.count;o++){let c=t+(e-t)*((n.getY(o)-r.y)/(a.y-r.y));s.setXYZ(o,Math.min(1,s.getX(o)*c),Math.min(1,s.getY(o)*c),Math.min(1,s.getZ(o)*c))}return i},Un=(i,t,e,n=[1,1,1])=>Q(new Dn(i,3),t,{at:e,size:n}),ph=new Map,ur=(i,t)=>(ph.has(i)||ph.set(i,t()),ph.get(i)),Px=[[[0,0,0,1.2],[.85,-.25,.2,.82],[-.8,-.2,.3,.85],[.1,.7,-.15,.86],[.15,-.3,.85,.78],[-.45,.45,.4,.7],[.6,.4,.3,.66]],[[0,0,0,1.15],[.75,-.15,.45,.8],[-.85,-.3,.1,.8],[-.1,.8,0,.8],[-.2,-.35,.85,.75],[.5,.5,-.1,.72],[-.5,.35,.45,.64]],[[0,.05,0,1.18],[.9,-.3,0,.78],[-.75,-.1,.45,.82],[.2,.75,.05,.8],[.35,-.25,.8,.8],[-.4,.55,.1,.72]]],Lx=(i,t=0)=>ur("crown"+i+t,()=>dr(ce(Px[t].map(([e,n,s,r])=>Un(r,i,[e,n,s]))))),Pl=0,Ci=(i,t,e,n="#8b9f7a")=>{let s=Le(i,t),r=new zt;he(r,Q(qt(.11*e,.17*e,1.8*e),"#7a6250",{at:[i,s+.9*e,t]}),!1),Ee.add(r),ha(Lx(n,Pl++%3).clone().scale(e,e,e),[i,s+2.5*e,t]),_n(i,t,{r:1.25*e,tall:2.6*e})},pd=(i,t,e,n="#587363")=>{let s=Le(i,t),r=new zt;he(r,Q(qt(.07*e,.13*e,1.4*e),"#7a5f4c",{at:[i,s+.7*e,t]}),!1),Ee.add(r),ha(ur("spruce"+n,()=>dr(ce([[1.35,1,1.3],[2.05,.84,1.2],[2.7,.66,1.1],[3.3,.48,1],[3.85,.3,.9]].map(([a,o,c],l)=>Q(new Yn(o,c,11,1),n,{at:[0,a,0],turn:[0,l*.5,0]}))),.78,1.2)).clone().scale(e,e,e),[i,s,t]),_n(i,t,{r:.85*e,tall:3.4*e})},md=(i,t,e)=>{let n=Le(i,t),s=Pl++%2,r=new zt,a=s?1:-1;he(r,Q(qt(.1*e,.15*e,2.1*e),"#7f6a58",{at:[i,n+1.05*e,t]}),!1),he(r,Q(qt(.07*e,.1*e,2.1*e),"#bd7c55",{at:[i,n+3.1*e,t]}),!1),he(r,Q(qt(.035*e,.05*e,.8*e),"#bd7c55",{at:[i+.3*e*a,n+3.1*e,t],turn:[0,0,-.95*a]}),!1),Ee.add(r),ha(ur("pine"+s,()=>dr(ce([[0,4.35,0,.8],[.6*a,3.95,.25,.62],[-.55*a,4.05,.2,.6],[.1,4.8,-.1,.56],[.62*a,3.4,.05,.38]].map(([o,c,l,h])=>Un(h,"#66836a",[o,c,l],[1.1,.62,1.1]))),.76,1.16)).clone().scale(e,e,e),[i,n,t]),_n(i,t,{r:.8*e,tall:4.2*e})},gd=(i,t,e)=>{let n=Le(i,t),s=new zt;s.position.set(i,n,t),s.rotation.y=Pl++*1.3,s.scale.setScalar(e),Ee.add(s);let r=ur("willow",()=>ce([Q(qt(.19,.27,1.15,9),"#8a7864",{at:[0,.56,0],turn:[0,0,.05]}),Q(new Dn(.33,2),"#7f6d5b",{at:[-.03,1.2,0],size:[1,.75,1]})])),a=ur("twigs",()=>dr(ce([Un(.62,"#a3b584",[0,1.95,0],[1,.92,1]),Un(.42,"#a3b584",[.4,1.8,.15]),Un(.42,"#a3b584",[-.35,1.82,-.2]),Un(.4,"#a3b584",[-.1,1.8,.42]),Un(.36,"#a3b584",[.2,2.3,-.1]),Un(.34,"#a3b584",[-.25,2.28,.15])]),.8,1.1));for(let[o,c]of[[r,As],[r,Il],[a,As],[a,dd]])s.add(new Zt(o,c));_n(i,t,{r:.75*e,tall:1.9*e})},mh=(i,t,e,n="#7f9868")=>{ha(ur("bush"+n,()=>dr(ce([Un(.8,n,[0,0,0]),Un(.55,n,[.55,-.12,.1]),Un(.52,n,[-.45,-.1,.3]),Un(.5,n,[.05,.3,-.3])]),.82,1.12)).clone().scale(e,e*.95,e),[i,Le(i,t)+e*.55,t]),_n(i,t,{r:e*.9,tall:e*.9})},$i=(i,t,e,n,s,r,a,o,c=0,{timber:l=!1,chimney:h=!1,stone:f="#b3aa9b",corner:u=null,plain:g=!1}={})=>{let p=new zt;p.position.set(i,Le(i,t),t),p.rotation.y=c,Ee.add(p),he(p,Q(Lt(e,s+.6,n),a,{at:[0,s/2-.3,0]})),f&&he(p,Q(Lt(e+.05,.6+s*.13,n+.05),f,{at:[0,s*.065-.3,0]}),!1);let x=e*.56,m=n*.54,d=s+r,v=[],S=[],M=(R,N,P,U)=>{ca(v,S,o,R,N,P),ca(v,S,o,R,P,U)},T=s-r*.06/.56;M([-x,T,-m],[-x,T,m],[0,d,m],[0,d,-m]),M([x,T,m],[x,T,-m],[0,d,-m],[0,d,m]),he(p,Rl(v,S));let A=[],y=[];for(let R of[1,-1])ca(A,y,a,[-e/2,s,n/2*R],[e/2,s,n/2*R],[0,d-.04,n/2*R]);p.add(new Zt(Rl(A,y),ci));let _=[];for(let R of[1,-1])_.push(-x,T-.02,m*R,0,d,m*R,x,T-.02,m*R,0,d,m*R);if(!g)for(let R of[1,-1])for(let N=1;N<8;N++)_.push(x*R*(1-N/8),T+(d-T)*N/8+.012,-m,x*R*(1-N/8),T+(d-T)*N/8+.012,m);let I=new ae;if(I.setAttribute("position",new Nt(_,3)),p.add(new Mn(I,Rx)),g||he(p,Q(Lt(.1,.07,m*2),"#"+new Ct(o).multiplyScalar(.8).getHexString(),{at:[0,d+.01,0]}),!1),h&&(he(p,Q(Lt(.26,.75,.26),"#a8695a",{at:[x*.38,s+r*.72+.1,-n*.2]})),he(p,Q(Lt(.34,.07,.34),"#8b8a86",{at:[x*.38,s+r*.72+.5,-n*.2]}),!1)),u)for(let[R,N]of[[1,1],[-1,1],[1,-1]])he(p,Q(Lt(.2,s,.2),u,{at:[R*(e/2-.08),s/2,N*(n/2-.08)]}),!1);if(l){let R="#6e4a38",N=[],P=(E,B,V,H,F)=>{let C=Math.hypot(V-E,H-B),D=(E+V)/2,X=(B+H)/2,nt=Math.atan2(H-B,V-E);N.push(Q(Lt(C,.085,.05),R,F?{at:[e/2+.01,X,-D],turn:[0,Math.PI/2,nt,"YXZ"].slice(0,3)}:{at:[D,X,n/2+.01],turn:[0,0,nt]}))};for(let[E,B]of[[e,!1],[n,!0]]){let V=E/2-.04,H=s*.16,F=s*.58,C=Math.max(2,Math.round(E/.75));for(let D of[H,F,s-.04])P(-V,D,V,D,B);for(let D=0;D<=C;D++)P(-V+2*V*D/C,H,-V+2*V*D/C,s,B);P(-V,s,-V+2*V/C,H,B),P(V,s,V-2*V/C,H,B)}let U=e/2;P(0,s,0,d-.08,!1);for(let E of[.36,.68])P(-U*(1-E),s+r*E,U*(1-E),s+r*E,!1);P(-U*.55,s,-U*.14,s+r*.68,!1),P(U*.55,s,U*.14,s+r*.68,!1),p.add(new Zt(ce(N),ci))}return _n(i,t,{w:e*1.08,d:n*1.05,turn:c,tall:s+r*.6}),p},$n=(i,t,e,n="#6d7f82",s=0)=>{for(let[r,a,o,c]of e){let l=a-c/2<.2,h=(f,u,g,p,x=0,m=0)=>i.add(new Zt(Q(Lt(f,u,.04),p,s?{at:[s/2+g,a+m,-(r+x)],turn:[0,Math.PI/2,0]}:{at:[r+x,a+m,t/2+g]}),ci));h(o+.12,c+(l?.06:.12),.03,"#fbf8ef"),h(o,c,.045,l?"#6b7f6e":n),l?o>.9&&h(.03,c,.055,"#4e6154"):(h(.035,c,.055,"#fbf8ef"),c>.45&&h(o,.035,.055,"#fbf8ef",0,c*.16),h(o+.2,.06,.07,"#cfc8ba",0,-c/2-.07))}},li=(i,t,e,n,s,r,a,o,c)=>{let l=[];for(let h=t;h<=e+1e-6;h+=n)for(let f=s;f<=r+1e-6;f+=a){let u=h+(me()-.5)*.08,g=f+(me()-.5)*.08;l.push({at:[u,Le(u,g)+.02,g],turn:c??me()*6.3,size:o*(.88+me()*.24)})}Ee.add(An(i,la,l))},Ji=(i,t,e,n,s,r,a=0,o=[],c=!1)=>{let l=or(n,s,As,{phase:a,outline:Il,things:o});if(l.root.scale.setScalar(1.95/1.78),c){let h=new Zt(new zi(.42,20),new Ue({color:"#24332e",transparent:!0,opacity:.2,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.03,l.group.add(h)}else _n(i,t,{r:.24,tall:1.5});l.group.position.set(i,Le(i,t)+.02,t),l.group.rotation.y=e,Ee.add(l.group),l[r](a+2),ws.push(h=>l[r](h+a+2))},gh=(i,t)=>i.forEach(([e,n,s],r)=>{let a=yl(r%3===1?t.b:t.a,As,Cl(.02));a.group.position.set(e,Le(e,n),n),a.group.rotation.y=s,a.group.scale.setScalar(1.3),Ee.add(a.group),_n(e,n,{r:.75,tall:1.2}),a.graze(r*4),ws.push(o=>a.graze(o+r*4))}),oi=(i,t,e)=>i>t&&i<e,Dx=(i,t,e)=>cr(i,t,Math.min(1,Math.max(0,e+(me()-.5)*.45))),je=(i,t,e,n,s=.5,r=.3)=>cr(i,t,_l(s-r,s+r,aa(e*.55,n*.55)*.65+aa(e*2.1+9,n*2.1)*.35)),Nx=new Ln({color:"#5a4a3a",transparent:!0,opacity:.7}),_h=(i,t=.85,e=.75)=>{let n=[],s=[];for(let a=0;a<i.length-1;a++){let[o,c]=[i[a],i[a+1]],l=Math.max(1,Math.round(Math.hypot(c[0]-o[0],c[1]-o[1])/t));for(let h=0;h<=l;h++){let f=p=>[o[0]+(c[0]-o[0])*p/l,o[1]+(c[1]-o[1])*p/l],[u,g]=f(h);if(s.push(Q(qt(.03,.04,e,5),"#7a6250",{at:[u,Le(u,g)+e/2,g]})),h<l){let[p,x]=f(h+1);for(let m of[.5,.75,.96])n.push(u,Le(u,g)+m*e,g,p,Le(p,x)+m*e,x)}}}let r=new ae;r.setAttribute("position",new Nt(n,3)),Ee.add(new Zt(ce(s),ci),new Mn(r,Nx))},ua=(i,t,e,n,s,r)=>{let a=new zt;return a.position.set(i,Le(i,t),t),a.rotation.y=e,a.scale.setScalar(n),he(a,ce(s)),Ee.add(a),r&&_n(i,t,{...r,turn:e}),a},_d=(i,t,e,n=1,s="#4d7a45")=>{let r=(a,o,c,l,h)=>[Q(qt(a,a,o,18),"#3a3f42",{at:[c,l,h],turn:[0,0,Math.PI/2]}),Q(qt(a*.56,a*.56,o+.03,12),"#b5483c",{at:[c,l,h],turn:[0,0,Math.PI/2]})];return ua(i,t,e,n,[Q(Lt(.5,.42,1.05),s,{at:[0,.78,.55]}),Q(Lt(.42,.08,1),"#5d8b54",{at:[0,1.02,.55]}),Q(Lt(.44,.3,.04),"#33443f",{at:[0,.76,1.09]}),Q(Lt(.72,.36,.7),s,{at:[0,.72,-.3]}),Q(Lt(.74,.72,.72),"#b9d0d4",{at:[0,1.26,-.32]}),Q(Lt(.86,.08,.86),"#e9ebe6",{at:[0,1.66,-.32]}),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([a,o])=>Q(Lt(.05,.74,.05),"#33443f",{at:[.36*a,1.27,-.32+.35*o]})),Q(qt(.03,.03,.6,6),"#5a6063",{at:[.2,1.28,.32]}),...r(.52,.24,.52,.52,-.42),...r(.52,.24,-.52,.52,-.42),...r(.33,.2,.44,.33,.82),...r(.33,.2,-.44,.33,.82)],{w:1.1*n,d:2.1*n,tall:1.4*n})},xd=(i,t,e)=>ua(i,t,e,1,[Q(qt(.42,.42,.72,18),"#d8c184",{at:[0,.41,0],turn:[0,0,Math.PI/2]}),Q(qt(.24,.24,.735,14),"#c7ac6b",{at:[0,.41,0],turn:[0,0,Math.PI/2]})],{w:.75,d:.8,tall:.7}),vd=(i,t,e)=>ua(i,t,e,1,[...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([n,s])=>Q(qt(.04,.05,2.1,6),"#7a6250",{at:[.42*n,1.05,.42*s],turn:[-.08*s,0,.08*n]})),Q(Lt(.86,.07,.86),"#8a6f58",{at:[0,2.05,0]}),Q(Lt(.8,.5,.8),"#9a7d62",{at:[0,2.32,0]}),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([n,s])=>Q(Lt(.06,.5,.06),"#7a6250",{at:[.37*n,2.8,.37*s]})),Q(Lt(1.02,.07,1.06),"#5f6f66",{at:[0,3.08,0],turn:[.14,0,0]}),...[-.13,.13].map(n=>Q(qt(.025,.025,2.3,5),"#7a6250",{at:[n,1.02,.86],turn:[-.38,0,0]})),...[.35,.7,1.05,1.4,1.75].map(n=>Q(Lt(.28,.035,.035),"#7a6250",{at:[0,n,1.26-n*.4]}))],{w:.9,d:.9,tall:2.6}),yd=(i,t,e=1)=>{let n=ua(i,t,.6,e,[Q(qt(.06,.08,3.3,8),"#8a7460",{at:[0,1.65,0]}),Q(qt(.52,.36,.26,14),"#8d7355",{at:[0,3.4,0]}),Q(qt(.42,.42,.05,14),"#a78e6b",{at:[0,3.54,0]})],{r:.3,tall:3}),s=dr(ce([Q(new hn(.2,14,10),"#fbfbf7",{at:[0,4.06,0],size:[.85,.8,1.35]}),Q(new hn(.17,12,8),"#33393b",{at:[0,4.05,-.2],size:[.8,.5,1.25],turn:[.25,0,0]}),Q(qt(.045,.07,.4,8),"#fbfbf7",{at:[0,4.32,.27],turn:[.35,0,0]}),Q(new hn(.085,10,8),"#fbfbf7",{at:[0,4.52,.35]}),Q(new Yn(.035,.36,7),"#d2573c",{at:[0,4.46,.58],turn:[1.8,0,0]}),...[-.07,.07].map(r=>Q(qt(.014,.014,.42,5),"#d2573c",{at:[r,3.74,0]}))]),.95,1.05);for(let r of[As,Il])n.add(new Zt(s,r))},xh=(i,t,e,n=0)=>{let s=$i(i,t,1.7*e,2.7*e,1.5*e,1.15*e,"#f3eee1","#77828a",n,{stone:"#b3aa9b"});return he(s,Q(Lt(1.15*e,3.1*e,1.15*e),"#efe8d8",{at:[0,1.55*e,1.75*e]})),he(s,Q(new Yn(.88*e,2.5*e,4),"#6f7a82",{at:[0,4.35*e,1.75*e],turn:[0,Math.PI/4,0]})),he(s,Q(new hn(.07*e,8,6),"#c9a54a",{at:[0,5.65*e,1.75*e]}),!1),he(s,ce([Q(Lt(.03*e,.36*e,.03*e),"#c9a54a",{at:[0,5.85*e,1.75*e]}),Q(Lt(.2*e,.03*e,.03*e),"#c9a54a",{at:[0,5.9*e,1.75*e]})]),!1),$n(s,4.65*e,[[0,.42*e,.42*e,.8*e],[0,2.45*e,.34*e,.5*e]]),$n(s,0,[-.75,0,.7].map(r=>[r*e,.95*e,.26*e,.75*e]),"#7f97a0",1.7*e),s.add(new Zt(Q(qt(.2*e,.2*e,.03,18),"#fdfcf7",{at:[.585*e,2.45*e,1.75*e],turn:[0,0,Math.PI/2]}),ci)),_n(i,t+1.75*e,{w:1.2*e,d:1.2*e,tall:4*e}),s},Ux={stem:"#8aa065",leaf:"#748c62",petal:"#dcbd5c",seed:"#6b4f35"},vh={stem:"#d2bd80",leaf:"#b9b066",ear:"#c79f4b"},bs=(i,t,e,n,s,r)=>i.tufts(t,e,n,s,r,["#7f9566","#c2cc9c"]),Mh={"east-brandenburg":{deep:2.6,h:(i,t)=>.12*Math.sin(i*.35)+.08*Math.cos(t*.4),soil:()=>[["#8d7657",.22],["#e6d8b6",1.15],["#dccba3",2],["#d0bd92",9]],ground:(i,t)=>t<-4.6?je("#b3b48f","#a5ab84",i,t):oi(i,2.1,2.9)||oi(t,-4.6,-3.9)?je("#e9ddc0","#dfd0ab",i,t):i<-2.6?"#cfbb8a":i<2.1?je("#dfcea6","#d3c094",i,t,.55):"#a38c69",stones:[[.5,2.2,34,.09,["#b9ac93","#a89c88","#c7bda8"]]],paint(i){i.furrows(-7.9,-2.7,-3.8,8,.34,"#a8925f",.4),i.ruts([[-5.3,-3.8],[-5.3,8]],.62,.17,"#8f7a52",.55),i.furrows(-2.5,2.05,-3.8,8,.95,"#b39d70",.55,.16),i.furrows(3,8,-3.8,8,.8,"#7d674b",.5,.2),i.ruts([[2.5,-3.9],[2.5,8]],.46,.13,"#bfa97e",.8),i.ruts([[-8,-4.25],[8,-4.25]],.36,.12,"#bfa97e",.8),i.edge([[2.1,-3.9],[2.1,8]],"#a9ac80",.14),i.edge([[2.9,-3.9],[2.9,8]],"#a9ac80",.14),i.edge([[-2.6,-3.9],[-2.6,8]],"#a9ac80",.18),bs(i,-8,8,-8,-4.7,900)},put(){for(let[t,e,n]of[[-7,-7.1,.95],[-5.6,-6.2,1.05],[-4.2,-7.2,.95],[-2.7,-6.4,1],[-1.2,-7.2,1],[.3,-6.3,.9],[-6.9,-5.4,.8],[-3.7,-5.4,.85]])md(t,e,n);for(let t=0;t<7;t++)t!==5&&Ci(-7.2+t*2.35,-4.85,.46,"#8fa678"),t<4&&Ci(-6.1+t*2.35,-3.68,.44,"#9bb083");$n($i(3.1,-6.5,2.2,2.6,1.35,1.25,"#bdb3a2","#b5715a",0,{stone:null,corner:"#b5715a"}),2.6,[[0,.62,.95,1.2]]),li(gn(vh),-7.7,-2.8,.34,-3.6,7.8,.36,1.1),li(Ri({leaf:"#93a56c",leaf2:"#a5b37c"}),-2,1.8,.95,-3.4,7.6,.75,1.1),li(wl(Ux),3.5,7.6,.8,-3.5,7.6,.7,1.15,-.75);let i=new zt;i.position.set(5.6,Le(5.6,-6.3),-6.3),Ee.add(i),_n(5.6,-6.3,{r:.24,tall:5}),he(i,Q(qt(.09,.2,7.6,14),"#eef0ec",{at:[0,3.8,0]}),!1),he(i,Q(Lt(.34,.34,.8),"#eef0ec",{at:[0,7.7,.2]}));for(let t of[.4,2.49,4.59])i.add(new Zt(Q(new Yn(.17,3.1,4),"#e3e7e2",{at:[-1.55*Math.sin(t),7.7+1.55*Math.cos(t),.66],turn:[0,0,t],size:[1,1,.3]}),ci));Ji(.2,4.6,.6,"farm",0,"talk",0,[],!0),Ji(1.3,5.2,-1.6,"research",0,"listen",1,[],!0)}},havelland:{deep:2.6,sink:.32,h:(i,t)=>oi(i,-2.7,-1.5)||oi(t,2.2,3.4)?-.28:.04*Math.sin(i+t),soil:(i,t)=>oi(i,-2.7,-1.5)||oi(t,2.2,3.4)?[[Ki,.5],["#33312e",1.23],["#5c564a",1.53],["#b3b29d",9]]:[["#5a4a35",.16],["#46362b",.75],["#33312e",1.55],["#5c564a",1.85],["#b3b29d",9]],ground:(i,t)=>oi(i,-2.7,-1.5)||oi(t,2.2,3.4)?Ki:t>3.4?je("#95aa7e","#839c84",i,t):i<-2.7?je("#a0b386","#93a87c",i,t):je("#adbd8f","#a2b485",i,t),stones:[],paint(i){for(let t=0;t<9;t+=2)i.band(-1.4+t*1.05,-1.4+(t+1)*1.05,-8,2.1,"#c3cf9f",.38);i.furrows(-1.3,8,-8,2.1,1.05,"#93a878",.35,.05),bs(i,-1.3,8,-8,2.1,900),bs(i,-8,-2.8,-8,2.1,700),bs(i,-8,8,3.5,8,700);for(let[t,e,n,s]of[[-2.7,-8,-2.7,2.2],[-1.5,-8,-1.5,2.2],[-2.7,3.4,-2.7,8],[-1.5,3.4,-1.5,8],[-8,2.2,-2.7,2.2],[-1.5,2.2,8,2.2],[-8,3.4,-2.7,3.4],[-1.5,3.4,8,3.4]])i.edge([[t,e],[n,s]],"#6d7a58",.2,.6);i.ripples(-2.6,-1.6,-8,8,70,!0),i.ripples(-8,8,2.3,3.3,110,!1)},put(){let i=gn({stem:"#8a9a62",leaf:"#7f9862",ear:"#9c7f52"}),t=[];for(let n=-7.8;n<7.8;n+=.16)for(let[s,r]of[[-2.85,n],[-1.35,n],[n,2.05],[n,3.55]]){let a=s+(me()-.5)*.2,o=r+(me()-.5)*.2;me()<.62&&Le(a,o)>-.1&&t.push({at:[a,0,o],turn:me()*6,size:1+me()*.7})}Ee.add(An(i,la,t));let e=[];for(let n=0;n<420;n++){let s=-7.8+me()*15.6,r=3.8+me()*4;Le(s,r)>-.1&&e.push({at:[s,0,r],turn:me()*6,size:.8+me()*.7})}Ee.add(An(i,la,e)),gh([[1.4,-1,2.4],[3.6,.6,.5],[5.6,-2.2,-2.2],[.4,-4.4,1.2],[4,-5.2,3]],{a:["#f4f2ea","#d9b9a8","#4f4a44","#3a3e40"],b:["#3f4446","#cbb0a2","#5b605a","#f1efe7"]});for(let[n,s,r]of[[-3.25,-6.4,1.05],[-3.25,-4.3,1.1],[-3.25,-2.2,1],[-3.25,-.1,1.08],[-5.2,1.6,1]])gd(n,s,r);for(let[n,s,r]of[[-6.6,-6.4,1.05],[-5.9,-3.6,.9],[6.9,-7.1,.8]])Ci(n,s,r,"#9aab86");yd(-5.7,-.9,.95),_h([[-1.05,1.75],[7.7,1.75],[7.7,-7.7]]),ua(-2.1,-3.2,0,1,[Q(Lt(1.75,.08,.62),"#a58a6c",{at:[0,.4,0]}),...[-.29,.29].flatMap(n=>[Q(Lt(1.75,.05,.05),"#8a7056",{at:[0,.88,n]}),...[-.75,0,.75].map(s=>Q(Lt(.06,.5,.06),"#8a7056",{at:[s,.66,n]}))])]),Ji(6.6,.6,-2.2,"association",0,"listen",0,["binoculars"])}},"north-hessian-loess":{deep:2.6,h:(i,t)=>.5*Math.sin(i*.24+.6)+.35*Math.cos(t*.28),soil:()=>[["#5d4938",.6],["#a98655",.95],["#d6b273",2],["#cda665",9]],ground:(i,t)=>t<-3.8?i>1?je("#ddd0ba","#d3c4aa",i,t):je("#a9b696","#9bab86",i,t):[-5.4,-2.6,.2,3,5.6].some(e=>Math.abs(i-e)<.2)?je("#b9c19d","#a9b48b",i,t):je("#775e49","#6b5341",i,t),stones:[],paint(i){i.furrows(-7.9,-5.65,-3.7,8,.375,"#503c2e",.5,.12),i.furrows(-5.15,-2.85,-3.7,8,.34,"#55402f",.4),i.furrows(-2.35,0,-3.7,8,.42,"#503c2e",.5,.12),i.furrows(.45,2.8,-3.7,8,.55,"#503c2e",.5,.14),i.furrows(3.25,5.4,-3.7,8,.375,"#503c2e",.5,.12),bs(i,-8,1,-8,-3.9,700),i.pavers(1.1,8,-8,-3.9,"#b9a88c")},put(){let i=ce([Ri({leaf:"#8fb0a0",leaf2:"#a9c2b0"}),Q(new hn(.1,10,8),"#b9cfb4",{at:[0,.1,0]})]);li(i,-7.5,-5.9,.75,-3.4,7.6,.72,1.35),li(gn(vh),-5,-2.9,.34,-3.5,7.8,.36,1.1),li(Ri({leaf:"#7f9f55",leaf2:"#8fae62"}),-2.2,-.1,.42,-3.5,7.7,.42,1.2),li(bl({stem:"#8f9e5c",leaf:"#6f9450",ear:"#7d9a55"}),.6,2.7,.55,-3.4,7.7,.6,1.05),li(Ri({leaf:"#a34f5c",leaf2:"#7c9a5c"}),3.5,5.3,.75,-3.4,7.6,.6,1.2),li(gn({stem:"#a9b56c",leaf:"#9cad62",ear:"#b3b872"}),6,7.7,.34,-3.5,7.8,.36,.95);let t=$i(5.5,-6.1,3.6,3.2,1.75,1.5,"#f1ebdd","#b2705a",0,{timber:!0});$n(t,3.3,[[0,.78,1.2,1.5]]);let e=$i(2.2,-6.3,2.1,2.5,1.9,1.35,"#f6f1e4","#a9654f",0,{timber:!0,chimney:!0});$n(e,2.6,[[-.52,1.4,.34,.46],[.52,1.4,.34,.46],[-.02,.55,.42,.95]]),$n(e,0,[[-.62,1.4,.34,.46],[.62,1.4,.34,.46]],"#6d7f82",2.2),_d(3.9,-4.15,1.9,.72),xh(-3.6,-6.5,.82,0);for(let[n,s,r]of[[-7,-7,1.05],[-5.5,-6.9,.85],[-1.5,-7.1,1],[-.3,-6,.75],[-6.6,-4.9,.72]])Ci(n,s,r,"#8aa07a");Ji(-5.4,4.6,2,"farm",1,"crouch"),Ji(.2,5.4,-.6,"farm",0,"point",2)}},"hessian-low-mountain":{deep:2.4,h:(i,t)=>4.4*_l(9,-15,i+t)+.35*Math.sin(i*.55-t*.3)+.2*Math.cos(t*.7),soil:()=>[["#6d5a44",.28],["#a89272",.75],["#8e908a",1.7],["#7c807c",2.7],["#8a8d88",9]],ground:(i,t)=>i+t<-9?je("#8b9c78","#7d8f6e",i,t):oi(i,3.4,7.2)&&oi(t,-6.6,-2.2)?["#d3bf8e","#97855f","#b3b98a"][Math.floor((i-3.4)/1.27)%3]:i<0?je("#a6b888","#95aa77",i,t):t>1?je("#b4c190","#a4b481",i,t):je("#a0b382","#adbb8d",i,t),stones:[[.9,2.3,46,.17,["#a3a49d","#7f837e","#989a93"]]],paint(i){i.furrows(3.45,4.65,-6.6,-2.2,.2,"#a58f5f",.45),i.furrows(4.7,5.9,-6.6,-2.2,.2,"#6f5f43",.5,.08),i.furrows(5.95,7.15,-6.6,-2.2,.2,"#8f9a68",.5),bs(i,-8,8,-8,8,2600),i.line([[2.4,-2.9],[1.3,-.4],[1.1,.9],[2.4,2.2],[3.4,5],[3.2,8]],.3,"#d6caa9",.85),i.line([[2.4,-2.9],[1.3,-.4],[1.1,.9],[2.4,2.2],[3.4,5],[3.2,8]],.08,"#a6b585",.7),i.line([[-6.5,.8],[-4,2.6],[-2.2,5.8],[-3,8]],.1,"#c3bd93",.7)},put(){let i=[];for(let e=0;e<400&&i.length<13;e++){let n=-7.6+me()*7,s=-7.6+me()*7;n+s<-8.8&&i.every(([r,a])=>Math.hypot(r-n,a-s)>1.25)&&i.push([n,s])}for(let[e,[n,s]]of i.entries())Math.hypot(n+3.7,s+3.9)>1.2&&(e%4?pd(n,s,.75+me()*.3):Ci(n,s,.8,"#84996f"));for(let e=-3.5;e<7.6;e+=.62)mh(.1+.25*Math.sin(e*1.7),e,.42+me()*.2,["#7f9868","#8da274","#748c62"][Math.floor(me()*3)]);for(let e=.8;e<7.6;e+=.62)mh(e,.5+.2*Math.sin(e*2),.4+me()*.2,["#7f9868","#8da274","#748c62"][Math.floor(me()*3)]);gh([[-3,3.4,2.2],[-5.4,5,.6],[-2,6.4,-2],[-5.6,1.4,1.5],[3.2,4,-.8],[5.6,5.6,2.6],[5,2.4,1]],{a:["#8c5a45","#cdb09f","#4f4640","#84523e"],b:["#9a6750","#cdb09f","#4f4640","#93604a"]});let t=$i(1.9,-4.6,2,3,1.5,1.25,"#f3eee0","#7f878d",0,{timber:!0,chimney:!0});$n(t,3.1,[[0,.62,.6,1.1],[-.62,1.05,.3,.4],[.62,1.05,.3,.4]]),$n(t,0,[[-.7,1.05,.34,.42],[.7,1.05,.34,.42]],"#6d7f82",2.1),vd(-3.7,-3.9,.7),_h([[.7,7.75],[7.75,7.75],[7.75,1.1]]);for(let[e,n,s]of[[4,-5.4,.3],[4.05,-3.2,1.2],[6.5,3.9,.5]])xd(e,n,s);Ci(7,-.8,.9),Ci(2.2,-1.6,.8,"#98aa82"),Ji(-.9,4.9,-1.4,"farm",1,"listen")}},rheingau:{deep:2,h(i,t){if(t>5)return-.35;let e=(5-t)/1.75,n=Math.floor(e),s=e-n;return Math.min(7,.15+(n+_l(0,.16,s))*.74+s*.12)+.12*Math.sin(i*.5)},soil:(i,t)=>t>5?[["#8fb6bb",.75],["#b9b49c",1.1],["#7a7f86",9]]:[["#9a8566",.3],["#9aa0a3",1],["#858b91",2.2],["#767c84",3.6],["#6b7179",9]],ground(i,t){if(t>5)return"#8fb6bb";let e=(5-t)/1.75;return e-Math.floor(e)<.17&&e>.9?"#bdb39f":e>6.6?je("#8f9f7c","#829470",i,t):e<1?je("#dccfb6","#cfc4a4",i,t):je("#b9ab85","#a9b080",i,t)},stones:[[.5,5,80,.2,["#aab0b2","#7a8087","#949a9e"]]],paint(i){i.ripples(-8,8,5.1,8,260,!1),i.wall(-8,8,4.7,5),i.edge([[-8,4.62],[8,4.62]],"#a3ac80",.2,.7),i.line([[-8,3.55],[8,3.55]],.42,"#b9b6ad",.95),i.dashes([[-8,3.55],[8,3.55]],.04,"#fbfaf4");for(let t=1;t<7;t++){let e=5-t*1.75;i.wall(-8,8,e-.3,e);for(let n of[.36,.6,.86])i.line([[-8,e-n*1.75],[8,e-n*1.75]],.16,"#8f7f5e",.4)}i.steps(2.6,.5,-6.4,3.2,"#cfc8b8"),bs(i,-8,8,-8,-6.6,500)},put(){let i=ce([Q(qt(.03,.04,.6,5),"#6b5844",{at:[0,.3,0]}),Q(qt(.018,.018,1.15,4),"#a8a393",{at:[.2,.57,0]}),...[[0,.68,0,.23],[.2,.86,.03,.2],[-.17,.84,-.03,.2],[.03,1.04,0,.17],[-.2,.62,.03,.15],[.24,.62,-.02,.14]].map(([a,o,c,l],h)=>Q(new Dn(l,1),["#7f9c58","#8ba765","#75924f"][h%3],{at:[a,o,c],size:[1.2,1.05,.5]}))]),t=[];for(let a=1;a<6.5;a++)for(let o of[.36,.6,.86]){let c=5-(a+o)*1.75;if(!((5-c)/1.75>6.5))for(let l=-7.7;l<7.8;l+=.5)Math.abs(l-2.6)<.45||t.push({at:[l,Le(l,c),c],turn:0,size:1.12})}Ee.add(An(i,la,t));for(let a=-7.3;a<7.8;a+=1.35)Math.abs(a-5.4)>1.5&&Ci(a,-7.3+(me()-.5)*.5,.75+me()*.2,["#7f9571","#8b9f7a"][Math.floor(me()*2)]);let e=$i(-5.3,4.25,2.2,1.3,1.45,1.1,"#f6f1e4","#69737c",0,{timber:!0,chimney:!0});$n(e,1.4,[[-.66,1.08,.3,.4],[.66,1.08,.3,.4],[0,.48,.42,.84]]),xh(-2.6,3.2,.52,0),$n($i(-.7,4.3,1.4,1.1,1.15,.85,"#eadfc8","#69737c"),1.1,[[0,.5,.42,.85],[-.45,.72,.22,.34],[.45,.72,.22,.34]]);let n=Le(5.4,-7),s=new zt;s.position.set(5.4,n,-7),Ee.add(s),_n(5.4,-7,{r:.8,tall:2.6}),he(s,Q(qt(.72,.8,3,20),"#c4b8a2",{at:[0,1.5,0]})),he(s,Q(qt(.82,.82,.22,20),"#b5a992",{at:[0,2.95,0]}),!1);for(let a=0;a<8;a++)he(s,Q(Lt(.3,.32,.18),"#c4b8a2",{at:[.74*Math.sin(a*.785),3.2,.74*Math.cos(a*.785)],turn:[0,a*.785,0]}));for(let[a,o]of[[.5,1.9],[1.1,1]])he(s,Q(Lt(.12,.36,.06),"#59605f",{at:[.77*Math.sin(a),o,.77*Math.cos(a)],turn:[0,a,0]}),!1);for(let[a,o]of[[-1.15,1.25],[-1.75,.85],[1.15,1],[1.7,.6]])he(s,Q(Lt(.62,o,.3),"#b9ad97",{at:[a,o/2,.1]}));let r=new zt;r.position.set(2.6,-.35,6.6),Ee.add(r),_n(2.6,6.6,{w:4.2,d:1,tall:.5}),he(r,Q(Lt(4.2,.36,.95),"#4f5f62",{at:[0,.18,0]})),he(r,Q(Lt(4.1,.06,.85),"#8d9a9a",{at:[0,.38,0]}),!1);for(let a of[-.55,.3,1.15])he(r,Q(Lt(.78,.2,.68),"#c9b892",{at:[a,.46,0]}));he(r,Q(Lt(.62,.42,.72),"#f1ede2",{at:[-1.6,.58,0]})),he(r,Q(Lt(.42,.26,.56),"#f8f5ec",{at:[-1.58,.92,0]})),he(r,Q(Lt(.44,.13,.58),"#7f97a0",{at:[-1.57,.95,0]}),!1),he(r,Q(qt(.018,.018,.75,5),"#5b6664",{at:[-2,.72,0]}),!1);for(let[a,o]of[[1.04,"#2b2b2b"],[.96,"#b5342c"],[.88,"#e2b23c"]])he(r,Q(Lt(.36,.08,.02),o,{at:[-2.19,a,0]}),!1);Ji(2.6,1,.4,"farm",1,"point",1)}}};function Md(i){let t=Mh[i],e=new zt;Ee=e,oa=new zt,me=xs(7),ws=[],Pl=0,Le=t.h;let n=Cx(t),s=n.userData.painter;return hr=s,t.put(),hr=null,s.done(),{R:t,top:e,ground:n,sides:oa,h:Le,move:ws}}function pr(i,t,e=null){let n=new zt;return Ee=n,ws=[],hr=e,Le=i,t(),hr=null,{g:n,move:ws}}var ct={cast:_n,spruce:pd,pine:md,willow:gd,fence:_h,tractor:_d,bale:xd,hide:vd,stork:yd,church:xh,tree:Ci,bush:mh,house:$i,open:$n,rows:li,cattle:gh,person:Ji,solid:he,round:ha,toon:As,leafy:la,thin:Il,hull:Cl,speck:Dx,STRAW:vh,random:()=>me(),add:(i,t)=>(Ee.add(i),t&&ws.push(t),i)};var Ll={"east-brandenburg":{name:"Julia Gunnoltz",glasses:"#8e3040",look:{hair:"long",slim:!0,coat:!1,open:!0},tones:["#ecc7ad","#7fa9a4","#46525f","#3f444a","#6e3b2c","#f6f3ec"]},havelland:{name:"Sebastian Rogga",glasses:"#2c2a2a",look:{hair:"full",beard:!0},tones:["#e3b99d","#e2e6e6","#4b5560","#5a4636","#6a4f3b","#e2e6e6","#b98f72"]},"north-hessian-loess":{name:"Silke Fl\xF6rke",glasses:"#7d3a35",look:{hair:"shoulder",slim:!0,print:!0},tones:["#ecc3a9","#fbf6f4","#47566b","#4a4038","#96673c","#fbf6f4",null,"#dc6c98"]},"hessian-low-mountain":{name:"vacant",neutral:!0,look:{hair:"short"},tones:["#c3d0cb","#b3c3bd","#a6b8b1","#9aada6","#b3c3bd","#b3c3bd"]},rheingau:{name:"Kristina Heilemann",look:{hair:"bob",slim:!0,sleeves:"short"},tones:["#efcdb5","#d9544f","#4d5866","#4a4038","#d3b57e","#d9544f"]}};var Sh="havelland",Fn={px:99,x:322,y:330},Kn=[{at:[312,312]},{at:[214,268],kind:"farm",n:0,from:0},{at:[206,356],kind:"association",n:1,from:0},{at:[404,374],kind:"policy",n:0,from:0},{at:[118,240],kind:"farm",n:1,from:1},{at:[112,320],kind:"trade",n:1,from:1},{at:[284,222],kind:"association",n:0,from:1},{at:[116,396],kind:"policy",n:1,from:2},{at:[164,446],kind:"research",n:1,from:2},{at:[446,438],kind:"farm",n:1,from:3},{at:[500,332],kind:"farm",n:0,from:3},{at:[578,394],kind:"trade",n:0,from:3},{at:[396,304],kind:"trade",n:1,from:3,late:1},{at:[558,326],kind:"association",n:0,from:10,late:2},{at:[546,440],kind:"policy",n:1,from:11,late:2},{at:[496,400],kind:"farm",n:0,from:9,late:3},{at:[450,290],kind:"association",n:1,from:12,late:3}],Fx=[[1,2]],bd=[[4,5],[5,7],[7,8],[6,12],[16,10],[15,14],[13,11],[2,3],[15,10]],Ox=[{who:0,side:-1,talk:.5},{who:1,side:1,talk:1.7},{who:2,side:1,talk:1.7},{who:3,side:-1,talk:1.7}],Dl=xs(11),Qi={manager:84,other:63,researcher:71},Bx={1:"#8fb9c0",2:"#93ab88",4:"#9dbcae",5:"#d6d3a4",7:"#cbb9a6",8:"#d8ccb0",11:"#bccb9a"},zx={"east-brandenburg":["#6f5b49","#d8c08d","#c9ad78","#b8a88c"],havelland:["#4a3a2e","#3a322c","#8d8069","#b3b29d"],"north-hessian-loess":["#5d4938","#a98655","#d6b273","#cda665"],"hessian-low-mountain":["#6d5a44","#a89272","#8e908a","#7c807c"],rheingau:["#7d6a50","#9aa0a3","#858b91","#767c84"]},Sd=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),ji=(()=>{let i=[],t={},e=.6,n=null;for(let r of Ox){let a=Kn[r.who].at,o=[a[0]+r.side*(r.who?44:52),a[1]+5],c=n?Math.hypot(o[0]-n[0],(o[1]-n[1])*1.2)/140+.2:0;i.push({...r,at:o,from:n||o,start:e,arrive:e+c,leave:e+c+r.talk});let l=0;Kn.forEach((h,f)=>{h.from===r.who&&!h.late&&r.who&&(t[f]=e+c+.5+.25*l++)}),e+=c+r.talk,n=o}Kn.forEach((r,a)=>{r.late&&(t[a]=e-.9+(r.late-1)*.55+.04*a)});let s=bd.map((r,a)=>e+.7+a*.1);return{stops:i,named:t,links:s,end:e,all:e+3}})(),bh=(i,t)=>(i.onBeforeCompile=e=>{e.uniforms.uTint=t.tint,e.uniforms.uNatural=t.natural,e.fragmentShader=`uniform vec3 uTint;
uniform float uNatural;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(uTint, diffuseColor.rgb, uNatural);`)},i);function kx(i,{up:t,deep:e,fine:n,trees:s,keep:r=[]}){let a=window.LANDS[i],o=Sd(a.cover),c=Sd(a.relief),l=-(a.nx-1)/2*a.step,h=-(a.nz-1)/2*a.step,f=(J,rt,j)=>J[Math.min(a.nz-1,Math.max(0,j))*a.nx+Math.min(a.nx-1,Math.max(0,rt))],u=Float32Array.from(c);for(let J=0;J<2;J++){let rt=new Float32Array(u.length);for(let j=0;j<a.nz;j++)for(let ut=0;ut<a.nx;ut++){let at=0;for(let ht=-1;ht<2;ht++)for(let Et=-1;Et<2;Et++)at+=f(u,ut+Et,j+ht);rt[j*a.nx+ut]=at/9}u=rt}let g=(J,rt)=>{let j=(J-l)/a.step,ut=(rt-h)/a.step,at=Math.floor(j),ht=Math.floor(ut);return[at,ht,j-at,ut-ht]},p=(J,rt,j)=>{let[ut,at,ht,Et]=g(rt,j);return(J(ut,at)*(1-ht)+J(ut+1,at)*ht)*(1-Et)+(J(ut,at+1)*(1-ht)+J(ut+1,at+1)*ht)*Et},x=(J,rt)=>p((j,ut)=>f(u,j,ut),J,rt)/255*(a.high-a.low)*t,m=Object.fromEntries(Object.entries(Bx).map(([J,rt])=>[J,new Ct(rt)])),d=(J,rt)=>m[f(o,J,rt)]||m[5],v={tint:{value:new Ct("#356259")},natural:{value:1}},S=new zt,M=bh(new un({vertexColors:!0,side:Te}),v),T=rd(a.outline,{x0:l,z0:h,step:a.step,nx:a.nx,nz:a.nz},n),A=a.nx*n,y=a.nz*n,_=a.step/n,I=new Map,R=[],N=[],P=[],U=[],E=(J,rt)=>{let j=rt*A+J;if(!I.has(j)){let ut=l+J*_,at=h+rt*_;I.set(j,R.length/3),R.push(ut,x(ut,at),at),U.push((ut-l)/((a.nx-1)*a.step),1-(at-h)/((a.nz-1)*a.step));for(let ht of["r","g","b"])N.push(p((Et,$t)=>d(Et,$t)[ht],ut,at))}return I.get(j)};for(let J=0;J<y-1;J++)for(let rt=0;rt<A-1;rt++)if(T(rt,J)){let j=E(rt,J),ut=E(rt+1,J),at=E(rt,J+1),ht=E(rt+1,J+1);P.push(j,at,ut,ut,at,ht)}let[B,V,H,F]=zx[i],C=J=>new Ln({color:Ml,transparent:!0,opacity:J}),D=ra(R,N,P);D.setAttribute("uv",new Nt(U,2));let X=M;if(a.picture){let J=new Ke(new Image);J.colorSpace=Je,J.anisotropy=4,J.image.onload=()=>{J.needsUpdate=!0},J.image.src=a.picture,X=bh(new Ue({map:J,side:Te}),v)}S.add(new Zt(D,X),new Zt(nd(a.outline,[[B,e*.12],[V,e*.45],[H,e*.8],[F,9]],-e,x,.05,.3),bh(new Ue({vertexColors:!0,side:Te}),v)),new Mn(sd(a.outline,(J,rt)=>x(J,rt)+.012,.05),C(.85)),new Mn(id(a.outline,-e,.05,.3),C(.4)));let nt=(J,rt)=>T(Math.floor((J-l)/_),Math.floor((rt-h)/_)),ot=(J,rt,j)=>[[0,0],[j,0],[-j,0],[0,j],[0,-j]].every(([ut,at])=>nt(J+ut,rt+at)),k=[];for(let J=0;J<3e4&&k.length<s;J++){let rt=Math.floor(Dl()*a.nx),j=Math.floor(Dl()*a.nz),ut=l+rt*a.step,at=h+j*a.step;f(o,rt,j)===2&&ot(ut,at,.06)&&!r.some(([ht,Et])=>Math.abs(ht-ut)<.26&&at-Et<.18&&at-Et>-.62)&&k.push({at:[ut,x(ut,at),at],turn:Dl()*6,size:(.75+Dl()*.5)*78/Fn.px})}let K=An(ce([Q(new Yn(.045,.13,6),"#7b9880",{at:[0,.09,0]}),Q(new Yn(.032,.1,6),"#88a48c",{at:[0,.16,0]})]),new un({vertexColors:!0}),k);return S.add(K),{g:S,h:x,forest:K,natural:v.natural}}function wd(i,t,e){let n=new cn;n.add(new us("#ffffff","#e4ded2",2));let s=new fs("#fffaf0",1.7);s.position.set(-6,8,2),n.add(s);let r=([_,I])=>[(_-Fn.x)/Fn.px,(I-Fn.y)/(Fn.px*sa)],a=kx(Sh,{up:.003,deep:.95,fine:4,trees:650,keep:Kn.map(_=>r(_.at))});n.add(a.g);let o=lr(n),c=Kn.map((_,I)=>o.person({who:I?null:Ll[Sh],kind:_.kind,n:_.n,phase:I*1.7,color:I?Ss:ld,turn:.3*Math.sin(I*2.4)})),l=o.person({kind:"research",n:0,color:"#ffffff",r:11});l.ring=!0;let h=Kn.map((_,I)=>I?{w:o.wire(Ss),a:_.from,b:I}:null).filter(Boolean),f=Fx.map(([_,I])=>({w:o.wire(Ss),a:_,b:I})),u=bd.map(([_,I])=>({w:o.wire("#5f8d81"),a:_,b:I})),g=Kn.map((_,I)=>h.concat(f,u).filter(R=>R.a===I||R.b===I).length),p=new Ct(Ss),x=new Ct(cd),m=new Yi({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});m.setClearColor(0,0),m.setPixelRatio(Math.min(2,devicePixelRatio*(i.clientWidth?i.getBoundingClientRect().width/i.clientWidth:1))),m.setSize(t,e,!1);let d=new dn(-1,1,1,-1,-100,200),v=Sl*Math.PI/180,S=new G,M=new G,T=new G,A=(_,I)=>Math.atan2(I[0]-_[0],(I[1]-_[1])/sa)*.72,y={HOME:Sh,BLOCK:Fn,PLAN:ji,time:1,bubble:null,draw(_,{view:I,near:R,first:N,lift:P,talks:U}){let E=y.time+=_,{px:B,x:V,y:H}=I,F=1/B,C=_e(.1,.95,R);d.left=-V/B,d.right=(t-V)/B,d.top=H/B,d.bottom=(H-e)/B,d.position.set(0,50*Math.sin(v),50*Math.cos(v)),d.lookAt(0,0,0),d.updateProjectionMatrix(),d.updateMatrixWorld(!0),a.natural.value=_e(.02,.4,R),a.forest.scale.y=Math.max(.001,_e(.25,.7,R)),a.forest.visible=R>.25,a.g.position.y=ye(P,0,_e(0,.8,R));let D=(pt,kt,re=0)=>{let Se=pt[0]*F,de=pt[1]*F/sa;return kt.set(Se,a.g.position.y+hd(a.h,Se,de,.12)+re*F,de)},X=pt=>{let kt=Kn[pt].at,re=[kt[0]-Fn.x,kt[1]-Fn.y];return pt<4?[ye(N[pt][0],re[0],C),ye(N[pt][1],re[1],C)]:re},nt=ji.stops,ot=nt.findIndex(pt=>U<pt.leave),k=nt[ot<0?nt.length-1:ot],K=mn((U-k.start)/Math.max(.01,k.arrive-k.start)),J=K<1&&k.arrive>k.start,rt=_e(0,1,K),j=[ye(k.from[0],k.at[0],rt),ye(k.from[1],k.at[1],rt)],ut=U>k.arrive&&U>.9&&(ot>=0||!0);l.k=mn(U/.8),l.px=Qi.researcher;let at=Math.hypot(k.at[0]-k.from[0],k.at[1]-k.from[1]);l.turn=J?Math.atan2(k.at[0]-k.from[0],(k.at[1]-k.from[1])/sa):A(k.at,Kn[k.who].at),l.act=(pt,kt)=>{J?(pt.walk(rt*at/(Qi.researcher/1.78)+.36),pt.arm("L",[.14,-1,.2],[-.25,.2,1])):(pt.root.position.y=0,ut&&Math.sin(kt*1.9)>.2?Nl.ask(pt,kt):Nl.note(pt,kt))},D([j[0]-Fn.x,j[1]-Fn.y],M),l.k>0?l.draw(M,F,E):l.g.visible=!1,c.forEach((pt,kt)=>{let re=ji.named[kt];pt.k=kt<4?1:mn((U-re-.35)/.7);let Se=ut&&k.who===kt,de=nt.some(be=>be.who===kt&&U>be.arrive+.4)||U>ji.end+1;pt.px=ye(kt?kt<4?47:Qi.other:68,kt?Qi.other:Qi.manager,C),pt.r=ye(kt?7.5:10,kt?11.5:14,C),pt.wide=ye(1,.78+.11*g[kt],_e(.6,2.4,U-ji.end)),kt&&(pt.know=de?Math.min(1,(pt.know??0)+_*3+(_?0:1)):0,pt.base.material.color.copy(p).lerp(x,(kt<4?_e(0,.6,U):1)*(1-pt.know)));let Tn=Se?A(Kn[kt].at,j):.3*Math.sin(kt*2.4);pt.turn+=(Tn-pt.turn)*Math.min(1,_*6+(_?0:1)),pt.act=Se?(be,tn)=>Math.sin(tn*1.9)>.2?Nl.listen(be,tn,pt.pose):Nl.speak(be,tn,pt.pose):null,pt.draw(D(X(kt),S),F,E)});let ht=(pt,kt)=>{let re=X(pt.a),Se=X(pt.b),de=Math.hypot(Se[0]-re[0],Se[1]-re[1]);pt.w.draw(D(re,M,3),D(Se,T,3),(5+de*.1)/ed*F,ye(1.35,1.7,C)*F,kt)};h.forEach(pt=>ht(pt,pt.b<4?1:_e(0,.55,U-ji.named[pt.b]))),f.forEach(pt=>ht(pt,1)),u.forEach((pt,kt)=>ht(pt,_e(0,.6,U-ji.links[kt])));let Et=Math.sin(E*1.9)>.2;if(ut&&U<ji.end+60&&R>.99){let pt=Et?j:Kn[k.who].at,kt=Et?Qi.researcher:k.who?Qi.other:Qi.manager;D([pt[0]-Fn.x,pt[1]-Fn.y],S);let re=y.screen(S);y.bubble={x:re[0],y:re[1]-kt*.95-8,side:Et?k.side:-k.side}}else y.bubble=null;m.render(n,d)},screen(_){let I=_.clone().project(d);return[(I.x+1)*t/2,(1-I.y)*e/2]}};return y}var Nl={note:(i,t)=>{on.clipboard(i,t),i.head(.3+.1*Math.sin(t*1.4),0)},ask:(i,t)=>{on.speak(i,t,"clipboard")},listen:(i,t,e)=>{(on[e]||on.relaxed)(i,t),i.head(.05+.07*Math.sin(t*2.6),0)},speak:(i,t,e)=>on.speak(i,t,e)};var wh=1;var Ad="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Gx=`varying vec2 vUv; uniform sampler2D map; uniform vec2 d;
void main() { gl_FragColor = texture2D(map, vUv) * 0.2042 + (texture2D(map, vUv + d) + texture2D(map, vUv - d)) * 0.1802 + (texture2D(map, vUv + 2.0 * d) + texture2D(map, vUv - 2.0 * d)) * 0.1238
  + (texture2D(map, vUv + 3.0 * d) + texture2D(map, vUv - 3.0 * d)) * 0.0663 + (texture2D(map, vUv + 4.0 * d) + texture2D(map, vUv - 4.0 * d)) * 0.0276; }`,Vx=(i,t)=>`varying vec2 vUv; uniform sampler2D m0, m1, m2, m3, m4, m5, mask; uniform vec2 size; uniform vec4 spots[${i}]; uniform vec2 lands[${t}]; uniform float mist;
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
}`;function Td(i,t,e,n,s,r){let a=(d,v,S={})=>new Qe(Math.round(d),Math.round(v),{type:fn,minFilter:We,magFilter:We,depthBuffer:!1,...S}),o=a(t*n,e*n,{samples:4,depthBuffer:!0}),c=a(t*n,e*n,{samples:4}),l=[1,2,4,8,16].map(d=>({a:a(t/d,e/d),b:a(t/d,e/d),x:d/t,y:d/e})),h=new cn,f=new dn,u=new Zt(new Mi(2,2));u.frustumCulled=!1,h.add(u);let g=new Sn({vertexShader:Ad,fragmentShader:Gx,uniforms:{map:{value:null},d:{value:new Xt}},depthTest:!1,depthWrite:!1}),p={m0:{value:o.texture},mask:{value:c.texture},size:{value:new Xt(t,e)},spots:{value:Array.from({length:s},()=>new le(0,0,1,0))},lands:{value:Array.from({length:r},()=>new Xt(-9999,0))},mist:{value:0}};l.forEach((d,v)=>{p[`m${v+1}`]={value:d.b.texture}});let x=new Sn({vertexShader:Ad,fragmentShader:Vx(s,r),uniforms:p,depthTest:!1,depthWrite:!1,transparent:!0,blending:tr,blendSrc:Wi,blendDst:Si,blendSrcAlpha:Wi,blendDstAlpha:Si}),m=(d,v)=>{u.material=d,i.setRenderTarget(v),i.render(h,f)};return{spots:p.spots.value,lands:p.lands.value,mist:p.mist,take(d,v){i.setRenderTarget(o),i.clear(),i.render(d,v);let S=v.layers.mask;if(v.layers.set(wh),i.setRenderTarget(c),i.clear(),i.render(d,v),v.layers.mask=S,p.lands.value.some(M=>M.y>0)){let M=o.texture;for(let T of l)g.uniforms.map.value=M,g.uniforms.d.value.set(T.x,0),m(g,T.a),g.uniforms.map.value=T.a.texture,g.uniforms.d.value.set(0,T.y),m(g,T.b),M=T.b.texture}i.setRenderTarget(null)},put(){m(x,null)}}}var Hx=(i,t)=>i>-2.7&&i<-1.5||t>2.2&&t<3.4,Ul=(i,t,e)=>ct.speck(i,t,e),Rd=(i,t)=>Math.abs(i+5.2)<1.9&&Math.abs(t-5.8)<2.4,Cd=(i,t)=>Hx(i,t)?Ki:t>3.4?i<-2.7&&Rd(i,t)?"#d9cfb8":Ul("#8fae83","#9fb285",.35):i<-2.7?i>-3.05?Ul("#9fb285","#93a87c",.3):i>-6.05&&i<-4.75?"#b9ad7c":"#9a7b5c":t<-2.5?i<.5?"#d8c48c":i<3.2?"#8a6f52":t<-6.2?Ul("#a9b98c","#b4c096",.3):"#dfd3bb":Ul("#a5b987","#b4c496",.3),Ed=()=>ce([Q(qt(.012,.02,1.25,6),"#9aa060",{at:[0,.62,0]}),...[0,1,2,3,4].map(i=>Ei(.42,.07,.17,i%2?"#7f9450":"#8a9d58",i*2.4,.18+i*.19,4)),Q(new Dn(.075,1),"#a07548",{at:[0,1.34,0],size:[.85,1.6,.85]}),Q(new Dn(.05,1),"#8f6640",{at:[.03,1.26,.02]})]),Wx=()=>ce([...[0,1,2,3,4,5].map(i=>Ei(.24,.13,.15,i%2?"#5f8a4c":"#6d9656",i*1.05,.02+.03*(i%3),3)),...[[.05,.36,.02],[-.06,.33,-.05]].map(i=>Q(new hn(.035,6,5),"#e9e4f0",{at:i}))]),Ah=(i,t,e)=>{let n=new zt;n.position.set(i,-.28,t),n.rotation.y=e?Math.PI/2:0;let s="#cfccc3";for(let r of[-1,1])ct.solid(n,Q(Lt(.32,.78,.55),s,{at:[.76*r,.33,0]}));return ct.solid(n,Q(Lt(1.22,.5,.09),"#6f655a",{at:[0,.25,0]})),ct.solid(n,Q(Lt(1.9,.09,.16),"#8a8f92",{at:[0,.76,0]})),ct.solid(n,Q(qt(.025,.025,.36,6),"#33443f",{at:[0,.96,0]}),!1),ct.solid(n,Q(qt(.17,.17,.035,16),"#33443f",{at:[0,1.14,0]}),!1),ct.add(n)},Xx=(i,{w:t,d:e,H1:n,up:s})=>{let r=t*.56,a=e*.54,o=Math.atan2(s,r),c=Math.hypot(s,r),l=[Math.cos(o),-Math.sin(o)],h=[Math.sin(o),Math.cos(o)],f=n+s;for(let u of[c*.29,c*.71])for(let g=-1;g<=1;g++){let p=x=>[l[0]*u+h[0]*x,f+l[1]*u+h[1]*x,g*a*.62];ct.solid(i,Q(Lt(c*.4,.03,a*.58),"#c9ced2",{at:p(.03),turn:[0,0,-o]}),!1),ct.solid(i,Q(Lt(c*.36,.03,a*.54),"#34475f",{at:p(.05),turn:[0,0,-o]}),!1)}},qx=(i,t,e,n,s,r)=>{let a=or(i,t,ct.toon,{outline:ct.thin,phase:e});a.group.position.set(e,.02,n),a.group.rotation.y=s,a.group.scale.setScalar(1.12),ct.add(a.group,o=>{a.still(o),r(a,o)})},hi=[{text:"Crops adapted<br>to the climate",baustein:"Klimaangepasste Landwirtschaft",goal:"Pflanzenarten anbauen, die klimaangepasst sind (7/0/0)",at:[-5.4,-2.8],r:5.6,up:.7,by:3,put(){ct.rows(Ed(),-7.75,-6.3,.42,-7.7,1.9,.42,1),ct.rows(Ed(),-4.5,-3.25,.42,-7.7,1.9,.42,1),ct.rows(Ri({leaf:"#a3a865",leaf2:"#b3b476"}),-5.85,-4.95,.45,-7.7,1.9,.45,1.15)}},{text:"Our staple foods<br>grown in the region",baustein:"Ern\xE4hrungssicherheit",goal:"Erzeugung unserer Grundnahrungsmittel in der Region (7/0/0)",at:[.9,-5.2],r:4.6,up:.6,by:5,put(){ct.rows(gn(ct.STRAW),-1.25,.3,.32,-7.7,-2.8,.36,1.05),ct.rows(Wx(),.8,2.95,.55,-7.6,-2.9,.42,1.15)}},{text:"More farm shops, with<br>products from the Havelland",baustein:"Wertsch\xF6pfung in der Region",goal:"mehr Hofl\xE4den (6/0/0); Produkte aus dem Havelland etablieren und sichtbar machen, z. B. Havelland-Gurke (6/0/0)",at:[5.7,-4.3],r:4.6,up:1.2,by:6,put(){ct.open(ct.house(5.6,-5.3,3.3,2.3,1.55,1.2,"#efe9db","#b07e68"),2.3,[[-.95,.75,.75,1.3],[.65,.95,1.3,.7]]);let i=new zt;i.position.set(6.3,0,-3.3),ct.solid(i,Q(Lt(1.5,.08,.6),"#c49a63",{at:[0,.75,0]}));for(let t of[-.65,.65])ct.solid(i,Q(Lt(.08,.75,.5),"#a57a4c",{at:[t,.37,0]}),!1);for(let[t,e,n]of[[-.55,"#4f7d3b",[.55,.55,2]],[-.38,"#5d8a45",[.55,.55,2]],[-.05,"#c8a870",[1,.8,1.1]],[.25,"#b8433a",[1,.85,1]],[.52,"#e0b13f",[1,.8,1]]])ct.solid(i,Q(new Dn(.12,1),e,{at:[t,.86,0],size:n}),!1);for(let[t,e]of[[-.5,"#b5563f"],[0,"#f4efe2"],[.5,"#b5563f"]])ct.solid(i,Q(Lt(.5,.05,.9),e,{at:[t,1.95,.05],turn:[.22,0,0]}),!1);for(let t of[-.7,.7])ct.solid(i,Q(qt(.03,.03,1.95,6),"#8a6a48",{at:[t,.97,-.3]}),!1);ct.add(i),qx("trade",1,4.6,-3.2,.9,(t,e)=>{t.arm("L",[.16,-1,.12],[.06,.02,1]),t.arm("R",[.16,-1,.12],[.06,.02,1]),t.head(0,.2*Math.sin(e*.5))})}},{text:"Weirs that control<br>the water in the ditches",baustein:"Wasser in der Landschaft",goal:"steuerbares Wassermanagement mit Ert\xFCchtigung und Neubau von Stauanlagen (6/1/0)",at:[-.6,3.1],r:6.4,up:.3,by:7,put(){Ah(-2.1,.2,!1),Ah(-2.1,6.3,!1),Ah(4.9,2.8,!0);let i=[];for(let t=-7.8;t<7.8;t+=.2)for(let[e,n]of[[-2.85,t],[-1.35,t],[t,2.05],[t,3.55]]){let s=e+(ct.random()-.5)*.2,r=n+(ct.random()-.5)*.2;ct.random()<.3&&!Rd(s,r)&&(r>3.4||s>-1.5||s<-3.2||r<-7.5)&&i.push({at:[s,0,r],turn:ct.random()*6,size:.9+ct.random()*.6})}ct.add(An(gn({stem:"#8a9a62",leaf:"#7f9862",ear:"#9c7f52"}),ct.leafy,i))}},{text:"Energy owned by<br>the community",baustein:"Regenerative Energieproduktion in der Landwirtschaft",goal:"B\xFCrgerenergie und Genossenschaften (7/0/0); Energiegenossenschaften (6/0/0). Names no technology: panels on a roof are our picture",at:[-5.2,5.7],r:3.9,up:1.4,by:2,put(){let i={w:2.6,d:3.8,H1:1.5,up:1.1},t=ct.house(-5.2,5.8,i.w,i.d,i.H1,i.up,"#e9e3d4","#a78778");ct.open(t,i.d,[[0,.7,1.3,1.25]]),Xx(t,i)}}];var Th={px:26,x:330,y:379},Eh={px:9.55,x:833,y:378},zl=["rheingau","hessian-low-mountain","north-hessian-loess","havelland","east-brandenburg"],Fl=zl.indexOf("havelland"),Yx=24.4,Id=.9,Zx=.17,Jx=.42,$x=[["farm",1,"left",5.9],["research",1,"left",2.2],["association",0,"left",-1.5],["owner",0,"left",-5.2],["manager",0,"back",0],["farm",0,"right",-5.2],["policy",0,"right",-1.5],["association",1,"right",2.2],["owner",1,"right",5.9]],Kx={rheingau:[["trade",1],["farm",1],["association",0],["policy",1]],"hessian-low-mountain":[["farm",0],["research",1],["policy",0],["association",1]],"north-hessian-loess":[["research",0],["farm",1],["trade",0],["association",0]],"east-brandenburg":[["policy",0],["trade",0],["farm",1],["research",0]]},Qx={rheingau:1.9,"north-hessian-loess":2.2},Ol=6.2,Bl=1.25,Re={arrive:2.7,first:3.5,each:2.5,says:2.35,lands:1.15};Re.end=Re.first+hi.length*Re.each;Re.all=Re.end+2;var jx=`float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`;function tv(i,t){let e=new un({map:t,side:Te});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=`attribute vec3 later;
varying vec3 vLater;
varying vec2 vAt;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLater = later; vAt = position.xz;`),n.fragmentShader=`varying vec3 vLater;
varying vec2 vAt;
uniform float uTime, uFuture, uAll;
uniform vec4 uIdea[${hi.length}];
uniform vec3 uOpen[4];
${jx}
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float a = noise(vAt * 0.22 + vec2(uTime * 0.09, -uTime * 0.05)), b = noise(vAt * 0.2 + 31.0 + vec2(-uTime * 0.07, uTime * 0.08)), c = noise(vAt * 0.26 + 77.0 + vec2(uTime * 0.05, uTime * 0.1));
      vec3 open = mix(uOpen[0], uOpen[1], smoothstep(0.42, 0.62, a)); open = mix(open, uOpen[2], smoothstep(0.56, 0.72, b)); open = mix(open, uOpen[3], smoothstep(0.58, 0.76, c));
      float k = uAll; for (int i = 0; i < ${hi.length}; i++) k = max(k, uIdea[i].w * (1.0 - smoothstep(0.75, 1.15, length(vAt - uIdea[i].xy) / uIdea[i].z)));
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(open, vLater, k), uFuture);`)},e}var ev=["#a9b98c","#e0cf95","#9fc4c8","#7f9f7c"].map(i=>new Ct(i));function nv(i){let t={value:0},e=new Map,n=s=>{if(!e.has(s)){let r=s.clone(),a=s.onBeforeCompile;r.onBeforeCompile=(o,c)=>{a.call(s,o,c),o.uniforms.uWhite=t,o.fragmentShader=`uniform float uWhite;
`+o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0), uWhite);`)},r.customProgramCacheKey=()=>"white"+s.type,e.set(s,r)}return e.get(s)};return i.g.traverse(s=>{s.isMesh&&(s.material=n(s.material))}),t}function Rh(i,t,e,n={}){let s=new cn,r=new cn,a=new cn;for(let v of[s,r,a])v.add(...fr());qf(ct.leafy,.06);let o=new G(Math.SQRT1_2,0,-Math.SQRT1_2),c=new G,l=new G,h=zl.map((v,S)=>{let M=Md(v),T=o.clone().multiplyScalar((S-Fl)*Yx),A=[s,r,a].map(F=>{let C=new zt;return C.position.copy(T),F.add(C),C}),y=S===Fl,_={uTime:{value:S*40},uFuture:{value:0},uAll:{value:0},uIdea:{value:hi.map(F=>new le(F.at[0],F.at[1],F.r,0))},uOpen:{value:ev}},I=M.ground.geometry.attributes.position,R=2*Jt/110,N=y?new Float32Array(I.count*3):M.ground.geometry.attributes.color.array.slice(),P=new Ct;y&&pr(M.h,()=>{for(let F=0;F<I.count;F+=6){let C=I.getX(F)+R/2,D=I.getZ(F)+R/2;P.set(Cd(C,D));for(let X=0;X<6;X++)P.toArray(N,(F+X)*3)}}),M.ground.geometry.setAttribute("later",new Nt(N,3)),M.ground.material=tv(_,M.ground.material.map),M.ground.layers.enable(wh);let U=new zt;U.add(...M.top.children.slice(2)),M.top.add(U),A[0].add(M.top),A[1].add(M.sides);let E=lr(A[2]),B=(F,C)=>F==="left"?[-Jt-Bl,C,-Jt,C]:F==="right"?[C,-Jt-Bl,C,-Jt]:[-Jt-Bl,-Jt-Bl,-Jt,-Jt],H=(y?$x:[...Kx[v].map(([F,C],D)=>[F,C,D<2?"left":"right",[4.6,-1.2,-1.2,4.6][D]]),["manager",0,"back",0]]).map(([F,C,D,X],nt)=>{let[ot,k,K,J]=B(D,X),rt=E.person({who:F==="manager"?Ll[v]:null,kind:F,n:C,px:Ol*Th.px,r:.01,fine:y?.0165:.02,phase:nt*1.7+S,turn:Math.atan2(-ot,-k)});return rt.rim.visible=rt.base.visible=!1,rt.lean=new Ie,{p:rt,x:ot,z:k,y:M.h(K,J)-2.8+(D==="back"&&Qx[v]||0),from:D==="left"?[-1,0]:D==="right"?[0,-1]:[-.7,-.7],look:0,nod:0,white:y?nv(rt):null,delay:y?.12*(nt*5%9):0}});return{name:v,home:y,groups:A,today:U,people:H,u:_,move:M.move,at:T,k:y?1:0}}),f=h[Fl],u=hi.map(v=>{let S=pr(()=>0,v.put);return f.groups[0].add(S.g),{...v,g:S.g,move:S.move,k:0}}),g=Math.min(2,devicePixelRatio*(i.clientWidth?i.getBoundingClientRect().width/i.clientWidth:1)),p=new Yi({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});p.setClearColor(0,0),p.setPixelRatio(g),p.setSize(t,e,!1),p.autoClear=!1;let x=new dn(-1,1,1,-1,-300,500);x.position.set(100,100,100),x.lookAt(0,0,0);let m=Td(p,t,e,g,hi.length+(n.spots||0),zl.length);for(let v of h)if(!v.home){let A=new cn,y=new dn(-25/2,25/2,26/2+3,-26/2+3,-300,500),_=new Qe(25*Eh.px*g*1.5,26*Eh.px*g*1.5,{samples:4,type:fn});y.position.set(100,100,100),y.lookAt(0,0,0),v.move.forEach(R=>R(0)),A.add(...fr(),v.today),p.setRenderTarget(_),p.clear(),p.render(A,y),p.setRenderTarget(null),v.move=[];let I=new Zt(new Mi(25,26),new Ue({map:_.texture,transparent:!0,depthTest:!1,depthWrite:!1,blending:tr,blendSrc:Wi,blendDst:Si,blendSrcAlpha:Wi,blendDstAlpha:Si}));I.quaternion.copy(y.quaternion),I.position.set(0,3,0).applyQuaternion(y.quaternion),v.groups[0].add(I)}let d={NEAR:Th,WIDE:Eh,PLAN:Re,IDEAS:hi,ROW:zl,time:0,says:null,dots:null,drop:null,blocks:h,camera:x,renderer:p,soft:m,before:null,after:null,screen(v,S=f){let M=c.copy(v).add(S.at).project(x);return[(M.x+1)*t/2,(1-M.y)*e/2]},head:(v,S)=>d.screen(l.set(S.x,S.y+Ol*1.02,S.z),v),draw(v,{view:S,future:M,talks:T,others:A,leave:y=0}){let _=d.time+=v,{px:I,x:R,y:N}=S;oh.value=_,x.left=-R/I,x.right=(t-R)/I,x.top=N/I,x.bottom=(N-e)/I,x.updateProjectionMatrix(),x.updateMatrixWorld(!0);let P=C=>Re.first+C*Re.each,U=T>Re.first&&T<Re.end?Math.floor((T-Re.first)/Re.each):-1,E=U<0?0:T-P(U),B=U>=0&&E<Re.says?u[U].by:-1,V=_e(0,1.8,T-Re.end+.4),H=_e(.45,.95,M);f.today.visible=H<.99,f.today.scale.y=Math.max(.001,1-H),f.u.uFuture.value=_e(.15,.9,M),f.u.uAll.value=V,u.forEach((C,D)=>{C.k=_e(0,1.1,T-P(D)-Re.lands),f.u.uIdea.value[D].w=C.k,C.g.visible=C.k>.01,C.g.scale.y=Math.max(.001,C.k<1?C.k*(1+.35*Math.sin(C.k*Math.PI)):1),C.g.visible&&C.move.forEach(ot=>ot(_));let[X,nt]=d.screen(l.set(C.at[0],C.up,C.at[1]));m.spots[D].set(X,nt,C.r*I,C.k)}),h.forEach((C,D)=>{if(C.home)C.k=1;else{let ot=[1,.7,.35,0,.35][D];C.k=_e(0,.9,A-.7-ot),C.u.uFuture.value=.5}let X=C.k>.01;C.groups.forEach(ot=>{ot.visible=X,ot.position.copy(C.at),ot.scale.setScalar(Math.max(.01,C.k))}),C.u.uTime.value=D*40+_,X&&(!C.home||f.today.visible)&&C.move.forEach(ot=>ot(_));let nt=C.home?ye(Id*_e(0,.75,M),Zx,V):ye(Id,Jx,_e(1.5,7,A-D*.4));m.lands[D].set(X?d.screen(l.set(0,0,0),C)[0]:-9999,nt*I),X&&C.people.forEach((ot,k)=>{let K=ot.p,J=C.home?1-_e(0,Re.arrive-.9,T-ot.delay):0,rt=J*7.5,j=C.home&&J>0&&J<1;K.k=C.home?T-ot.delay>0?1:0:mn((A-1.5-.3*Math.abs(D-Fl)-k*.12)/.6),y>0&&(K.k=Math.min(K.k,1-mn((y-.05*D-.07*k)/.5))),ot.white&&(ot.white.value=_e(.1,.95,J));let ut=C.home?k===B:Math.floor(_/2.2+D*1.7)%C.people.length===k,at=C.home&&B>=0?C.people[B]:null,ht=at&&!ut?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(at.x-ot.x,at.z-ot.z)-K.turn),Math.cos(Math.atan2(at.x-ot.x,at.z-ot.z)-K.turn))))*(E<1.3?1:0):0;ot.look+=(ht-ot.look)*Math.min(1,v*5),ot.nod=C.home&&U>=0&&!ut&&(k+U)%2===0?Math.max(0,1-Math.abs(E-1.9)/.5):0,K.act=(Et,$t)=>{if(j){Et.walk((1-J)*7.5/(Ol/1.78)+k*.3);return}Et.root.position.y=0,ut?(on.speak(Et,$t,K.pose),C.home&&E>.9&&Et.arm("R",[.2,-.75,.8],[.05,-.12,1])):(on[K.pose]||on.relaxed)(Et,$t),Et.head(.2+.05*Math.sin($t*.9+k)+ot.nod*.2*Math.sin($t*11),ot.look+.08*Math.sin($t*.4+k*2))},K.draw(l.set(ot.x+ot.from[0]*rt,ot.y,ot.z+ot.from[1]*rt),1/Th.px,_)})}),m.mist.value=.22*(1-V);let F=U>=0?u[U]:null;d.says=F&&E<Re.says?{i:U,side:F.by<4?-1:1,at:d.head(f,f.people[F.by]),k:_e(0,.25,E)*(1-_e(Re.says-.25,Re.says,E))}:null,d.drop=F&&E>.75&&E<2.1?{from:d.screen(l.set(f.people[F.by].x,f.people[F.by].y+Ol*.62,f.people[F.by].z)),to:d.screen(l.set(F.at[0],.2,F.at[1])),k:_e(0,Re.lands-.65,E-.75),ring:mn((E-Re.lands)/.85)}:null,d.dots=T>Re.arrive&&T<Re.first?d.head(f,f.people[T<Re.arrive+.45?7:1]):null,d.before&&d.before(_),m.take(s,x),p.clear(),T>0&&p.render(a,x),m.put(),p.clearDepth(),p.render(r,x),d.after&&d.after(_)}};return d}window.makeVision=Rh;window.makeNetwork=wd;var Pd=[{id:"livestock",name:"Sustainable livestock systems",slot:185},{id:"agroforestry",name:"Agroforestry systems",slot:240},{id:"value",name:"New (regional) value networks",slot:355},{id:"cropping",name:"Climate resilient (mixed) cropping systems",slot:300},{id:"agripv",name:"Agriphotovoltaic systems",slot:125},{id:"water",name:"Landscape water management",slot:55}],fa={px:7,x:600,y:280},iv={px:11,x:600,y:515},sv=[[175,380],[390,302],[600,272],[810,302],[1025,380]],On={first:.6,each:.85,model:.55,line:.3,every:.3,draw:.8,plot:.9,people:1,apart:.22,walk:2.2},rv={stem:"#8aa065",leaf:"#748c62",petal:"#dcbd5c",seed:"#6b4f35"},av={stem:"#8f9e5c",leaf:"#6f9450",ear:"#7d9a55"},Nd={stem:"#a9b56c",leaf:"#9cad62",ear:"#b3b872"},Ud=()=>gn({stem:"#8a9a62",leaf:"#7f9862",ear:"#9c7f52"}),ov=()=>Ri({leaf:"#7f9f55",leaf2:"#8fae62"}),Fd=[(i,t,e,n,s)=>ct.rows(gn(ct.STRAW),i,t,.3*s,e,n,.32*s,1.05*s),(i,t,e,n,s)=>ct.rows(ov(),i,t,.4*s,e,n,.4*s,1.2*s),(i,t,e,n,s)=>ct.rows(wl(rv),i,t,.55*s,e,n,.55*s,1.05*s,-.75),(i,t,e,n,s)=>ct.rows(bl(av),i,t,.5*s,e,n,.5*s,1*s),(i,t,e,n,s)=>ct.rows(gn(Nd),i,t,.3*s,e,n,.32*s,.95*s)];function Ch(i,t,e,n,s,r,a=.03,o=20){let c=[],l=[],h=new Ct,f=(e-t)/o,u=(s-n)/o,g=(x,m)=>[x,i(x,m)+a,m];for(let x=0;x<o;x++)for(let m=0;m<o;m++){let d=t+x*f,v=n+m*u;h.set(r(d+f/2,v+u/2));for(let S of[g(d,v),g(d,v+u),g(d+f,v),g(d+f,v),g(d,v+u),g(d+f,v+u)])c.push(...S),l.push(h.r,h.g,h.b)}let p=new ae;return p.setAttribute("position",new Nt(c,3)),p.setAttribute("color",new Nt(l,3)),p.computeVertexNormals(),ct.add(new Zt(p,ci))}function lv(i,t,e,n,s,r=.38){let a=ct.add(new zt),o=e-t,c=(t+e)/2;for(let l of n){let h=Math.max(i(t,l),i(c,l),i(e,l))+s;for(let f of[t+.15,c,e-.15]){let u=i(f,l);ct.solid(a,Q(qt(.045,.06,h-u,6),"#8a8f92",{at:[f,(h+u)/2,l]}),!1)}ct.solid(a,Q(Lt(o+.3,.05,1.2),"#c9ced2",{at:[c,h,l],turn:[r,0,0]})),ct.solid(a,Q(Lt(o+.2,.05,1.08),"#34475f",{at:[c,h+.03,l],turn:[r,0,0]}),!1);for(let f=1;f<4;f++)ct.solid(a,Q(Lt(.03,.06,1.08),"#6f8299",{at:[t+f*o/4,h+.035,l],turn:[r,0,0]}),!1)}}function Ih(i,t,e=.8,n=.75){let s=ct.add(new zt),r=[];t.forEach((o,c)=>{let l=t[(c+1)%t.length],h=Math.max(1,Math.round(Math.hypot(l[0]-o[0],l[1]-o[1])/e));for(let f=0;f<h;f++){let u=ye(o[0],l[0],f/h),g=ye(o[1],l[1],f/h),p=ye(o[0],l[0],(f+1)/h),x=ye(o[1],l[1],(f+1)/h);ct.solid(s,Q(qt(.035*n,.045*n,n,5),"#7a6250",{at:[u,i(u,g)+n/2,g]}),!1);for(let m of[.55,.88])r.push(u,i(u,g)+m*n,g,p,i(p,x)+m*n,x)}});let a=new ae;a.setAttribute("position",new Nt(r,3)),s.add(new Mn(a,new Ln({color:"#5a4a3a"})))}var cv=(i,t,e,n,s=1)=>{let r=new zt;r.position.set(i,t,e),r.rotation.y=n?Math.PI/2:0,r.scale.setScalar(s);let a="#cfccc3";for(let o of[-1,1])ct.solid(r,Q(Lt(.32,.78,.55),a,{at:[.76*o,.33,0]}));return ct.solid(r,Q(Lt(1.22,.5,.09),"#6f655a",{at:[0,.25,0]})),ct.solid(r,Q(Lt(1.9,.09,.16),"#8a8f92",{at:[0,.76,0]})),ct.solid(r,Q(qt(.025,.025,.36,6),"#33443f",{at:[0,.96,0]}),!1),ct.solid(r,Q(qt(.17,.17,.035,16),"#33443f",{at:[0,1.14,0]}),!1),ct.add(r)},Ph={a:["#9a6f55","#c2a594","#4f4640","#8f664d"],b:["#e6e3d6","#b9a99a","#5b605a","#8c9a90"]},Ld=[{lab:"rheingau",at:[5.2,.5],r:3.4,up:.4,put(i){let t=(n,s)=>((n-5.1)/1.55)**2+((s-.5)/.48)**2<1;Ch(i,3.05,7.75,-.22,1.2,(n,s)=>t(n,s)?Ki:ct.speck("#a3b585","#b7bd8c",.35),.03,28);let e=[];for(let n=0;n<6.28;n+=.16){let s=5.1+1.72*Math.cos(n)+(ct.random()-.5)*.15,r=.5+.6*Math.sin(n)+(ct.random()-.5)*.08;ct.random()<.65&&e.push({at:[s,i(s,r),r],turn:ct.random()*6,size:.75+ct.random()*.5})}ct.add(An(Ud(),ct.leafy,e)),ct.bush(3.5,.95,.38),ct.bush(7.2,.05,.42,"#8da274"),ct.bush(7,1,.3),ct.tree(3.55,.05,.5,"#8b9f7a")}},{lab:"hessian-low-mountain",at:[-3.9,4.2],r:4.4,up:.9,put(i){Ch(i,-6.9,-1,1,7.4,t=>t<-3.95?ct.speck("#97b077","#8ca970",.3):ct.speck("#bdbb8e","#b3b386",.3)),Ih(i,[[-6.9,1],[-1,1],[-1,7.4],[-6.9,7.4]]),Ih(i,[[-3.95,1],[-3.95,7.4]],.8),ct.cattle([[-5.8,2.3,1.5],[-5.3,4.5,.6],[-4.8,6.4,2.2],[-6.2,6.1,-.8],[-5,3.1,-2.4]],Ph),ct.house(-2.3,6.3,1.7,1.2,.95,.5,"#cbb994","#7d6a55")}},{lab:"north-hessian-loess",at:[1.6,2.3],r:5.6,up:1.6,put(){for(let i of[.2,3])for(let t=-3;t<7.6;t+=1.15)ct.tree(i+(ct.random()-.5)*.1,t,.42+ct.random()*.06,["#86a070","#7f9a68"][Math.floor(ct.random()*2)])}},{lab:"havelland",at:hi[3].at,r:4.2,up:.4,vision:!0},{lab:"east-brandenburg",at:[-5.3,4.8],r:3.9,up:.6,put(i){let t=[-7.6,-6.07,-4.53,-3],e=[2.1,3.9,5.7,7.5],n=[[0,1,2],[3,4,1],[2,0,3]];Ch(i,-7.6,-3,2.1,7.5,(s,r)=>["#8d7657","#9a8162","#85704f"][(Math.min(2,Math.floor((s+7.6)/1.534))+Math.min(2,Math.floor((r-2.1)/1.8)))%3]);for(let s=0;s<3;s++)for(let r=0;r<3;r++)Fd[n[s][r]](t[s]+.2,t[s+1]-.2,e[r]+.2,e[r+1]-.2,1)}}],Ts=4,Bn=.3,mr=i=>{let t=ct.add(new zt);ct.solid(t,Q(Lt(Ts,Bn,Ts),i,{at:[0,Bn/2,0]}))},Lh=()=>Bn,ts=Ts/2-.2,hv={livestock(){mr("#a3b585"),Ih(Lh,[[-ts,-ts],[ts,-ts],[ts,ts],[-ts,ts]],.6,.5),ct.house(-1,-1,1.1,.8,.6,.35,"#cbb994","#7d6a55");for(let[i,t,e,n]of[[-.3,.8,.7,0],[.9,-.2,2.6,1]]){let s=yl(n?Ph.b:Ph.a,ct.toon,ct.hull(.02));s.group.position.set(i,Bn,t),s.group.rotation.y=e,s.group.scale.setScalar(.85),ct.add(s.group,r=>s.graze(r+n*3))}},agroforestry(){mr("#7a604a");for(let[i,t]of[[-1.75,-1.35],[-.6,.6],[1.35,1.75]])ct.rows(gn(Nd),i,t,.26,-1.75,1.75,.28,.75);for(let i of[-1,1])for(let t of[-1.3,0,1.3])ct.tree(i,t,.33,["#86a070","#7f9a68"][Math.floor(ct.random()*2)])},value(){mr("#d9cfb8");let i=ct.add(new zt);i.position.set(.5,Bn,-.6),ct.solid(i,Q(Lt(1.5,.08,.6),"#c49a63",{at:[0,.75,0]}));for(let t of[-.65,.65])ct.solid(i,Q(Lt(.08,.75,.5),"#a57a4c",{at:[t,.37,0]}),!1);for(let[t,e,n]of[[-.55,"#4f7d3b",[.55,.55,2]],[-.38,"#5d8a45",[.55,.55,2]],[-.05,"#c8a870",[1,.8,1.1]],[.25,"#b8433a",[1,.85,1]],[.52,"#e0b13f",[1,.8,1]]])ct.solid(i,Q(new Oe(.11,.11,.2,8),e,{at:[t,.88,0],size:n}),!1);for(let[t,e]of[[-.5,"#b5563f"],[0,"#f4efe2"],[.5,"#b5563f"]])ct.solid(i,Q(Lt(.5,.05,.9),e,{at:[t,1.95,.05],turn:[.22,0,0]}),!1);for(let t of[-.7,.7])ct.solid(i,Q(qt(.03,.03,1.95,6),"#8a6a48",{at:[t,.97,-.3]}),!1);for(let[t,e,n]of[[-1.1,.9,0],[-.45,.9,0],[-.78,.9,.3]]){let s=ct.add(new zt);s.position.set(t,Bn+n,e),ct.solid(s,Q(Lt(.6,.3,.42),"#c49a63",{at:[0,.15,0]}))}for(let[t,e]of[[.2,.12],[.5,.12],[.35,.36]])ct.solid(ct.add(new zt),Q(qt(.13,.13,1.3,10),"#c8b27a",{at:[1.2,Bn+e,t],turn:[0,0,Math.PI/2]}))},cropping(){mr("#8d7657");let i=[[0,1,2],[3,4,1],[2,0,3]],t=(Ts-.3)/3;for(let e=0;e<3;e++)for(let n=0;n<3;n++){let s=-Ts/2+.15+e*t,r=-Ts/2+.15+n*t;ct.solid(ct.add(new zt),Q(Lt(t-.12,.04,t-.12),["#9a8162","#85704f","#a08868"][(e+n)%3],{at:[s+t/2,Bn+.02,r+t/2]}),!1),Fd[i[e][n]](s+.15,s+t-.15,r+.15,r+t-.15,.75)}},agripv(){mr("#d5c296"),ct.rows(gn(ct.STRAW),-1.8,1.8,.26,-1.8,1.8,.28,.8),lv(Lh,-1.6,1.6,[-.75,.95],1.35)},water(){mr("#a9b98c"),ct.solid(ct.add(new zt),Q(Lt(.9,.04,Ts-.02),Ki,{at:[-.3,Bn+.005,0]}),!1),cv(-.3,Bn-.1,.2,!1,.75);let i=[];for(let t=-1.9;t<1.9;t+=.13)for(let e of[-.85,.25])ct.random()<.6&&Math.abs(t-.2)>.45&&i.push({at:[e+(ct.random()-.5)*.1,Bn,t],turn:ct.random()*6,size:.7+ct.random()*.4});ct.add(An(Ud(),ct.leafy,i)),ct.bush(1.2,-1.2,.32),ct.bush(1.4,1.1,.28,"#8da274")}},uv=[["farm",0,146,132],["research",0,117,112],["farm",1,84,90],["owner",0,63,68],["research",1,34,48]],es=11,kl=-2.85,Dd=5.6;function fv(i,t,e,n){let s=Rh(i,e,n,{spots:Ld.filter(D=>!D.vision).length}),{blocks:r,camera:a,renderer:o,soft:c}=s,l=new G(Math.SQRT1_2,0,-Math.SQRT1_2),h=new G(-Math.SQRT1_2,0,-Math.SQRT1_2),f=.57735,u=new G,g=new G,p=new G,x=(D,X)=>l.clone().multiplyScalar(X*Math.cos(D*Math.PI/180)).addScaledVector(h,X*Math.sin(D*Math.PI/180)),m=r.map(D=>D.at.clone()),d=sv.map(([D,X])=>l.clone().multiplyScalar((D-fa.x)/fa.px).addScaledVector(h,(fa.y-X)/fa.px/f)),v=new cn;v.add(...fr());let S=r.map(()=>{let D=new zt;return v.add(D),D}),M=s.IDEAS.length,T=Ld.map(D=>{let X=s.ROW.indexOf(D.lab),nt=Mh[D.lab].h,ot={...D,n:X,h:nt,k:0,spot:D.vision?-1:M++};if(!D.vision){let k=pr(nt,()=>D.put(nt));S[X].add(k.g),ot.g=k.g,ot.move=k.move}return ot}),A=new cn;A.add(...fr());let y=new dn(-1,1,1,-1,-300,500);y.position.set(100,100,100),y.lookAt(0,0,0);let _=iv;y.left=-_.x/_.px,y.right=(e-_.x)/_.px,y.top=_.y/_.px,y.bottom=(_.y-n)/_.px,y.updateProjectionMatrix(),y.updateMatrixWorld(!0);let I=o.getPixelRatio(),R=new Yi({canvas:t,antialias:!0,alpha:!0});R.setClearColor(0,0),R.setPixelRatio(I),R.setSize(e,n,!1);let N=new zt;A.add(N),ct.solid(N,Q(new Oe(es,es,.45,96),"#eee8da",{at:[0,-.225,0]})),ct.solid(N,Q(new Oe(es*.42,es*.5,-kl-.45,48),"#d6cfbf",{at:[0,(kl-.45)/2,0]}));let P=Pd.map((D,X)=>{let nt=pr(Lh,hv[D.id]),ot=new zt;return ot.add(nt.g),A.add(ot),ot.position.copy(x(D.slot,6.8)),{f:D,i:X,g:ot,move:nt.move,k:0}}),U=lr(A),E=uv.map(([D,X,nt,ot],k)=>{let K=x(nt,es+1.1).setY(kl),J=x(ot,es+9).setY(kl),rt=U.person({kind:D,n:X,px:Dd*_.px,phase:k*2.1,fine:.02});return rt.rim.visible=rt.base.visible=!1,rt.lean=new Ie,{p:rt,stand:K,from:J,face:Math.atan2(-K.x,-K.z),go:Math.atan2(K.x-J.x,K.z-J.z),start:On.people+k*On.apart}});for(let D of[1,0]){for(let X of E)X.p.k=D,X.p.draw(X.stand,1/_.px,0);D&&R.render(A,y)}let B=D=>On.first+D*On.each,V=D=>On.line+D*On.every,H=0,F={...s.WIDE};return s.before=()=>{for(let D of T)if(D.spot>=0){let[X,nt]=s.screen(g.set(D.at[0],D.h(D.at[0],D.at[1]),D.at[1]),r[D.n]);c.spots[D.spot].set(X,nt,D.r*F.px,D.k)}},s.after=()=>{S.forEach((D,X)=>D.position.copy(r[X].at)),o.clearDepth(),o.render(v,a)},{FIELDS:Pd,PLAN:On,begins:B,starts:V,people:E.map(D=>D.start),draw(D,{go:X,grow:nt,meet:ot,leave:k}){H+=D;let K=_e(0,1,X),J=s.WIDE,rt=fa;r.forEach((at,ht)=>at.at.lerpVectors(m[ht],d[ht],K));let j=_e(.3,1,X);N.visible=j>.01,N.scale.setScalar(Math.max(.01,j)),F={px:Math.exp(ye(Math.log(J.px),Math.log(rt.px),K)),x:ye(J.x,rt.x,K),y:ye(J.y,rt.y,K)},T.forEach((at,ht)=>{at.line=mn((ot-V(ht))/On.draw),at.k=_e(0,On.plot,ot-V(ht)-.85*On.draw),at.g&&(at.g.visible=at.k>.01,at.g.scale.y=Math.max(.001,at.k<1?at.k*(1+.3*Math.sin(at.k*Math.PI)):1),at.g.visible&&at.move.forEach(Et=>Et(H)))}),s.draw(D,{view:F,future:1,talks:99,others:99,leave:k});for(let at of P){at.k=_e(0,On.model,nt-B(at.i));let ht=Math.max(.01,at.k<1?at.k*(1+.25*Math.sin(at.k*Math.PI)):1);at.g.visible=at.k>.01,at.g.scale.setScalar(ht),at.g.visible&&at.move.forEach(Et=>Et(H))}for(let at of E){let ht=_e(0,1,(ot-at.start)/On.walk),Et=at.p,$t=ht>0&&ht<1;Et.k=mn((ot-at.start)*4),Et.turn=ht>=1?at.face:at.go,Et.act=(pt,kt)=>{if($t){pt.walk(ht*at.from.distanceTo(at.stand)/(Dd/1.78));return}pt.root.position.y=0,(on[Et.pose]||on.relaxed)(pt,kt)},Et.draw(g.lerpVectors(at.from,at.stand,ht),1/_.px,H)}R.clear(),R.render(A,y);let ut=(at,ht)=>(u.copy(at).project(ht),[(u.x+1)*e/2,(1-u.y)*n/2]);return{px:F.px,table:{x:_.x,y:_.y,rx:es*_.px,ry:es*_.px*f},blocks:r.map(at=>s.screen(p,at)),models:P.map(at=>({id:at.f.id,name:at.f.name,k:at.k,slot:at.f.slot,at:ut(g.copy(at.g.position).setY(Bn),y)})),plots:T.map(at=>({lab:at.lab,k:at.k,line:at.line,r:at.r*F.px,at:s.screen(g.set(at.at[0],at.h(at.at[0],at.at[1])+at.up,at.at[1]),r[at.n])}))}}}}window.makeFields=fv;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
