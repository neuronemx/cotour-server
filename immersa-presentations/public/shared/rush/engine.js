(()=>{/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/var Zh=0,Ll=1,Kh=2,Qa=1,Jh=2,ca=3,ni=0,Dt=1,ot=2,bi=0,ha=1,Yt=2,Ul=3,Nl=4,$h=5,Ti=100,Qh=101,ed=102,td=103,rd=104,id=200,ad=201,nd=202,sd=203,Dl=204,Il=205,od=206,ld=207,ud=208,cd=209,hd=210,dd=211,pd=212,fd=213,md=214,ys=0,Es=1,bs=2,da=3,Ts=4,ws=5,As=6,Rs=7,Ol=0,gd=1,_d=2,Lr=0,Fl=1,Bl=2,zl=3,Cs=4,Vl=5,Hl=6,Gl=7,kl=300,Xr=301,si=302,pa=303,en=304,wi=1e3,Ur=1001,Ps=1002,ht=1003,Ls=1004,Wl=1005,Tt=1006,vd=1007,Ai=1008,Zt=1009,Xl=1010,jl=1011,fa=1012,Us=1013,xr=1014,er=1015,Sr=1016,Ns=1017,Ds=1018,Ri=1020,ql=35902,Yl=35899,Zl=1021,Kl=1022,yr=1023,Nr=1026,Dr=1027,Is=1028,Os=1029,oi=1030,Fs=1031,Bs=1033,tn=33776,rn=33777,an=33778,nn=33779,zs=35840,Vs=35841,Hs=35842,Gs=35843,ks=36196,Ws=37492,Xs=37496,js=37488,qs=37489,sn=37490,Ys=37491,Zs=37808,Ks=37809,Js=37810,$s=37811,Qs=37812,eo=37813,to=37814,ro=37815,io=37816,ao=37817,no=37818,so=37819,oo=37820,lo=37821,uo=36492,co=36494,ho=36495,po=36283,fo=36284,on=36285,mo=36286,ln=2300,go=2301,_o=2302,Jl=2303,$l=2400,Ql=2401,eu=2402,Md=3200,vo=0,xd=1,jr="",xt="srgb",un="srgb-linear",cn="linear",Ze="srgb",Mo=7680,Sd=519,yd=512,Ed=513,bd=514,tu=515,Td=516,wd=517,ru=518,iu=519,au=35044,nu="300 es",or=2e3,ma=2001;function Ad(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rd.Float16Array=Float16Array);function Cd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ga(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Pd(){let e=ga("canvas");return e.style.display="block",e}var su={},Ci=null;function hn(...e){let t="THREE."+e.shift();Ci?Ci("log",t,...e):console.log(t,...e)}function ou(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ue(...e){e=ou(e);let t="THREE."+e.shift();if(Ci)Ci("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function Le(...e){e=ou(e);let t="THREE."+e.shift();if(Ci)Ci("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function lr(...e){let t=e.join(" ");t in su||(su[t]=!0,Ue(...e))}function Ld(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}var Ud={[ys]:ys,[bs]:As,[Ts]:Ts,[da]:ws,[Es]:Es,[As]:bs,[Rs]:Rs,[ws]:da},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let a=0,n=i.length;a<n;a++)i[a].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,_a=Math.PI/180,va=180/Math.PI;function qr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+"-"+Ct[t&255]+Ct[t>>8&255]+"-"+Ct[t>>16&15|64]+Ct[t>>24&255]+"-"+Ct[r&63|128]+Ct[r>>8&255]+"-"+Ct[r>>16&255]+Ct[r>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Ge(e,t,r){return Math.max(t,Math.min(r,e))}function xo(e,t){return(e%t+t)%t}function Nd(e,t,r,i,a){return i+(e-t)*(a-i)/(r-t)}function Dd(e,t,r){return e!==t?(r-e)/(t-e):0}function Ma(e,t,r){return(1-r)*e+r*t}function Id(e,t,r,i){return Ma(e,t,1-Math.exp(-r*i))}function Od(e,t=1){return t-Math.abs(xo(e,t*2)-t)}function Fd(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*(3-2*e))}function Bd(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*e*(e*(e*6-15)+10))}function zd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Vd(e,t){return e+Math.random()*(t-e)}function Hd(e){return e*(.5-Math.random())}function Gd(e){e!==void 0&&(lu=e);let t=lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kd(e){return e*_a}function Wd(e){return e*va}function Xd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function jd(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function dn(e){return Math.pow(2,Math.floor(Math.log2(e)))}function qd(e,t,r,i,a){let n=Math.cos,s=Math.sin,o=n(r/2),l=s(r/2),u=n((t+i)/2),c=s((t+i)/2),p=n((t-i)/2),h=s((t-i)/2),g=n((i-t)/2),_=s((i-t)/2);switch(a){case"XYX":e.set(o*c,l*p,l*h,o*u);break;case"YZY":e.set(l*h,o*c,l*p,o*u);break;case"ZXZ":e.set(l*p,l*h,o*c,o*u);break;case"XZX":e.set(o*c,l*_,l*g,o*u);break;case"YXY":e.set(l*g,o*c,l*_,o*u);break;case"ZYZ":e.set(l*_,l*g,o*c,o*u);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function pn(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function So(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=pn(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function yo(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=pn(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var uu={DEG2RAD:_a,RAD2DEG:va,generateUUID:qr,clamp:Ge,euclideanModulo:xo,mapLinear:Nd,inverseLerp:Dd,lerp:Ma,damp:Id,pingpong:Od,smoothstep:Fd,smootherstep:Bd,randInt:zd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Gd,degToRad:kd,radToDeg:Wd,isPowerOfTwo:Xd,ceilPowerOfTwo:jd,floorPowerOfTwo:dn,setQuaternionFromProperEuler:qd,normalize:yo,denormalize:So},Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6],this.y=i[1]*t+i[4]*r+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ge(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(Ge(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),i=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*r-n*i+e.x,this.y=a*i+n*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],u=r[i+2],c=r[i+3],p=a[n+0],h=a[n+1],g=a[n+2],_=a[n+3];if(c!==_||o!==p||l!==h||u!==g){let v=o*p+l*h+u*g+c*_;v<0&&(p=-p,h=-h,g=-g,_=-_,v=-v);let m=1-s;if(v<.9995){let d=Math.acos(v),S=Math.sin(d);m=Math.sin(m*d)/S,s=Math.sin(s*d)/S,o=o*m+p*s,l=l*m+h*s,u=u*m+g*s,c=c*m+_*s}else{o=o*m+p*s,l=l*m+h*s,u=u*m+g*s,c=c*m+_*s;let d=1/Math.sqrt(o*o+l*l+u*u+c*c);o*=d,l*=d,u*=d,c*=d}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],u=r[i+3],c=a[n],p=a[n+1],h=a[n+2],g=a[n+3];return e[t]=s*g+u*c+o*h-l*p,e[t+1]=o*g+u*p+l*c-s*h,e[t+2]=l*g+u*h+s*p-o*c,e[t+3]=u*g-s*c-o*p-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),u=s(i/2),c=s(a/2),p=o(r/2),h=o(i/2),g=o(a/2);switch(n){case"XYZ":this._x=p*u*c+l*h*g,this._y=l*h*c-p*u*g,this._z=l*u*g+p*h*c,this._w=l*u*c-p*h*g;break;case"YXZ":this._x=p*u*c+l*h*g,this._y=l*h*c-p*u*g,this._z=l*u*g-p*h*c,this._w=l*u*c+p*h*g;break;case"ZXY":this._x=p*u*c-l*h*g,this._y=l*h*c+p*u*g,this._z=l*u*g+p*h*c,this._w=l*u*c-p*h*g;break;case"ZYX":this._x=p*u*c-l*h*g,this._y=l*h*c+p*u*g,this._z=l*u*g-p*h*c,this._w=l*u*c+p*h*g;break;case"YZX":this._x=p*u*c+l*h*g,this._y=l*h*c+p*u*g,this._z=l*u*g-p*h*c,this._w=l*u*c-p*h*g;break;case"XZY":this._x=p*u*c-l*h*g,this._y=l*h*c-p*u*g,this._z=l*u*g+p*h*c,this._w=l*u*c+p*h*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],u=t[6],c=t[10],p=r+s+c;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-o)*h,this._y=(a-l)*h,this._z=(n-i)*h}else if(r>s&&r>c){let h=2*Math.sqrt(1+r-s-c);this._w=(u-o)/h,this._x=.25*h,this._y=(i+n)/h,this._z=(a+l)/h}else if(s>c){let h=2*Math.sqrt(1+s-r-c);this._w=(a-l)/h,this._x=(i+n)/h,this._y=.25*h,this._z=(o+u)/h}else{let h=2*Math.sqrt(1+c-r-s);this._w=(n-i)/h,this._x=(a+l)/h,this._y=(o+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,u=t._w;return this._x=r*u+n*s+i*l-a*o,this._y=i*u+n*o+a*s-r*l,this._z=a*u+n*l+r*o-i*s,this._w=n*u-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(r=-r,i=-i,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*i,this.y=a[1]*t+a[4]*r+a[7]*i,this.z=a[2]*t+a[5]*r+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=e.elements,n=1/(a[3]*t+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*i+a[12])*n,this.y=(a[1]*t+a[5]*r+a[9]*i+a[13])*n,this.z=(a[2]*t+a[6]*r+a[10]*i+a[14])*n,this}applyQuaternion(e){let t=this.x,r=this.y,i=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*i-s*r),u=2*(s*t-a*i),c=2*(a*r-n*t);return this.x=t+o*l+n*c-s*u,this.y=r+o*u+s*l-a*c,this.z=i+o*c+a*u-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*i,this.y=a[1]*t+a[5]*r+a[9]*i,this.z=a[2]*t+a[6]*r+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ge(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,i=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=i*o-a*s,this.y=a*n-r*o,this.z=r*s-i*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(Ge(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,i=this.z-e.z;return t*t+r*r+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let i=Math.sin(t)*e;return this.x=i*Math.sin(r),this.y=Math.cos(t)*e,this.z=i*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eo=new k,cu=new ui,Fe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,i,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,i,a,n,s,o,l)}set(e,t,r,i,a,n,s,o,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=s,u[3]=t,u[4]=a,u[5]=o,u[6]=r,u[7]=n,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,i=t.elements,a=this.elements,n=r[0],s=r[3],o=r[6],l=r[1],u=r[4],c=r[7],p=r[2],h=r[5],g=r[8],_=i[0],v=i[3],m=i[6],d=i[1],S=i[4],A=i[7],b=i[2],w=i[5],E=i[8];return a[0]=n*_+s*d+o*b,a[3]=n*v+s*S+o*w,a[6]=n*m+s*A+o*E,a[1]=l*_+u*d+c*b,a[4]=l*v+u*S+c*w,a[7]=l*m+u*A+c*E,a[2]=p*_+h*d+g*b,a[5]=p*v+h*S+g*w,a[8]=p*m+h*A+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],u=e[8];return t*n*u-t*s*l-r*a*u+r*s*o+i*a*l-i*n*o}invert(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],u=e[8],c=u*n-s*l,p=s*o-u*a,h=l*a-n*o,g=t*c+r*p+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=c*_,e[1]=(i*l-u*r)*_,e[2]=(s*r-i*n)*_,e[3]=p*_,e[4]=(u*t-i*o)*_,e[5]=(i*a-s*t)*_,e[6]=h*_,e[7]=(r*o-l*t)*_,e[8]=(n*t-r*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,i,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(r*o,r*l,-r*(o*n+l*s)+n+e,-i*l,i*o,-i*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bo.makeScale(e,t)),this}rotate(e){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bo.makeRotation(-e)),this}translate(e,t){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let i=0;i<9;i++)if(t[i]!==r[i])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bo=new Fe,hu=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let e={enabled:!0,workingColorSpace:un,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Ze&&(a.r=Ir(a.r),a.g=Ir(a.g),a.b=Ir(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ze&&(a.r=Pi(a.r),a.g=Pi(a.g),a.b=Pi(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===jr?cn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[un]:{primaries:t,whitePoint:i,transfer:cn,toXYZ:hu,fromXYZ:du,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:t,whitePoint:i,transfer:Ze,toXYZ:hu,fromXYZ:du,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),e}var We=Yd();function Ir(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Pi(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Li,Zd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Li===void 0&&(Li=ga("canvas")),Li.width=e.width,Li.height=e.height;let i=Li.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=Li}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=Ir(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Ir(t[r]/255)*255):t[r]=Ir(t[r]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,To=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(wo(i[n].image)):a.push(wo(i[n]))}else a=wo(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function wo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Zd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Jd=0,Ao=new k,Xt=class Ss extends li{constructor(t=Ss.DEFAULT_IMAGE,r=Ss.DEFAULT_MAPPING,i=Ur,a=Ur,n=Tt,s=Ai,o=yr,l=Zt,u=Ss.DEFAULT_ANISOTROPY,c=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=qr(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){Ue(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let a=this[r];if(a===void 0){Ue(`Texture.setValues(): property '${r}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case Ur:t.x=t.x<0?0:1;break;case Ps:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case Ur:t.y=t.y<0?0:1;break;case Ps:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=kl,Xt.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,i=1){this.x=e,this.y=t,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,i){return this.x=e,this.y=t,this.z=r,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*r+n[8]*i+n[12]*a,this.y=n[1]*t+n[5]*r+n[9]*i+n[13]*a,this.z=n[2]*t+n[6]*r+n[10]*i+n[14]*a,this.w=n[3]*t+n[7]*r+n[11]*i+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ge(e.w,-1,1);this.w=2*Math.acos(t);let r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,i,a,n=e.elements,s=n[0],o=n[4],l=n[8],u=n[1],c=n[5],p=n[9],h=n[2],g=n[6],_=n[10];if(Math.abs(o-u)<.01&&Math.abs(l-h)<.01&&Math.abs(p-g)<.01){if(Math.abs(o+u)<.1&&Math.abs(l+h)<.1&&Math.abs(p+g)<.1&&Math.abs(s+c+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(s+1)/2,d=(c+1)/2,S=(_+1)/2,A=(o+u)/4,b=(l+h)/4,w=(p+g)/4;return m>d&&m>S?m<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(m),i=A/r,a=b/r):d>S?d<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(d),r=A/i,a=w/i):S<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(S),r=b/a,i=w/a),this.set(r,i,a,t),this}let v=Math.sqrt((g-p)*(g-p)+(l-h)*(l-h)+(u-o)*(u-o));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(l-h)/v,this.z=(u-o)/v,this.w=Math.acos((s+c+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ge(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$d=class extends li{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let i=r.count;for(let a=0;a<i;a++)this.textures[a]=new Xt({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=r,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new To(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ur=class extends $d{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},pu=class extends Xt{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=ht,this.minFilter=ht,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qd=class extends Xt{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=ht,this.minFilter=ht,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},it=class Oh{static{this.prototype.isMatrix4=!0}constructor(t,r,i,a,n,s,o,l,u,c,p,h,g,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,u,c,p,h,g,_,v,m)}set(t,r,i,a,n,s,o,l,u,c,p,h,g,_,v,m){let d=this.elements;return d[0]=t,d[4]=r,d[8]=i,d[12]=a,d[1]=n,d[5]=s,d[9]=o,d[13]=l,d[2]=u,d[6]=c,d[10]=p,d[14]=h,d[3]=g,d[7]=_,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oh().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,i=t.elements,a=1/Ui.setFromMatrixColumn(t,0).length(),n=1/Ui.setFromMatrixColumn(t,1).length(),s=1/Ui.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),u=Math.sin(a),c=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let h=s*c,g=s*p,_=o*c,v=o*p;r[0]=l*c,r[4]=-l*p,r[8]=u,r[1]=g+_*u,r[5]=h-v*u,r[9]=-o*l,r[2]=v-h*u,r[6]=_+g*u,r[10]=s*l}else if(t.order==="YXZ"){let h=l*c,g=l*p,_=u*c,v=u*p;r[0]=h+v*o,r[4]=_*o-g,r[8]=s*u,r[1]=s*p,r[5]=s*c,r[9]=-o,r[2]=g*o-_,r[6]=v+h*o,r[10]=s*l}else if(t.order==="ZXY"){let h=l*c,g=l*p,_=u*c,v=u*p;r[0]=h-v*o,r[4]=-s*p,r[8]=_+g*o,r[1]=g+_*o,r[5]=s*c,r[9]=v-h*o,r[2]=-s*u,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let h=s*c,g=s*p,_=o*c,v=o*p;r[0]=l*c,r[4]=_*u-g,r[8]=h*u+v,r[1]=l*p,r[5]=v*u+h,r[9]=g*u-_,r[2]=-u,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let h=s*l,g=s*u,_=o*l,v=o*u;r[0]=l*c,r[4]=v-h*p,r[8]=_*p+g,r[1]=p,r[5]=s*c,r[9]=-o*c,r[2]=-u*c,r[6]=g*p+_,r[10]=h-v*p}else if(t.order==="XZY"){let h=s*l,g=s*u,_=o*l,v=o*u;r[0]=l*c,r[4]=-p,r[8]=u*c,r[1]=h*p+v,r[5]=s*c,r[9]=g*p-_,r[2]=_*p-g,r[6]=o*c,r[10]=v*p+h}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,tp)}lookAt(t,r,i){let a=this.elements;return Kt.subVectors(t,r),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Yr.crossVectors(i,Kt),Yr.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Yr.crossVectors(i,Kt)),Yr.normalize(),fn.crossVectors(Kt,Yr),a[0]=Yr.x,a[4]=fn.x,a[8]=Kt.x,a[1]=Yr.y,a[5]=fn.y,a[9]=Kt.y,a[2]=Yr.z,a[6]=fn.z,a[10]=Kt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],u=i[12],c=i[1],p=i[5],h=i[9],g=i[13],_=i[2],v=i[6],m=i[10],d=i[14],S=i[3],A=i[7],b=i[11],w=i[15],E=a[0],f=a[4],y=a[8],C=a[12],O=a[1],N=a[5],L=a[9],P=a[13],D=a[2],B=a[6],q=a[10],z=a[14],J=a[3],j=a[7],Y=a[11],me=a[15];return n[0]=s*E+o*O+l*D+u*J,n[4]=s*f+o*N+l*B+u*j,n[8]=s*y+o*L+l*q+u*Y,n[12]=s*C+o*P+l*z+u*me,n[1]=c*E+p*O+h*D+g*J,n[5]=c*f+p*N+h*B+g*j,n[9]=c*y+p*L+h*q+g*Y,n[13]=c*C+p*P+h*z+g*me,n[2]=_*E+v*O+m*D+d*J,n[6]=_*f+v*N+m*B+d*j,n[10]=_*y+v*L+m*q+d*Y,n[14]=_*C+v*P+m*z+d*me,n[3]=S*E+A*O+b*D+w*J,n[7]=S*f+A*N+b*B+w*j,n[11]=S*y+A*L+b*q+w*Y,n[15]=S*C+A*P+b*z+w*me,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],u=t[13],c=t[2],p=t[6],h=t[10],g=t[14],_=t[3],v=t[7],m=t[11],d=t[15],S=l*g-u*h,A=o*g-u*p,b=o*h-l*p,w=s*g-u*c,E=s*h-l*c,f=s*p-o*c;return r*(v*S-m*A+d*b)-i*(_*S-m*w+d*E)+a*(_*A-v*w+d*f)-n*(_*b-v*E+m*f)}determinantAffine(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],u=t[6],c=t[10];return r*(s*c-o*u)-i*(n*c-o*l)+a*(n*u-s*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8],p=t[9],h=t[10],g=t[11],_=t[12],v=t[13],m=t[14],d=t[15],S=r*o-i*s,A=r*l-a*s,b=r*u-n*s,w=i*l-a*o,E=i*u-n*o,f=a*u-n*l,y=c*v-p*_,C=c*m-h*_,O=c*d-g*_,N=p*m-h*v,L=p*d-g*v,P=h*d-g*m,D=S*P-A*L+b*N+w*O-E*C+f*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=(o*P-l*L+u*N)*B,t[1]=(a*L-i*P-n*N)*B,t[2]=(v*f-m*E+d*w)*B,t[3]=(h*E-p*f-g*w)*B,t[4]=(l*O-s*P-u*C)*B,t[5]=(r*P-a*O+n*C)*B,t[6]=(m*b-_*f-d*A)*B,t[7]=(c*f-h*b+g*A)*B,t[8]=(s*L-o*O+u*y)*B,t[9]=(i*O-r*L-n*y)*B,t[10]=(_*E-v*b+d*S)*B,t[11]=(p*b-c*E-g*S)*B,t[12]=(o*C-s*N-l*y)*B,t[13]=(r*N-i*C+a*y)*B,t[14]=(v*A-_*w-m*S)*B,t[15]=(c*w-p*A+h*S)*B,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,u=n*s,c=n*o;return this.set(u*s+i,u*o-a*l,u*l+a*o,0,u*o+a*l,c*o+i,c*l-a*s,0,u*l-a*o,c*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,u=n+n,c=s+s,p=o+o,h=n*u,g=n*c,_=n*p,v=s*c,m=s*p,d=o*p,S=l*u,A=l*c,b=l*p,w=i.x,E=i.y,f=i.z;return a[0]=(1-(v+d))*w,a[1]=(g+b)*w,a[2]=(_-A)*w,a[3]=0,a[4]=(g-b)*E,a[5]=(1-(h+d))*E,a[6]=(m+S)*E,a[7]=0,a[8]=(_+A)*f,a[9]=(m-S)*f,a[10]=(1-(h+v))*f,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),r.identity(),this;let s=Ui.set(a[0],a[1],a[2]).length(),o=Ui.set(a[4],a[5],a[6]).length(),l=Ui.set(a[8],a[9],a[10]).length();n<0&&(s=-s),cr.copy(this);let u=1/s,c=1/o,p=1/l;return cr.elements[0]*=u,cr.elements[1]*=u,cr.elements[2]*=u,cr.elements[4]*=c,cr.elements[5]*=c,cr.elements[6]*=c,cr.elements[8]*=p,cr.elements[9]*=p,cr.elements[10]*=p,r.setFromRotationMatrix(cr),i.x=s,i.y=o,i.z=l,this}makePerspective(t,r,i,a,n,s,o=or,l=!1){let u=this.elements,c=2*n/(r-t),p=2*n/(i-a),h=(r+t)/(r-t),g=(i+a)/(i-a),_,v;if(l)_=n/(s-n),v=s*n/(s-n);else if(o===or)_=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===ma)_=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=p,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=or,l=!1){let u=this.elements,c=2/(r-t),p=2/(i-a),h=-(r+t)/(r-t),g=-(i+a)/(i-a),_,v;if(l)_=1/(s-n),v=s/(s-n);else if(o===or)_=-2/(s-n),v=-(s+n)/(s-n);else if(o===ma)_=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=p,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=_,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Ui=new k,cr=new it,ep=new k(0,0,0),tp=new k(1,1,1),Yr=new k,fn=new k,Kt=new k,fu=new it,mu=new ui,Ni=class Fh{constructor(t=0,r=0,i=0,a=Fh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],u=a[5],c=a[9],p=a[2],h=a[6],g=a[10];switch(r){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Ge(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Ge(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,g),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var gu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rp=0,_u=new k,Di=new ui,Or=new it,mn=new k,xa=new k,ip=new k,ap=new ui,vu=new k(1,0,0),Mu=new k(0,1,0),xu=new k(0,0,1),Su={type:"added"},np={type:"removed"},Ii={type:"childadded",child:null},Ro={type:"childremoved",child:null},Co=!0,Po=!0,It=class Bh extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bh.DEFAULT_UP.clone();let t=new k,r=new Ni,i=new ui,a=new k(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new it},normalMatrix:{value:new Fe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Co,this.matrixWorldAutoUpdate=Po,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Di.setFromAxisAngle(t,r),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,r){return Di.setFromAxisAngle(t,r),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,r){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?mn.copy(t):mn.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(xa,mn,this.up):Or.lookAt(mn,xa,this.up),this.quaternion.setFromRotationMatrix(Or),a&&(Or.extractRotation(a.matrixWorld),Di.setFromRotationMatrix(Or),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Su),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(np),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Or.multiply(t.parent.matrixWorld)),t.applyMatrix4(Or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Su),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,i=t.y,a=t.z,n=this.matrix.elements;n[12]+=r-n[0]*r-n[4]*i-n[8]*a,n[13]+=i-n[1]*r-n[5]*i-n[9]*a,n[14]+=a-n[2]*r-n[6]*i-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r,i=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),r===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let p=l[u];n(t.shapes,p)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),u=s(t.textures),c=s(t.images),p=s(t.shapes),h=s(t.skeletons),g=s(t.animations),_=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=a,i;function s(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return lr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Co}static set DEFAULT_MATRIX_AUTO_UPDATE(t){lr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Co=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return lr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){lr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Po=t}};It.DEFAULT_UP=new k(0,1,0);var tr=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,r),m=this._getHandJoint(l,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let u=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],p=u.position.distanceTo(c.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new tr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},ci={h:0,s:0,l:0};function Uo(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var ze=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=r,We.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=We.workingColorSpace){if(e=xo(e,1),t=Ge(t,0,1),r=Ge(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=Uo(n,a,e+1/3),this.g=Uo(n,a,e),this.b=Uo(n,a,e-1/3)}return We.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function r(a){a!==void 0&&parseFloat(a)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let r=yu[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return We.workingToColorSpace(Pt.copy(this),e),Math.round(Ge(Pt.r*255,0,255))*65536+Math.round(Ge(Pt.g*255,0,255))*256+Math.round(Ge(Pt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Pt.copy(this),t);let r=Pt.r,i=Pt.g,a=Pt.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,u=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=u<=.5?c/(n+s):c/(2-n-s),n){case r:o=(i-a)/c+(i<a?6:0);break;case i:o=(a-r)/c+2;break;case a:o=(r-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=xt){We.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,r=Pt.g,i=Pt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+t,hr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(hr),e.getHSL(ci),hr.s===0&&(hr.h=ci.h),ci.s===0&&(ci.h=hr.h);let r=Ma(hr.h,ci.h,t),i=Ma(hr.s,ci.s,t),a=Ma(hr.l,ci.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new ze;ze.NAMES=yu;var op=class zh{constructor(t,r=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(t),this.density=r}clone(){return new zh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Eu=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dr=new k,Fr=new k,No=new k,Br=new k,Oi=new k,Fi=new k,bu=new k,Do=new k,Io=new k,Oo=new k,Fo=new ut,Bo=new ut,zo=new ut,Vo=class la{constructor(t=new k,r=new k,i=new k){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),dr.subVectors(t,r),a.cross(dr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){dr.subVectors(a,r),Fr.subVectors(i,r),No.subVectors(t,r);let s=dr.dot(dr),o=dr.dot(Fr),l=dr.dot(No),u=Fr.dot(Fr),c=Fr.dot(No),p=s*u-o*o;if(p===0)return n.set(0,0,0),null;let h=1/p,g=(u*l-o*c)*h,_=(s*c-o*l)*h;return n.set(1-g-_,_,g)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,Br)===null?!1:Br.x>=0&&Br.y>=0&&Br.x+Br.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,Br)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Br.x),l.addScaledVector(s,Br.y),l.addScaledVector(o,Br.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return Fo.setScalar(0),Bo.setScalar(0),zo.setScalar(0),Fo.fromBufferAttribute(t,r),Bo.fromBufferAttribute(t,i),zo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Fo,n.x),s.addScaledVector(Bo,n.y),s.addScaledVector(zo,n.z),s}static isFrontFacing(t,r,i,a){return dr.subVectors(i,r),Fr.subVectors(t,r),dr.cross(Fr).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dr.subVectors(this.c,this.b),Fr.subVectors(this.a,this.b),dr.cross(Fr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return la.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return la.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return la.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return la.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return la.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;Oi.subVectors(a,i),Fi.subVectors(n,i),Do.subVectors(t,i);let l=Oi.dot(Do),u=Fi.dot(Do);if(l<=0&&u<=0)return r.copy(i);Io.subVectors(t,a);let c=Oi.dot(Io),p=Fi.dot(Io);if(c>=0&&p<=c)return r.copy(a);let h=l*p-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),r.copy(i).addScaledVector(Oi,s);Oo.subVectors(t,n);let g=Oi.dot(Oo),_=Fi.dot(Oo);if(_>=0&&g<=_)return r.copy(n);let v=g*u-l*_;if(v<=0&&u>=0&&_<=0)return o=u/(u-_),r.copy(i).addScaledVector(Fi,o);let m=c*_-g*p;if(m<=0&&p-c>=0&&g-_>=0)return bu.subVectors(n,a),o=(p-c)/(p-c+(g-_)),r.copy(a).addScaledVector(bu,o);let d=1/(m+v+h);return s=v*d,o=h*d,r.copy(i).addScaledVector(Oi,s).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,pr):pr.fromBufferAttribute(a,n),pr.applyMatrix4(e.matrixWorld),this.expandByPoint(pr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gn.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),gn.copy(r.boundingBox)),gn.applyMatrix4(e.matrixWorld),this.union(gn)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pr),pr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),_n.subVectors(this.max,Sa),Bi.subVectors(e.a,Sa),zi.subVectors(e.b,Sa),Vi.subVectors(e.c,Sa),!Ho(lp,Bi,zi,Vi,_n)))return!1;Zr.subVectors(zi,Bi),Kr.subVectors(Vi,zi),di.subVectors(Bi,Vi);let t=[0,-Zr.z,Zr.y,0,-Kr.z,Kr.y,0,-di.z,di.y,Zr.z,0,-Zr.x,Kr.z,0,-Kr.x,di.z,0,-di.x,-Zr.y,Zr.x,0,-Kr.y,Kr.x,0,-di.y,di.x,0];return Ho(t,Bi,zi,Vi,_n)?(vn.crossVectors(Zr,Kr),t=[vn.x,vn.y,vn.z],Ho(t,Bi,zi,Vi,_n)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zr=[new k,new k,new k,new k,new k,new k,new k,new k],pr=new k,gn=new hi,Bi=new k,zi=new k,Vi=new k,Zr=new k,Kr=new k,di=new k,Sa=new k,_n=new k,vn=new k,pi=new k,lp=[1,0,0,0,1,0,0,0,1];function Ho(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){pi.fromArray(e,n);let o=a.x*Math.abs(pi.x)+a.y*Math.abs(pi.y)+a.z*Math.abs(pi.z),l=t.dot(pi),u=r.dot(pi),c=i.dot(pi);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var _t=new k,Mn=new Ie,up=0,Vr=class extends li{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=au,this.updateRanges=[],this.gpuType=er,this.version=0,this._normalizationScale=e!==void 0?pn(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXY(t,Mn.x,Mn.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):So(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yo(e,this.array)}},Tu=class extends Vr{constructor(e,t,r){super(new Uint16Array(e),t,r)}},wu=class extends Vr{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Ke=class extends Vr{constructor(e,t,r){super(new Float32Array(e),t,r)}},cp=new hi,ya=new k,Go=new k,Ea=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):cp.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(ya,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(Go)),this.expandByPoint(ya.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hp=0,rr=new it,ko=new It,Hi=new k,Jt=new hi,ba=new hi,Er=new k,xn=new k,Sn=new k,Ot=class Vh extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?wu:Tu)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new Fe().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rr.makeRotationFromQuaternion(t),this.applyMatrix4(rr),this}rotateX(t){return rr.makeRotationX(t),this.applyMatrix4(rr),this}rotateY(t){return rr.makeRotationY(t),this.applyMatrix4(rr),this}rotateZ(t){return rr.makeRotationZ(t),this.applyMatrix4(rr),this}translate(t,r,i){return rr.makeTranslation(t,r,i),this.applyMatrix4(rr),this}scale(t,r,i){return rr.makeScale(t,r,i),this.applyMatrix4(rr),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(t.length,r.count);for(let a=0;a<i;a++){let n=t[a];r.setXYZ(a,n.x,n.y,n.z||0)}t.length>r.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];Jt.setFromBufferAttribute(n),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Jt.min),Sn.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(xn),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(Jt.min,ba.min),Sn.addVectors(Jt.max,ba.max),Jt.expandByPoint(xn),Jt.expandByPoint(Sn)):(Jt.expandByPoint(ba.min),Jt.expandByPoint(ba.max))}Jt.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)Er.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(Er));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Er.fromBufferAttribute(o,u),l&&(Hi.fromBufferAttribute(t,u),Er.add(Hi)),a=Math.max(a,i.distanceToSquared(Er))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Vr(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new k,l[C]=new k;let c=new k,p=new k,h=new k,g=new Ie,_=new Ie,v=new Ie,m=new k,d=new k;function S(C,O,N){u[C]=u[O]=u[N]=1,c.fromBufferAttribute(i,C),p.fromBufferAttribute(i,O),h.fromBufferAttribute(i,N),g.fromBufferAttribute(n,C),_.fromBufferAttribute(n,O),v.fromBufferAttribute(n,N),p.sub(c),h.sub(c),_.sub(g),v.sub(g);let L=1/(_.x*v.y-v.x*_.y);isFinite(L)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(L),d.copy(h).multiplyScalar(_.x).addScaledVector(p,-v.x).multiplyScalar(L),o[C].add(m),o[O].add(m),o[N].add(m),l[C].add(d),l[O].add(d),l[N].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,O=A.length;C<O;++C){let N=A[C],L=N.start,P=N.count;for(let D=L,B=Math.min(t.count,L+P);D<B;D+=3)S(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new k,w=new k,E=new k,f=new k;function y(C){E.fromBufferAttribute(a,C),f.copy(E);let O=o[C];b.copy(O),b.sub(E.multiplyScalar(E.dot(O))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),w.crossVectors(f,O);let N=w.dot(l[C])<0?-1:1;s.setXYZW(C,b.x,b.y,b.z,N)}for(let C=0,O=i.count;C<O;++C)u[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==r.count)i=new Vr(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);let a=new k,n=new k,s=new k,o=new k,l=new k,u=new k,c=new k,p=new k;if(t)for(let h=0,g=t.count;h<g;h+=3){let _=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);a.fromBufferAttribute(r,_),n.fromBufferAttribute(r,v),s.fromBufferAttribute(r,m),c.subVectors(s,n),p.subVectors(a,n),c.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,m),o.add(c),l.add(c),u.add(c),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,g=r.count;h<g;h+=3)a.fromBufferAttribute(r,h+0),n.fromBufferAttribute(r,h+1),s.fromBufferAttribute(r,h+2),c.subVectors(s,n),p.subVectors(a,n),c.cross(p),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)Er.fromBufferAttribute(t,r),Er.normalize(),t.setXYZ(r,Er.x,Er.y,Er.z)}toNonIndexed(){function t(o,l){let u=o.array,c=o.itemSize,p=o.normalized,h=new u.constructor(l.length*c),g=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*c;for(let d=0;d<c;d++)h[_++]=u[g++]}return new Vr(h,c,p)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Vh,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],u=t(l,i);r.setAttribute(o,u)}let n=this.morphAttributes;for(let o in n){let l=[],u=n[o];for(let c=0,p=u.length;c<p;c++){let h=u[c],g=t(h,i);l.push(g)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let u=s[o];r.addGroup(u.start,u.count,u.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let p=0,h=u.length;p<h;p++){let g=u[p];c.push(g.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let u in a){let c=a[u];this.setAttribute(u,c.clone(r))}let n=t.morphAttributes;for(let u in n){let c=[],p=n[u];for(let h=0,g=p.length;h<g;h++)c.push(p[h].clone(r));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let u=0,c=s.length;u<c;u++){let p=s[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dp=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=qr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Au(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let r=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(r,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Au(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}};function Au(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=qr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var Ft=new k,Ru=class Hh{constructor(t,r,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=a,this._normalizationScale=t!==void 0?pn(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)Ft.fromBufferAttribute(this,r),Ft.applyMatrix4(t),this.setXYZ(r,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)Ft.fromBufferAttribute(this,r),Ft.applyNormalMatrix(t),this.setXYZ(r,Ft.x,Ft.y,Ft.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)Ft.fromBufferAttribute(this,r),Ft.transformDirection(t),this.setXYZ(r,Ft.x,Ft.y,Ft.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,r,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=this._denormalize(r)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=this._denormalize(r)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=this._denormalize(r)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=this._denormalize(r)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,r,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=this._normalize(r),i=this._normalize(i),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){hn("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return new Vr(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hh(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){hn("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let r=this._normalizationScale;return r!==void 0?Math.max(t/r,-1):So(t,this.data.array)}_normalize(t){let r=this._normalizationScale;return r!==void 0?Math.round(t*r):yo(t,this.data.array)}},Wo=new k,pp=new k,fp=new Fe,Jr=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Wo.subVectors(r,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let i=e.delta(Wo),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||fp.getNormalMatrix(e),i=this.coplanarPoint(Wo).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mp=0,Gi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=ha,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Il,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Jr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ie().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$r=class extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ki,Ta=new k,Wi=new k,Xi=new k,ji=new Ie,wa=new Ie,Cu=new it,yn=new k,Aa=new k,En=new k,Pu=new Ie,Xo=new Ie,Lu=new Ie,fi=class extends It{constructor(e=new $r){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new dp(t,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Ru(r,3,0,!1)),ki.setAttribute("uv",new Ru(r,2,3,!1))}this.geometry=ki,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),Cu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let n=this.center;bn(yn.set(-.5,-.5,0),Xi,n,Wi,i,a),bn(Aa.set(.5,-.5,0),Xi,n,Wi,i,a),bn(En.set(.5,.5,0),Xi,n,Wi,i,a),Pu.set(0,0),Xo.set(1,0),Lu.set(1,1);let s=e.ray.intersectTriangle(yn,Aa,En,!1,Ta);if(s===null&&(bn(Aa.set(-.5,.5,0),Xi,n,Wi,i,a),Xo.set(0,1),s=e.ray.intersectTriangle(yn,En,Aa,!1,Ta),s===null))return;let o=e.ray.origin.distanceTo(Ta);o<e.near||o>e.far||t.push({distance:o,point:Ta.clone(),uv:Vo.getInterpolation(Ta,yn,Aa,En,Pu,Xo,Lu,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function bn(e,t,r,i,a,n){ji.subVectors(e,r).addScalar(.5).multiply(i),a!==void 0?(wa.x=n*ji.x-a*ji.y,wa.y=a*ji.x+n*ji.y):wa.copy(ji),e.copy(t),e.x+=wa.x,e.y+=wa.y,e.applyMatrix4(Cu)}var Hr=new k,jo=new k,Tn=new k,wn=new k,gp=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){jo.copy(e).add(t).multiplyScalar(.5),Tn.copy(t).sub(e).normalize(),wn.copy(this.origin).sub(jo);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Tn),s=wn.dot(this.direction),o=-wn.dot(Tn),l=wn.lengthSq(),u=Math.abs(1-n*n),c,p,h,g;if(u>0)if(c=n*o-s,p=n*s-o,g=a*u,c>=0)if(p>=-g)if(p<=g){let _=1/u;c*=_,p*=_,h=c*(c+n*p+2*s)+p*(n*c+p+2*o)+l}else p=a,c=Math.max(0,-(n*p+s)),h=-c*c+p*(p+2*o)+l;else p=-a,c=Math.max(0,-(n*p+s)),h=-c*c+p*(p+2*o)+l;else p<=-g?(c=Math.max(0,-(-n*a+s)),p=c>0?-a:Math.min(Math.max(-a,-o),a),h=-c*c+p*(p+2*o)+l):p<=g?(c=0,p=Math.min(Math.max(-a,-o),a),h=p*(p+2*o)+l):(c=Math.max(0,-(n*a+s)),p=c>0?a:Math.min(Math.max(-a,-o),a),h=-c*c+p*(p+2*o)+l);else p=n>0?-a:a,c=Math.max(0,-(n*p+s)),h=-c*c+p*(p+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(jo).addScaledVector(Tn,p),h}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let r=Hr.dot(this.direction),i=Hr.dot(Hr)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,p=this.origin;return l>=0?(r=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(r=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),u>=0?(a=(e.min.y-p.y)*u,n=(e.max.y-p.y)*u):(a=(e.max.y-p.y)*u,n=(e.min.y-p.y)*u),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),c>=0?(s=(e.min.z-p.z)*c,o=(e.max.z-p.z)*c):(s=(e.max.z-p.z)*c,o=(e.min.z-p.z)*c),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,r,i,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,u=s.z,c=e.x-n.x,p=e.y-n.y,h=e.z-n.z,g=t.x-n.x,_=t.y-n.y,v=t.z-n.z,m=r.x-n.x,d=r.y-n.y,S=r.z-n.z,A=Math.abs(o),b=Math.abs(l),w=Math.abs(u),E,f,y,C,O,N,L,P,D,B,q,z;if(A>=b&&A>=w?(y=o,N=c,D=g,z=m,o>=0?(E=l,f=u,C=p,O=h,L=_,P=v,B=d,q=S):(E=u,f=l,C=h,O=p,L=v,P=_,B=S,q=d)):b>=w?(y=l,N=p,D=_,z=d,l>=0?(E=u,f=o,C=h,O=c,L=v,P=g,B=S,q=m):(E=o,f=u,C=c,O=h,L=g,P=v,B=m,q=S)):(y=u,N=h,D=v,z=S,u>=0?(E=o,f=l,C=c,O=p,L=g,P=_,B=m,q=d):(E=l,f=o,C=p,O=c,L=_,P=g,B=d,q=m)),y===0)return null;let J=E/y,j=f/y,Y=1/y,me=C-J*N,Ee=O-j*N,W=L-J*D,Z=P-j*D,ae=B-J*z,oe=q-j*z,pe=ae*Z-oe*W,te=me*oe-Ee*ae,ce=W*Ee-Z*me;if(i){if(pe<0||te<0||ce<0)return null}else if((pe<0||te<0||ce<0)&&(pe>0||te>0||ce>0))return null;let Ae=pe+te+ce;if(Ae===0)return null;let xe=Y*(pe*N+te*D+ce*z);return(Ae>0?xe<0:xe>0)?null:this.at(xe/Ae,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uu=new it,gi=new gp,An=new Ea,Nu=new k,Rn=new k,Cn=new k,Pn=new k,Du=new k,Iu=new k,Ou=new k,Ln=new Ie,Un=new Ie,Nn=new Ie,qo=new ut,Dn=new ut,Fu=new k,In=new k,Je=class extends It{constructor(e=new Ot,t=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let i=this.geometry,a=i.attributes[e],n=i.morphAttributes[e],s=i.morphTargetsRelative;r.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){Dn.setScalar(0);for(let l=0,u=n.length;l<u;l++){let c=o[l];c!==0&&(qo.fromBufferAttribute(n[l],t),s?Dn.addScaledVector(qo,c):Dn.addScaledVector(qo.sub(r),c))}r.add(Dn)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),An.copy(r.boundingSphere),An.applyMatrix4(a),gi.copy(e.ray).recast(e.near),!(An.containsPoint(gi.origin)===!1&&(gi.intersectSphere(An,Nu)===null||gi.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Uu.copy(a).invert(),gi.copy(e.ray).applyMatrix4(Uu),!(r.boundingBox!==null&&gi.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,p=a.groups,h=a.drawRange;if(s!==null)if(Array.isArray(n))for(let g=0,_=p.length;g<_;g++){let v=p[g],m=n[v.materialIndex],d=Math.max(v.start,h.start),S=Math.min(s.count,Math.min(v.start+v.count,h.start+h.count));for(let A=d,b=S;A<b;A+=3){let w=s.getX(A),E=s.getX(A+1),f=s.getX(A+2);i=On(this,m,e,r,l,u,c,w,E,f),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(s.count,h.start+h.count);for(let v=g,m=_;v<m;v+=3){let d=s.getX(v),S=s.getX(v+1),A=s.getX(v+2);i=On(this,n,e,r,l,u,c,d,S,A),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let g=0,_=p.length;g<_;g++){let v=p[g],m=n[v.materialIndex],d=Math.max(v.start,h.start),S=Math.min(o.count,Math.min(v.start+v.count,h.start+h.count));for(let A=d,b=S;A<b;A+=3){let w=A,E=A+1,f=A+2;i=On(this,m,e,r,l,u,c,w,E,f),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let v=g,m=_;v<m;v+=3){let d=v,S=v+1,A=v+2;i=On(this,n,e,r,l,u,c,d,S,A),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}};function _p(e,t,r,i,a,n,s,o){let l;if(t.side===Dt?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===ni,o),l===null)return null;In.copy(o),In.applyMatrix4(e.matrixWorld);let u=r.ray.origin.distanceTo(In);return u<r.near||u>r.far?null:{distance:u,point:In.clone(),object:e}}function On(e,t,r,i,a,n,s,o,l,u){e.getVertexAttribute("position",o,Rn),e.getVertexAttribute("position",l,Cn),e.getVertexAttribute("position",u,Pn);let c=_p(e,t,r,i,Rn,Cn,Pn,Fu);if(c){let p=new k;Vo.getBarycoord(Fu,Rn,Cn,Pn,p),a&&(e.getVertexAttribute("uv",o,Ln),e.getVertexAttribute("uv",l,Un),e.getVertexAttribute("uv",u,Nn),c.uv=new Ie().addScaledVector(Ln,p.x).addScaledVector(Un,p.y).addScaledVector(Nn,p.z)),n&&(e.getVertexAttribute("uv1",o,Ln),e.getVertexAttribute("uv1",l,Un),e.getVertexAttribute("uv1",u,Nn),c.uv1=new Ie().addScaledVector(Ln,p.x).addScaledVector(Un,p.y).addScaledVector(Nn,p.z)),s&&(e.getVertexAttribute("normal",o,Du),e.getVertexAttribute("normal",l,Iu),e.getVertexAttribute("normal",u,Ou),c.normal=new k().addScaledVector(Du,p.x).addScaledVector(Iu,p.y).addScaledVector(Ou,p.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new k,materialIndex:0};Vo.getNormal(Rn,Cn,Pn,h.normal),c.face=h,c.barycoord=p}return c}var Bu=class extends Xt{constructor(e=null,t=1,r=1,i,a,n,s,o,l=ht,u=ht,c,p){super(null,n,s,o,l,u,i,a,c,p),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zu=class extends Vr{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qi=new it,Vu=new it,Fn=[],Hu=new hi,vp=new it,Ra=new Je,Ca=new Ea,Bn=class extends Je{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zu(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,vp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,qi),Hu.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(Hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ea),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,qi),Ca.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,n=e*a+1;for(let s=0;s<r.length;s++)r[s]=i[n+s]}raycast(e,t){let r=this.matrixWorld,i=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(r),e.ray.intersectsSphere(Ca)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,qi),Vu.multiplyMatrices(r,qi),Ra.matrixWorld=Vu,Ra.raycast(e,Fn);for(let n=0,s=Fn.length;n<s;n++){let o=Fn[n];o.instanceId=a,o.object=this,t.push(o)}Fn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(i*this.count),i,this.count,Is,er));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<r.length;l++)n+=r[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*e;return a[o]=s,a.set(r,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_i=new Ea,Mp=new Ie(.5,.5),zn=new k,Pa=class{constructor(e=new Jr,t=new Jr,r=new Jr,i=new Jr,a=new Jr,n=new Jr){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=or,r=!1){let i=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],u=a[4],c=a[5],p=a[6],h=a[7],g=a[8],_=a[9],v=a[10],m=a[11],d=a[12],S=a[13],A=a[14],b=a[15];if(i[0].setComponents(l-n,h-u,m-g,b-d).normalize(),i[1].setComponents(l+n,h+u,m+g,b+d).normalize(),i[2].setComponents(l+s,h+c,m+_,b+S).normalize(),i[3].setComponents(l-s,h-c,m-_,b-S).normalize(),r)i[4].setComponents(o,p,v,A).normalize(),i[5].setComponents(l-o,h-p,m-v,b-A).normalize();else if(i[4].setComponents(l-o,h-p,m-v,b-A).normalize(),t===or)i[5].setComponents(l+o,h+p,m+v,b+A).normalize();else if(t===ma)i[5].setComponents(o,p,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);let t=Mp.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(zn.x=i.normal.x>0?e.max.x:e.min.x,zn.y=i.normal.y>0?e.max.y:e.min.y,zn.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new it,xp=class Gh{constructor(){this.coordinateSystem=or,this._frustums=[],this._count=0}setFromArrayCamera(t){let r=t.cameras,i=this._frustums;for(let a=0;a<r.length;a++){let n=r[a];Gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[a]===void 0&&(i[a]=new Pa),i[a].setFromProjectionMatrix(Gu,n.coordinateSystem,n.reversedDepth)}return this._count=r.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsBox(t))return!0;return!1}containsPoint(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let r=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)r[a]===void 0&&(r[a]=new Pa),r[a].copy(i[a]);return this._count=t._count,this}clone(){return new Gh().copy(this)}},Sp=class extends Xt{constructor(e,t,r,i,a=Tt,n=Tt,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function c(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(c)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(c))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},ku=class extends Xt{constructor(e=[],t=Xr,r,i,a,n,s,o,l,u){super(e,t,r,i,a,n,s,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vn=class extends Xt{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends Xt{constructor(e,t,r=xr,i,a,n,s=ht,o=ht,l,u=Nr,c=1){if(u!==Nr&&u!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:c};super(p,i,a,n,s,o,u,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wu=class extends Yi{constructor(e,t=xr,r=Xr,i,a,n=ht,s=ht,o,l=Nr){let u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,r,i,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xu=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gr=class kh extends Ot{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],u=[],c=[],p=[],h=0,g=0;_("z","y","x",-1,-1,i,r,t,s,n,0),_("z","y","x",1,-1,i,r,-t,s,n,1),_("x","z","y",1,1,t,i,r,a,s,2),_("x","z","y",1,-1,t,i,-r,a,s,3),_("x","y","z",1,-1,t,r,i,a,n,4),_("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(p,2));function _(v,m,d,S,A,b,w,E,f,y,C){let O=b/f,N=w/y,L=b/2,P=w/2,D=E/2,B=f+1,q=y+1,z=0,J=0,j=new k;for(let Y=0;Y<q;Y++){let me=Y*N-P;for(let Ee=0;Ee<B;Ee++){let W=Ee*O-L;j[v]=W*S,j[m]=me*A,j[d]=D,u.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[d]=E>0?1:-1,c.push(j.x,j.y,j.z),p.push(Ee/f),p.push(1-Y/y),z+=1}}for(let Y=0;Y<y;Y++)for(let me=0;me<f;me++){let Ee=h+me+B*Y,W=h+me+B*(Y+1),Z=h+(me+1)+B*(Y+1),ae=h+(me+1)+B*Y;l.push(Ee,W,ae),l.push(W,Z,ae),J+=6}o.addGroup(g,J,C),g+=J,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kh(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yp=class Wh extends Ot{constructor(t=1,r=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:r,thetaStart:i,thetaLength:a},r=Math.max(3,r);let n=[],s=[],o=[],l=[],u=new k,c=new Ie;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=r;p++,h+=3){let g=i+p/r*a;u.x=t*Math.cos(g),u.y=t*Math.sin(g),s.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(s[h]/t+1)/2,c.y=(s[h+1]/t+1)/2,l.push(c.x,c.y)}for(let p=1;p<=r;p++)n.push(p,p+1,0);this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wh(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class Xh extends Ot{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let u=this;a=Math.floor(a),n=Math.floor(n);let c=[],p=[],h=[],g=[],_=0,v=[],m=i/2,d=0;S(),s===!1&&(t>0&&A(!0),r>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(g,2));function S(){let b=new k,w=new k,E=0,f=(r-t)/i;for(let y=0;y<=n;y++){let C=[],O=y/n,N=O*(r-t)+t;for(let L=0;L<=a;L++){let P=L/a,D=P*l+o,B=Math.sin(D),q=Math.cos(D);w.x=N*B,w.y=-O*i+m,w.z=N*q,p.push(w.x,w.y,w.z),b.set(B,f,q).normalize(),h.push(b.x,b.y,b.z),g.push(P,1-O),C.push(_++)}v.push(C)}for(let y=0;y<a;y++)for(let C=0;C<n;C++){let O=v[C][y],N=v[C+1][y],L=v[C+1][y+1],P=v[C][y+1];(t>0||C!==0)&&(c.push(O,N,P),E+=3),(r>0||C!==n-1)&&(c.push(N,L,P),E+=3)}u.addGroup(d,E,0),d+=E}function A(b){let w=_,E=new Ie,f=new k,y=0,C=b===!0?t:r,O=b===!0?1:-1;for(let L=1;L<=a;L++)p.push(0,m*O,0),h.push(0,O,0),g.push(.5,.5),_++;let N=_;for(let L=0;L<=a;L++){let P=L/a*l+o,D=Math.cos(P),B=Math.sin(P);f.x=C*B,f.y=m*O,f.z=C*D,p.push(f.x,f.y,f.z),h.push(0,O,0),E.x=D*.5+.5,E.y=B*.5*O+.5,g.push(E.x,E.y),_++}for(let L=0;L<a;L++){let P=w+L,D=N+L;b===!0?c.push(D,D+1,P):c.push(D+1,D,P),y+=3}u.addGroup(d,y,b===!0?1:2),d+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class jh extends Ot{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),u=o+1,c=l+1,p=t/o,h=r/l,g=[],_=[],v=[],m=[];for(let d=0;d<c;d++){let S=d*h-s;for(let A=0;A<u;A++){let b=A*p-n;_.push(b,-S,0),v.push(0,0,1),m.push(A/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let A=S+u*d,b=S+u*(d+1),w=S+1+u*(d+1),E=S+1+u*d;g.push(A,b,E),g.push(b,w,E)}this.setIndex(g),this.setAttribute("position",new Ke(_,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jh(t.width,t.height,t.widthSegments,t.heightSegments)}},ju=class qh extends Ot{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),u=0,c=[],p=new k,h=new k,g=[],_=[],v=[],m=[];for(let d=0;d<=i;d++){let S=[],A=d/i,b=s+A*o,w=t*Math.cos(b),E=Math.sqrt(t*t-w*w),f=0;d===0&&s===0?f=.5/r:d===i&&l===Math.PI&&(f=-.5/r);for(let y=0;y<=r;y++){let C=y/r,O=a+C*n;p.x=-E*Math.cos(O),p.y=w,p.z=E*Math.sin(O),_.push(p.x,p.y,p.z),h.copy(p).normalize(),v.push(h.x,h.y,h.z),m.push(C+f,1-A),S.push(u++)}c.push(S)}for(let d=0;d<i;d++)for(let S=0;S<r;S++){let A=c[d][S+1],b=c[d][S],w=c[d+1][S],E=c[d+1][S+1];(d!==0||s>0)&&g.push(A,b,E),(d!==i-1||l<Math.PI)&&g.push(b,w,E)}this.setIndex(g),this.setAttribute("position",new Ke(_,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ki(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];if(qu(a))a.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone();else if(Array.isArray(a))if(qu(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[r][i]=n}else t[r][i]=a.slice();else t[r][i]=a}}return t}function Bt(e){let t={};for(let r=0;r<e.length;r++){let i=Ki(e[r]);for(let a in i)t[a]=i[a]}return t}function qu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ep(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Yu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var bp={clone:Ki,merge:Bt},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let i=e.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=t[i.value]||null;break;case"c":this.uniforms[r].value=new ze().setHex(i.value);break;case"v2":this.uniforms[r].value=new Ie().fromArray(i.value);break;case"v3":this.uniforms[r].value=new k().fromArray(i.value);break;case"v4":this.uniforms[r].value=new ut().fromArray(i.value);break;case"m3":this.uniforms[r].value=new Fe().fromArray(i.value);break;case"m4":this.uniforms[r].value=new it().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ap=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zu=class extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rp=class extends Zu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return lr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){lr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Cp=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pp=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ji(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Gn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var La=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lp=class extends La{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case Ql:a=e,s=2*t-r;break;case eu:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case Ql:n=e,o=2*r-t;break;case eu:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,u=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*u,this._offsetNext=n*u}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=this._offsetPrev,c=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(r-t)/(i-t),_=g*g,v=_*g,m=-p*v+2*p*_-p*g,d=(1+p)*v+(-1.5-2*p)*_+(-.5+p)*g+1,S=(-1-h)*v+(1.5+h)*_+.5*g,A=h*v-h*_;for(let b=0;b!==s;++b)a[b]=m*n[u+b]+d*n[l+b]+S*n[o+b]+A*n[c+b];return a}},Up=class extends La{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=(r-t)/(i-t),c=1-u;for(let p=0;p!==s;++p)a[p]=n[l+p]*c+n[o+p]*u;return a}},Np=class extends La{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dp=class extends La{interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=this.inTangents,c=this.outTangents;if(!u||!c){let g=(r-t)/(i-t),_=1-g;for(let v=0;v!==s;++v)a[v]=n[l+v]*_+n[o+v]*g;return a}let p=s*2,h=e-1;for(let g=0;g!==s;++g){let _=n[l+g],v=n[o+g],m=h*p+g*2,d=c[m],S=c[m+1],A=e*p+g*2,b=u[A],w=u[A+1],E=Op(r,t,d,b,i);a[g]=Ku(E,_,S,w,v)}return a}};function Ku(e,t,r,i,a){let n=1-e;return n*n*n*t+3*n*n*e*r+3*n*e*e*i+e*e*e*a}function Ip(e,t,r,i,a){let n=1-e;return 3*n*n*(r-t)+6*n*e*(i-r)+3*e*e*(a-i)}function Op(e,t,r,i,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Ku(n,t,r,i,a)-e;if(Math.abs(o)<1e-10)break;let l=Ip(n,t,r,i,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var br=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i),Gn(e.settings)&&(r.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ln:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Ue("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ln;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e;Gn(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e;Gn(this.settings)&&($u(this.settings.inTangents,e),$u(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){Le("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Le("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&Cd(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){Le("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===_o,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],u=e[s+1];if(l!==u&&(s!==1||l!==e[0]))if(i)o=!0;else{let c=s*r,p=c-r,h=c+r;for(let g=0;g!==r;++g){let _=t[c+g];if(_!==t[p+g]||_!==t[h+g]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*r,p=n*r;for(let h=0;h!==r;++h)t[p+h]=t[c+h]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,Gn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ju(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]+=t}function $u(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]*=t}br.prototype.ValueTypeName="",br.prototype.TimeBufferType=Float32Array,br.prototype.ValueBufferType=Float32Array,br.prototype.DefaultInterpolation=go;var Ua=class extends br{constructor(e,t,r){super(e,t,r)}};Ua.prototype.ValueTypeName="bool",Ua.prototype.ValueBufferType=Array,Ua.prototype.DefaultInterpolation=ln,Ua.prototype.InterpolantFactoryMethodLinear=void 0,Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Fp=class extends br{constructor(e,t,r,i){super(e,t,r,i)}};Fp.prototype.ValueTypeName="color";var Bp=class extends br{constructor(e,t,r,i){super(e,t,r,i)}};Bp.prototype.ValueTypeName="number";var zp=class extends La{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let u=l+s;l!==u;l+=4)ui.slerpFlat(a,0,n,l-s,n,l,o);return a}},Qu=class extends br{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new zp(this.times,this.values,this.getValueSize(),e)}};Qu.prototype.ValueTypeName="quaternion",Qu.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends br{constructor(e,t,r){super(e,t,r)}};Na.prototype.ValueTypeName="string",Na.prototype.ValueBufferType=Array,Na.prototype.DefaultInterpolation=ln,Na.prototype.InterpolantFactoryMethodLinear=void 0,Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Vp=class extends br{constructor(e,t,r,i){super(e,t,r,i)}};Vp.prototype.ValueTypeName="vector";var Yo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ec(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ec(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ec(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Hp=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(u){s++,a===!1&&i.onStart!==void 0&&i.onStart(u,n,s),a=!0},this.itemEnd=function(u){n++,i.onProgress!==void 0&&i.onProgress(u,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,c){return l.push(u,c),this},this.removeHandler=function(u){let c=l.indexOf(u);return c!==-1&&l.splice(c,2),this},this.getHandler=function(u){for(let c=0,p=l.length;c<p;c+=2){let h=l[c],g=l[c+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gp=new Hp,Zo=class{constructor(e){this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=new WeakMap,kp=class extends Zo{constructor(e){super(e)}load(e,t,r,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Yo.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let c=$i.get(n);c===void 0&&(c=[],$i.set(n,c)),c.push({onLoad:t,onError:i})}return n}let s=ga("img");function o(){u(),t&&t(this);let c=$i.get(this)||[];for(let p=0;p<c.length;p++){let h=c[p];h.onLoad&&h.onLoad(this)}$i.delete(this),a.manager.itemEnd(e)}function l(c){u(),i&&i(c),Yo.remove(`image:${e}`);let p=$i.get(this)||[];for(let h=0;h<p.length;h++){let g=p[h];g.onError&&g.onError(c)}$i.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Yo.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},Wp=class extends Zo{constructor(e){super(e)}load(e,t,r,i){let a=new Xt,n=new kp(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},r,i),a}},tc=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xp=class extends tc{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ko=new it,rc=new k,ic=new k,jp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(rc),ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ic),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,i){Ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Ko,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=i?i.z/a.x:1,s=i?i.w/a.y:1,o=i?i.x/a.x:0,l=i?i.y/a.y:0;e.coordinateSystem===ma||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kn=new k,Wn=new ui,Tr=new k,ac=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kn,Wn,Tr),Tr.x===1&&Tr.y===1&&Tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kn,Wn,Tr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let i=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(kn,Wn,Tr),Tr.x===1&&Tr.y===1&&Tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kn,Wn,Tr.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Qr=new k,nc=new Ie,sc=new Ie,fr=class extends ac{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,nc,sc),t.subVectors(sc,nc)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oc=class extends ac{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=u*this.view.offsetY,o=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qp=class extends jp{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lc=class extends tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new qp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Qi=-90,ea=1,Jo=class extends It{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fr(Qi,ea,e,t);i.layers=this.layers,this.add(i);let a=new fr(Qi,ea,e,t);a.layers=this.layers,this.add(a);let n=new fr(Qi,ea,e,t);n.layers=this.layers,this.add(n);let s=new fr(Qi,ea,e,t);s.layers=this.layers,this.add(s);let o=new fr(Qi,ea,e,t);o.layers=this.layers,this.add(o);let l=new fr(Qi,ea,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===or)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ma)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,u]=this.children,c=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(r,0,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,2,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),r.texture.mipmapsAutoUpdate=_,e.setRenderTarget(r,5,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,p,h),e.xr.enabled=g,r.texture.needsPMREMUpdate=!0}},Yp=class extends fr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$o="\\[\\]\\.:\\/",Zp=new RegExp("["+$o+"]","g"),Qo="[^"+$o+"]",Kp="[^"+$o.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",Qo),$p=/(WCOD+)?/.source.replace("WCOD",Kp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qo),ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qo),tf=new RegExp("^"+Jp+$p+Qp+ef+"$"),rf=["material","materials","bones","map"],Xn=["__proto__","constructor","prototype"],af=class{constructor(e,t,r){let i=r||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},dt=class ua{constructor(t,r,i){this.path=r,this.parsedPath=i||ua.parseTrackName(r),this.node=ua.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new ua.Composite(t,r,i):new ua(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(t){let r=tf.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);rf.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=ua.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xn.includes(i)||Xn.includes(r.objectIndex)||Xn.includes(a)||Xn.includes(n)){Le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=r.objectIndex;switch(i){case"materials":if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let s=t[a];if(s===void 0){let u=r.nodeName;Le("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=af,dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1),kv=class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=r,a[3]=i,this}};function uc(e,t,r,i){let a=nf(i);switch(r){case Zl:return e*t;case Is:return e*t/a.components*a.byteLength;case Os:return e*t/a.components*a.byteLength;case oi:return e*t*2/a.components*a.byteLength;case Fs:return e*t*2/a.components*a.byteLength;case Kl:return e*t*3/a.components*a.byteLength;case yr:return e*t*4/a.components*a.byteLength;case Bs:return e*t*4/a.components*a.byteLength;case tn:case rn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case an:case nn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vs:case Gs:return Math.max(e,16)*Math.max(t,8)/4;case zs:case Hs:return Math.max(e,8)*Math.max(t,8)/2;case ks:case Ws:case js:case qs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xs:case sn:case Ys:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ks:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Js:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case $s:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Qs:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case to:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case no:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case uo:case co:case ho:return Math.ceil(e/4)*Math.ceil(t/4)*16;case po:case fo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case on:case mo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function nf(e){switch(e){case Zt:case Xl:return{byteLength:1,components:1};case fa:case jl:case Sr:return{byteLength:2,components:1};case Ns:case Ds:return{byteLength:2,components:4};case xr:case Us:case er:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function cc(){let e=null,t=!1,r=null,i=null;function a(n,s){i=e.requestAnimationFrame(a),r(n,s)}return{start:function(){t!==!0&&r!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function sf(e){let t=new WeakMap;function r(l,u){let c=l.array,p=l.usage,h=c.byteLength,g=e.createBuffer();e.bindBuffer(u,g),e.bufferData(u,c,p),l.onUploadCallback();let _;if(c instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=e.HALF_FLOAT;else if(c instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=e.SHORT;else if(c instanceof Uint32Array)_=e.UNSIGNED_INT;else if(c instanceof Int32Array)_=e.INT;else if(c instanceof Int8Array)_=e.BYTE;else if(c instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,u,c){let p=u.array,h=u.updateRanges;if(e.bindBuffer(c,l),h.length===0)e.bufferSubData(c,0,p);else{h.sort(a);let g=0;for(let _=1;_<h.length;_++){let v=h[g],m=h[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++g,h[g]=m)}h.length=g+1;for(let _=0,v=h.length;_<v;_++){let m=h[_];e.bufferSubData(c,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(l,u){return l.start-u.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(e.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,r(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:n,remove:s,update:o}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pf=`#define PI 3.141592653589793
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
} // validated`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$f=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,am=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,nm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Sm=`#ifdef USE_MORPHNORMALS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Og=`#include <common>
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
}`,Fg=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:of,alphahash_pars_fragment:lf,alphamap_fragment:uf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:df,aomap_fragment:pf,aomap_pars_fragment:ff,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:_f,beginnormal_vertex:vf,bsdfs:Mf,iridescence_fragment:xf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Tf,color_fragment:wf,color_pars_fragment:Af,color_pars_vertex:Rf,color_vertex:Cf,common:Pf,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Uf,displacementmap_vertex:Nf,emissivemap_fragment:Df,emissivemap_pars_fragment:If,colorspace_fragment:Of,colorspace_pars_fragment:Ff,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:Vf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:$f,envmap_vertex:Gf,fog_vertex:kf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:jf,gradientmap_pars_fragment:qf,lightmap_pars_fragment:Yf,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:Kf,lights_pars_begin:Jf,lights_toon_fragment:Qf,lights_toon_pars_fragment:em,lights_phong_fragment:tm,lights_phong_pars_fragment:rm,lights_physical_fragment:im,lights_physical_pars_fragment:am,lights_fragment_begin:nm,lights_fragment_maps:sm,lights_fragment_end:om,lightprobes_pars_fragment:lm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:dm,map_fragment:pm,map_pars_fragment:fm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:vm,morphinstance_vertex:Mm,morphcolor_vertex:xm,morphnormal_vertex:Sm,morphtarget_pars_vertex:ym,morphtarget_vertex:Em,normal_fragment_begin:bm,normal_fragment_maps:Tm,normal_pars_fragment:wm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Nm,opaque_fragment:Dm,packing:Im,premultiplied_alpha_fragment:Om,project_vertex:Fm,dithering_fragment:Bm,dithering_pars_fragment:zm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:km,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:jm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:Zm,specularmap_fragment:Km,specularmap_pars_fragment:Jm,tonemapping_fragment:$m,tonemapping_pars_fragment:Qm,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:rg,uv_pars_vertex:ig,uv_vertex:ag,worldpos_vertex:ng,background_vert:sg,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:ug,cube_vert:cg,cube_frag:hg,depth_vert:dg,depth_frag:pg,distance_vert:fg,distance_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:Mg,meshbasic_vert:xg,meshbasic_frag:Sg,meshlambert_vert:yg,meshlambert_frag:Eg,meshmatcap_vert:bg,meshmatcap_frag:Tg,meshnormal_vert:wg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:Ug,meshtoon_frag:Ng,points_vert:Dg,points_frag:Ig,shadow_vert:Og,shadow_frag:Fg,sprite_vert:Bg,sprite_frag:zg},el=class extends ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new ku(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gr(5,5,5),a=new jt({name:"CubemapFromEquirect",uniforms:Ki(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Dt,blending:bi});a.uniforms.tEquirect.value=t;let n=new Je(i,a),s=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Tt),new Jo(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},hc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Jo(1,10,null),this._boxMesh=new Je(new Gr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Xr||e.mapping===si?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dc(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){let i=this._boxMesh,a=this._cubeCamera;i.material=r,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jn(e,t,r){return new el(e,{minFilter:Ai,generateMipmaps:t,type:Sr,colorSpace:un,depthBuffer:r})}function ta(e,t,r){return new jt({name:e,uniforms:t,vertexShader:Ve.cube_vert,fragmentShader:r,side:Dt,blending:bi,depthTest:!1,depthWrite:!1})}function dc(e){return ta(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pc(e){return ta(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vg=256,fc=256,Hg=512,Gg=class{constructor(e){this._cubeMapGenerator=new hc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let i=t*9-1,a=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,n=Math.min(Math.max(dn(6/a),16),Vg),s=Math.min(2*n,fc),o=2/s,l=2/n,u=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);r!==null&&r.width!==n&&(r.dispose(),r=null),r===null&&(r=jn(n,!1,!1),r.texture.minFilter=Tt);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=kg());let p=this._blurMaterial.uniforms;return p.envMap.value=c.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(c.width/s),p.sourceSize.value=s,p.radius.value=n>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Xr||e.mapping===si?t[0].width||t[0].image.width:t.width/8,i=Math.min(Math.max(dn(r),fc),Hg);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jn(i,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function kg(){return ta("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var fe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},wr={basic:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Bt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Bt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Bt([fe.points,fe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Bt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Bt([fe.common,fe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Bt([fe.sprite,fe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Bt([fe.common,fe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Bt([fe.lights,fe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};wr.physical={uniforms:Bt([wr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var qn={r:0,b:0,g:0},Wg=new it,mc=new Fe;mc.set(-1,0,0,0,1,0,0,0,1);function Xg(e,t,r,i,a,n){let s=new ze(0),o=a===!0?0:1,l,u,c=null,p=0,h=null,g=new WeakMap,_=null;function v(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let f=E.mapping;(f===Xr||f===si||f===pa||f===en)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(w):E=t.get(E)}return E}function m(w){let E=w.background,f=g.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(w,f));let y=w.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==y){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new Gg(e)),f.renderTarget=_.fromTexture(E,y,f.renderTarget),f.texture!==E&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),E.addEventListener("dispose",f.onTextureDispose),f.texture=E),f.version=E.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function d(w){let E=!1,f=v(w);f===null?A(s,o):f&&f.isColor&&(A(f,1),E=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?r.buffers.color.setClear(0,0,0,1,n):y==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||E)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(w,E){let f=v(E);f&&f.isCubeTexture?(u===void 0&&(u=new Je(new Gr(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Ki(wr.backgroundCube.uniforms),vertexShader:wr.backgroundCube.vertexShader,fragmentShader:wr.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,C,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=f,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(mc),u.material.toneMapped=We.getTransfer(f.colorSpace)!==Ze,(c!==f||p!==f.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,c=f,p=f.version,h=e.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Je(new Zi(2,2),new jt({name:"BackgroundMaterial",uniforms:Ki(wr.background.uniforms),vertexShader:wr.background.vertexShader,fragmentShader:wr.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=We.getTransfer(f.colorSpace)!==Ze,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||p!==f.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,c=f,p=f.version,h=e.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,E){w.getRGB(qn,Yu(e)),r.buffers.color.setClear(qn.r,qn.g,qn.b,E,n)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return s},setClearColor:function(w,E=1){s.set(w),o=E,A(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(s,o)},render:d,addToRenderList:S,dispose:b}}function jg(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=h(null),n=a,s=!1;function o(N,L,P,D,B){let q=!1,z=p(N,D,P,L);n!==z&&(n=z,u(n.object)),q=g(N,D,P,B),q&&_(N,D,P,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,b(N,L,P,D),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function u(N){return e.bindVertexArray(N)}function c(N){return e.deleteVertexArray(N)}function p(N,L,P,D){let B=D.wireframe===!0,q=i[L.id];q===void 0&&(q={},i[L.id]=q);let z=N.isInstancedMesh===!0?N.id:0,J=q[z];J===void 0&&(J={},q[z]=J);let j=J[P.id];j===void 0&&(j={},J[P.id]=j);let Y=j[B];return Y===void 0&&(Y=h(l()),j[B]=Y),Y}function h(N){let L=[],P=[],D=[];for(let B=0;B<r;B++)L[B]=0,P[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:D,object:N,attributes:{},index:null}}function g(N,L,P,D){let B=n.attributes,q=L.attributes,z=0,J=P.getAttributes();for(let j in J)if(J[j].location>=0){let Y=B[j],me=q[j];if(me===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(me=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(me=N.instanceColor)),Y===void 0||Y.attribute!==me||me&&Y.data!==me.data)return!0;z++}return n.attributesNum!==z||n.index!==D}function _(N,L,P,D){let B={},q=L.attributes,z=0,J=P.getAttributes();for(let j in J)if(J[j].location>=0){let Y=q[j];Y===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor));let me={};me.attribute=Y,Y&&Y.data&&(me.data=Y.data),B[j]=me,z++}n.attributes=B,n.attributesNum=z,n.index=D}function v(){let N=n.newAttributes;for(let L=0,P=N.length;L<P;L++)N[L]=0}function m(N){d(N,0)}function d(N,L){let P=n.newAttributes,D=n.enabledAttributes,B=n.attributeDivisors;P[N]=1,D[N]===0&&(e.enableVertexAttribArray(N),D[N]=1),B[N]!==L&&(e.vertexAttribDivisor(N,L),B[N]=L)}function S(){let N=n.newAttributes,L=n.enabledAttributes;for(let P=0,D=L.length;P<D;P++)L[P]!==N[P]&&(e.disableVertexAttribArray(P),L[P]=0)}function A(N,L,P,D,B,q,z){z===!0?e.vertexAttribIPointer(N,L,P,B,q):e.vertexAttribPointer(N,L,P,D,B,q)}function b(N,L,P,D){v();let B=D.attributes,q=P.getAttributes(),z=L.defaultAttributeValues;for(let J in q){let j=q[J];if(j.location>=0){let Y=B[J];if(Y===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let me=Y.normalized,Ee=Y.itemSize,W=t.get(Y);if(W===void 0)continue;let Z=W.buffer,ae=W.type,oe=W.bytesPerElement,pe=ae===e.INT||ae===e.UNSIGNED_INT||Y.gpuType===Us;if(Y.isInterleavedBufferAttribute){let te=Y.data,ce=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Ae=Y.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let xe=0;xe<j.locationSize;xe++)d(j.location+xe,te.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let xe=0;xe<j.locationSize;xe++)m(j.location+xe);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let xe=0;xe<j.locationSize;xe++)A(j.location+xe,Ee/j.locationSize,ae,me,ce*oe,(Ae+Ee/j.locationSize*xe)*oe,pe)}else{if(Y.isInstancedBufferAttribute){for(let te=0;te<j.locationSize;te++)d(j.location+te,Y.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let te=0;te<j.locationSize;te++)m(j.location+te);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let te=0;te<j.locationSize;te++)A(j.location+te,Ee/j.locationSize,ae,me,Ee*oe,Ee/j.locationSize*te*oe,pe)}}else if(z!==void 0){let me=z[J];if(me!==void 0)switch(me.length){case 2:e.vertexAttrib2fv(j.location,me);break;case 3:e.vertexAttrib3fv(j.location,me);break;case 4:e.vertexAttrib4fv(j.location,me);break;default:e.vertexAttrib1fv(j.location,me)}}}}S()}function w(){C();for(let N in i){let L=i[N];for(let P in L){let D=L[P];for(let B in D){let q=D[B];for(let z in q)c(q[z].object),delete q[z];delete D[B]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let L=i[N.id];for(let P in L){let D=L[P];for(let B in D){let q=D[B];for(let z in q)c(q[z].object),delete q[z];delete D[B]}}delete i[N.id]}function f(N){for(let L in i){let P=i[L];for(let D in P){let B=P[D];if(B[N.id]===void 0)continue;let q=B[N.id];for(let z in q)c(q[z].object),delete q[z];delete B[N.id]}}}function y(N){for(let L in i){let P=i[L],D=N.isInstancedMesh===!0?N.id:0,B=P[D];if(B!==void 0){for(let q in B){let z=B[q];for(let J in z)c(z[J].object),delete z[J];delete B[q]}delete P[D],Object.keys(P).length===0&&delete i[L]}}}function C(){O(),s=!0,n!==a&&(n=a,u(n.object))}function O(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:O,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function qg(e,t,r){let i;function a(l){i=l}function n(l,u){e.drawArrays(i,l,u),r.update(u,i,1)}function s(l,u,c){c!==0&&(e.drawArraysInstanced(i,l,u,c),r.update(u,i,c))}function o(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let p=0;for(let h=0;h<c;h++)p+=u[h];r.update(p,i,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function Yg(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(f){return!(f!==yr&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let y=f===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Zt&&f!==er&&!y&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=r.precision!==void 0?r.precision:"highp",c=l(u);c!==u&&(Ue("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let p=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=r.logarithmicDepthBuffer===!0&&p===!1;r.reversedDepthBuffer===!0&&p===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),r.logarithmicDepthBuffer===!0&&p===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:w,samples:E}}function Zg(e){let t=this,r=null,i=0,a=!1,n=!1,s=new Jr,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let g=p.length!==0||h||i!==0||a;return a=h,i=p.length,g},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,h){r=c(p,h,0)},this.setState=function(p,h,g){let _=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,d=e.get(p);if(!a||_===null||_.length===0||n&&!m)n?c(null):u();else{let S=n?0:i,A=S*4,b=d.clippingState||null;l.value=b,b=c(_,h,A,g);for(let w=0;w!==A;++w)b[w]=r[w];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(p,h,g,_){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,_!==!0||m===null){let d=g+v*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,b=g;A!==v;++A,b+=4)s.copy(p[A]).applyMatrix4(S,o),s.normal.toArray(m,b),m[b+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var gc=256,Kg=3,Jg=20,_c=256,vc=16,$g=3,Qg=new k,e0=new ze,Mc=class Yh{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,r=0,i=.1,a=100,n={}){let{size:s=256,position:o=Qg}=n,l=this._renderer;this._setSize(s);let u=this._allocateTarget(),c=this._getSourceTarget(!0);r>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(e0));let m=new Jo(i,a,c);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=_,t.background=v,r>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,r)),this._applyPMREM(u),u}fromEquirectangular(t,r=null){return this._fromTexture(t,r)}fromCubemap(t,r=null){return this._fromTexture(t,r)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,r){return r>0?1-Math.sqrt(1-t/r):0}_setSize(t){this._cubeSize=Math.max(gc,dn(t))}_fromTexture(t,r){t.mapping===Xr||t.mapping===si?this._setSize(t.image.length===0?gc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=r||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,r=jn(t,!1,!1),i=Math.log2(t)-Kg;for(let a=0;a<=i;a++)r.texture.mipmaps.push({width:t>>a,height:t>>a});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(t=!1){let r=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==r||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jn(r,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t0(),this._integrationMaterial=r0());let r=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(r/vc);for(let s=0;s<=i;s++){let o=Yh.lodToRoughness(s,i);if(s>i-$g)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(r)+.5*Math.log2(6/(_c*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,r){this._blurMaterial===null&&(this._blurMaterial=i0());let i=this._blurMaterial,a=i.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,i),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,i)}};function t0(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_c}u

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
	`)}function r0(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vc}},`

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
	`)}function i0(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jg}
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
	`)}function a0(e){let t=new WeakMap,r=new WeakMap,i=null;function a(h,g=!1){return h==null?null:g?s(h):n(h)}function n(h){if(h&&h.isTexture){let g=h.mapping;if(g===pa||g===en)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let v=new el(_.height);return v.fromEquirectangularTexture(e,h),t.set(h,v),h.addEventListener("dispose",u),o(v.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,_=g===pa||g===en,v=g===Xr||g===si;if(_||v){let m=r.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Mc(e)),m=_?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,r.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return _&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new Mc(e)),m=_?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,r.set(h,m),h.addEventListener("dispose",c),m.texture):null}}}return h}function o(h,g){return g===pa?h.mapping=Xr:g===en&&(h.mapping=si),h}function l(h){let g=0,_=6;for(let v=0;v<_;v++)h[v]!==void 0&&g++;return g===_}function u(h){let g=h.target;g.removeEventListener("dispose",u);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function c(h){let g=h.target;g.removeEventListener("dispose",c);let _=r.get(g);_!==void 0&&(r.delete(g),_.dispose())}function p(){t=new WeakMap,r=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function n0(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&lr("WebGLRenderer: "+i+" extension not supported."),a}}}function s0(e,t,r,i){let a={},n=new WeakMap,s=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete a[_.id],s.unregister(_);let v=n.get(_);v&&(t.remove(v),n.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,r.memory.geometries--}function u(_,v){return a[v.id]!==void 0||(v.addEventListener("dispose",o),a[v.id]=new WeakRef(v),s.register(v,v.id,v),r.memory.geometries++),v}function c(_){let v=_.attributes;for(let m in v)t.update(v[m],e.ARRAY_BUFFER)}function p(_){let v=_.index,m=_.attributes.position,d=0;if(m===void 0)return;let S=v!==null?v.count:m.count-1,A=m.count>=65535?wu:Tu,b=new A(Math.ceil(S/3)*6,1),w=b.array;if(v!==null){let f=v.array;d=v.version;for(let y=0,C=0;y<S;y+=3){let O=f[y+0],N=f[y+1],L=f[y+2];w[C++]=O,w[C++]=N,w[C++]=N,w[C++]=L,w[C++]=L,w[C++]=O}}else{d=m.version;for(let f=0,y=0;f<S;f+=3){let C=f+0,O=f+1,N=f+2;w[y++]=C,w[y++]=O,w[y++]=O,w[y++]=N,w[y++]=N,w[y++]=C}}b.version=d;let E=n.get(_);E&&t.remove(E),n.set(_,b)}function h(_){let v=n.get(_);if(v){let m=_.index;m!==null&&v.version<m.version&&p(_)}else p(_);return n.get(_)}function g(){for(let _ in a){let v=a[_].deref();v!==void 0&&l(v)}}return{get:u,update:c,getWireframeAttribute:h,dispose:g}}function o0(e,t,r){let i;function a(p){i=p}let n,s;function o(p){n=p.type,s=p.bytesPerElement}function l(p,h){e.drawElements(i,h,n,p*s),r.update(h,i,1)}function u(p,h,g){g!==0&&(e.drawElementsInstanced(i,h,n,p*s,g),r.update(h,i,g))}function c(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,n,p,0,g);let _=0;for(let v=0;v<g;v++)_+=h[v];r.update(_,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function l0(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:Le("WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function u0(e,t,r){let i=new WeakMap,a=new ut;function n(s,o,l){let u=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,h=i.get(o);if(h===void 0||h.count!==p){let g=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",g)};h!==void 0&&h.texture.dispose();let _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],b=0;_===!0&&(b=1),v===!0&&(b=2),m===!0&&(b=3);let w=o.attributes.position.count*b,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let f=new Float32Array(w*E*4*p),y=new pu(f,w,E,p);y.type=er,y.needsUpdate=!0;let C=b*4;for(let O=0;O<p;O++){let N=d[O],L=S[O],P=A[O],D=w*E*4*O;for(let B=0;B<N.count;B++){let q=B*C;_===!0&&(a.fromBufferAttribute(N,B),f[D+q+0]=a.x,f[D+q+1]=a.y,f[D+q+2]=a.z,f[D+q+3]=0),v===!0&&(a.fromBufferAttribute(L,B),f[D+q+4]=a.x,f[D+q+5]=a.y,f[D+q+6]=a.z,f[D+q+7]=0),m===!0&&(a.fromBufferAttribute(P,B),f[D+q+8]=a.x,f[D+q+9]=a.y,f[D+q+10]=a.z,f[D+q+11]=P.itemSize===4?a.w:1)}}h={count:p,texture:y,size:new Ie(w,E)},i.set(o,h),o.addEventListener("dispose",g)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:n}}function c0(e,t,r,i,a){let n=new WeakMap;function s(u){let c=a.render.frame,p=u.geometry,h=t.get(u,p);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),n.get(u)!==c&&(r.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&r.update(u.instanceColor,e.ARRAY_BUFFER),n.set(u,c))),u.isSkinnedMesh){let g=u.skeleton;n.get(g)!==c&&(g.update(),n.set(g,c))}return h}function o(){n=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),r.remove(c.instanceMatrix),c.instanceColor!==null&&r.remove(c.instanceColor)}return{update:s,dispose:o}}var h0={[Fl]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[Hl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[Vl]:"CUSTOM_TONE_MAPPING"};function d0(e,t,r,i,a,n){let s=new ur(t,r,{type:e,depthBuffer:a,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Ot;c.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let p=new Ap({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Je(c,p),g=new oc(-1,1,1,-1,0,1),_=null,v=null,m=!1,d,S=null,A=[],b=!1,w=performance.now();this.setSize=function(E,f){s.setSize(E,f),o!==null&&o.setSize(E,f),l!==null&&l.setSize(E,f);for(let y=0;y<A.length;y++){let C=A[y];C.setSize&&C.setSize(E,f)}},this.setEffects=function(E){A=E,b=A.length>0&&A[0].isRenderPass===!0;let f=s.width,y=s.height;A.length>0&&o===null&&(o=new ur(f,y,{type:Sr,depthBuffer:!1,stencilBuffer:!1}),l=new ur(f,y,{type:Sr,depthBuffer:!1,stencilBuffer:!1}));let C=a===!0&&A.some(O=>O.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&u===null&&(u=new Yi(f,y),n===!0&&(u.format=Dr,u.type=Ri)),s.dispose(),s.depthTexture=C?u:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let O=0;O<A.length;O++){let N=A[O];N.setSize&&N.setSize(f,y),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(u)}},this.begin=function(E,f){if(m||E.toneMapping===Lr&&A.length===0)return!1;if(S=f,f!==null){let y=f.width,C=f.height;(s.width!==y||s.height!==C)&&this.setSize(y,C)}return b===!1&&E.setRenderTarget(s),d=E.toneMapping,E.toneMapping=Lr,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=d,m=!0;let f=performance.now(),y=(f-w)/1e3;w=f;let C=s,O=o;for(let N=0;N<A.length;N++){let L=A[N];L.enabled!==!1&&(L.render(E,O,C,y),L.needsSwap!==!1&&(C=O,O=O===o?l:o))}if(_!==E.outputColorSpace||v!==E.toneMapping){_=E.outputColorSpace,v=E.toneMapping,p.defines={},We.getTransfer(_)===Ze&&(p.defines.SRGB_TRANSFER="");let N=h0[v];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(S),E.render(h,g),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),p.dispose()}}var xc=new Xt,Sc=new Yi(1,1),yc=new Wu(1),Ec=new pu,bc=new Qd,Tc=new ku,wc=[],Ac=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Pc=new Float32Array(4);function ra(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=wc[a];if(n===void 0&&(n=new Float32Array(a),wc[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function St(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function yt(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Yn(e,t){let r=Ac[t];r===void 0&&(r=new Int32Array(t),Ac[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function p0(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function f0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(St(r,t))return;e.uniform2fv(this.addr,t),yt(r,t)}}function m0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(St(r,t))return;e.uniform3fv(this.addr,t),yt(r,t)}}function g0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(St(r,t))return;e.uniform4fv(this.addr,t),yt(r,t)}}function _0(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(St(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),yt(r,t)}else{if(St(r,i))return;Pc.set(i),e.uniformMatrix2fv(this.addr,!1,Pc),yt(r,i)}}function v0(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(St(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),yt(r,t)}else{if(St(r,i))return;Cc.set(i),e.uniformMatrix3fv(this.addr,!1,Cc),yt(r,i)}}function M0(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(St(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),yt(r,t)}else{if(St(r,i))return;Rc.set(i),e.uniformMatrix4fv(this.addr,!1,Rc),yt(r,i)}}function x0(e,t){let r=this.cache;t=Number(t),r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function S0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(St(r,t))return;e.uniform2iv(this.addr,t),yt(r,t)}}function y0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(St(r,t))return;e.uniform3iv(this.addr,t),yt(r,t)}}function E0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(St(r,t))return;e.uniform4iv(this.addr,t),yt(r,t)}}function b0(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function T0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(St(r,t))return;e.uniform2uiv(this.addr,t),yt(r,t)}}function w0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(St(r,t))return;e.uniform3uiv(this.addr,t),yt(r,t)}}function A0(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(St(r,t))return;e.uniform4uiv(this.addr,t),yt(r,t)}}function Zn(e){return e.version===0&&(e.compareFunction=iu,e.needsUpdate=!0),e}function R0(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Zn(Sc):n=xc,r.setTexture2D(t||n,a)}function C0(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||bc,a)}function P0(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Zn(yc):n=Tc,r.setTextureCube(t||n,a)}function L0(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||Ec,a)}function U0(e){switch(e){case 5126:return p0;case 35664:return f0;case 35665:return m0;case 35666:return g0;case 35674:return _0;case 35675:return v0;case 35676:return M0;case 5124:case 35670:return x0;case 35667:case 35671:return S0;case 35668:case 35672:return y0;case 35669:case 35673:return E0;case 5125:return b0;case 36294:return T0;case 36295:return w0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return L0}}function N0(e,t){e.uniform1fv(this.addr,t)}function D0(e,t){let r=ra(t,this.size,2);e.uniform2fv(this.addr,r)}function I0(e,t){let r=ra(t,this.size,3);e.uniform3fv(this.addr,r)}function O0(e,t){let r=ra(t,this.size,4);e.uniform4fv(this.addr,r)}function F0(e,t){let r=ra(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function B0(e,t){let r=ra(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function z0(e,t){let r=ra(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function V0(e,t){e.uniform1iv(this.addr,t)}function H0(e,t){e.uniform2iv(this.addr,t)}function G0(e,t){e.uniform3iv(this.addr,t)}function k0(e,t){e.uniform4iv(this.addr,t)}function W0(e,t){e.uniform1uiv(this.addr,t)}function X0(e,t){e.uniform2uiv(this.addr,t)}function j0(e,t){e.uniform3uiv(this.addr,t)}function q0(e,t){e.uniform4uiv(this.addr,t)}function Y0(e,t,r){let i=this.cache,a=t.length,n=Yn(r,a);St(i,n)||(e.uniform1iv(this.addr,n),yt(i,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Zn(Sc):s=xc;for(let o=0;o!==a;++o)r.setTexture2D(t[o]||s,n[o])}function Z0(e,t,r){let i=this.cache,a=t.length,n=Yn(r,a);St(i,n)||(e.uniform1iv(this.addr,n),yt(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||bc,n[s])}function K0(e,t,r){let i=this.cache,a=t.length,n=Yn(r,a);St(i,n)||(e.uniform1iv(this.addr,n),yt(i,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Zn(yc):s=Tc;for(let o=0;o!==a;++o)r.setTextureCube(t[o]||s,n[o])}function J0(e,t,r){let i=this.cache,a=t.length,n=Yn(r,a);St(i,n)||(e.uniform1iv(this.addr,n),yt(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||Ec,n[s])}function $0(e){switch(e){case 5126:return N0;case 35664:return D0;case 35665:return I0;case 35666:return O0;case 35674:return F0;case 35675:return B0;case 35676:return z0;case 5124:case 35670:return V0;case 35667:case 35671:return H0;case 35668:case 35672:return G0;case 35669:case 35673:return k0;case 5125:return W0;case 36294:return X0;case 36295:return j0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}var Q0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=U0(t.type)}},e_=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$0(t.type)}},t_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Lc(e,t){e.seq.push(t),e.map[t.id]=t}function r_(e,t,r){let i=e.name,a=i.length;for(tl.lastIndex=0;;){let n=tl.exec(i),s=tl.lastIndex,o=n[1],l=n[2]==="]",u=n[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===a){Lc(r,u===void 0?new Q0(o,e,t):new e_(o,e,t));break}else{let c=r.map[o];c===void 0&&(c=new t_(o),Lc(r,c)),r=c}}}var Kn=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);r_(s,o,this)}let i=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(n):a.push(n);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function Uc(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var i_=37297,a_=0;function n_(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var Nc=new Fe;function s_(e){We._getMatrix(Nc,We.workingColorSpace,e);let t=`mat3( ${Nc.elements.map(r=>r.toFixed(4))} )`;switch(We.getTransfer(e)){case cn:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Dc(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+n_(e.getShaderSource(t),s)}else return a}function o_(e,t){let r=s_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[Fl]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[Cs]:"ACESFilmic",[Hl]:"AgX",[Gl]:"Neutral",[Vl]:"Custom"};function u_(e,t){let r=l_[t];return r===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Jn=new k;function c_(){We.getLuminanceCoefficients(Jn);let e=Jn.x.toFixed(4),t=Jn.y.toFixed(4),r=Jn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function d_(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function p_(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function Da(e){return e!==""}function Ic(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Oc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(e){return e.replace(f_,m_)}function m_(e,t){let r=Ve[t];if(r===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rl(r)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(e){return e.replace(g_,__)}function __(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Bc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var v_={[Qa]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function M_(e){return v_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x_={[si]:"ENVMAP_MODE_REFRACTION"};function S_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y_={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function E_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":y_[e.combine]||"ENVMAP_BLENDING_NONE"}function b_(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=M_(r),u=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=S_(r),p=E_(r),h=h_(r),g=d_(n),_=a.createProgram(),v,m,d=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(v=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g].filter(Da).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(v=[Bc(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[Bc(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+u:"",r.envMap?"#define "+c:"",r.envMap?"#define "+p:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Lr?"#define TONE_MAPPING":"",r.toneMapping!==Lr?Ve.tonemapping_pars_fragment:"",r.toneMapping!==Lr?u_("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,o_("linearToOutputTexel",r.outputColorSpace),c_(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Da).join(`
`)),s=rl(s),s=Ic(s,r),s=Oc(s,r),o=rl(o),o=Ic(o,r),o=Oc(o,r),s=Fc(s),o=Fc(o),r.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",r.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=d+v+s,A=d+m+o,b=Uc(a,a.VERTEX_SHADER,S),w=Uc(a,a.FRAGMENT_SHADER,A);a.attachShader(_,b),a.attachShader(_,w),r.index0AttributeName!==void 0?a.bindAttribLocation(_,0,r.index0AttributeName):r.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function E(O){if(e.debug.checkShaderErrors){let N=a.getProgramInfoLog(_)||"",L=a.getShaderInfoLog(b)||"",P=a.getShaderInfoLog(w)||"",D=N.trim(),B=L.trim(),q=P.trim(),z=!0,J=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,b,w);else{let j=Dc(a,b,"vertex"),Y=Dc(a,w,"fragment");Le("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+D+`
`+j+`
`+Y)}else D!==""?Ue("WebGLProgram: Program Info Log:",D):(B===""||q==="")&&(J=!1);J&&(O.diagnostics={runnable:z,programLog:D,vertexShader:{log:B,prefix:v},fragmentShader:{log:q,prefix:m}})}a.deleteShader(b),a.deleteShader(w),f=new Kn(a,_),y=p_(a,_)}let f;this.getUniforms=function(){return f===void 0&&E(this),f};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let C=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(_,i_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}var T_=0,w_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new A_(e),t.set(e,r)),r}},A_=class{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}};function R_(e){return e===oi||e===sn||e===on}function C_(e,t,r,i,a,n){let s=new gu,o=new w_,l=new Set,u=[],c=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}function _(f,y,C,O,N,L){let P=O.fog,D=N.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?O.environment:null,q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=t.get(f.envMap||B,q),J=h[f.type],j=i.precision;f.precision!==null&&(j=i.getMaxPrecision(f.precision),j!==f.precision&&Ue("WebGLProgram.getParameters:",f.precision,"not supported, using",j,"instead."));let Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,me=Y!==void 0?Y.length:0,Ee=0;D.morphAttributes.position!==void 0&&(Ee=1),D.morphAttributes.normal!==void 0&&(Ee=2),D.morphAttributes.color!==void 0&&(Ee=3);let W,Z,ae,oe;if(J){let Me=wr[J];W=Me.vertexShader,Z=Me.fragmentShader}else{W=f.vertexShader,Z=f.fragmentShader;let Me=o.getVertexShaderStage(f),Xe=o.getFragmentShaderStage(f);o.update(f,Me,Xe),ae=Me.id,oe=Xe.id}let pe=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ce=N.isInstancedMesh===!0,Ae=N.isBatchedMesh===!0,xe=!!f.map,lt=!!f.matcap,sr=!!z,wt=sr&&z.isPMREMTexture===!0,Mt=!!f.aoMap,At=!!f.lightMap,gr=!!f.bumpMap&&f.wireframe===!1,gt=!!f.normalMap,Rt=!!f.displacementMap,Qt=!!f.emissiveMap,kt=!!f.metalnessMap,_r=!!f.roughnessMap,F=f.anisotropy>0,vr=f.clearcoat>0,$e=f.diffuseRoughness>0,Et=f.dispersion>0,le=f.retroreflectivity>0,nt=f.iridescence>0,Ne=f.sheen>0,Oe=f.transmission>0,Lt=F&&!!f.anisotropyMap,T=vr&&!!f.clearcoatMap,M=vr&&!!f.clearcoatNormalMap,H=vr&&!!f.clearcoatRoughnessMap,ee=$e&&!!f.diffuseRoughnessMap,K=nt&&!!f.iridescenceMap,he=nt&&!!f.iridescenceThicknessMap,ue=Ne&&!!f.sheenColorMap,I=Ne&&!!f.sheenRoughnessMap,re=!!f.specularMap,ve=!!f.specularColorMap,we=!!f.specularIntensityMap,R=Oe&&!!f.transmissionMap,ie=Oe&&!!f.thicknessMap,$=!!f.gradientMap,se=!!f.alphaMap,Se=f.alphaTest>0,_e=!!f.alphaHash,Q=!!f.extensions,Ce=Lr;f.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Ce=e.toneMapping);let ke=wt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Pe={shaderID:J,shaderType:f.type,shaderName:f.name,vertexShader:W,fragmentShader:Z,defines:f.defines,customVertexShaderID:ae,customFragmentShaderID:oe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:j,batching:Ae,batchingColor:Ae&&N._colorsTexture!==null,instancing:ce,instancingColor:ce&&N.instanceColor!==null,instancingMorph:ce&&N.morphTexture!==null,outputColorSpace:pe===null?e.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:xe,matcap:lt,envMap:sr,envMapMode:sr&&z.mapping,envMapPMREM:wt,envMapMaxLod:wt?ke.length-1:null,envMapSize:wt?ke[0].width:null,aoMap:Mt,lightMap:At,bumpMap:gr,normalMap:gt,displacementMap:Rt,emissiveMap:Qt,normalMapObjectSpace:gt&&f.normalMapType===xd,normalMapTangentSpace:gt&&f.normalMapType===vo,packedNormalMap:gt&&f.normalMapType===vo&&R_(f.normalMap.format),metalnessMap:kt,roughnessMap:_r,anisotropy:F,anisotropyMap:Lt,clearcoat:vr,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:$e,diffuseRoughnessMap:ee,dispersion:Et,retroreflection:le,iridescence:nt,iridescenceMap:K,iridescenceThicknessMap:he,sheen:Ne,sheenColorMap:ue,sheenRoughnessMap:I,specularMap:re,specularColorMap:ve,specularIntensityMap:we,transmission:Oe,transmissionMap:R,thicknessMap:ie,gradientMap:$,opaque:f.transparent===!1&&f.blending===ha&&f.alphaToCoverage===!1,alphaMap:se,alphaTest:Se,alphaHash:_e,combine:f.combine,mapUv:xe&&g(f.map.channel),aoMapUv:Mt&&g(f.aoMap.channel),lightMapUv:At&&g(f.lightMap.channel),bumpMapUv:gr&&g(f.bumpMap.channel),normalMapUv:gt&&g(f.normalMap.channel),displacementMapUv:Rt&&g(f.displacementMap.channel),emissiveMapUv:Qt&&g(f.emissiveMap.channel),metalnessMapUv:kt&&g(f.metalnessMap.channel),roughnessMapUv:_r&&g(f.roughnessMap.channel),anisotropyMapUv:Lt&&g(f.anisotropyMap.channel),clearcoatMapUv:T&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:I&&g(f.sheenRoughnessMap.channel),specularMapUv:re&&g(f.specularMap.channel),specularColorMapUv:ve&&g(f.specularColorMap.channel),specularIntensityMapUv:we&&g(f.specularIntensityMap.channel),transmissionMapUv:R&&g(f.transmissionMap.channel),thicknessMapUv:ie&&g(f.thicknessMap.channel),alphaMapUv:se&&g(f.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||F),vertexNormals:!!D.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(xe||se),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:te,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ee,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Me=>Me.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ce,decodeVideoTexture:xe&&f.map.isVideoTexture===!0&&We.getTransfer(f.map.colorSpace)===Ze,decodeVideoTextureEmissive:Qt&&f.emissiveMap.isVideoTexture===!0&&We.getTransfer(f.emissiveMap.colorSpace)===Ze,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===ot,flipSided:f.side===Dt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Q&&f.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&f.extensions.multiDraw===!0||Ae)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function v(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)y.push(C),y.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(m(y,f),d(y,f)),y.push(f.customProgramCacheKey),y.join()}function m(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function d(f,y){s.disableAll(),y.instancing&&s.enable(0),y.instancingColor&&s.enable(1),y.instancingMorph&&s.enable(2),y.matcap&&s.enable(3),y.envMap&&s.enable(4),y.normalMapObjectSpace&&s.enable(5),y.normalMapTangentSpace&&s.enable(6),y.clearcoat&&s.enable(7),y.iridescence&&s.enable(8),y.alphaTest&&s.enable(9),y.vertexColors&&s.enable(10),y.vertexAlphas&&s.enable(11),y.vertexUv1s&&s.enable(12),y.vertexUv2s&&s.enable(13),y.vertexUv3s&&s.enable(14),y.vertexTangents&&s.enable(15),y.anisotropy&&s.enable(16),y.alphaHash&&s.enable(17),y.batching&&s.enable(18),y.dispersion&&s.enable(19),y.retroreflection&&s.enable(24),y.diffuseRoughness&&s.enable(25),y.batchingColor&&s.enable(20),y.gradientMap&&s.enable(21),y.packedNormalMap&&s.enable(22),y.vertexNormals&&s.enable(23),f.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),y.numLightProbeGrids>0&&s.enable(22),y.hasPositionAttribute&&s.enable(23),f.push(s.mask)}function S(f){let y=h[f.type],C;if(y){let O=wr[y];C=bp.clone(O.uniforms)}else C=f.uniforms;return C}function A(f,y){let C=c.get(y);return C!==void 0?++C.usedTimes:(C=new b_(e,y,f,a),u.push(C),c.set(y,C)),C}function b(f){if(--f.usedTimes===0){let y=u.indexOf(f);u[y]=u[u.length-1],u.pop(),c.delete(f.cacheKey),f.destroy()}}function w(f){o.remove(f)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:E}}function P_(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function L_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function zc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Vc(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,_,v,m,d){let S=e[t];return S===void 0?(S={id:h.id,object:h,geometry:g,material:_,materialVariant:s(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:d},e[t]=S):(S.id=h.id,S.object=h,S.geometry=g,S.material=_,S.materialVariant=s(h),S.groupOrder=v,S.renderOrder=h.renderOrder,S.z=m,S.group=d),t++,S}function l(h,g,_,v,m,d,S){S.reversedDepth===!0&&(m=-m);let A=o(h,g,_,v,m,d);_.transmission>0?i.push(A):_.transparent===!0?a.push(A):r.push(A)}function u(h,g,_,v,m,d){let S=o(h,g,_,v,m,d);_.transmission>0?i.unshift(S):_.transparent===!0?a.unshift(S):r.unshift(S)}function c(h,g){r.length>1&&r.sort(h||L_),i.length>1&&i.sort(g||zc),a.length>1&&a.sort(g||zc)}function p(){for(let h=t,g=e.length;h<g;h++){let _=e[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:l,unshift:u,finish:p,sort:c}}function U_(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new Vc,e.set(i,[s])):a>=n.length?(s=new Vc,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function N_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new k,color:new ze};break;case"SpotLight":r={position:new k,direction:new k,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new k,color:new ze,distance:0,decay:0};break;case"HemisphereLight":r={direction:new k,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":r={color:new ze,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=r,r}}}function D_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var I_=0;function O_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function F_(e){let t=new N_,r=D_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new k,n=new it,s=new it;function o(u){let c=0,p=0,h=0,g=0,_=0,v=0,m=0,d=0,S=0,A=0,b=0,w=0,E=0,f=0,y=0,C=0;u.sort(O_);for(let N=0,L=u.length;N<L;N++){let P=u[N],D=P.color,B=P.intensity,q=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===oi?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=D.r*B,p+=D.g*B,h+=D.b*B;else if(P.isSunLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,Y=r.get(P);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[_]=Y,i.sunShadowMap[_]=z;let me=j.getViewportCount();for(let Ee=0;Ee<me;Ee++)i.sunShadowMatrix[v+Ee]=j.getMatrix(Ee),i.sunShadowCascade[v+Ee]=j._cascadeData[Ee];v+=me,_++}i.sun[g]=J,g++}else if(P.isDirectionalLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,Y=r.get(P);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=J,m++}else if(P.isSpotLight){let J=t.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(D).multiplyScalar(B),J.distance=q,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,i.spot[S]=J;let j=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,j.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[S]=j.matrix,P.castShadow){let Y=r.get(P);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.spotShadow[S]=Y,i.spotShadowMap[S]=z,f++}S++}else if(P.isRectAreaLight){let J=t.get(P);J.color.copy(D).multiplyScalar(B),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=J,A++}else if(P.isPointLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let j=P.shadow,Y=r.get(P);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,i.pointShadow[d]=Y,i.pointShadowMap[d]=z,i.pointShadowMatrix[d]=P.shadow.matrix,E++}i.point[d]=J,d++}else if(P.isHemisphereLight){let J=t.get(P);J.skyColor.copy(P.color).multiplyScalar(B),J.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[b]=J,b++}}A>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=p,i.ambient[2]=h;let O=i.hash;(O.sunLength!==g||O.directionalLength!==m||O.pointLength!==d||O.spotLength!==S||O.rectAreaLength!==A||O.hemiLength!==b||O.numSunShadows!==_||O.numDirectionalShadows!==w||O.numPointShadows!==E||O.numSpotShadows!==f||O.numSpotMaps!==y)&&(i.sun.length=g,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=d,i.hemi.length=b,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,O.sunLength=g,O.directionalLength=m,O.pointLength=d,O.spotLength=S,O.rectAreaLength=A,O.hemiLength=b,O.numSunShadows=_,O.numDirectionalShadows=w,O.numPointShadows=E,O.numSpotShadows=f,O.numSpotMaps=y,i.version=I_++)}function l(u,c){let p=0,h=0,g=0,_=0,v=0,m=0,d=c.matrixWorldInverse;for(let S=0,A=u.length;S<A;S++){let b=u[S];if(b.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(d),p++}else if(b.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(d),h++}else if(b.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(d),_++}else if(b.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(d),s.identity(),n.copy(b.matrixWorld),n.premultiply(d),s.extractRotation(n),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),v++}else if(b.isPointLight){let w=i.point[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(d),g++}else if(b.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function Hc(e){let t=new F_(e),r=[],i=[],a=[];function n(p){c.camera=p,r.length=0,i.length=0,a.length=0}function s(p){p.isLightProbeGrid?a.push(p):r.push(p)}function o(p){i.push(p)}function l(){t.setup(r),a.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function u(p){t.setupView(r,p)}let c={lightsArray:r,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o}}function B_(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Hc(e),t.set(a,[o])):n>=s.length?(o=new Hc(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,H_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],G_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Gc=new it,Ia=new k,il=new k;function k_(e,t,r){let i=new Pa,a=new Ie,n=new Ie,s=new ut,o=new Cp,l=new Pp,u={},c=r.maxTextureSize,p={[ni]:Dt,[Dt]:ni,[ot]:ot},h=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:z_,fragmentShader:V_}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new Ot;_.setAttribute("position",new Vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let d=this.type;this.render=function(E,f,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Jh&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let C=e.getRenderTarget(),O=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),L=e.state;L.setBlending(bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=d!==this.type;P&&f.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=E.length;D<B;D++){let q=E[D],z=q.shadow;if(z===void 0){Ue("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);let J=z.getFrameExtents();a.multiply(J),n.copy(z.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/J.x),a.x=n.x*J.x,z.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/J.y),a.y=n.y*J.y,z.mapSize.y=n.y));let j=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=j,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ca){if(q.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ur(a.x,a.y,{format:oi,type:Sr,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Yi(a.x,a.y,er),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Nr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ht,z.map.depthTexture.magFilter=ht}else q.isPointLight?(z.map=new el(a.x),z.map.depthTexture=new Wu(a.x,xr)):(z.map=new ur(a.x,a.y),z.map.depthTexture=new Yi(a.x,a.y,xr)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Nr,this.type===Qa?(z.map.depthTexture.compareFunction=j?ru:tu,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ht,z.map.depthTexture.magFilter=ht);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==a.x||z.map.height!==a.y)&&z.map.setSize(a.x,a.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,y);let me=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Ee=0;Ee<Y;Ee++){let W=z.getCamera(Ee);if(q.isPointLight){let Z=z.camera,ae=z.matrix,oe=q.distance||Z.far;oe!==Z.far&&(Z.far=oe,Z.updateProjectionMatrix()),Ia.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Ia),il.copy(Z.position),il.add(H_[Ee]),Z.up.copy(G_[Ee]),Z.lookAt(il),Z.updateMatrixWorld(),ae.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Gc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Gc,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Ee),e.clear();else{Ee===0&&(e.setRenderTarget(z.map),e.clear());let Z=z.getViewport(Ee);s.set(n.x*Z.x,n.y*Z.y,n.x*Z.z,n.y*Z.w),L.viewport(s)}i=z.getFrustum(Ee),b(f,y,W,q,me,this.type)}z.isPointLightShadow!==!0&&this.type===ca&&S(z,y),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,e.setRenderTarget(C,O,N)};function S(E,f){let y=t.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new ur(a.x,a.y,{format:oi,type:Sr}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(f,null,y,h,v,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(f,null,y,g,v,null)}function A(E,f,y,C){let O=null,N=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)O=N;else if(O=y.isPointLight===!0?l:o,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let L=O.uuid,P=f.uuid,D=u[L];D===void 0&&(D={},u[L]=D);let B=D[P];B===void 0&&(B=O.clone(),D[P]=B,f.addEventListener("dispose",w)),O=B}if(O.visible=f.visible,O.wireframe=f.wireframe,C===ca?O.side=f.shadowSide!==null?f.shadowSide:f.side:O.side=f.shadowSide!==null?f.shadowSide:p[f.side],O.alphaMap=f.alphaMap,O.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,O.map=f.map,O.clipShadows=f.clipShadows,O.clippingPlanes=f.clippingPlanes,O.clipIntersection=f.clipIntersection,O.displacementMap=f.displacementMap,O.displacementScale=f.displacementScale,O.displacementBias=f.displacementBias,O.wireframeLinewidth=f.wireframeLinewidth,O.linewidth=f.linewidth,y.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let L=e.properties.get(O);L.light=y}return O}function b(E,f,y,C,O,N){if(E.visible===!1)return;if(E.layers.test(O)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===ca)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let P=t.update(E),D=E.material;if(Array.isArray(D)){let B=P.groups;for(let q=0,z=B.length;q<z;q++){let J=B[q],j=D[J.materialIndex];if(j&&j.visible){let Y=A(E,j,C,N);E.onBeforeShadow(e,E,f,y,P,Y,J),e.renderBufferDirect(y,null,P,Y,E,J),E.onAfterShadow(e,E,f,y,P,Y,J)}}}else if(D.visible){let B=A(E,D,C,N);E.onBeforeShadow(e,E,f,y,P,B,null),e.renderBufferDirect(y,null,P,B,E,null),E.onAfterShadow(e,E,f,y,P,B,null)}}let L=E.children;for(let P=0,D=L.length;P<D;P++)b(L[P],f,y,C,O,N)}function w(E){E.target.removeEventListener("dispose",w);for(let f in u){let y=u[f],C=E.target.uuid;C in y&&(y[C].dispose(),delete y[C])}}}function W_(e,t){function r(){let R=!1,ie=new ut,$=null,se=new ut(0,0,0,0);return{setMask:function(Se){$!==Se&&!R&&(e.colorMask(Se,Se,Se,Se),$=Se)},setLocked:function(Se){R=Se},setClear:function(Se,_e,Q,Ce,ke){ke===!0&&(Se*=Ce,_e*=Ce,Q*=Ce),ie.set(Se,_e,Q,Ce),se.equals(ie)===!1&&(e.clearColor(Se,_e,Q,Ce),se.copy(ie))},reset:function(){R=!1,$=null,se.set(-1,0,0,0)}}}function i(){let R=!1,ie=!1,$=null,se=null,Se=null;return{setReversed:function(_e){if(ie!==_e){let Q=t.get("EXT_clip_control");_e?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),ie=_e;let Ce=Se;Se=null,this.setClear(Ce)}},getReversed:function(){return ie},setTest:function(_e){_e?te(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(_e){$!==_e&&!R&&(e.depthMask(_e),$=_e)},setFunc:function(_e){if(ie&&(_e=Ud[_e]),se!==_e){switch(_e){case ys:e.depthFunc(e.NEVER);break;case Es:e.depthFunc(e.ALWAYS);break;case bs:e.depthFunc(e.LESS);break;case da:e.depthFunc(e.LEQUAL);break;case Ts:e.depthFunc(e.EQUAL);break;case ws:e.depthFunc(e.GEQUAL);break;case As:e.depthFunc(e.GREATER);break;case Rs:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}se=_e}},setLocked:function(_e){R=_e},setClear:function(_e){Se!==_e&&(Se=_e,ie&&(_e=1-_e),e.clearDepth(_e))},reset:function(){R=!1,$=null,se=null,Se=null,ie=!1}}}function a(){let R=!1,ie=null,$=null,se=null,Se=null,_e=null,Q=null,Ce=null,ke=null;return{setTest:function(Pe){R||(Pe?te(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(Pe){ie!==Pe&&!R&&(e.stencilMask(Pe),ie=Pe)},setFunc:function(Pe,Me,Xe){($!==Pe||se!==Me||Se!==Xe)&&(e.stencilFunc(Pe,Me,Xe),$=Pe,se=Me,Se=Xe)},setOp:function(Pe,Me,Xe){(_e!==Pe||Q!==Me||Ce!==Xe)&&(e.stencilOp(Pe,Me,Xe),_e=Pe,Q=Me,Ce=Xe)},setLocked:function(Pe){R=Pe},setClear:function(Pe){ke!==Pe&&(e.clearStencil(Pe),ke=Pe)},reset:function(){R=!1,ie=null,$=null,se=null,Se=null,_e=null,Q=null,Ce=null,ke=null}}}let n=new r,s=new i,o=new a,l={},u=new WeakMap,c={},p={},h={},g=new WeakMap,_=[],v=null,m=!1,d=null,S=null,A=null,b=null,w=null,E=null,f=null,y=new ze(0,0,0),C=0,O=!1,N=null,L=null,P=null,D=null,B=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=J>=1):j.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=J>=2);let Y=null,me={},Ee=e.getParameter(e.SCISSOR_BOX),W=e.getParameter(e.VIEWPORT),Z=new ut().fromArray(Ee),ae=new ut().fromArray(W);function oe(R,ie,$,se){let Se=new Uint8Array(4),_e=e.createTexture();e.bindTexture(R,_e),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Q=0;Q<$;Q++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(ie,0,e.RGBA,1,1,se,0,e.RGBA,e.UNSIGNED_BYTE,Se):e.texImage2D(ie+Q,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return _e}let pe={};pe[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),pe[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pe[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),te(e.DEPTH_TEST),s.setFunc(da),gt(!1),Rt(Ll),te(e.CULL_FACE),At(bi);function te(R){c[R]!==!0&&(e.enable(R),c[R]=!0)}function ce(R){c[R]!==!1&&(e.disable(R),c[R]=!1)}function Ae(R,ie){return R===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===ie&&h[e.READ_FRAMEBUFFER]===ie?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ie),h[e.DRAW_FRAMEBUFFER]=ie,h[e.READ_FRAMEBUFFER]=ie,!0):h[R]===ie?!1:(e.bindFramebuffer(R,ie),h[R]=ie,!0)}function xe(R){return R===e.FRAMEBUFFER&&(R=e.DRAW_FRAMEBUFFER),h[R]||null}function lt(R,ie){let $=_,se=!1;if(R){$=g.get(ie),$===void 0&&($=[],g.set(ie,$));let Se=R.textures;if($.length!==Se.length||$[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,Q=Se.length;_e<Q;_e++)$[_e]=e.COLOR_ATTACHMENT0+_e;$.length=Se.length,se=!0}}else $[0]!==e.BACK&&($[0]=e.BACK,se=!0);se&&e.drawBuffers($)}function sr(R){return v!==R?(e.useProgram(R),v=R,!0):!1}let wt={[Ti]:e.FUNC_ADD,[Qh]:e.FUNC_SUBTRACT,[ed]:e.FUNC_REVERSE_SUBTRACT};wt[td]=e.MIN,wt[rd]=e.MAX;let Mt={[id]:e.ZERO,[ad]:e.ONE,[nd]:e.SRC_COLOR,[Dl]:e.SRC_ALPHA,[hd]:e.SRC_ALPHA_SATURATE,[ud]:e.DST_COLOR,[od]:e.DST_ALPHA,[sd]:e.ONE_MINUS_SRC_COLOR,[Il]:e.ONE_MINUS_SRC_ALPHA,[cd]:e.ONE_MINUS_DST_COLOR,[ld]:e.ONE_MINUS_DST_ALPHA,[dd]:e.CONSTANT_COLOR,[pd]:e.ONE_MINUS_CONSTANT_COLOR,[fd]:e.CONSTANT_ALPHA,[md]:e.ONE_MINUS_CONSTANT_ALPHA};function At(R,ie,$,se,Se,_e,Q,Ce,ke,Pe){if(R===bi){m===!0&&(ce(e.BLEND),m=!1);return}if(m===!1&&(te(e.BLEND),m=!0),R!==$h){if(R!==d||Pe!==O){if((S!==Ti||w!==Ti)&&(e.blendEquation(e.FUNC_ADD),S=Ti,w=Ti),Pe)switch(R){case ha:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yt:e.blendFunc(e.ONE,e.ONE);break;case Ul:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Nl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Le("WebGLState: Invalid blending: ",R);break}else switch(R){case ha:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ul:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",R);break}A=null,b=null,E=null,f=null,y.set(0,0,0),C=0,d=R,O=Pe}return}Se=Se||ie,_e=_e||$,Q=Q||se,(ie!==S||Se!==w)&&(e.blendEquationSeparate(wt[ie],wt[Se]),S=ie,w=Se),($!==A||se!==b||_e!==E||Q!==f)&&(e.blendFuncSeparate(Mt[$],Mt[se],Mt[_e],Mt[Q]),A=$,b=se,E=_e,f=Q),(Ce.equals(y)===!1||ke!==C)&&(e.blendColor(Ce.r,Ce.g,Ce.b,ke),y.copy(Ce),C=ke),d=R,O=!1}function gr(R,ie){R.side===ot?ce(e.CULL_FACE):te(e.CULL_FACE);let $=R.side===Dt;ie&&($=!$),gt($),R.blending===ha&&R.transparent===!1?At(bi):At(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),s.setFunc(R.depthFunc),s.setTest(R.depthTest),s.setMask(R.depthWrite),n.setMask(R.colorWrite);let se=R.stencilWrite;o.setTest(se),se&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),kt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function gt(R){N!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),N=R)}function Rt(R){R!==Zh?(te(e.CULL_FACE),R!==L&&(R===Ll?e.cullFace(e.BACK):R===Kh?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ce(e.CULL_FACE),L=R}function Qt(R){R!==P&&(z&&e.lineWidth(R),P=R)}function kt(R,ie,$){R?(te(e.POLYGON_OFFSET_FILL),(D!==ie||B!==$)&&(D=ie,B=$,s.getReversed()&&(ie=-ie,$=-$),e.polygonOffset(ie,$))):ce(e.POLYGON_OFFSET_FILL)}function _r(R){R?te(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function F(R){R===void 0&&(R=e.TEXTURE0+q-1),Y!==R&&(e.activeTexture(R),Y=R)}function vr(R,ie,$){$===void 0&&(Y===null?$=e.TEXTURE0+q-1:$=Y);let se=me[$];se===void 0&&(se={type:void 0,texture:void 0},me[$]=se),(se.type!==R||se.texture!==ie)&&(Y!==$&&(e.activeTexture($),Y=$),e.bindTexture(R,ie||pe[R]),se.type=R,se.texture=ie)}function $e(){let R=me[Y];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Et(){try{e.compressedTexImage2D(...arguments)}catch(R){Le("WebGLState:",R)}}function le(){try{e.compressedTexImage3D(...arguments)}catch(R){Le("WebGLState:",R)}}function nt(){try{e.texSubImage2D(...arguments)}catch(R){Le("WebGLState:",R)}}function Ne(){try{e.texSubImage3D(...arguments)}catch(R){Le("WebGLState:",R)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Le("WebGLState:",R)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Le("WebGLState:",R)}}function T(){try{e.texStorage2D(...arguments)}catch(R){Le("WebGLState:",R)}}function M(){try{e.texStorage3D(...arguments)}catch(R){Le("WebGLState:",R)}}function H(){try{e.texImage2D(...arguments)}catch(R){Le("WebGLState:",R)}}function ee(){try{e.texImage3D(...arguments)}catch(R){Le("WebGLState:",R)}}function K(R){return p[R]!==void 0?p[R]:e.getParameter(R)}function he(R,ie){p[R]!==ie&&(e.pixelStorei(R,ie),p[R]=ie)}function ue(R){Z.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function I(R){ae.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),ae.copy(R))}function re(R,ie){let $=u.get(ie);$===void 0&&($=new WeakMap,u.set(ie,$));let se=$.get(R);se===void 0&&(se=e.getUniformBlockIndex(ie,R.name),e.uniformBlockBinding(ie,se,se),$.set(R,se))}function ve(R,ie,$){let se=u.get(ie).get(R);l[se]!==$&&(e.bindBufferBase(e.UNIFORM_BUFFER,se,$),l[se]=$)}function we(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},p={},Y=null,me={},h={},l={},g=new WeakMap,_=[],v=null,m=!1,d=null,S=null,A=null,b=null,w=null,E=null,f=null,y=new ze(0,0,0),C=0,O=!1,N=null,L=null,P=null,D=null,B=null,Z.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:te,disable:ce,bindFramebuffer:Ae,getBoundFramebuffer:xe,drawBuffers:lt,useProgram:sr,setBlending:At,setMaterial:gr,setFlipSided:gt,setCullFace:Rt,setLineWidth:Qt,setPolygonOffset:kt,setScissorTest:_r,activeTexture:F,bindTexture:vr,unbindTexture:$e,compressedTexImage2D:Et,compressedTexImage3D:le,texImage2D:H,texImage3D:ee,pixelStorei:he,getParameter:K,updateUBOMapping:re,uniformBlockBinding:ve,texStorage2D:T,texStorage3D:M,texSubImage2D:nt,texSubImage3D:Ne,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Lt,scissor:ue,viewport:I,reset:we}}function X_(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ie,c=new WeakMap,p=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(T=>_.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,M){return m?new OffscreenCanvas(T,M):ga("canvas")}function S(T,M,H){let ee=1,K=Lt(T);if((K.width>H||K.height>H)&&(ee=H/Math.max(K.width,K.height)),ee<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let he=Math.floor(ee*K.width),ue=Math.floor(ee*K.height);h===void 0&&(h=d(he,ue));let I=M?d(he,ue):h;return I.width=he,I.height=ue,I.getContext("2d").drawImage(T,0,0,he,ue),Ue("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+he+"x"+ue+")."),I}else return"data"in T&&Ue("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function A(T){return T.type===er&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){e.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(T,M,H,ee,K,he=!1){if(T!==null){if(e[T]!==void 0)return e[T];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue;ee&&(ue=t.get("EXT_texture_norm16"),ue||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=M;if(M===e.RED&&(H===e.FLOAT&&(I=e.R32F),H===e.HALF_FLOAT&&(I=e.R16F),H===e.UNSIGNED_BYTE&&(I=e.R8),H===e.UNSIGNED_SHORT&&ue&&(I=ue.R16_EXT),H===e.SHORT&&ue&&(I=ue.R16_SNORM_EXT)),M===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(I=e.R8UI),H===e.UNSIGNED_SHORT&&(I=e.R16UI),H===e.UNSIGNED_INT&&(I=e.R32UI),H===e.BYTE&&(I=e.R8I),H===e.SHORT&&(I=e.R16I),H===e.INT&&(I=e.R32I)),M===e.RG&&(H===e.FLOAT&&(I=e.RG32F),H===e.HALF_FLOAT&&(I=e.RG16F),H===e.UNSIGNED_BYTE&&(I=e.RG8),H===e.UNSIGNED_SHORT&&ue&&(I=ue.RG16_EXT),H===e.SHORT&&ue&&(I=ue.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(I=e.RG8UI),H===e.UNSIGNED_SHORT&&(I=e.RG16UI),H===e.UNSIGNED_INT&&(I=e.RG32UI),H===e.BYTE&&(I=e.RG8I),H===e.SHORT&&(I=e.RG16I),H===e.INT&&(I=e.RG32I)),M===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(I=e.RGB8UI),H===e.UNSIGNED_SHORT&&(I=e.RGB16UI),H===e.UNSIGNED_INT&&(I=e.RGB32UI),H===e.BYTE&&(I=e.RGB8I),H===e.SHORT&&(I=e.RGB16I),H===e.INT&&(I=e.RGB32I)),M===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(I=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(I=e.RGBA16UI),H===e.UNSIGNED_INT&&(I=e.RGBA32UI),H===e.BYTE&&(I=e.RGBA8I),H===e.SHORT&&(I=e.RGBA16I),H===e.INT&&(I=e.RGBA32I)),M===e.RGB&&(H===e.UNSIGNED_SHORT&&ue&&(I=ue.RGB16_EXT),H===e.SHORT&&ue&&(I=ue.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(I=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(I=e.R11F_G11F_B10F)),M===e.RGBA){let re=he?cn:We.getTransfer(K);H===e.FLOAT&&(I=e.RGBA32F),H===e.HALF_FLOAT&&(I=e.RGBA16F),H===e.UNSIGNED_BYTE&&(I=re===Ze?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&ue&&(I=ue.RGBA16_EXT),H===e.SHORT&&ue&&(I=ue.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(I=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(I=e.RGB5_A1)}return(I===e.R16F||I===e.R32F||I===e.RG16F||I===e.RG32F||I===e.RGBA16F||I===e.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function f(T,M){let H;return T?M===null||M===xr||M===Ri?H=e.DEPTH24_STENCIL8:M===er?H=e.DEPTH32F_STENCIL8:M===fa&&(H=e.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xr||M===Ri?H=e.DEPTH_COMPONENT24:M===er?H=e.DEPTH_COMPONENT32F:M===fa&&(H=e.DEPTH_COMPONENT16),H}function y(T,M){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==ht&&T.minFilter!==Tt?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function C(T){let M=new WeakRef(T);i.get(T).__ref=M,_.add(M),v.register(T,M,M)}function O(T){let M=i.get(T).__ref;M!==void 0&&(_.delete(M),v.unregister(M))}function N(T){P(T.target)}function L(T){D(T.target)}function P(T){T.removeEventListener("dispose",N),O(T),q(T),T.isVideoTexture&&c.delete(T),T.isHTMLTexture&&p.delete(T)}function D(T){T.removeEventListener("dispose",L),O(T),J(T)}function B(){for(let T of _){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):P(M))}_.clear(),p.clear()}function q(T){let M=i.get(T);if(M.__webglInit===void 0)return;let H=T.source,ee=g.get(H);if(ee){let K=ee[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(T),Object.keys(ee).length===0&&g.delete(H)}i.remove(T)}function z(T){let M=i.get(T);e.deleteTexture(M.__webglTexture);let H=T.source,ee=g.get(H);delete ee[M.__cacheKey],s.memory.textures--}function J(T){let M=i.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&P(H),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let he=0;he<M.__webglFramebuffer[K].length;he++)e.deleteFramebuffer(M.__webglFramebuffer[K][he]);else e.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)e.deleteFramebuffer(M.__webglFramebuffer[K]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ee=T.textures;for(let K=0,he=ee.length;K<he;K++){let ue=i.get(ee[K]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),s.memory.textures--),i.remove(ee[K])}i.remove(T)}let j=0;function Y(){j=0}function me(){return j}function Ee(T){j=T}function W(){let T=j;return T>=a.maxTextures&&Ue("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,T}function Z(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function ae(T,M){let H=i.get(T);if(T.isVideoTexture&&Ne(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let ee=T.image;if(ee===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{At(H,T,M);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+M)}function oe(T,M){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){At(H,T,M);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+M)}function pe(T,M){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){At(H,T,M);return}r.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+M)}function te(T,M){let H=i.get(T);if(T.version>0&&H.__version!==T.version){gr(H,T,M);return}r.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+M)}let ce={[wi]:e.REPEAT,[Ur]:e.CLAMP_TO_EDGE,[Ps]:e.MIRRORED_REPEAT},Ae={[ht]:e.NEAREST,[Ls]:e.NEAREST_MIPMAP_NEAREST,[Wl]:e.NEAREST_MIPMAP_LINEAR,[Tt]:e.LINEAR,[vd]:e.LINEAR_MIPMAP_NEAREST,[Ai]:e.LINEAR_MIPMAP_LINEAR},xe={[yd]:e.NEVER,[iu]:e.ALWAYS,[Ed]:e.LESS,[tu]:e.LEQUAL,[bd]:e.EQUAL,[ru]:e.GEQUAL,[Td]:e.GREATER,[wd]:e.NOTEQUAL};function lt(T,M){let H=M.magFilter,ee=M.minFilter;if(M.type===er&&M.format!==Nr&&M.format!==Dr&&t.has("OES_texture_float_linear")===!1&&((H!==ht||ee!==ht&&ee!==Ls)&&lr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ht,ee=ee!==ht&&ee!==Tt&&M.mipmaps.length>0?Ls:ht),e.texParameteri(T,e.TEXTURE_WRAP_S,ce[M.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,ce[M.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,ce[M.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,Ae[H]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Ae[ee]),M.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,xe[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ht||M.minFilter!==Wl&&M.minFilter!==Ai||M.type===er&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function sr(T,M){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",N),C(M));let ee=M.source,K=g.get(ee);K===void 0&&(K={},g.set(ee,K));let he=Z(M);if(he!==T.__cacheKey){K[he]===void 0&&(K[he]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),K[he].usedTimes++;let ue=K[T.__cacheKey];ue!==void 0&&(K[T.__cacheKey].usedTimes--,ue.usedTimes===0&&z(M)),T.__cacheKey=he,T.__webglTexture=K[he].texture}return H}function wt(T,M,H){return Math.floor(Math.floor(T/H)/M)}function Mt(T,M,H,ee){let K=T.updateRanges;if(K.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,H,ee,M.data);else{K.sort((ve,we)=>ve.start-we.start);let he=0;for(let ve=1;ve<K.length;ve++){let we=K[he],R=K[ve],ie=we.start+we.count,$=wt(R.start,M.width,4),se=wt(we.start,M.width,4);R.start<=ie+1&&$===se&&wt(R.start+R.count-1,M.width,4)===$?we.count=Math.max(we.count,R.start+R.count-we.start):(++he,K[he]=R)}K.length=he+1;let ue=r.getParameter(e.UNPACK_ROW_LENGTH),I=r.getParameter(e.UNPACK_SKIP_PIXELS),re=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let ve=0,we=K.length;ve<we;ve++){let R=K[ve],ie=Math.floor(R.start/4),$=Math.ceil(R.count/4),se=ie%M.width,Se=Math.floor(ie/M.width),_e=$;r.pixelStorei(e.UNPACK_SKIP_PIXELS,se),r.pixelStorei(e.UNPACK_SKIP_ROWS,Se),r.texSubImage2D(e.TEXTURE_2D,0,se,Se,_e,1,H,ee,M.data)}T.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,ue),r.pixelStorei(e.UNPACK_SKIP_PIXELS,I),r.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function At(T,M,H){let ee=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=e.TEXTURE_3D);let K=sr(T,M),he=M.source;r.bindTexture(ee,T.__webglTexture,e.TEXTURE0+H);let ue=i.get(he);if(he.version!==ue.__version||K===!0){if(r.activeTexture(e.TEXTURE0+H),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let Q=We.getPrimaries(We.workingColorSpace),Ce=M.colorSpace===jr?null:We.getPrimaries(M.colorSpace),ke=M.colorSpace===jr||Q===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}r.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let I=S(M.image,!1,a.maxTextureSize);I=Oe(M,I);let re=n.convert(M.format,M.colorSpace),ve=n.convert(M.type),we=E(M.internalFormat,re,ve,M.normalized,M.colorSpace,M.isVideoTexture);lt(ee,M);let R,ie=M.mipmaps,$=M.isVideoTexture!==!0,se=ue.__version===void 0||K===!0,Se=he.dataReady,_e=y(M,I);if(M.isDepthTexture)we=f(M.format===Dr,M.type),se&&($?r.texStorage2D(e.TEXTURE_2D,1,we,I.width,I.height):r.texImage2D(e.TEXTURE_2D,0,we,I.width,I.height,0,re,ve,null));else if(M.isDataTexture)if(ie.length>0){$&&se&&r.texStorage2D(e.TEXTURE_2D,_e,we,ie[0].width,ie[0].height);for(let Q=0,Ce=ie.length;Q<Ce;Q++)R=ie[Q],$?Se&&r.texSubImage2D(e.TEXTURE_2D,Q,0,0,R.width,R.height,re,ve,R.data):r.texImage2D(e.TEXTURE_2D,Q,we,R.width,R.height,0,re,ve,R.data);M.generateMipmaps=!1}else $?(se&&r.texStorage2D(e.TEXTURE_2D,_e,we,I.width,I.height),Se&&Mt(M,I,re,ve)):r.texImage2D(e.TEXTURE_2D,0,we,I.width,I.height,0,re,ve,I.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$&&se&&r.texStorage3D(e.TEXTURE_2D_ARRAY,_e,we,ie[0].width,ie[0].height,I.depth);for(let Q=0,Ce=ie.length;Q<Ce;Q++)if(R=ie[Q],M.format!==yr)if(re!==null)if($){if(Se)if(M.layerUpdates.size>0){let ke=uc(R.width,R.height,M.format,M.type);for(let Pe of M.layerUpdates){let Me=R.data.subarray(Pe*ke/R.data.BYTES_PER_ELEMENT,(Pe+1)*ke/R.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,Pe,R.width,R.height,1,re,Me)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,R.width,R.height,I.depth,re,R.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,we,R.width,R.height,I.depth,0,R.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Se&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,R.width,R.height,I.depth,re,ve,R.data):r.texImage3D(e.TEXTURE_2D_ARRAY,Q,we,R.width,R.height,I.depth,0,re,ve,R.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{$&&se&&r.texStorage2D(e.TEXTURE_2D,_e,we,ie[0].width,ie[0].height);for(let Q=0,Ce=ie.length;Q<Ce;Q++)R=ie[Q],M.format!==yr?re!==null?$?Se&&r.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,R.width,R.height,re,R.data):r.compressedTexImage2D(e.TEXTURE_2D,Q,we,R.width,R.height,0,R.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Se&&r.texSubImage2D(e.TEXTURE_2D,Q,0,0,R.width,R.height,re,ve,R.data):r.texImage2D(e.TEXTURE_2D,Q,we,R.width,R.height,0,re,ve,R.data)}else if(M.isDataArrayTexture)if($){if(se&&r.texStorage3D(e.TEXTURE_2D_ARRAY,_e,we,I.width,I.height,I.depth),Se)if(M.layerUpdates.size>0){let Q=uc(I.width,I.height,M.format,M.type);for(let Ce of M.layerUpdates){let ke=I.data.subarray(Ce*Q/I.data.BYTES_PER_ELEMENT,(Ce+1)*Q/I.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ce,I.width,I.height,1,re,ve,ke)}M.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,re,ve,I.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,we,I.width,I.height,I.depth,0,re,ve,I.data);else if(M.isData3DTexture)$?(se&&r.texStorage3D(e.TEXTURE_3D,_e,we,I.width,I.height,I.depth),Se&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,re,ve,I.data)):r.texImage3D(e.TEXTURE_3D,0,we,I.width,I.height,I.depth,0,re,ve,I.data);else if(M.isFramebufferTexture){if(se)if($)r.texStorage2D(e.TEXTURE_2D,_e,we,I.width,I.height);else{let Q=I.width,Ce=I.height;for(let ke=0;ke<_e;ke++)r.texImage2D(e.TEXTURE_2D,ke,we,Q,Ce,0,re,ve,null),Q>>=1,Ce>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let Q=e.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),I.hasAttribute("drawable")||I.setAttribute("drawable",""),I.parentNode!==Q){Q.appendChild(I),p.add(M),Q.onpaint=Me=>{let Xe=Me.changedElements;for(let et of p)Xe.includes(et.image)&&(et.needsUpdate=!0)},Q.requestPaint();return}let Ce;try{Ce=Q.getElementImageDefaultSize(I)}catch(Me){if(Me.name!=="InvalidStateError")throw Me;Q.requestPaint();return}let ke=Math.ceil(Ce.width),Pe=Math.ceil(Ce.height);if(ke===0||Pe===0)return;(se||T.__width!==ke||T.__height!==Pe)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ke,Pe,0,e.RGBA,e.UNSIGNED_BYTE,null),T.__width=ke,T.__height=Pe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,I,{width:ke,height:Pe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if($&&se){let Q=Lt(ie[0]);r.texStorage2D(e.TEXTURE_2D,_e,we,Q.width,Q.height)}for(let Q=0,Ce=ie.length;Q<Ce;Q++)R=ie[Q],$?Se&&r.texSubImage2D(e.TEXTURE_2D,Q,0,0,re,ve,R):r.texImage2D(e.TEXTURE_2D,Q,we,re,ve,R);M.generateMipmaps=!1}else if($){if(se){let Q=Lt(I);r.texStorage2D(e.TEXTURE_2D,_e,we,Q.width,Q.height)}Se&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,re,ve,I)}else r.texImage2D(e.TEXTURE_2D,0,we,re,ve,I);A(M)&&M.mipmapsAutoUpdate===!0&&b(ee),ue.__version=he.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function gr(T,M,H){if(M.image.length!==6)return;let ee=sr(T,M),K=M.source;r.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+H);let he=i.get(K);if(K.version!==he.__version||ee===!0){r.activeTexture(e.TEXTURE0+H);let ue=We.getPrimaries(We.workingColorSpace),I=M.colorSpace===jr?null:We.getPrimaries(M.colorSpace),re=M.colorSpace===jr||ue===I?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ve=M.isCompressedTexture||M.image[0].isCompressedTexture,we=M.image[0]&&M.image[0].isDataTexture,R=[];for(let Me=0;Me<6;Me++)!ve&&!we?R[Me]=S(M.image[Me],!0,a.maxCubemapSize):R[Me]=we?M.image[Me].image:M.image[Me],R[Me]=Oe(M,R[Me]);let ie=R[0],$=n.convert(M.format,M.colorSpace),se=n.convert(M.type),Se=E(M.internalFormat,$,se,M.normalized,M.colorSpace),_e=M.isVideoTexture!==!0,Q=he.__version===void 0||ee===!0,Ce=K.dataReady,ke=y(M,ie);lt(e.TEXTURE_CUBE_MAP,M);let Pe;if(M.isDepthTexture){if(Se=f(M.format===Dr,M.type),Q)if(_e)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,Se,ie.width,ie.height);else for(let Me=0;Me<6;Me++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,ie.width,ie.height,0,$,se,null)}else if(ve){_e&&Q&&r.texStorage2D(e.TEXTURE_CUBE_MAP,ke,Se,ie.width,ie.height);for(let Me=0;Me<6;Me++){Pe=R[Me].mipmaps;for(let Xe=0;Xe<Pe.length;Xe++){let et=Pe[Xe];M.format!==yr?$!==null?_e?Ce&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe,0,0,et.width,et.height,$,et.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe,Se,et.width,et.height,0,et.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?Ce&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe,0,0,et.width,et.height,$,se,et.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe,Se,et.width,et.height,0,$,se,et.data)}}}else{if(Pe=M.mipmaps,_e&&Q){Pe.length>0&&ke++;let Me=Lt(R[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,ke,Se,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(we){_e?Ce&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,R[Me].width,R[Me].height,$,se,R[Me].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,R[Me].width,R[Me].height,0,$,se,R[Me].data);for(let Xe=0;Xe<Pe.length;Xe++){let et=Pe[Xe].image[Me].image;_e?Ce&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe+1,0,0,et.width,et.height,$,se,et.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe+1,Se,et.width,et.height,0,$,se,et.data)}}else{_e?Ce&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,$,se,R[Me]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,$,se,R[Me]);for(let Xe=0;Xe<Pe.length;Xe++){let et=Pe[Xe];_e?Ce&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe+1,0,0,$,se,et.image[Me]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Xe+1,Se,$,se,et.image[Me])}}}A(M)&&M.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),he.__version=K.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function gt(T,M,H,ee,K,he){let ue=n.convert(H.format,H.colorSpace),I=n.convert(H.type),re=E(H.internalFormat,ue,I,H.normalized,H.colorSpace),ve=i.get(M),we=i.get(H);if(we.__renderTarget=M,!ve.__hasExternalTextures){let R=Math.max(1,M.width>>he),ie=Math.max(1,M.height>>he);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?r.texImage3D(K,he,re,R,ie,M.depth,0,ue,I,null):r.texImage2D(K,he,re,R,ie,0,ue,I,null)}r.bindFramebuffer(e.FRAMEBUFFER,T),nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,K,we.__webglTexture,0,le(M)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ee,K,we.__webglTexture,he),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(T,M,H){if(e.bindRenderbuffer(e.RENDERBUFFER,T),M.depthBuffer){let ee=M.depthTexture,K=ee&&ee.isDepthTexture?ee.type:null,he=f(M.stencilBuffer,K),ue=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(M),he,M.width,M.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(M),he,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,he,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,T)}else{let ee=M.textures;for(let K=0;K<ee.length;K++){let he=ee[K],ue=n.convert(he.format,he.colorSpace),I=n.convert(he.type),re=E(he.internalFormat,ue,I,he.normalized,he.colorSpace);nt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(M),re,M.width,M.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(M),re,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,re,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Qt(T,M,H){let ee=M.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(M.depthTexture);K.__renderTarget=M;let he=ee?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),ee?te(M.depthTexture,0):ae(M.depthTexture,0);let ue=K.__webglTexture,I=le(M),re=ee?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,ve=M.depthTexture.format===Dr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Nr)nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,re,ue,0,I):e.framebufferTexture2D(e.FRAMEBUFFER,ve,re,ue,0);else if(M.depthTexture.format===Dr)nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,re,ue,0,I):e.framebufferTexture2D(e.FRAMEBUFFER,ve,re,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(T){let M=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let ee=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",K)};ee.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=ee}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let ee=0;ee<6;ee++)Qt(M.__webglFramebuffer[ee],T,ee);else T.texture.mipmaps.length>0?Qt(M.__webglFramebuffer[0],T,0):Qt(M.__webglFramebuffer,T,0);else if(H){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(r.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=e.createRenderbuffer(),Rt(M.__webglDepthbuffer[ee],T,!1);else{let K=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[ee];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Rt(M.__webglDepthbuffer,T,!1);else{let ee=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,K)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function _r(T,M,H){let ee=i.get(T);M!==void 0&&gt(ee.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&kt(T)}function F(T){let M=T.texture,H=i.get(T),ee=i.get(M);T.addEventListener("dispose",L),C(T);let K=T.textures,he=T.isWebGLCubeRenderTarget===!0,ue=K.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=e.createTexture()),ee.__version=M.version,s.memory.textures++),he){H.__webglFramebuffer=[];for(let I=0;I<6;I++)if(M.mipmaps.length>0){H.__webglFramebuffer[I]=[];for(let re=0;re<M.mipmaps.length;re++)H.__webglFramebuffer[I][re]=e.createFramebuffer()}else H.__webglFramebuffer[I]=e.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let I=0;I<M.mipmaps.length;I++)H.__webglFramebuffer[I]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(ue)for(let I=0,re=K.length;I<re;I++){let ve=i.get(K[I]);ve.__webglTexture===void 0&&(ve.__webglTexture=e.createTexture(),s.memory.textures++)}if(T.samples>0&&nt(T)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let I=0;I<K.length;I++){let re=K[I];H.__webglColorRenderbuffer[I]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[I]);let ve=n.convert(re.format,re.colorSpace),we=n.convert(re.type),R=E(re.internalFormat,ve,we,re.normalized,re.colorSpace,T.isXRRenderTarget===!0),ie=le(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,R,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+I,e.RENDERBUFFER,H.__webglColorRenderbuffer[I])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Rt(H.__webglDepthRenderbuffer,T,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){r.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),lt(e.TEXTURE_CUBE_MAP,M);for(let I=0;I<6;I++)if(M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)gt(H.__webglFramebuffer[I][re],T,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+I,re);else gt(H.__webglFramebuffer[I],T,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);A(M)?b(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),r.unbindTexture()}else if(ue){for(let I=0,re=K.length;I<re;I++){let ve=K[I],we=i.get(ve),R=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(R,we.__webglTexture),lt(R,ve),gt(H.__webglFramebuffer,T,ve,e.COLOR_ATTACHMENT0+I,R,0),A(ve)&&b(R)}r.unbindTexture()}else{let I=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(I,ee.__webglTexture),lt(I,M),M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)gt(H.__webglFramebuffer[re],T,M,e.COLOR_ATTACHMENT0,I,re);else gt(H.__webglFramebuffer,T,M,e.COLOR_ATTACHMENT0,I,0);A(M)?b(I):M.mipmaps.length>0&&e.texParameteri(I,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),r.unbindTexture()}T.depthBuffer&&kt(T)}function vr(T){let M=T.textures;for(let H=0,ee=M.length;H<ee;H++){let K=M[H];if(A(K)&&K.mipmapsAutoUpdate===!0){let he=w(T),ue=i.get(K).__webglTexture;r.bindTexture(he,ue),b(he),r.unbindTexture()}}}let $e=[];function Et(T){if(T.samples>0){if(nt(T)===!1){let M=T.textures,H=T.width,ee=T.height,K=e.COLOR_BUFFER_BIT,he=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(T),I=M.length>1;if(I)for(let re=0;re<M.length;re++)r.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let re=0;re<M.length;re++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),I){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[re]);let ve=i.get(M[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve,0)}e.blitFramebuffer(0,0,H,ee,0,0,H,ee,K,e.NEAREST),l===!0&&($e.length=0,$e.push(e.COLOR_ATTACHMENT0+re),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&$e.push(he),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,$e))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),I)for(let re=0;re<M.length;re++){r.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,ue.__webglColorRenderbuffer[re]);let ve=i.get(M[re]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,ve,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function le(T){return Math.min(a.maxSamples,T.samples)}function nt(T){let M=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(T){let M=s.render.frame;c.get(T)!==M&&(c.set(T,M),T.update())}function Oe(T,M){let H=T.colorSpace,ee=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==un&&H!==jr&&(We.getTransfer(H)===Ze?(ee!==yr||K!==Zt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",H)),M}function Lt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=W,this.resetTextureUnits=Y,this.getTextureUnits=me,this.setTextureUnits=Ee,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=pe,this.setTextureCube=te,this.rebindTextures=_r,this.setupRenderTarget=F,this.updateRenderTargetMipmap=vr,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=nt,this.dispose=B}function j_(e,t){function r(i,a=jr){let n,s=We.getTransfer(a);if(i===Zt)return e.UNSIGNED_BYTE;if(i===Ns)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ds)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ql)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Yl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xl)return e.BYTE;if(i===jl)return e.SHORT;if(i===fa)return e.UNSIGNED_SHORT;if(i===Us)return e.INT;if(i===xr)return e.UNSIGNED_INT;if(i===er)return e.FLOAT;if(i===Sr)return e.HALF_FLOAT;if(i===Zl)return e.ALPHA;if(i===Kl)return e.RGB;if(i===yr)return e.RGBA;if(i===Nr)return e.DEPTH_COMPONENT;if(i===Dr)return e.DEPTH_STENCIL;if(i===Is)return e.RED;if(i===Os)return e.RED_INTEGER;if(i===oi)return e.RG;if(i===Fs)return e.RG_INTEGER;if(i===Bs)return e.RGBA_INTEGER;if(i===tn||i===rn||i===an||i===nn)if(s===Ze)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===tn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===an)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===tn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===an)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zs||i===Vs||i===Hs||i===Gs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===zs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ks||i===Ws||i===Xs||i===js||i===qs||i===sn||i===Ys)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===ks||i===Ws)return s===Ze?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Xs)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===js)return n.COMPRESSED_R11_EAC;if(i===qs)return n.COMPRESSED_SIGNED_R11_EAC;if(i===sn)return n.COMPRESSED_RG11_EAC;if(i===Ys)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zs||i===Ks||i===Js||i===$s||i===Qs||i===eo||i===to||i===ro||i===io||i===ao||i===no||i===so||i===oo||i===lo)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Zs)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ks)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Js)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$s)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qs)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ro)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===io)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ao)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===no)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===so)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oo)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lo)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uo||i===co||i===ho)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===uo)return s===Ze?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===co)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ho)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===po||i===fo||i===on||i===mo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===po)return n.COMPRESSED_RED_RGTC1_EXT;if(i===fo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===on)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ri?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,Z_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Xu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new jt({vertexShader:q_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Zi(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},K_=class extends li{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,u=null,c=null,p=null,h=null,g=null,_=typeof XRWebGLBinding<"u",v=new Z_,m={},d=t.getContextAttributes(),S=null,A=null,b=[],w=[],E=new Ie,f=null,y=null,C=new fr;C.viewport=new ut;let O=new fr;O.viewport=new ut;let N=[C,O],L=new Yp,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=b[W];return Z===void 0&&(Z=new Lo,b[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=b[W];return Z===void 0&&(Z=new Lo,b[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=b[W];return Z===void 0&&(Z=new Lo,b[W]=Z),Z.getHandSpace()};function B(W){let Z=w.indexOf(W.inputSource);if(Z===-1)return;let ae=b[Z];ae!==void 0&&(ae.update(W.inputSource,W.frame,l||n),ae.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",z);for(let W=0;W<b.length;W++){let Z=w[W];Z!==null&&(w[W]=null,b[W].disconnect(Z))}P=null,D=null,v.reset();for(let W in m)delete m[W];if(e.setRenderTarget(S),h=null,p=null,c=null,i=null,A=null,Ee.stop(),r.isPresenting=!1,e.setPixelRatio(f),e.setSize(E.width,E.height,!1),y!==null){let W=y.camera;W.fov=y.fov,W.zoom=y.zoom,W.updateProjectionMatrix(),y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,r.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,r.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(i,t)),c},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",q),i.addEventListener("inputsourceschange",z),d.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ae=null,oe=null;d.depth&&(oe=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=d.stencil?Dr:Nr,ae=d.stencil?Ri:xr);let pe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};c=this.getBinding(),p=c.createProjectionLayer(pe),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),A=new ur(p.textureWidth,p.textureHeight,{format:yr,type:Zt,depthTexture:new Yi(p.textureWidth,p.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Z={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),A=new ur(h.framebufferWidth,h.framebufferHeight,{format:yr,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),Ee.setContext(i),Ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(W){for(let Z=0;Z<W.removed.length;Z++){let ae=W.removed[Z],oe=w.indexOf(ae);oe>=0&&(w[oe]=null,b[oe].disconnect(ae))}for(let Z=0;Z<W.added.length;Z++){let ae=W.added[Z],oe=w.indexOf(ae);if(oe===-1){for(let te=0;te<b.length;te++)if(te>=w.length){w.push(ae),oe=te;break}else if(w[te]===null){w[te]=ae,oe=te;break}if(oe===-1)break}let pe=b[oe];pe&&pe.connect(ae)}}function J(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let Z=W.near,ae=W.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),L.near=O.near=C.near=Z,L.far=O.far=C.far=ae,(P!==L.near||D!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,D=L.far),L.layers.mask=W.layers.mask|6,C.layers.mask=L.layers.mask&-5,O.layers.mask=L.layers.mask&-3;let oe=W.parent,pe=L.cameras;J(L,oe);for(let te=0;te<pe.length;te++)J(pe[te],oe);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),y===null&&W.isPerspectiveCamera&&(y={camera:W,fov:W.fov,zoom:W.zoom}),j(W,L,oe)};function j(W,Z,ae){ae===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ae.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=va*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&h===null))return o},this.setFoveation=function(W){o=W,p!==null&&(p.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(W){return m[W]};let Y=null;function me(W,Z){if(u=Z.getViewerPose(l||n),g=Z,u!==null){let ae=u.views;h!==null&&(e.setRenderTargetFramebuffer(A,h.framebuffer),e.setRenderTarget(A));let oe=!1;ae.length!==L.cameras.length&&(L.cameras.length=0,oe=!0);for(let te=0;te<ae.length;te++){let ce=ae[te],Ae=null;if(h!==null)Ae=h.getViewport(ce);else{let lt=c.getViewSubImage(p,ce);Ae=lt.viewport,te===0&&(e.setRenderTargetTextures(A,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(A))}let xe=N[te];xe===void 0&&(xe=new fr,xe.layers.enable(te),xe.viewport=new ut,N[te]=xe),xe.matrix.fromArray(ce.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ce.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),te===0&&(L.matrix.copy(xe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),oe===!0&&L.cameras.push(xe)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){c=r.getBinding();let te=c.getDepthInformation(ae[0]);te&&te.isValid&&te.texture&&v.init(te,i.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),c=r.getBinding();for(let te=0;te<ae.length;te++){let ce=ae[te].camera;if(ce){let Ae=m[ce];Ae||(Ae=new Xu,m[ce]=Ae);let xe=c.getCameraImage(ce);Ae.sourceTexture=xe}}}}for(let ae=0;ae<b.length;ae++){let oe=w[ae],pe=b[ae];oe!==null&&pe!==void 0&&pe.update(oe,Z,l||n)}Y&&Y(W,Z),Z.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Ee=new cc;Ee.setAnimationLoop(me),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},J_=new it,kc=new Fe;kc.set(-1,0,0,0,1,0,0,0,1);function $_(e,t){function r(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Yu(e)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function a(m,d,S,A,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?n(m,d):d.isMeshLambertMaterial?(n(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(n(m,d),p(m,d)):d.isMeshPhongMaterial?(n(m,d),c(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(n(m,d),h(m,d),d.isMeshPhysicalMaterial&&g(m,d,b)):d.isMeshMatcapMaterial?(n(m,d),_(m,d)):d.isMeshDepthMaterial?n(m,d):d.isMeshDistanceMaterial?(n(m,d),v(m,d)):d.isMeshNormalMaterial?n(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,S,A):d.isSpriteMaterial?u(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function n(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,r(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,r(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,r(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Dt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,r(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Dt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,r(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,r(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,r(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=t.get(d),A=S.envMap,b=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kc),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,r(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,r(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,r(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=A*.5,d.map&&(m.map.value=d.map,r(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,r(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,r(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,r(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,r(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,r(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,S){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,r(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,r(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,r(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,r(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,r(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,r(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,r(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,r(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,r(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,r(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,r(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,r(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,r(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let S=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Q_(e,t,r,i){let a={},n={};function s(S,A){let b=A.program;i.uniformBlockBinding(S,b,a[S.id])}function o(S,A){let b=a[S.id];b===void 0&&(_(S),b=l(S),a[S.id]=b,S.addEventListener("dispose",m));let w=A.program;i.updateUBOMapping(S,w);let E=t.render.frame;n[S.id]!==E&&(u(S),n[S.id]=E)}function l(S){let A=e.createBuffer(),b=S.__size,w=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,b,w),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function u(S){let A=a[S.id],b=S.uniforms,w=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let E=0,f=b.length;E<f;E++){let y=b[E];if(Array.isArray(y))for(let C=0,O=y.length;C<O;C++)c(y[C],E,C,w);else c(y,E,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(S,A,b,w){if(h(S,A,b,w)===!0){let E=S.__offset,f=S.value;if(Array.isArray(f)){let y=0;for(let C=0;C<f.length;C++){let O=f[C],N=v(O,!0);p(O,S.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,S.__data)}}function p(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function h(S,A,b,w){let E=S.value,f=A+"_"+b;if(Array.isArray(E)){w[f]===void 0&&(w[f]=[]);let y=w[f],C=!1;for(let O=0;O<E.length;O++)g(E[O],y,O)===!0&&(C=!0);return C}return g(E,w,f)}function g(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{let w=A[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){let A=S.uniforms,b=0,w=16;for(let f=0,y=A.length;f<y;f++){let C=Array.isArray(A[f])?A[f]:[A[f]];for(let O=0,N=C.length;O<N;O++){let L=C[O],P=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(A[f])||Array.isArray(L.value),B=b;for(let z=0,J=P.length;z<J;z++){let j=P[z],Y=v(j,D),me=b%w,Ee=me%Y.boundary,W=me+Ee;b+=Ee,W!==0&&w-W<Y.storage&&(b+=w-W),z===0&&(B=b),b+=Y.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((b-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let E=b%w;return E>0&&(b+=w-E),S.__size=b,S.__cache={},this}function v(S,A){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let A=S.target;A.removeEventListener("dispose",m),e.deleteBuffer(a[A.id]),delete a[A.id],delete n[A.id]}function d(){for(let S in a)e.deleteBuffer(a[S]);a={},n={}}return{bind:s,update:o,dispose:d}}var ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ar=null;function tv(){return Ar===null&&(Ar=new Bu(ev,16,16,oi,Sr),Ar.name="DFG_LUT",Ar.minFilter=Tt,Ar.magFilter=Tt,Ar.wrapS=Ur,Ar.wrapT=Ur,Ar.generateMipmaps=!1,Ar.needsUpdate=!0),Ar}var rv=class{constructor(e={}){let{canvas:t=Pd(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:p=!1,outputBufferType:h=Zt}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=n;let _=h,v=new Set([Bs,Fs,Os]),m=new Set([Zt,xr,fa,Ri,Ns,Ds]),d=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,E=[],f=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,N=null,L=null,P=null,D=null;this._outputColorSpace=xt;let B=0,q=0,z=null,J=-1,j=null,Y=new ut,me=new ut,Ee=null,W=new ze(0),Z=0,ae=t.width,oe=t.height,pe=1,te=null,ce=null,Ae=new ut(0,0,ae,oe),xe=new ut(0,0,ae,oe),lt=!1,sr=new Pa,wt=new xp,Mt=!1,At=!1,gr=new it,gt=new k,Rt=new ut,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function _r(){return z===null?pe:1}let F=r;function vr(x,U){return t.getContext(x,U)}let $e,Et,le,nt,Ne,Oe,Lt,T,M,H,ee,K,he,ue,I,re,ve,we,R,ie,$,se,Se;try{let x={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),F===null){let U="webgl2";if(F=vr(U,x),F===null)throw vr(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(x){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Le("WebGLRenderer: "+x.message),x}function _e(){$e=new n0(F),$e.init(),$=new j_(F,$e),Et=new Yg(F,$e,e,$),le=new W_(F,$e),Et.reversedDepthBuffer&&p&&le.buffers.depth.setReversed(!0),L=F.createFramebuffer(),P=F.createFramebuffer(),D=F.createFramebuffer(),nt=new l0(F),Ne=new P_,Oe=new X_(F,$e,le,Ne,Et,$,nt),Lt=new a0(C),T=new sf(F),se=new jg(F,T),M=new s0(F,T,nt,se),H=new c0(F,M,T,se,nt),we=new u0(F,Et,Oe),I=new Zg(Ne),ee=new C_(C,Lt,$e,Et,se,I),K=new $_(C,Ne),he=new U_,ue=new B_($e),ve=new Xg(C,Lt,le,H,g,o),re=new k_(C,H,Et),Se=new Q_(F,nt,Et,le),R=new qg(F,$e,nt),ie=new o0(F,$e,nt),nt.programs=ee.programs,C.capabilities=Et,C.extensions=$e,C.properties=Ne,C.renderLists=he,C.shadowMap=re,C.state=le,C.info=nt}_!==Zt&&(y=new d0(_,t.width,t.height,s,i,a));let Q=new K_(C,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let x=$e.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=$e.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(x){x===void 0||x===pe||(pe=x,this.setSize(ae,oe,!1))},this.getSize=function(x){return x.set(ae,oe)},this.setSize=function(x,U,X=!0){if(Q.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=x,oe=U,t.width=Math.floor(x*pe),t.height=Math.floor(U*pe),X===!0&&(t.style.width=x+"px",t.style.height=U+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(ae*pe,oe*pe).floor()},this.setDrawingBufferSize=function(x,U,X){ae=x,oe=U,pe=X,t.width=Math.floor(x*X),t.height=Math.floor(U*X),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,x,U)},this.setEffects=function(x){if(_===Zt){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let U=0;U<x.length;U++)if(x[U].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Y)},this.getViewport=function(x){return x.copy(Ae)},this.setViewport=function(x,U,X,G){x.isVector4?Ae.set(x.x,x.y,x.z,x.w):Ae.set(x,U,X,G),le.viewport(Y.copy(Ae).multiplyScalar(_r()).round())},this.getScissor=function(x){return x.copy(xe)},this.setScissor=function(x,U,X,G){x.isVector4?xe.set(x.x,x.y,x.z,x.w):xe.set(x,U,X,G),le.scissor(me.copy(xe).multiplyScalar(_r()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(x){le.setScissorTest(lt=x)},this.setOpaqueSort=function(x){te=x},this.setTransparentSort=function(x){ce=x},this.getClearColor=function(x){return x.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,X=!0){let G=0;if(x){let V=!1;if(z!==null){let ne=z.texture.format;V=v.has(ne)}if(V){let ne=z.texture.type,ge=m.has(ne),de=ve.getClearColor(),ye=ve.getClearAlpha(),De=de.r,Be=de.g,je=de.b;ge?(d[0]=De,d[1]=Be,d[2]=je,d[3]=ye,F.clearBufferuiv(F.COLOR,0,d)):(S[0]=De,S[1]=Be,S[2]=je,S[3]=ye,F.clearBufferiv(F.COLOR,0,S))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),N=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),y!==null&&y.dispose(),ve.dispose(),he.dispose(),ue.dispose(),Oe.dispose(),Ne.dispose(),Lt.dispose(),H.dispose(),M.dispose(),se.dispose(),Se.dispose(),ee.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",wh),Q.removeEventListener("sessionend",Ah),xi.stop()};function Ce(x){x.preventDefault(),hn("WebGLRenderer: Context Lost."),O=!0}function ke(){hn("WebGLRenderer: Context Restored."),O=!1;let x=nt.autoReset,U=re.enabled,X=re.autoUpdate,G=re.needsUpdate,V=re.type;_e(),nt.autoReset=x,re.enabled=U,re.autoUpdate=X,re.needsUpdate=G,re.type=V}function Pe(x){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Me(x){let U=x.target;U.removeEventListener("dispose",Me),Xe(U)}function Xe(x){et(x),Ne.remove(x)}function et(x){let U=Ne.get(x).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),(x.isShaderMaterial||x.isNodeMaterial)&&ee.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,X,G,V,ne){U===null&&(U=Qt);let ge=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=zv(x,U,X,G,V);le.setMaterial(G,ge);let ye=X.index,De=1;if(G.wireframe===!0){if(ye=M.getWireframeAttribute(X),ye===void 0)return;De=2}let Be=X.drawRange,je=X.attributes.position,be=Be.start*De,Ye=(Be.start+Be.count)*De;ne!==null&&(be=Math.max(be,ne.start*De),Ye=Math.min(Ye,(ne.start+ne.count)*De)),ye!==null?(be=Math.max(be,0),Ye=Math.min(Ye,ye.count)):je!=null&&(be=Math.max(be,0),Ye=Math.min(Ye,je.count));let ft=Ye-be;if(ft<0||ft===1/0)return;se.setup(V,G,de,X,ye);let tt,st=R;if(ye!==null&&(tt=T.get(ye),st=ie,st.setIndex(tt)),V.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*_r()),st.setMode(F.LINES)):st.setMode(F.TRIANGLES);else if(V.isLine){let mt=G.linewidth;mt===void 0&&(mt=1),le.setLineWidth(mt*_r()),V.isLineSegments?st.setMode(F.LINES):V.isLineLoop?st.setMode(F.LINE_LOOP):st.setMode(F.LINE_STRIP)}else V.isPoints?st.setMode(F.POINTS):V.isSprite&&st.setMode(F.TRIANGLES);if(V.isBatchedMesh)if($e.get("WEBGL_multi_draw"))st.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let mt=V._multiDrawStarts,Te=V._multiDrawCounts,Wt=V._multiDrawCount,Si=ye?T.get(ye).bytesPerElement:1,yi=Ne.get(G).currentProgram.getUniforms();for(let Ut=0;Ut<Wt;Ut++)yi.setValue(F,"_gl_DrawID",Ut),st.render(mt[Ut]/Si,Te[Ut])}else if(V.isInstancedMesh)st.renderInstances(be,ft,V.count);else if(X.isInstancedBufferGeometry){let mt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,mt);st.renderInstances(be,ft,Te)}else st.render(be,ft)};function Th(x,U,X,G){N!==null&&x.isNodeMaterial&&N.setObject(G,x),Mt===!0&&I.setState(x,X,!1),x.transparent===!0&&x.side===ot&&x.forceSinglePass===!1?(x.side=Dt,x.needsUpdate=!0,$a(x,U,G),x.side=ni,x.needsUpdate=!0,$a(x,U,G),x.side=ot):$a(x,U,G)}this.compile=function(x,U,X=null){X===null&&(X=x),N!==null&&N.renderStart(x,U,X),w=ue.get(X),w.init(U),f.push(w),X.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),x!==X&&x.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),At=this.localClippingEnabled,Mt=I.init(this.clippingPlanes,At),Mt===!0&&I.setGlobalState(this.clippingPlanes,U),N!==null&&re.render(w.state.shadowsArray,X,U);let G=new Set;return x.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ne=V.material;if(ne)if(Array.isArray(ne))for(let ge=0;ge<ne.length;ge++){let de=ne[ge];Th(de,X,U,V),G.add(de)}else Th(ne,X,U,V),G.add(ne)}),w=f.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(x,U,X=null){let G=this.compile(x,U,X);return new Promise(V=>{function ne(){if(G.forEach(function(ge){let de=Ne.get(ge).currentProgram;(de===void 0||de.isReady())&&G.delete(ge)}),G.size===0){V(x);return}setTimeout(ne,10)}$e.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Cl=null;function Fv(x){Cl&&Cl(x)}function wh(){xi.stop()}function Ah(){xi.start()}let xi=new cc;xi.setAnimationLoop(Fv),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(x){Cl=x,Q.setAnimationLoop(x),x===null?xi.stop():xi.start()},Q.addEventListener("sessionstart",wh),Q.addEventListener("sessionend",Ah),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;N!==null&&N.renderStart(x,U);let X=Q.enabled===!0&&Q.isPresenting===!0,G=y!==null&&(z===null||X)&&y.begin(C,z);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(U),U=Q.getCamera()),x.isScene===!0&&x.onBeforeRender(C,x,U,z),w=ue.get(x,f.length),w.init(U),w.state.textureUnits=Oe.getTextureUnits(),f.push(w),gr.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?wt.setFromArrayCamera(U):sr.setFromProjectionMatrix(gr,or,U.reversedDepth),At=this.localClippingEnabled,Mt=I.init(this.clippingPlanes,At),b=he.get(x,E.length),b.init(),E.push(b),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let ne=C.xr.getDepthSensingMesh();ne!==null&&Pl(ne,U,-1/0,C.sortObjects)}Pl(x,U,0,C.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),C.sortObjects===!0&&b.sort(te,ce),kt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,kt&&ve.addToRenderList(b,x),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&I.beginShadows();let V=w.state.shadowsArray;if(re.render(V,x,U),Mt===!0&&I.endShadows(),(G&&y.hasRenderPass())===!1){let ne=b.opaque,ge=b.transmissive;if(w.setupLights(),U.isArrayCamera){let de=U.cameras;if(ge.length>0)for(let ye=0,De=de.length;ye<De;ye++){let Be=de[ye];Ch(ne,ge,x,Be)}kt&&ve.render(x);for(let ye=0,De=de.length;ye<De;ye++){let Be=de[ye];Rh(b,x,Be,Be.viewport)}}else ge.length>0&&Ch(ne,ge,x,U),kt&&ve.render(x),Rh(b,x,U)}z!==null&&q===0&&(Oe.updateMultisampleRenderTarget(z),Oe.updateRenderTargetMipmap(z)),G&&y.end(C),x.isScene===!0&&x.onAfterRender(C,x,U),se.resetDefaultState(),J=-1,j=null,f.pop(),f.length>0?(w=f[f.length-1],Oe.setTextureUnits(w.state.textureUnits),Mt===!0&&I.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?b=E[E.length-1]:b=null,N!==null&&N.renderEnd()};function Pl(x,U,X,G){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)X=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){let ne=U.isArrayCamera?wt:sr;if(!x.frustumCulled||x.intersectsFrustum(ne)){G&&Rt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(gr);let ge=H.update(x),de=x.material;de.visible&&b.push(x,ge,de,X,Rt.z,null,U)}}else if(x.isMesh||x.isLine||x.isPoints){let ne=U.isArrayCamera?wt:sr;if(!x.frustumCulled||x.intersectsFrustum(ne)){let ge=H.update(x),de=x.material;if(G&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Rt.copy(x.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Rt.copy(ge.boundingSphere.center)),Rt.applyMatrix4(x.matrixWorld).applyMatrix4(gr)),Array.isArray(de)){let ye=ge.groups;for(let De=0,Be=ye.length;De<Be;De++){let je=ye[De],be=de[je.materialIndex];be&&be.visible&&b.push(x,ge,be,X,Rt.z,je,U)}}else de.visible&&b.push(x,ge,de,X,Rt.z,null,U)}}}let V=x.children;for(let ne=0,ge=V.length;ne<ge;ne++)Pl(V[ne],U,X,G)}function Rh(x,U,X,G){let{opaque:V,transmissive:ne,transparent:ge}=x;w.setupLightsView(X),Mt===!0&&I.setGlobalState(C.clippingPlanes,X),G&&le.viewport(Y.copy(G)),V.length>0&&Ms(V,U,X),ne.length>0&&Ms(ne,U,X),ge.length>0&&Ms(ge,U,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Ch(x,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let je=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new ur(1,1,{generateMipmaps:!0,type:je?Sr:Zt,minFilter:Ai,samples:Math.max(4,Et.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let V=w.state.transmissionRenderTarget[G.id],ne=G.viewport||Y;V.setSize(ne.z*C.transmissionResolutionScale,ne.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),de=C.getActiveCubeFace(),ye=C.getActiveMipmapLevel();C.setRenderTarget(V),C.getClearColor(W),Z=C.getClearAlpha(),Z<1&&C.setClearColor(16777215,.5),C.clear(),kt&&ve.render(X);let De=C.toneMapping;C.toneMapping=Lr;let Be=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),Mt===!0&&I.setGlobalState(C.clippingPlanes,G),Ms(x,X,G),Oe.updateMultisampleRenderTarget(V),Oe.updateRenderTargetMipmap(V),$e.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let be=0,Ye=U.length;be<Ye;be++){let ft=U[be],{object:tt,geometry:st,material:mt,group:Te}=ft;if(mt.side===ot&&tt.layers.test(G.layers)){let Wt=mt.side;mt.side=Dt,mt.needsUpdate=!0,Ph(tt,X,G,st,mt,Te),mt.side=Wt,mt.needsUpdate=!0,je=!0}}je===!0&&(Oe.updateMultisampleRenderTarget(V),Oe.updateRenderTargetMipmap(V))}C.setRenderTarget(ge,de,ye),C.setClearColor(W,Z),Be!==void 0&&(G.viewport=Be),C.toneMapping=De}function Ms(x,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,ne=x.length;V<ne;V++){let ge=x[V],{object:de,geometry:ye,group:De}=ge,Be=ge.material;Be.allowOverride===!0&&G!==null&&(Be=G),de.layers.test(X.layers)&&Ph(de,U,X,ye,Be,De)}}function Ph(x,U,X,G,V,ne){N!==null&&V.isNodeMaterial&&N.setObject(x,V),x.onBeforeRender(C,U,X,G,V,ne),x.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),V.onBeforeRender(C,U,X,G,x,ne),V.transparent===!0&&V.side===ot&&V.forceSinglePass===!1?(V.side=Dt,V.needsUpdate=!0,C.renderBufferDirect(X,U,G,V,x,ne),V.side=ni,V.needsUpdate=!0,C.renderBufferDirect(X,U,G,V,x,ne),V.side=ot):C.renderBufferDirect(X,U,G,V,x,ne),x.onAfterRender(C,U,X,G,V,ne)}function Lh(x){let U=0;for(let X of x)X.texture!==null&&U++;return U}function $a(x,U,X){U.isScene!==!0&&(U=Qt);let G=Ne.get(x),V=w.state.lights,ne=w.state.shadowsArray,ge=V.state.version,de=ee.getParameters(x,V.state,ne,U,X,w.state.lightProbeGridArray),ye=ee.getProgramCacheKey(de),De=G.programs;G.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Be=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;G.envMap=Lt.get(x.envMap||G.environment,Be),G.envMapRotation=G.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,De===void 0&&(x.addEventListener("dispose",Me),De=new Map,G.programs=De,G.programVariants=new Map);let je=De.get(ye);if(je!==void 0){if(G.currentProgram===je&&G.lightsStateVersion===ge)return Nh(x,de),je}else de.uniforms=ee.getUniforms(x),N!==null&&x.isNodeMaterial&&N.build(x,X,de),x.onBeforeCompile(de,C),je=ee.acquireProgram(de,ye),De.set(ye,je),G.uniforms=de.uniforms;let be=G.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(be.clippingPlanes=I.uniform),Nh(x,de),G.needsLights=Hv(x),G.lightsStateVersion=ge,G.needsLights&&(be.ambientLightColor.value=V.state.ambient,be.sunLights.value=V.state.sun,be.sunLightShadows.value=V.state.sunShadow,be.directionalLights.value=V.state.directional,be.directionalLightShadows.value=V.state.directionalShadow,be.spotLights.value=V.state.spot,be.spotLightShadows.value=V.state.spotShadow,be.rectAreaLights.value=V.state.rectArea,be.ltc_1.value=V.state.rectAreaLTC1,be.ltc_2.value=V.state.rectAreaLTC2,be.pointLights.value=V.state.point,be.pointLightShadows.value=V.state.pointShadow,be.hemisphereLights.value=V.state.hemi,be.sunShadowMatrix.value=V.state.sunShadowMatrix,be.sunShadowCascade.value=V.state.sunShadowCascade,be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,be.spotLightMatrix.value=V.state.spotLightMatrix,be.spotLightMap.value=V.state.spotLightMap,be.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Lh(w.state.lightProbeGridArray),G.currentProgram=je,G.uniformsList=null,je}function Bv(x,U,X,G,V){let ne=Ne.get(x),ge=ne.currentProgram.id+","+G+","+V,de=ne.programVariants.get(ge);return de===void 0?(de=$a(x,U,X),ne.programVariants.set(ge,de)):(ne.currentProgram=de,ne.uniformsList=null,ne.outputColorSpace=G,ne.toneMapping=V),de}function Uh(x){if(x.uniformsList===null){let U=x.currentProgram.getUniforms();x.uniformsList=Kn.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function Nh(x,U){let X=Ne.get(x);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function zv(x,U,X,G,V){U.isScene!==!0&&(U=Qt),Oe.resetTextureUnits();let ne=U.fog,ge=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,de=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:We.workingColorSpace,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=Lt.get(G.envMap||ge,ye),Be=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),be=!!X.morphAttributes.position,Ye=!!X.morphAttributes.normal,ft=!!X.morphAttributes.color,tt=Lr;G.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(tt=C.toneMapping);let st=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,mt=st!==void 0?st.length:0,Te=Ne.get(G),Wt=w.state.lights;if(Mt===!0&&(At===!0||x!==j)){let rt=x===j&&G.id===J;I.setState(G,x,rt)}let Si=!1,yi=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Wt.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==De||G.fog===!0&&Te.fog!==ne||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==I.numPlanes||Te.numIntersection!==I.numIntersection)||Te.vertexAlphas!==Be||Te.vertexTangents!==je||Te.morphTargets!==be||Te.morphNormals!==Ye||Te.morphColors!==ft||Te.morphTargetsCount!==mt||Te.numLightProbeGrids!==Lh(w.state.lightProbeGridArray)?Si=!0:(Te.outputColorSpace!==de||Te.toneMapping!==tt)&&(yi=!0):(Si=!0,Te.__version=G.version);let Ut=Te.currentProgram;(Si===!0||yi===!0)&&(Ut=yi===!0?Bv(G,U,V,de,tt):$a(G,U,V),N&&G.isNodeMaterial&&N.onUpdateProgram(G,Ut,Te));let xs=!1,ai=!1,Ei=!1,qe=Ut.getUniforms(),bt=Te.uniforms;if(le.useProgram(Ut.program)&&(xs=!0,ai=!0,Ei=!0),G.id!==J&&(J=G.id,ai=!0),xs||j!==x){le.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),qe.setValue(F,"projectionMatrix",x.projectionMatrix),qe.setValue(F,"viewMatrix",x.matrixWorldInverse);let rt=qe.map.cameraPosition;rt!==void 0&&rt.setValue(F,gt.setFromMatrixPosition(x.matrixWorld)),Et.logarithmicDepthBuffer&&qe.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&qe.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),j!==x&&(j=x,ai=!0,Ei=!0)}if(Te.needsLights&&(Wt.state.sunShadowMap.length>0&&qe.setValue(F,"sunShadowMap",Wt.state.sunShadowMap,Oe),Wt.state.directionalShadowMap.length>0&&qe.setValue(F,"directionalShadowMap",Wt.state.directionalShadowMap,Oe),Wt.state.spotShadowMap.length>0&&qe.setValue(F,"spotShadowMap",Wt.state.spotShadowMap,Oe),Wt.state.pointShadowMap.length>0&&qe.setValue(F,"pointShadowMap",Wt.state.pointShadowMap,Oe)),V.isSkinnedMesh){qe.setOptional(F,V,"bindMatrix"),qe.setOptional(F,V,"bindMatrixInverse");let rt=V.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),qe.setValue(F,"boneTexture",rt.boneTexture,Oe))}V.isBatchedMesh&&(qe.setOptional(F,V,"batchingTexture"),qe.setValue(F,"batchingTexture",V._matricesTexture,Oe),qe.setOptional(F,V,"batchingIdTexture"),qe.setValue(F,"batchingIdTexture",V._indirectTexture,Oe),qe.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&qe.setValue(F,"batchingColorTexture",V._colorsTexture,Oe));let Mr=X.morphAttributes;if((Mr.position!==void 0||Mr.normal!==void 0||Mr.color!==void 0)&&we.update(V,X,Ut),(ai||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,qe.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(bt.envMapIntensity.value=U.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=tv()),ai){if(qe.setValue(F,"toneMappingExposure",C.toneMappingExposure),Te.needsLights&&Vv(bt,Ei),ne&&G.fog===!0&&K.refreshFogUniforms(bt,ne),K.refreshMaterialUniforms(bt,G,pe,oe,w.state.transmissionRenderTarget[x.id]),Te.needsLights&&Te.numLightProbeGrids>0){let rt=A,Nt=0;for(let Pr of w.state.lightProbeGridArray)Pr.texture!==null&&(rt.textures[Nt]=Pr.texture,rt.min[Nt]=Pr.boundingBox.min,rt.max[Nt]=Pr.boundingBox.max,rt.resolution[Nt]=Pr.resolution,rt.intensity[Nt]=Pr.intensity,Nt++);for(let Pr in rt)rt[Pr].length=Nt;bt.probesSH.value=rt.textures,bt.probesMin.value=rt.min,bt.probesMax.value=rt.max,bt.probesResolution.value=rt.resolution,bt.probesIntensity.value=rt.intensity}Kn.upload(F,Uh(Te),bt,Oe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Kn.upload(F,Uh(Te),bt,Oe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&qe.setValue(F,"center",V.center),qe.setValue(F,"modelViewMatrix",V.modelViewMatrix),qe.setValue(F,"normalMatrix",V.normalMatrix),qe.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let rt=G.uniformsGroups;for(let Nt=0,Pr=rt.length;Nt<Pr;Nt++){let Ih=rt[Nt];Se.update(Ih,Ut),Se.bind(Ih,Ut)}}return Ut}function Vv(x,U){x.ambientLightColor.needsUpdate=U,x.sunLights.needsUpdate=U,x.sunLightShadows.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function Hv(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(x,U,X){let G=Ne.get(x);G.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ne.get(x.texture).__webglTexture=U,Ne.get(x.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){let X=Ne.get(x);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(x,U=0,X=0){z=x,B=U,q=X;let G=null,V=!1,ne=!1;if(x){let ge=Ne.get(x);if(ge.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,ge.__webglFramebuffer),Y.copy(x.viewport),me.copy(x.scissor),Ee=x.scissorTest,le.viewport(Y),le.scissor(me),le.setScissorTest(Ee),J=-1;return}else if(ge.__webglFramebuffer===void 0)Oe.setupRenderTarget(x);else if(ge.__hasExternalTextures)Oe.rebindTextures(x,Ne.get(x.texture).__webglTexture,Ne.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let De=x.depthTexture;if(ge.__boundDepthTexture!==De){if(De!==null&&Ne.has(De)&&(x.width!==De.image.width||x.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(x)}}let de=x.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(ne=!0);let ye=Ne.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ye[U])?G=ye[U][X]:G=ye[U],V=!0):x.samples>0&&Oe.useMultisampledRTT(x)===!1?G=Ne.get(x).__webglMultisampledFramebuffer:Array.isArray(ye)?G=ye[X]:G=ye,Y.copy(x.viewport),me.copy(x.scissor),Ee=x.scissorTest}else Y.copy(Ae).multiplyScalar(pe).round(),me.copy(xe).multiplyScalar(pe).round(),Ee=lt;if(X!==0&&(G=L),le.bindFramebuffer(F.FRAMEBUFFER,G)&&le.drawBuffers(x,G),le.viewport(Y),le.scissor(me),le.setScissorTest(Ee),V){let ge=Ne.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,X)}else if(ne){let ge=U;for(let de=0;de<x.textures.length;de++){let ye=Ne.get(x.textures[de]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+de,ye.__webglTexture,X,ge)}}else if(x!==null&&X!==0){let ge=Ne.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,X)}J=-1};function Dh(x){let U=Ne.get(x);return(U.__readFormat!==x.format||U.__readType!==x.type)&&(U.__readFormat=x.format,U.__readType=x.type,U.__formatReadable=Et.textureFormatReadable(x.format),U.__typeReadable=Et.textureTypeReadable(x.type)),U}this.readRenderTargetPixels=function(x,U,X,G,V,ne,ge,de=0){if(!(x&&x.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ge!==void 0&&(ye=ye[ge]),Array.isArray(ye)&&(ye=ye[0]),ye){let De=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,ye);try{let Be=x.textures[de],je=Be.format,be=Be.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);let Ye=Dh(Be);if(Ye.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-G&&X>=0&&X<=x.height-V&&F.readPixels(U,X,G,V,$.convert(je),$.convert(be),ne)}finally{le.bindFramebuffer(F.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(x,U,X,G,V,ne,ge,de=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ge!==void 0&&(ye=ye[ge]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=x.width-G&&X>=0&&X<=x.height-V){let De=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,ye);let Be=x.textures[de],je=Be.format,be=Be.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);let Ye=Dh(Be);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.bufferData(F.PIXEL_PACK_BUFFER,ne.byteLength,F.STREAM_READ),F.readPixels(U,X,G,V,$.convert(je),$.convert(be),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(F.READ_FRAMEBUFFER,De);let tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ld(F,tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ne),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ft),F.deleteSync(tt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,X=0){let G=Math.pow(2,-X),V=Math.floor(x.image.width*G),ne=Math.floor(x.image.height*G),ge=U!==null?U.x:0,de=U!==null?U.y:0;Oe.setTexture2D(x,0),le.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,ge,de,V,ne),le.unbindTexture()},this.copyTextureToTexture=function(x,U,X=null,G=null,V=0,ne=0){let ge,de,ye,De,Be,je,be,Ye,ft,tt=x.isCompressedTexture?x.mipmaps[ne]:x.image;if(X!==null)ge=X.max.x-X.min.x,de=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Be=X.min.y,je=X.isBox3?X.min.z:0;else{let qe=Math.pow(2,-V);ge=Math.floor(x.width*qe),de=Math.floor(x.height*qe),x.isDataArrayTexture?ye=tt.depth:x.isData3DTexture?ye=Math.floor(tt.depth*qe):ye=1,De=0,Be=0,je=0}G!==null?(be=G.x,Ye=G.y,ft=G.z):(be=0,Ye=0,ft=0);let st=$.convert(U.format),mt=$.convert(U.type),Te;U.isData3DTexture?(Oe.setTexture3D(U,0),Te=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Oe.setTexture2DArray(U,0),Te=F.TEXTURE_2D_ARRAY):(Oe.setTexture2D(U,0),Te=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Wt=le.getParameter(F.UNPACK_ROW_LENGTH),Si=le.getParameter(F.UNPACK_IMAGE_HEIGHT),yi=le.getParameter(F.UNPACK_SKIP_PIXELS),Ut=le.getParameter(F.UNPACK_SKIP_ROWS),xs=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,tt.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,tt.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,De),le.pixelStorei(F.UNPACK_SKIP_ROWS,Be),le.pixelStorei(F.UNPACK_SKIP_IMAGES,je);let ai=x.isDataArrayTexture||x.isData3DTexture,Ei=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){let qe=Ne.get(x),bt=Ne.get(U),Mr=Ne.get(qe.__renderTarget),rt=Ne.get(bt.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,Mr.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Nt=0;Nt<ye;Nt++)ai&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(x).__webglTexture,V,je+Nt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,ne,ft+Nt)),F.blitFramebuffer(De,Be,De+ge,Be+de,be,Ye,be+ge,Ye+de,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||x.isRenderTargetTexture||Ne.has(x)){let qe=Ne.get(x),bt=Ne.get(U);le.bindFramebuffer(F.READ_FRAMEBUFFER,P),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let Mr=0;Mr<ye;Mr++)ai?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,V,je+Mr):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,V),Ei?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,ne,ft+Mr):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,ne),V!==0?F.blitFramebuffer(De,Be,De+ge,Be+de,be,Ye,be+ge,Ye+de,F.COLOR_BUFFER_BIT,F.NEAREST):Ei?F.copyTexSubImage3D(Te,ne,be,Ye,ft+Mr,De,Be,ge,de):F.copyTexSubImage2D(Te,ne,be,Ye,De,Be,ge,de);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ei?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(Te,ne,be,Ye,ft,ge,de,ye,st,mt,tt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,ne,be,Ye,ft,tt.width,tt.height,ye,st,tt.data):F.texSubImage3D(Te,ne,be,Ye,ft,ge,de,ye,st,mt,tt):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ne,be,Ye,ge,de,st,mt,tt.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ne,be,Ye,tt.width,tt.height,st,tt.data):F.texSubImage2D(F.TEXTURE_2D,ne,be,Ye,ge,de,st,mt,tt);le.pixelStorei(F.UNPACK_ROW_LENGTH,Wt),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Si),le.pixelStorei(F.UNPACK_SKIP_PIXELS,yi),le.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),le.pixelStorei(F.UNPACK_SKIP_IMAGES,xs),ne===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),le.unbindTexture()},this.initRenderTarget=function(x){Ne.get(x).__webglFramebuffer===void 0&&Oe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Oe.setTextureCube(x,0):x.isData3DTexture?Oe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Oe.setTexture2DArray(x,0):Oe.setTexture2D(x,0),le.unbindTexture()},this.resetState=function(){B=0,q=0,z=null,le.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}},iv="./sky.jpg",av="./rock.jpg",Wv="";function nv({scene:e,groupAt:t,frame:r,box:i,mat:a,flat:n,glowTex:s,onStatus:o}){const c=document.createElement("canvas");c.width=1920,c.height=1080;const p=c.getContext("2d"),h=new Vn(c);h.colorSpace=xt;const g=(W,Z,ae,oe,pe)=>{const te=document.createElement("canvas");te.width=1920,te.height=1080;const ce=te.getContext("2d"),Ae=ce.createLinearGradient(0,0,1920,1080);Ae.addColorStop(0,W),Ae.addColorStop(1,Z),ce.fillStyle=Ae,ce.fillRect(0,0,1920,1080),ce.globalAlpha=.14,ce.fillStyle=ae;for(let xe=0;xe<7;xe++)ce.beginPath(),ce.arc(1920*(xe*.37%1),1080*(xe*.53%1),40+xe*22,0,7),ce.fill();return ce.globalAlpha=1,ce.fillRect(1920*.38,1080*.66,1920*.24,8),ce.textAlign="center",ce.fillStyle="#fff",ce.font="800 160px sans-serif",ce.fillText(oe,1920/2,1080*.5),ce.fillStyle=ae,ce.font="500 64px sans-serif",ce.fillText(pe,1920/2,1080*.8),te},_=[g("#121a36","#44246d","#62ffd0","TU MARCA","EN MOVIMIENTO"),g("#3b0d4f","#b20de9","#ffd36b","IMMERSA RUSH","JUEGA CON TODA LA SALA"),g("#062b33","#0f6f68","#9effe7","PATROCINA","ESTE NIVEL")];let v={},m=null,d=null,S=null,A=_,b="Im\xE1genes de muestra",w=-1,E=new Map,f="ready",y=0;const C=4.2,O=.9,N=(W,Z,ae,oe,pe)=>{const te=W.width,ce=W.height,Ae=Math.max(1920/te,1080/ce)*(1.04+.1*(ae?Z:1-Z)),xe=te*Ae,lt=ce*Ae;p.globalAlpha=oe,p.drawImage(W,(1920-xe)*(ae?Z:1-Z)+pe,(1080-lt)/2,xe,lt),p.globalAlpha=1};function L(W){if(W-w<1/15&&y===0)return;w=W,y=0;const Z=A.length,ae=W/C,oe=Math.floor(ae)%Z,pe=ae%1,te=Math.max(0,(pe*C-(C-O))/O);if(p.fillStyle="#0c1128",p.fillRect(0,0,1920,1080),N(A[oe],.15+pe*.7,oe%2,1,0),te>0){const xe=te*te*(3-2*te);N(A[(oe+1)%Z],.15*xe,(oe+1)%2,xe,(1-xe)*1920*.12),p.fillStyle="rgba(150,255,230,"+.35*Math.sin(xe*Math.PI)+")",p.fillRect(1920*(xe*1.3-.15),0,1920*.04,1080)}const ce=W*.28%2.6-.8,Ae=p.createLinearGradient(1920*ce,0,1920*(ce+.22),1080*.4);Ae.addColorStop(0,"rgba(255,255,255,0)"),Ae.addColorStop(.5,"rgba(255,255,255,.10)"),Ae.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=Ae,p.fillRect(0,0,1920,1080),h.needsUpdate=!0}const P=a(1581101,{metalness:.76,roughness:.38}),D=n(10383592),B=n(526864),q=new Zi(1,1);function z(W,Z,ae,oe){const pe=14.4*oe,te=8.1*oe,ce=t(Z,ae,te*.5+1.6);ce.rotateY(ae>0?-.22:.22),ce.add(i(pe+.55,te+.55,.55,P,0,0,-.12),i(pe+.04,te+.04,.06,B,0,0,.2),i(pe+.28,.085,.055,D,0,te*.5+.12,.23),i(pe+.28,.085,.055,D,0,-te*.5-.12,.23));for(const lt of[-1,1])ce.add(i(.08,te+.15,.05,D,lt*(pe*.5+.12),0,.23),i(.6,34,.6,P,lt*pe*.31,-te*.5-17,-.35),i(1.4,.5,1.2,P,lt*pe*.31,-te*.5-.5,-.35));ce.add(i(pe*.62,.3,.3,P,0,-te*.5-2.6,-.35));const Ae=new Je(q,new mi({map:h,toneMapped:!1,fog:!0}));Ae.scale.set(pe,te,1),Ae.position.z=.26,ce.add(Ae);const xe=new fi(new $r({map:s,color:8938469,opacity:.21,depthWrite:!1,transparent:!0,blending:Yt}));xe.position.set(0,te*.5,.3),xe.scale.set(pe*.94,1.7,1),ce.add(xe),e.add(ce),E.set(W,{kind:W,distance:Z,group:ce,material:Ae.material})}z("start",32,18.8,1.12),z("course",492,18.8,1.14);async function J(W){const Z=oe=>typeof oe=="string"&&oe.startsWith("/rush-assets/"),ae=Object.entries(W||{}).filter(([oe])=>["start","course","finish"].includes(oe));await Promise.all(ae.map(async([oe,pe])=>{if(!Array.isArray(pe))return;const te=await Promise.all(pe.slice(0,6).map(async ce=>{if(!Z(ce.url))return null;if(ce.type==="video/mp4")return{video:ce.url};if(!["image/jpeg","image/png","image/webp"].includes(ce.type))return null;const Ae=new Image;Ae.src=ce.url;try{return await Ae.decode(),Ae}catch{return null}}));v[oe]=te.filter(Boolean),m=null}))}function j(){d&&(d.pause(),d.removeAttribute("src"),d.load(),d=null),S&&(S.dispose(),S=null);for(const W of E.values())W.material.map=h,W.material.needsUpdate=!0}function Y(W){if(m===W)return;j(),m=W;const Z=v[W]||[];if(Z[0]?.video){d=document.createElement("video"),d.muted=!0,d.loop=!0,d.playsInline=!0,d.preload="auto",d.src=Z[0].video;const ae=d;S=new Sp(d),S.colorSpace=xt;for(const oe of E.values())oe.kind===W&&(oe.material.map=S,oe.material.needsUpdate=!0);d.addEventListener("error",()=>{d===ae&&(j(),A=_,y=1)},{once:!0}),d.play().catch(()=>{d===ae&&(j(),A=_,y=1)})}else A=Z.length?Z:_,y=1;w=-1}async function me(){}function Ee(){const W=E.get("finish");W&&(e.remove(W.group),W.material.dispose(),W.group.traverse(Z=>{Z.isSprite&&Z.material.dispose()}),E.delete("finish"))}return o?.(b),L(0),{load:me,configure:J,finish(W){Ee(),z("finish",W+32,0,1.48),E.get("finish").group.position.addScaledVector(r(W+32).u,2.5)},reset(){Ee(),m=null,j();for(const W of E.values())W.group.visible=!0},update(W,Z){f=Z;let ae=Z==="complete"?"finish":Z==="training"||Z==="ready"||Z==="countdown"?"start":null;for(const oe of E.values()){if(oe.kind==="finish")continue;const pe=oe.distance-W;Z==="running"&&(oe.group.visible=pe>=-24,pe>=-4&&pe<=160&&(ae=oe.kind))}ae?(Y(ae),d||L(performance.now()/1e3)):d&&(j(),m=null),d&&(Z==="paused"?d.pause():d.paused&&d.play().catch(()=>{}))},info:()=>({placements:[...E.keys()],images:A.length,sourceName:b,phase:f})}}var zt=Object.freeze({goal:10,speed:29,roadWidth:23,gateWidth:7.4,gateHeight:4.8,spacing:90,shipHalfWidth:1.55,maxLateral:9,lateralSpeed:7.8,steerTau:.105}),Wc=[-2.7,3.4,0,-5.1,4.3,-2.5,5.2,1,-4.3,3,-5.2,.5,5,-2];function $n(e){return{index:e,distance:65+e*zt.spacing,offset:Wc[e%Wc.length],width:zt.gateWidth}}function al(){return{distance:0,lateral:0,steer:0,hit:0,miss:0,attempts:0,index:0,complete:!1}}function sv(e,t,r){if(e.complete)return[];r=Math.max(0,Math.min(r,.05));let i=e.distance,a=e.lateral;e.steer+=(Math.max(-1,Math.min(1,t))-e.steer)*(1-Math.exp(-r/zt.steerTau)),e.lateral=Math.max(-zt.maxLateral,Math.min(zt.maxLateral,e.lateral+e.steer*zt.lateralSpeed*r)),e.distance+=zt.speed*r;let n=[];for(;e.distance>=$n(e.index).distance&&!e.complete;){let s=$n(e.index++),o=Math.max(0,Math.min(1,(s.distance-i)/Math.max(1e-4,e.distance-i))),l=a+(e.lateral-a)*o,u=Math.abs(l-s.offset)<=s.width/2-zt.shipHalfWidth;e.attempts++,u?e.hit++:e.miss++,e.complete=e.hit>=zt.goal,n.push({gate:s,good:u,complete:e.complete})}return n}var Re=e=>document.getElementById(e),{PI:Rr,sin:ir,cos:Oa,abs:Xv}=Math,mr=(e=0,t=0,r=0)=>new k(e,t,r),jv=uu.clamp,Fa=uu.lerp,nl=(e,t)=>1-Math.exp(-e*t),ov=Array.from({length:10},()=>{let e=document.createElement("i");return e.className="bar",Re("bars").appendChild(e),e}),He=al(),Qe="ready",kr=0,sl=0,Ba=0,qt=!0,Xc=!1,jc=!1,Qn=!1,ol=new Set;function za(e){let t=e>>>0;return()=>{t+=1831565813;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}var es=()=>{Re("progress").textContent=String(He.hit).padStart(2,"0")+" / 10",ov.forEach((e,t)=>e.classList.toggle("on",t<He.hit))};function ts(e){Re("sponsor-select").disabled=e,Re("pause").disabled=!e&&Qe!=="paused",Re("pause").textContent=Qe==="paused"?"Continuar":"Pausa",Re("keys").hidden=!e,Re("touch").hidden=!e,Re("steermeter").hidden=!e}function ll(e,t,r,i){let a=Re("panel");a.classList.remove("welcome"),a.innerHTML="";let n=document.createElement("h1");n.textContent=e;let s=document.createElement("p");s.innerHTML=t;let o=document.createElement("button");o.textContent=r,o.onclick=i,a.append(n,s,o),a.hidden=!1}var Vt,Va,Ha;function Ga(){if(qt)try{if(!Vt){Vt=new(window.AudioContext||window.webkitAudioContext),Va=Vt.createGain(),Va.gain.value=0;let e=Vt.createBiquadFilter();e.type="lowpass",e.frequency.value=145,Ha=Vt.createOscillator(),Ha.type="sawtooth",Ha.frequency.value=48,Ha.connect(e).connect(Va).connect(Vt.destination),Ha.start()}Vt.resume().catch(()=>{})}catch{}}function $t(e){Vt&&Va&&Va.gain.setTargetAtTime(e&&qt?.022:0,Vt.currentTime,.18)}function qc(e,t=!1){if(!qt||!Vt||Vt.state!=="running")return;let r=Vt.currentTime;(t?[.22,.45]:[e?.2:.29]).forEach((i,a)=>{let n=Vt.createOscillator(),s=Vt.createGain();n.type=e?"sine":"triangle",n.frequency.setValueAtTime(e?t?510+a*290:610:205,r+a*.12),n.frequency.exponentialRampToValueAtTime(e?t?860+a*540:1210:82,r+a*.12+i*.8),s.gain.setValueAtTime(1e-4,r+a*.12),s.gain.exponentialRampToValueAtTime(e?.12:.085,r+a*.12+.025),s.gain.exponentialRampToValueAtTime(1e-4,r+a*.12+i),n.connect(s).connect(Vt.destination),n.start(r+a*.12),n.stop(r+a*.12+i+.02)})}var at;try{at=new rv({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(e){throw Re("unsupported").classList.add("show"),e}at.setSize(innerWidth,innerHeight),at.setPixelRatio(Math.min(devicePixelRatio||1,1920/Math.max(1,innerWidth),1080/Math.max(1,innerHeight))),at.outputColorSpace=xt,at.toneMapping=Cs,at.toneMappingExposure=1.24,Re("view").appendChild(at.domElement);var pt=new Eu;pt.background=new ze("#566f9d"),pt.fog=new op("#626683",.0035);var Ht=new fr(62,innerWidth/innerHeight,.1,1100),rs=new Xp(11653119,3683916,2.15);pt.add(rs);var ka=new lc(16761762,2.3);ka.position.set(78,54,-40),pt.add(ka);var is=new lc(9552127,1.45);is.position.set(-65,40,70),pt.add(is);var as=0,Yc=new Wp,ns=Yc.load(iv,e=>{as++;let t=e.clone();t.mapping=pa,t.needsUpdate=!0,pt.environment=t,pt.environmentIntensity=.22});ns.colorSpace=xt,ns.minFilter=Tt;var Wa=Yc.load(av,()=>{as++});Wa.colorSpace=xt,Wa.wrapS=Wa.wrapT=wi,Wa.anisotropy=Math.min(at.capabilities.getMaxAnisotropy(),4);var ul=new Je(new ju(750,40,26),new jt({side:Dt,depthWrite:!1,uniforms:{skyMap:{value:ns}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D skyMap;varying vec3 d;void main(){
 vec3 n=normalize(d);float yaw=atan(n.x,-n.z);float pitch=asin(clamp(n.y,-1.,1.));
 vec2 uv=vec2(.54+yaw/3.8, .39+pitch*.57);uv=clamp(uv,vec2(.004),vec2(.996));
 vec3 base=texture2D(skyMap,uv).rgb;float l=dot(base,vec3(.299,.587,.114));vec3 sky=mix(vec3(.95,.52,.30),vec3(.24,.52,.95),smoothstep(-.01,.11,n.y));sky=mix(sky,vec3(.025,.16,.62),smoothstep(.09,.38,n.y));sky=mix(sky,vec3(.92,.74,.70),smoothstep(.1,.55,l)*.65);float sd=distance(n,normalize(vec3(.16,.035,-1.)));sky+=vec3(.8,.42,.16)*exp(-sd*10.)+vec3(3.,2.4,1.6)*smoothstep(.028,.018,sd);gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
}`}));ul.renderOrder=-100,pt.add(ul);var ei=new Je(new Zi(550,1600),new jt({uniforms:{time:{value:0}},vertexShader:"varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:"varying vec3 P;uniform float time;void main(){float u=sin(P.x*.68+P.z*.062+time*.65)*.5+.5;float v=sin(P.z*.4+P.x*.19-time*.8)*.5+.5;vec3 col=mix(vec3(.08,.16,.29),vec3(.29,.43,.56),pow(u*v,4.));gl_FragColor=vec4(col,1.); }"}));ei.rotation.x=-Rr/2,ei.position.set(0,-25,-500),pt.add(ei);function ar(e){let t=28*ir(e/105)+15*ir(e/64),r=15+3.2*ir(e/95)+1.7*ir(e/56),i=28/105*Oa(e/105)+15/64*Oa(e/64),a=3.2/95*Oa(e/95)+1.7/56*Oa(e/56),n=mr(i,a,-1).normalize(),s=mr(1,0,i).normalize(),o=s.clone().cross(n).normalize(),l=.045*ir(e/58)+.032*ir(e/115);return s.applyAxisAngle(n,l),o.applyAxisAngle(n,l),{p:mr(t,r,-e),f:n,r:s,u:o}}function cl(e,t=0,r=0){let i=ar(e);return i.p.addScaledVector(i.r,t).addScaledVector(i.u,r)}function ia(e,t){e.quaternion.setFromRotationMatrix(new it().makeBasis(t.r,t.u,t.f.clone().negate()))}function aa(e,t=0,r=0){let i=new tr,a=ar(e);return i.position.copy(a.p).addScaledVector(a.r,t).addScaledVector(a.u,r),ia(i,a),i}var Gt=(e,t={})=>new Zu({color:e,roughness:.72,metalness:.25,...t}),nr=(e,t={})=>new mi({color:e,toneMapped:!1,...t}),lv=(()=>{let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),r=t.createImageData(e.width,e.height),i=za(7423);for(let n=0;n<e.height;n++)for(let s=0;s<e.width;s++){let o=4*(n*e.width+s),l=(i()-.5)*6,u=n%128<2||n%128>126?-12:0,c=Math.abs(s/512-.5)*10;r.data[o]=51+l+u-c,r.data[o+1]=60+l+u-c,r.data[o+2]=77+l+u-c,r.data[o+3]=255}t.putImageData(r,0,0),t.strokeStyle="#8593ab22",t.lineWidth=1;for(let n=0;n<512;n+=64)t.beginPath(),t.moveTo(n+.5,0),t.lineTo(n+.5,512),t.stroke();let a=new Vn(e);return a.colorSpace=xt,a.wrapT=wi,a.anisotropy=Math.min(at.capabilities.getMaxAnisotropy(),4),a})(),vi=Gt(16777215,{map:lv,roughness:.66,metalness:.27,envMapIntensity:.23}),qv=Gt(2502980,{roughness:.39,metalness:.66,side:ot}),Yv=nr(13671167),Zv=nr(15265279),uv=nr(7701672),Kv=new jt({transparent:!0,depthWrite:!1,blending:Yt,side:ot,vertexShader:"varying vec2 V;void main(){V=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 V;void main(){float a=pow(1.-abs(V.x*2.-1.),3.)*.34;gl_FragColor=vec4(.55,.12,.95,a);}"}),cv=Gt(3421778,{roughness:.8,metalness:.4}),Xa=[10400459,11713480,9150399,12761533,9477054];function Zc(e){const t=Gt(e,{flatShading:!0,roughness:.9,metalness:0,vertexColors:!0});return t.onBeforeCompile=r=>{r.uniforms.rockMap={value:Wa},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 rockWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 rp=vec4(position,1.);
#ifdef USE_INSTANCING
rp=instanceMatrix*rp;
#endif
rockWorld=(modelMatrix*rp).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 rockWorld;uniform sampler2D rockMap;
vec3 tri(vec3 p,vec3 w,float s){return texture2D(rockMap,p.zy/s).rgb*w.x+texture2D(rockMap,p.xz/s).rgb*w.y+texture2D(rockMap,p.xy/s).rgb*w.z;}
float rh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float rn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rh(i),rh(i+vec2(1,0)),f.x),mix(rh(i+vec2(0,1)),rh(i+1.),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gn=normalize(cross(dFdx(rockWorld),dFdy(rockWorld)));vec3 w=pow(abs(gn),vec3(5.));w/=max(.001,w.x+w.y+w.z);
vec3 sA=tri(rockWorld,w,17.),sB=texture2D(rockMap,(w.y>.5?rockWorld.xz:vec2(rockWorld.x+rockWorld.z,rockWorld.y))/3.7).rgb;
float la=dot(sA,vec3(.33)),lb=dot(sB,vec3(.33));
float warp=rn2(rockWorld.xz*.07)*3.;
float strata=rn2(vec2(rockWorld.y*.55+warp,1.))*.6+rn2(vec2(rockWorld.y*2.1+warp,7.))*.4;
vec3 stone=mix(vec3(.20,.08,.045),vec3(.62,.27,.11),smoothstep(.25,.8,strata));
stone=mix(stone,vec3(.88,.55,.28),smoothstep(.62,.8,rn2(vec2(rockWorld.y*.9+warp,23.))));
stone*=(.45+la*1.7)*(.55+lb*1.35);
float top=smoothstep(.55,.9,abs(gn.y))*smoothstep(.3,.7,rn2(rockWorld.xz*.45));
stone=mix(stone,vec3(.07,.15,.06)*(.6+lb*1.6),top*.85);
stone*=mix(.7,1.,smoothstep(-24.,-4.,rockWorld.y));
diffuseColor.rgb*=stone*1.9;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
float detail=lb*.75+la*.9+rn2(rockWorld.xy*3.+rockWorld.z*2.)*.12;
vec3 dxp=dFdx(-vViewPosition),dyp=dFdy(-vViewPosition);vec3 r1=cross(dyp,normal),r2=cross(normal,dxp);float det=dot(dxp,r1);
normal=normalize(abs(det)*normal-sign(det)*(dFdx(detail)*r1+dFdy(detail)*r2));`)},t}var hv=Zc(16777215),dv=Zc(10595266),Kc=new jt({transparent:!0,side:ot,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 void main(){float x=v.x,y=v.y;float edge=smoothstep(0.,.10,x)*smoothstep(1.,.90,x);
 float fall=noise(vec2(x*42.,y*3.+time*2.3))*.5+noise(vec2(x*104.,y*12.+time*6.))*.31+noise(vec2(x*13.,y*6.+time*2.8))*.19;
 float strand=pow(clamp(fall,0.,1.),2.);float spray=noise(vec2(x*130.,y*37.+time*12.5));
 vec3 c=mix(vec3(.04,.25,.46),vec3(.68,.94,1.),clamp(strand*1.5+spray*.25,0.,1.));
 float alpha=edge*(.50+.46*fall)*smoothstep(0.,.13,y);
 gl_FragColor=vec4(c,alpha);}`}),Jc=new Gr(1,1,1),$c=new Gr(.1,.025,2.4),hl=(()=>{const e=za(5815),t=22,r=30,i=[],a=[],n=[],s=[],o=(h,g,_)=>{const v=Math.sin(h*127.1+g*311.7+_*74.7)*43758.5453;return v-Math.floor(v)},l=(h,g,_)=>{const v=Math.floor(h),m=Math.floor(g),d=Math.floor(_);let S=h-v,A=g-m,b=_-d;S=S*S*(3-2*S),A=A*A*(3-2*A),b=b*b*(3-2*b);const w=(E,f,y)=>E+(f-E)*y;return w(w(w(o(v,m,d),o(v+1,m,d),S),w(o(v,m+1,d),o(v+1,m+1,d),S),A),w(w(o(v,m,d+1),o(v+1,m,d+1),S),w(o(v,m+1,d+1),o(v+1,m+1,d+1),S),A),b)},u=(h,g,_)=>{let v=0,m=.55,d=1;for(let S=0;S<4;S++){const A=1-Math.abs(l(h*d,g*d,_*d)*2-1);v+=A*A*m,m*=.52,d*=2.13}return v};for(let h=0;h<t;h++){const g=h/(t-1),_=g*9+l(g*7,1,2)*1.4,v=Math.floor(_),m=o(v,3,9);for(let d=0;d<r;d++){const S=d*2*Rr/r,A=Oa(S),b=ir(S),w=l(A*1.3+3,g*2.2,b*1.3)-.5,E=u(A*2.6+7,g*3.4,b*2.6),f=u(A*6.5,g*.9,b*6.5);let y=1.04-.1*g+w*.42+(E-.45)*.26+(f-.45)*.34+(m-.5)*.11;h===t-1&&(y*=.86),i.push([y*A,g-.5+(h===t-1?(l(A*3,5,b*3)-.5)*.09:0),y*b]);const C=.62+m*.48+(E-.45)*.35+(e()-.5)*.07,O=(o(v,8,1)-.5)*.1;a.push([C*(1+O),C,C*(1-O)])}}const c=(h,g,_)=>{for(const v of[h,g,_])n.push(...i[v]),s.push(...a[v])};for(let h=0;h<t-1;h++)for(let g=0;g<r;g++){const _=h*r+g,v=h*r+(g+1)%r,m=(h+1)*r+g,d=(h+1)*r+(g+1)%r;c(_,m,v),c(v,m,d)}for(let h=1;h<r-1;h++){const g=(t-1)*r;c(g,g+h+1,g+h),c(0,h,h+1)}const p=new Ot;return p.setAttribute("position",new Ke(n,3)),p.setAttribute("color",new Ke(s,3)),p.computeVertexNormals(),p.computeBoundingSphere(),p})(),Qc=new Zi(1,1,1,1),eh=new yp(1,32),pv=new Gr(1,1,1),ti=(()=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),r=t.createRadialGradient(64,64,1,64,64,62);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.25,"rgba(255,255,255,.42)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,128,128),new Vn(e)})(),fv=new $r({map:ti,color:6479871,transparent:!0,opacity:.45,depthWrite:!1,blending:Yt});function vt(e,t,r,i,a=0,n=0,s=0){let o=new Je(Jc,i);return o.scale.set(e,t,r),o.position.set(a,n,s),o}function mv(e,t,r,i,a,n){let s=[],o=[],l=[],u=[],c=Math.ceil((t-e)/3);for(let h=0;h<=c;h++){let g=Fa(e,t,h/c),_=ar(g);for(let v of[r,i]){let m=_.p.clone().addScaledVector(_.r,v).addScaledVector(_.u,a);s.push(m.x,m.y,m.z),o.push(_.u.x,_.u.y,_.u.z),l.push(v===r?0:1,g/20)}if(h<c){let v=h*2;u.push(v,v+1,v+2,v+1,v+3,v+2)}}let p=new Ot;return p.setAttribute("position",new Ke(s,3)),p.setAttribute("normal",new Ke(o,3)),p.setAttribute("uv",new Ke(l,2)),p.setIndex(u),p.computeBoundingSphere(),new Je(p,n)}function Jv(e,t,r,i,a,n){let s=[],o=[],l=[],u=Math.ceil((t-e)/3);for(let p=0;p<=u;p++){let h=Fa(e,t,p/u),g=ar(h);for(let _ of[i,a]){let v=g.p.clone().addScaledVector(g.r,r).addScaledVector(g.u,_);s.push(v.x,v.y,v.z),o.push(_===i?0:1,h/20)}if(p<u){let _=p*2;l.push(_,_+2,_+1,_+1,_+2,_+3)}}let c=new Ot;return c.setAttribute("position",new Ke(s,3)),c.setAttribute("uv",new Ke(o,2)),c.setIndex(l),c.computeVertexNormals(),new Je(c,n)}var gv=(()=>{const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),r=za(77);t.fillStyle="#8b8690",t.fillRect(0,0,256,256);for(let a=0;a<5200;a++){const n=95+r()*90|0;t.fillStyle="rgba("+n+","+n+","+(n+6)+",.35)",t.fillRect(r()*256,r()*256,1+r()*3,1+r()*3)}for(let a=0;a<40;a++)t.fillStyle="rgba(30,22,30,"+(.05+r()*.12)+")",t.fillRect(r()*256,0,1+r()*7,90+r()*160);t.fillStyle="#2b2833",t.fillRect(0,0,256,5),t.fillStyle="#c9c4cc",t.fillRect(0,5,256,2);const i=new Vn(e);return i.colorSpace=xt,i.wrapS=i.wrapT=wi,i.anisotropy=4,i})(),$v=Gt(16777215,{map:gv,roughness:.78,metalness:.08,side:ot}),Qv=Gt(10134456,{roughness:.32,metalness:.85}),eM=new jt({transparent:!0,depthWrite:!1,side:ot,vertexShader:"varying vec2 V;void main(){V=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 V;void main(){gl_FragColor=vec4(0.,0.,0.,pow(V.x,2.)*.72);}"}),tM=new Gr(.14,.62,.14);function ja(e,t,r,i,a,n){const s=Math.ceil((t-e)/(n||3)),o=[],l=[],u=[],c=[];for(let g=0;g<=s;g++)c.push(ar(Fa(e,t,g/s)));let p=0;for(let g=0;g<r.length-1;g++){const _=o.length/3,v=Math.hypot(r[g+1][0]-r[g][0],r[g+1][1]-r[g][1]);for(let m=0;m<=s;m++){const d=c[m],S=Fa(e,t,m/s);for(let A=0;A<2;A++){const[b,w]=r[g+A];o.push(d.p.x+d.r.x*b*i+d.u.x*w,d.p.y+d.r.y*b*i+d.u.y*w,d.p.z+d.r.z*b*i+d.u.z*w),l.push((p+A*v)/3,S/6)}}for(let m=0;m<s;m++){const d=_+m*2;u.push(d,d+1,d+2,d+1,d+3,d+2)}p+=v}const h=new Ot;return h.setAttribute("position",new Ke(o,3)),h.setAttribute("uv",new Ke(l,2)),h.setIndex(u),h.computeVertexNormals(),h.computeBoundingSphere(),new Je(h,a)}var th=Gt(5591918,{roughness:.55,metalness:.45,side:ot}),_v=nr(14268671),vv=new Gr(.08,.13,1.7),Mv=nr(15920383),rh=nr(10106367);function xv(e,t,r,i){for(const a of[-1,1]){e.add(ja(t,r,[[i-.72,0],[i-.48,.26],[i-.26,.8],[i-.1,.92],[i+.36,.92],[i+.46,.1],[i+.46,-1.25],[i+.12,-1.8],[i-2.4,-2]],a,th)),e.add(ja(t,r,[[i-.95,.045],[i-.78,.045]],a,Mv)),e.add(ja(t,r,[[i-.515,.27],[i-.45,.42]],a,rh)),e.add(ja(t,r,[[i-.09,.935],[i+.05,.935]],a,rh));const n=new Bn(vv,_v,Math.ceil((r-t)/9)),s=new It;let o=0;for(let l=Math.ceil(t/9)*9;l<r&&o<n.count;l+=9){const u=ar(l);s.position.copy(u.p).addScaledVector(u.r,a*(i-.34)).addScaledVector(u.u,.66),ia(s,u),s.updateMatrix(),n.setMatrixAt(o++,s.matrix)}n.count=o,n.computeBoundingSphere(),e.add(n)}e.add(ja(t,r,[[-(i-2.4),-2],[i-2.4,-2]],1,th,6))}var ih=Gt(9078440,{roughness:.42,metalness:.55,flatShading:!0,side:ot}),Sv=nr(11095551),yv=nr(14857215),ah=Gt(4013404,{roughness:.7,metalness:.3,flatShading:!0,side:ot});function ss(e,t,r,i,a,n,s,o){const l=[[-t,0,r],[t,0,r],[t,0,-r],[-t,0,-r],[s-i,n,a],[s+i,n,a],[s+i,n,-a],[s-i,n,-a]];return Mi(l,[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],o,e)}function nh(e,t,r,i,a,n,s,o,l,u,c){const p=(h,g)=>[s*h+g*(t+(i-t)*h),n*h,r+(a-r)*h+.06];return Mi([p(l,-c),p(l,c),p(u,c),p(u,-c)],[[0,1,2,3]],o,e)}function Ev(e,t,r,i){const a=aa(t,r*(17+4*i),-24),n=i;for(const[s,o,l,u]of[[-3.6,44,3.2,2.7],[4.2,56,7.5,3.1]]){const c=new tr;c.position.x=r*s*n,c.scale.set(r*n,n,n),ss(c,u,3,u*.28,.7,o,l,ih),nh(c,u,3,u*.28,.7,o,l,Sv,.45,.97,.62),nh(c,u,3.04,u*.28,.74,o,l,yv,.5,.92,.16),a.add(c)}ss(a,8,4,6,3,9,0,ih),e.add(a)}function bv(e,t){const r=aa(t,0,-2),i=new tr;i.position.y=-44,ss(i,3.4,2.2,1.7,1.4,36,0,ah),r.add(i);const a=new tr;a.position.y=-8,ss(a,1.7,1.4,10.5,1.6,8,0,ah),r.add(a);for(const n of[-1,1]){const s=new fi(new $r({map:ti,color:9071615,transparent:!0,opacity:.5,depthWrite:!1,blending:Yt}));s.position.set(n*2.4,-20,2),s.scale.set(.8,14,1),r.add(s)}e.add(r)}var Tv=new $r({map:ti,color:7314392,transparent:!0,opacity:.22,depthWrite:!1}),sh=new Map;function wv(e,t,r,i){const a=[],n=e.length,s=e.map((u,c)=>{const p=(b,w)=>{const E=w[0]-b[0],f=w[1]-b[1],y=Math.hypot(E,f);return[-f/y,E/y]},h=c>0?p(e[c-1],u):p(u,e[c+1]),g=c<n-1?p(u,e[c+1]):h,_=1+h[0]*g[0]+h[1]*g[1],v=(h[0]+g[0])/_*t/2,m=(h[1]+g[1])/_*t/2,d=Math.min(t,r)*.18,S=v*(1-2*d/t),A=m*(1-2*d/t);return[[u[0]+S,u[1]+A,i+r/2],[u[0]+v,u[1]+m,i+r/2-d],[u[0]+v,u[1]+m,i-r/2+d],[u[0]+S,u[1]+A,i-r/2],[u[0]-S,u[1]-A,i-r/2],[u[0]-v,u[1]-m,i-r/2+d],[u[0]-v,u[1]-m,i+r/2-d],[u[0]-S,u[1]-A,i+r/2]]}),o=(u,c,p,h)=>a.push(...u,...c,...p,...u,...p,...h);for(let u=0;u<n-1;u++)for(let c=0;c<8;c++)o(s[u][c],s[u+1][c],s[u+1][(c+1)%8],s[u][(c+1)%8]);for(const u of[s[0],s[n-1]])for(let c=1;c<7;c++)a.push(...u[0],...u[c],...u[c+1]);const l=new Ot;return l.setAttribute("position",new Ke(a,3)),l.computeVertexNormals(),l.computeBoundingSphere(),l}function dl(e,t,r,i){const a=JSON.stringify([e,t,r,i]);let n=sh.get(a);return n||sh.set(a,n=wv(e,t,r,i)),n}var Cr=new It,oh=new ze,qa=new Map,Ya=190;function Av(e){let t=e*Ya,r=t+Ya,i=new tr,a=zt.roadWidth/2;i.add(mv(t,r,-a,a,0,vi)),xv(i,t,r,a);let n=[];for(let S=Math.ceil(t/9)*9;S<r;S+=9)for(let A of[-4,4])n.push([S,A]);let s=new Bn($c,uv,n.length);n.forEach(([S,A],b)=>{let w=ar(S);Cr.position.copy(w.p).addScaledVector(w.r,A).addScaledVector(w.u,.023),ia(Cr,w),Cr.scale.set(1,1,1),Cr.updateMatrix(),s.setMatrixAt(b,Cr.matrix)}),s.computeBoundingSphere();let o=za(4112+e*137),l=[];for(let S=t+9;S<r+4;S+=29)for(let A of[-1,1]){let b=A*(42+o()*24),w=36+o()*24;l.push({p:cl(S,b,-37+w*.16),sz:[13+o()*12,w,15+o()*10],c:Xa[o()*Xa.length|0],r:o()*Rr});let E=56+o()*38;l.push({p:cl(S+7,A*(84+o()*31),-46+E*.23),sz:[22+o()*15,E,20+o()*21],c:Xa[o()*Xa.length|0],r:o()*Rr}),o()>.43&&l.push({p:cl(S+4,A*(27+o()*4),-22),sz:[5+o()*5,18+o()*8,8+o()*7],c:Xa[1],r:o()*Rr})}let u=new Bn(hl,hv,l.length);l.forEach((S,A)=>{Cr.position.copy(S.p),Cr.rotation.set((o()-.5)*.14,S.r,(o()-.5)*.17),Cr.scale.set(...S.sz),Cr.updateMatrix(),u.setMatrixAt(A,Cr.matrix),oh.set(S.c),u.setColorAt(A,oh)}),u.computeBoundingSphere(),i.add(u);let c=e%2===0?-1:1;Ev(i,t+(e?70:62),c,e%3===0?1.15:.8);for(let S=Math.ceil(t/34)*34;S<r;S+=34)bv(i,S);let p=e%2===0?1:-1,h=t+48,g=aa(h,p*33,7);g.rotateY(-p*.8);let _=new Je(hl,dv);_.scale.set(10.8,36,8),_.position.set(0,-4,-3.8),g.add(_);let v=new Je(Qc,Kc);v.scale.set(7.5,35,1),v.position.set(0,-3.7,5.8),g.add(v);let m=vt(9,.85,4.8,cv,0,13.3,2.8);g.add(m);let d=new fi(fv);d.position.set(0,-23,6.5),d.scale.set(22,10,1),g.add(d);for(let S=0;S<5;S++){const A=new fi(Tv);A.position.set((S-2)*13,-20-S%2*3,4+S),A.scale.set(30,11,1),g.add(A)}i.add(g),pt.add(i),qa.set(e,i)}function Rv(e){let t=qa.get(e);t&&(t.traverse(r=>{r.isInstancedMesh&&r.dispose(),r.isMesh&&!r.isInstancedMesh&&![Jc,$c,hl,Qc,eh,pv].includes(r.geometry)&&r.geometry.dispose()}),pt.remove(t),qa.delete(e))}function os(e){let t=Math.floor(e/Ya);for(let r=t-1;r<=t+3;r++)qa.has(r)||Av(r);for(let r of qa.keys())(r<t-1||r>t+3)&&Rv(r)}os(0);var ls=Gt(11713996,{metalness:.76,roughness:.24,envMapIntensity:1.12,side:ot}),us=Gt(2701133,{metalness:.58,roughness:.35,side:ot}),cs=Gt(1516606,{metalness:.66,roughness:.31,side:ot}),lh=new Rp({color:1714502,metalness:.65,roughness:.16,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.3,side:ot}),hs=nr(15048959),Cv=nr(12158719),ct=new tr;pt.add(ct);function Mi(e,t,r,i){let a=[];for(let o of t)for(let l=1;l<o.length-1;l++)for(let u of[o[0],o[l],o[l+1]])a.push(...e[u]);let n=new Ot;n.setAttribute("position",new Ke(a,3)),n.computeVertexNormals();let s=new Je(n,r);return i.add(s),s}Mi([[0,.15,-2.2],[-.65,.24,-.88],[-.72,.27,.76],[-.4,.18,1.42],[.4,.18,1.42],[.72,.27,.76],[.65,.24,-.88],[0,.68,-.48],[0,.5,.85],[0,-.18,.85],[0,-.12,-1.28]],[[0,1,7],[0,7,6],[7,1,2,8],[7,8,5,6],[2,3,8],[8,3,4],[8,4,5],[1,0,10,9,2],[6,5,9,10,0],[2,9,3],[3,9,4],[4,9,5]],ls,ct);for(let e of[-1,1]){let t=[[-.45,.13,-.95],[-1.65,-.03,.67],[-1.76,-.06,1.2],[-.95,.08,.81],[-.54,.39,.5],[-.48,-.19,.67],[-1.12,-.15,.89]].map(([a,n,s])=>[-e*a,n,s]);Mi(t,[[0,1,4],[1,2,3,4],[4,3,0],[0,5,6,1],[1,6,2],[2,6,5,3],[3,5,0]],ls,ct),Mi([[-e*.67,.15,-.45],[-e*1.58,.01,.72],[-e*1.24,.11,.65],[-e*.64,.37,.21]],[[0,1,2,3]],us,ct);let r=vt(.065,.053,.76,Cv,e*1.25,.077,.65);r.rotation.y=e*.63,ct.add(r);let i=vt(.3,.16,.44,cs,e*.57,.02,1.12);ct.add(i)}Mi([[0,.64,-.91],[-.32,.5,-.36],[-.3,.49,.45],[0,.47,.71],[.3,.49,.45],[.32,.5,-.36],[0,.83,-.14],[0,.76,.39]],[[0,1,6],[0,6,5],[1,2,7,6],[5,6,7,4],[2,3,7],[3,4,7]],lh,ct);var pl=new Je(new ju(1,24,14),lh);pl.scale.set(.31,.16,.72),pl.position.set(0,.57,-.17),ct.add(pl);for(let e of[-1,1]){let t=vt(.3,.24,.95,cs,e*.62,.01,.7);t.rotation.y=e*.08,ct.add(t),ct.add(vt(.18,.11,.08,hs,e*.62,.02,1.19));for(let a=0;a<4;a++)ct.add(vt(.26,.031,.038,us,e*(.68+a*.15),.145-a*.022,.52+a*.095));let r=vt(.031,.035,1.12,us,e*.74,.172,.18);r.rotation.y=e*.5,ct.add(r);let i=vt(.05,.06,.36,hs,e*1.57,.015,1.08);i.rotation.y=e*.38,ct.add(i)}ct.add(vt(.57,.32,.46,cs,0,.03,1.31),vt(.41,.18,.08,hs,0,.03,1.57));var na=new tr,fl=new Je(new Hn(.27,.045,4,12,1,!0),new jt({transparent:!0,depthWrite:!1,blending:Yt,side:ot,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=pow(v.y,2.4)*.58;gl_FragColor=vec4(.61,.25,1.,a);}"}));fl.rotation.x=-Rr/2,fl.position.set(0,0,2),na.add(fl);var ml=new Je(new Hn(.14,.015,1.5,8,1,!0),new mi({color:16764159,transparent:!0,opacity:.7,depthWrite:!1,blending:Yt,side:ot}));ml.rotation.x=-Rr/2,ml.position.z=.75,na.add(ml);var gl=new fi(new $r({map:ti,color:13333503,transparent:!0,opacity:.8,depthWrite:!1,blending:Yt}));gl.scale.set(1.7,1.35,1),na.add(gl),na.position.set(0,.03,1.57),ct.add(na);var Za=new Je(eh,new mi({map:ti,color:264217,transparent:!0,opacity:.61,depthWrite:!1,side:ot}));Za.scale.set(2.1,3.1,1),pt.add(Za);var ds=Gt(2504011,{metalness:.6,roughness:.39}),ri=new Map,uh=6356944,ch=16728160;function rM(e,t,r,i,a){let n=mr(...t).sub(mr(...e)),s=vt(r,n.length(),i,a);return s.position.copy(mr(...e).addScaledVector(n,.5)),s.quaternion.setFromUnitVectors(mr(0,1,0),n.normalize()),s}function Pv(e){let t=aa(e.distance,e.offset,.02),r=e.width,i=r/2+.42,a=zt.gateHeight*.7,n=nr(uh),s=Gt(1525311,{metalness:.4,roughness:.43,emissive:1196856,emissiveIntensity:.5}),o=[],l=[[-i,.2,0],[-i,a-.8,0],[-i+.85,a,0],[i-.85,a,0],[i,a-.8,0],[i,.2,0]];t.add(new Je(dl(l,.82,.62,0),ds),new Je(dl(l,.56,.1,.33),n),new Je(dl(l,.05,.04,.4),ds)),t.add(vt(1.15,.8,1.15,ds,-i,.4,0),vt(1.15,.8,1.15,ds,i,.4,0),vt(.7,.1,1.2,s,-i,.82,0),vt(.7,.1,1.2,s,i,.82,0));let u=vt(r,.025,.13,n,0,.015,.28);t.add(u);let c=new $r({map:ti,color:uh,opacity:.42,transparent:!0,depthWrite:!1,blending:Yt});for(let v of[-i,i]){let m=new fi(c);m.position.set(v,a-.6,.48),m.scale.set(2.9,2.9,1),t.add(m)}let p=aa(e.distance-3,e.offset,.045),h=new tr,g=vt(.14,.055,1.6,n,-.44,0,0);g.rotation.y=-.58;let _=vt(.14,.055,1.6,n,.44,0,0);_.rotation.y=.58,h.add(g,_),p.add(h),pt.add(t,p),ri.set(e.index,{group:t,pre:p,glow:n,gmat:c,shellMat:s,resolved:!1})}function _l(e){let t=ri.get(e);t&&(pt.remove(t.group,t.pre),t.glow.dispose(),t.gmat.dispose(),t.shellMat.dispose(),ri.delete(e))}function ps(){for(let e=Math.max(0,He.index-1);e<He.index+6;e++)ri.has(e)||Pv($n(e));for(let[e]of ri)($n(e).distance<He.distance-38||e>He.index+6)&&_l(e)}ps();var ii=nv({scene:pt,groupAt:aa,frame:ar,box:vt,mat:Gt,flat:nr,glowTex:ti,onStatus:e=>{Re("sponsor-status").textContent=e}});Re("sponsor-select").onclick=()=>Re("sponsor-file").click(),Re("sponsor-file").onchange=e=>{e.target.files.length&&ii.load([...e.target.files]),e.target.value=""};var vl=mr(),Ml=mr(),xl=mr(),Sl=mr();function hh(e,t){let r=ar(He.distance),i=He.lateral;ct.position.copy(r.p).addScaledVector(r.r,i).addScaledVector(r.u,.62+ir(t*3.4)*.045),ia(ct,r),ct.rotateZ(-He.steer*.22),Za.position.copy(r.p).addScaledVector(r.r,i).addScaledVector(r.u,.018),ia(Za,r),Za.rotateX(-Rr/2),na.scale.set(1,1,Fa(.72,1.12,Qe==="running"?1:0)+.08*ir(t*22)),gl.material.opacity=.72+ir(t*32)*.12;let a=ar(He.distance-7.6),n=ar(He.distance+25);xl.copy(a.p).addScaledVector(a.r,i*.32).addScaledVector(a.u,4.75),Sl.copy(n.p).addScaledVector(n.r,i*.1).addScaledVector(n.u,1.75),Qn?(vl.lerp(xl,nl(7.2,e)),Ml.lerp(Sl,nl(6.3,e))):(vl.copy(xl),Ml.copy(Sl),Qn=!0),Ht.position.copy(vl),Ht.up.lerp(r.u,nl(3,e)),Ht.lookAt(Ml),ul.position.copy(Ht.position);let s=innerWidth/innerHeight<.85?78:62;Ht.fov!==s&&(Ht.fov=s,Ht.updateProjectionMatrix()),Kc.uniforms.time.value=t,ei.position.z=-He.distance-250,ei.material.uniforms.time.value=t}function Lv(e,t){let r=ri.get(e.gate.index);if(r&&(r.glow.color.set(e.good?12976044:ch),r.gmat.color.set(e.good?12976044:ch),r.resolved=!0),Re("message").className=(e.good?"good":"bad")+" show",Re("message").textContent=e.good?"\xA1ACIERTO!":"ARCO PERDIDO",Re("flash").className=(e.good?"":"bad ")+"on",Ba=t,qc(e.good,e.complete),es(),e.complete){ii.finish(He.distance);for(let i of[...ri.keys()])_l(i);Qe="complete",kr=0,$t(!1),ts(!1),Re("message").className="",Re("flash").className="",Uv()}}function Uv(){document.body.classList.add("mission-complete");let e=Re("confetti");e.innerHTML="";for(let t=0;t<52;t++){let r=document.createElement("span");r.style.left=t*67%101+"%",r.style.background=t%3===0?"#b20de9":t%3===1?"#62ffd0":"#f2f3ff",r.style.animationDelay=t%13*.035+"s",e.appendChild(r)}Dv(),ll("\xA1Nivel 1 superado!",'<strong id="finish-stats">Tiempo: <span id="finish-time">'+Sh(vs())+"</span></strong><br>10 arcos completados.\xA1Superen su tiempo!","Volver a jugar",fs),Re("panel").classList.add("finished")}function yl(){Xc=jc=!1,ol.clear(),kr=0,Re("left").classList.remove("held"),Re("right").classList.remove("held")}function iM(){kr=(jc||ol.has(1)?1:0)-(Xc||ol.has(-1)?1:0),Re("left").classList.toggle("held",kr<0),Re("right").classList.toggle("held",kr>0)}function fs(){document.body.classList.remove("mission-complete"),Re("panel").classList.remove("finished"),Ga(),ii.reset(),He=al(),Qe="running",dh(),os(0),ps(),Qn=!1,es(),Re("panel").hidden=!0,Re("confetti").innerHTML="",ts(!0),$t(!0),Re("start")?.blur(),document.activeElement?.blur()}function dh(){yl();for(let e of[...ri.keys()])_l(e);Re("message").className="",Re("flash").className="",Ba=0}function ph(){Qe==="running"?(Qe="paused",yl(),$t(!1),ts(!1),ll("Pausa","La misi\xF3n contin\xFAa cuando est\xE9n listos.","Continuar",ph)):Qe==="paused"&&(Ga(),Qe="running",$t(!0),Re("panel").hidden=!0,ts(!0),document.activeElement?.blur())}Re("start").onclick=fs,Re("pause").onclick=ph,Re("restart").onclick=fs,Re("audio").onclick=()=>{qt=!qt,Re("audio").textContent=qt?"Sonido \u2713":"Sonido \u2715",Re("audio").setAttribute("aria-pressed",String(qt)),qt&&Ga(),$t(Qe==="running")};function Nv(){at.setPixelRatio(Math.min(devicePixelRatio||1,1920/Math.max(1,innerWidth),1080/Math.max(1,innerHeight))),at.setSize(innerWidth,innerHeight),Ht.aspect=innerWidth/innerHeight,Ht.updateProjectionMatrix()}window.addEventListener("resize",Nv),at.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault(),yl(),Qe="paused",$t(!1),ll("Gr\xE1ficos interrumpidos","Recarga el archivo para reiniciar el motor 3D.","Recargar",()=>location.reload())});var fh=-1,El=0,ms=0,Ka=at.getPixelRatio(),mh=(()=>{let e=new URLSearchParams(location.search).get("fx")!=="0";rs.color.set("#cfe4ff"),rs.groundColor.set("#76535a"),rs.intensity=1.8,ka.color.set("#ffbc8c"),ka.intensity=2.9,ka.position.set(65,48,25),is.color.set("#5a72ff"),is.intensity=1.35,pt.fog.color.set("#86a2cc"),pt.fog.density=.0022,vi.metalness=0,vi.roughness=.9,vi.color.set("#ffffff"),vi.envMapIntensity=0,vi.onBeforeCompile=E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 rw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
rw=(modelMatrix*vec4(position,1.)).xyz;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 rw;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}`).replace("#include <map_fragment>",`float lat=(vMapUv.x-.5)*23.;float dist=vMapUv.y*20.;
float brushed=n2(vec2(lat*7.,dist*.06));
float joint=1.-smoothstep(.0,.012,abs(fract(dist/11.)-.5));
diffuseColor.rgb=vec3(.011,.012,.016)*(.8+.45*brushed)*(1.-joint*.45);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float aw=fwidth(lat);
float ln=(1.-smoothstep(.022,.022+aw,abs(abs(lat)-3.6)))+(1.-smoothstep(.018,.018+aw,abs(abs(lat)-7.1)));
totalEmissiveRadiance+=vec3(.012,.04,.26)*ln;
float lane=floor(lat*1.3),sd=fract(dist/17.+h2(vec2(lane,3.)));
float st=step(.9,h2(vec2(lane,9.)))*(1.-smoothstep(.04,.04+aw*2.,abs(fract(lat*1.3)-.5)))*smoothstep(0.,.3,sd)*(1.-smoothstep(.3,.34,sd));
totalEmissiveRadiance+=vec3(.32,.08,.75)*st*.35;`)},vi.needsUpdate=!0,ei.material.uniforms.skyMap={value:ns},ei.material.fragmentShader=`varying vec3 P;uniform float time;uniform sampler2D skyMap;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float w(vec2 p){return n(p*.12+time*.22)*1.2+n(p*.37-time*.45)*.45+n(p*1.1+time*.8)*.14;}
void main(){vec2 p=P.xz;float c=w(p);vec3 N=normalize(vec3(c-w(p+vec2(.6,0)),.75,c-w(p+vec2(0,.6))));
vec3 V=normalize(cameraPosition-P);vec3 r=reflect(-V,N);r.y=abs(r.y);
vec2 uv=clamp(vec2(.54+atan(r.x,-r.z)/3.8,.39+asin(clamp(r.y,-1.,1.))*.57),vec2(.004),vec2(.996));
float fr=.06+.94*pow(1.-max(dot(N,V),0.),4.);
vec3 col=mix(vec3(.006,.022,.04),texture2D(skyMap,uv).rgb,clamp(fr+.18,0.,1.));
col+=vec3(3.,1.5,.6)*pow(max(dot(r,normalize(vec3(.45,.22,-.85))),0.),260.);
float dist=length(cameraPosition-P);col=mix(col,vec3(.50,.55,.70),1.-exp(-dist*dist*.000012));
gl_FragColor=vec4(col*vec3(.65,.85,1.2)+vec3(.01,.04,.07),1.);}`,ei.material.needsUpdate=!0,ls.onBeforeCompile=E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 lp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
lp=position;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 lp;`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 g=abs(fract(vec2(lp.x*3.1+step(.5,fract(lp.z*1.6))*.5,lp.z*3.2))-.5);
float seam=smoothstep(.465,.49,max(g.x,g.y));
float tone=fract(sin(dot(floor(vec2(lp.x*3.1,lp.z*3.2)),vec2(12.9,78.2)))*43758.5);
diffuseColor.rgb*=(.84+.24*tone)*(1.-seam*.55);`)},ls.needsUpdate=!0;for(const E of[-1,1]){Mi([[E*.5,.22,.55],[E*.86,.72,1.3],[E*.86,.66,1.52],[E*.52,.2,1.3]],[[0,1,2,3]],us,ct);const f=vt(.025,.04,.62,hs,E*.69,.47,.95);f.rotation.set(-.55,E*.4,0),ct.add(f);const y=new Je(new Hn(.15,.19,.26,20,1,!0),cs);y.rotation.x=Rr/2,y.position.set(E*.62,.01,1.28),ct.add(y);const C=new Je(new Hn(.02,.115,.85,14,1,!0),new mi({color:(E<0,9427199),transparent:!0,opacity:.75,depthWrite:!1,blending:Yt,side:ot}));C.rotation.x=Rr/2,C.position.set(E*.62,.01,1.78),ct.add(C)}const t=[-1,1].map(E=>{const f=new fi(new $r({map:ti,color:E<0?16724040:4259760,transparent:!0,depthWrite:!1,blending:Yt}));return f.position.set(E*1.75,-.03,1.14),f.scale.set(.34,.34,1),ct.add(f),f}),r=110,i=za(991),a=Array.from({length:r},()=>({x:(i()<.5?-1:1)*(5+i()*16),y:.4+i()*9,z:i()*130,l:.4+i()*1.8})),n=new Bn(new Gr(.022,.022,1),new mi({color:12571903,transparent:!0,opacity:.34,depthWrite:!1,blending:Yt}),r);n.frustumCulled=!1,pt.add(n);const s=new It,o=new Eu,l=new Je(new Zi(2,2),null);l.frustumCulled=!1,o.add(l);const u="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",c=(E,f)=>new jt({uniforms:f,vertexShader:u,fragmentShader:"varying vec2 v;"+E,depthTest:!1,depthWrite:!1}),p=E=>new ur(4,4,{type:1016,samples:E||0,depthBuffer:!!E}),h=p(2),g=[[p(),p()],[p(),p()]];if(e){const E=Math.min(devicePixelRatio||1,1920/Math.max(1,innerWidth),1080/Math.max(1,innerHeight));at.setPixelRatio(E),Ka=E}const _=c("uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.5,l),1.);}",{t:{value:null}}),v=c(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;
c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}`,{t:{value:null},d:{value:new Ie}}),m=c(`uniform sampler2D s,b0,b1,b2;uniform float speed,time;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 c=v-vec2(.5,.52);float r=dot(c,c);
float k=speed*smoothstep(.07,.5,r)*.038;vec3 col=vec3(0.);
vec2 ca=c*r*.008;col=texture2D(s,v-c*k*.5).rgb;col.r=mix(col.r,texture2D(s,v-ca).r,.5);col.b=mix(col.b,texture2D(s,v+ca).b,.5);
col+=texture2D(b0,v).rgb*.45+texture2D(b1,v).rgb*.6;
col=aces(col*1.02);
float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.1);
col*=mix(vec3(.98,.99,1.03),vec3(1.05,1.,.96),smoothstep(.15,.75,l));
col*=1.-smoothstep(.18,.62,r)*.36;
col=pow(col,vec3(1./2.2));
col+=(fract(sin(dot(v*(time+1.),vec2(12.9898,78.233)))*43758.5453)-.5)*.022;
gl_FragColor=vec4(col,1.);}`,{s:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},speed:{value:0},time:{value:0}}),d=new Ie;let S=0,A=0,b=0;const w=(E,f)=>{l.material=E,at.setRenderTarget(f),at.render(o,Ht)};return{reduce(){if(!e)return!1;e=!1,h.dispose();for(const E of g)for(const f of E)f.dispose();return!0},render(E){const f=Qe==="running";b+=((f?1:.12)-b)*.04;for(let O=0;O<r;O++){const N=a[O],L=((N.z-He.distance)%130+130)%130-10,P=ar(He.distance+L);s.position.copy(P.p).addScaledVector(P.r,N.x).addScaledVector(P.u,N.y),ia(s,P),s.scale.set(1,1,N.l*(.3+b*2.2)),s.updateMatrix(),n.setMatrixAt(O,s.matrix)}if(n.instanceMatrix.needsUpdate=!0,t.forEach((O,N)=>O.material.opacity=(E*1.6+N*.5)%1<.5?1:.15),f&&(Ht.position.x+=ir(E*37)*.016,Ht.position.y+=ir(E*53)*.012),!e){at.setRenderTarget(null),at.render(pt,Ht);return}at.getDrawingBufferSize(d),(d.x!==S||d.y!==A)&&(S=d.x,A=d.y,h.setSize(S,A),g.forEach((O,N)=>O.forEach(L=>L.setSize(Math.max(2,S>>N+2),Math.max(2,A>>N+2))))),at.setRenderTarget(h),at.render(pt,Ht);let y=h;g.forEach(([O,N],L)=>{const P=Math.max(2,S>>L+2),D=Math.max(2,A>>L+2);L===0?(_.uniforms.t.value=h.texture,w(_,O)):(v.uniforms.t.value=y.texture,v.uniforms.d.value.set(0,0),w(v,O)),v.uniforms.t.value=O.texture,v.uniforms.d.value.set(1.4/P,0),w(v,N),v.uniforms.t.value=N.texture,v.uniforms.d.value.set(0,1.4/D),w(v,O),y=O});const C=m.uniforms;C.s.value=h.texture,C.b0.value=g[0][0].texture,C.b1.value=g[1][0].texture,C.speed.value=b,C.time.value=E%10,w(m,null)}}})();(()=>{const e=new URLSearchParams(location.search).get("musica")!=="0";let t,r,i,a,n,s,o=[],l,u,c,p,h=0,g=0,_=0,v=0,m;const d=()=>t.currentTime,S=(L,P)=>{const D=t.createGain();return D.gain.value=L,P&&D.connect(P),D},A=(L,P,D,B)=>{const q=t.createBiquadFilter();return q.type=L,q.frequency.value=P,q.Q.value=D,B&&q.connect(B),q},b=(L,P,D)=>{const B=t.createOscillator();return B.type=L,B.frequency.value=P,B.connect(D),B};function w(L,P,D,B,q){L.gain.setValueAtTime(1e-4,P),L.gain.exponentialRampToValueAtTime(B,P+D),L.gain.exponentialRampToValueAtTime(1e-4,P+D+q)}function E(L,P,D,B,q,z,J,j){const Y=S(0,j||i),me=b(L,P,Y);D&&me.frequency.exponentialRampToValueAtTime(D,B+q+J),w(Y,B,q,z,J),me.start(B),me.stop(B+q+J+.05)}function f(L,P,D,B,q,z,J,j,Y,me){const Ee=t.createBufferSource(),W=S(0),Z=A(L,P,B,W);if(Ee.buffer=p,Ee.loop=!0,Ee.connect(Z),me!==void 0&&t.createStereoPanner){const ae=t.createStereoPanner();ae.pan.value=me,W.connect(ae),ae.connect(Y||i)}else W.connect(Y||i);Z.frequency.setValueAtTime(P,q),Z.frequency.exponentialRampToValueAtTime(D,q+z+j),w(W,q,z,J,j),Ee.start(q),Ee.stop(q+z+j+.05)}function y(){const L=window.AudioContext||window.webkitAudioContext;t=new L;const P=t.createDynamicsCompressor();P.threshold.value=-14,P.ratio.value=5,m=t.createAnalyser(),P.connect(m),m.connect(t.destination),r=S(1,P),i=S(.9,r),a=S(0,r),n=S(.5,a),p=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const D=p.getChannelData(0);for(let z=0;z<D.length;z++)D[z]=Math.random()*2-1;c=t.createStereoPanner?t.createStereoPanner():S(1),c.connect(a),s=A("lowpass",420,3,c);const B=S(.07,s);for(const[z,J,j]of[["sawtooth",55,1],["sawtooth",55.7,1],["sine",41,2],["triangle",440,.12]]){const Y=S(j,B),me=b(z,J,Y);me.start(),o.push([me,J])}u=A("bandpass",900,.6),l=S(.05,c),u.connect(l);const q=t.createBufferSource();q.buffer=p,q.loop=!0,q.connect(u),q.start()}const C=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]],O=60/112/2;function N(){for(h<d()-.25&&(h=d()+.05);h<d()+.2;){const L=C[(g>>4)%4],P=g%16,D=h;if(P%4===0&&E("sine",120,45,D,.004,.32,.16,n),P%2===1&&f("highpass",7e3,9e3,.7,D,.002,.07,.05,n),P%8===4&&f("bandpass",1800,1200,.8,D,.002,.12,.13,n),P%2===0&&E("triangle",L[0]/4*(P%8===6?2:1),0,D,.01,.2,.22,n),E("square",L[[0,1,2,1][P%4]]*(P>7?4:2),0,D,.005,.018,.14,n),P===0)for(const B of L)E("sawtooth",B,0,D,.6,.016,O*15,n);h+=O,g++}}Ga=function(){if(qt)try{t||y(),t.resume().catch(()=>{})}catch{}},$t=function(L){if(!t)return;const P=d();r.gain.setTargetAtTime(qt?1:0,P,.04),a.gain.setTargetAtTime(L&&qt?1:0,P,.18),L&&qt&&!a.on&&(h=P+.05,f("lowpass",200,3500,1,P,.5,.25,.6)),a.on=L&&qt},qc=function(L,P){if(!qt||!t||t.state!=="running")return;const D=d();if(f("bandpass",500,4200,1.2,D,.06,.22,.35),P){[523.3,659.3,784,1046.5,1318.5].forEach((B,q)=>{E("triangle",B,0,D+q*.11,.01,.2,.7),E("sine",B*2,0,D+q*.11,.01,.06,.9)});for(const B of[523.3,659.3,784,1046.5])E("sawtooth",B,0,D+.6,.05,.05,1.8);f("highpass",3e3,11e3,.7,D+.55,.02,.14,1.6)}else L?([784,1046.5,1568].forEach((B,q)=>E("sine",B,0,D+q*.055,.006,.2,.45)),E("triangle",2093,3136,D+.12,.01,.06,.4),E("sine",150,60,D,.005,.3,.18)):(E("sawtooth",220,70,D,.01,.14,.38),E("square",233,74,D,.01,.07,.38),E("sine",95,35,D,.004,.5,.3))},setInterval(()=>{if(!t||t.state!=="running"||!a.on)return;const L=d(),P=He.steer,D=Math.abs(P);o.forEach(([B,q])=>B.frequency.setTargetAtTime(q*(1+D*.22),L,.12)),s.frequency.setTargetAtTime(420+D*650,L,.12),l.gain.setTargetAtTime(.05+D*.09,L,.1),u.frequency.setTargetAtTime(900+D*900,L,.1),c.pan&&c.pan.setTargetAtTime(Math.max(-1,Math.min(1,He.lateral/12)),L,.1),D>.35&&Math.abs(_)<=.35&&L-v>.35&&(v=L,f("bandpass",400,1900,1.4,L,.09,.16,.25,i,Math.sign(P)*.7)),_=P,e&&N()},50),window.__audio={level(){if(!m)return 0;const L=new Float32Array(m.fftSize);return m.getFloatTimeDomainData(L),Math.max(...L.map(Math.abs))},state:()=>t&&t.state}})();let sa=null,Wr="ready",gh=-1/0,bl=0,aM=!1,_h=!1,vh=!1,Mh=!1,gs=0,Tl=null;const Ja=(e,t={})=>parent.postMessage({rush:e,id:sa,...t},location.origin);let wl=0,xh=0,_s=!1;const vs=()=>Math.max(0,wl+(_s?performance.now()-xh:0));function Sh(e){const t=Math.floor(Math.max(0,e)/1e3);return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}function Al(){const e=Sh(vs()),t=Re("race-time"),r=Re("finish-time");t.textContent!==e&&(t.textContent=e),r&&r.textContent!==e&&(r.textContent=e)}function Dv(){wl=vs(),_s=!1,Al()}function Iv(e){if(!Number.isFinite(e.elapsedMs))return;const t=Math.max(0,e.elapsedMs);wl=e.status==="running"&&_s?Math.max(vs(),t):t,xh=performance.now(),_s=e.status==="running"&&Qe!=="complete",Al()}const Rl=Re("rush-phase");function oa(e,t=!1){Rl.textContent=e,Rl.hidden=!e,Rl.classList.toggle("countdown",t)}function yh(){Ga(),$t(["training","countdown","running"].includes(Qe)),setTimeout(()=>{Re("rush-audio-unlock").hidden=window.__audio?.state?.()==="running"},300)}Re("rush-audio-unlock").onclick=yh;const Ov=()=>{(!window.__audio?.state?.()||window.__audio.state()!=="running")&&yh()};function Eh(e){if(Tl=e,e.id!==sa)return;Iv(e);const t=Wr;if(Wr=e.status,t!==Wr)if(Wr==="training")He=al(),ii.reset(),dh(),os(0),ps(),Qn=!1,es(),Qe="training",Re("panel").hidden=!0,Re("steermeter").hidden=!1,oa("ENTRENAMIENTO \xB7 MUEVAN LA NAVE"),Ov(),$t(!0);else if(Wr==="countdown")Qe="countdown",gs=e.countdownMs||3e3,oa(String(Math.max(1,Math.ceil(gs/1e3))),!0),Re("panel").hidden=!0,$t(!0);else if(Wr==="running"){if(t==="paused")Qe="running",Re("panel").hidden=!0,$t(!0);else{const r=He.lateral,i=He.steer;fs(),He.lateral=r,He.steer=i,Qe="running"}oa(""),Re("steermeter").hidden=!1}else Wr==="paused"?(Qe="paused",kr=bl=0,$t(!1),oa(e.notice||"MISI\xD3N PAUSADA")):Wr==="finished"&&($t(!1),Qe!=="complete"&&(Qe="complete",oa("\xA1NIVEL 1 SUPERADO!")))}window.addEventListener("message",e=>{if(e.source!==parent||e.origin!==location.origin||!e.data)return;const t=e.data;t.rush==="config"&&!_h&&typeof t.id=="string"&&(_h=!0,sa=t.id,ii.configure(t.sponsors).catch(()=>{}).finally(()=>{vh=!0}),Tl&&Eh(Tl)),t.rush==="state"&&t.state&&Eh(t.state),t.rush==="steer"&&t.id===sa&&(bl=Math.max(-1,Math.min(1,Number(t.value)||0)),gh=performance.now(),Wr==="countdown"&&(gs=Number(t.countdownMs)||0,oa(String(Math.max(1,Math.ceil(gs/1e3))),!0)))}),window.addEventListener("error",()=>{sa&&Ja("error")}),at.domElement.addEventListener("webglcontextlost",()=>Ja("error"));function bh(e){const t=sl?Math.min(.18,(e-sl)/1e3):.016;sl=e;const r=["training","countdown","running"].includes(Qe);if(kr=r&&e-gh<350?bl:0,r&&(El+=t,ms++,ms>=45&&(El/ms>.029&&!mh.reduce()&&Ka>.75&&(Ka=Math.max(.75,Ka*.9),at.setPixelRatio(Ka)),El=ms=0)),Qe==="training"||Qe==="countdown")He.steer+=(kr-He.steer)*(1-Math.exp(-t/zt.steerTau)),He.lateral=Math.max(-zt.maxLateral,Math.min(zt.maxLateral,He.lateral+He.steer*zt.lateralSpeed*t));else if(Qe==="running"){let i=t;for(;i>0&&!He.complete;){const a=Math.min(i,.04);for(const n of sv(He,kr,a))Lv(n,e),Ja("progress",{hit:He.hit,miss:He.miss});i-=a}Math.floor(He.distance/Ya)!==fh&&(fh=Math.floor(He.distance/Ya),os(He.distance)),He.complete||ps(),Ba&&e-Ba>700&&(Re("message").className="",Re("flash").className="",Ba=0)}Al(),Re("needle").style.left=50+He.steer*48+"%",hh(t,e/1e3),ii.update(He.distance,Qe),mh.render(e/1e3),!Mh&&sa&&vh&&as===2&&(Mh=!0,Ja("ready")),requestAnimationFrame(bh)}Ja("loaded"),window.__rushPreview={getState:()=>({...He}),getPhase:()=>Qe,assetsReady:()=>as===2,getSponsor:()=>ii.info(),getRendererInfo:()=>({calls:at.info.render.calls,triangles:at.info.render.triangles})},es(),hh(.016,0),ii.update(0,"ready"),at.render(pt,Ht),requestAnimationFrame(bh)})();
