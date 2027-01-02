(()=>{var bl=0,Tc=1,hl=2;var Zs=1,Su=2,Za=3,Kn=0,Le=1,je=2,ia=0,Ka=1,Xc=2,gc=3,Wc=4,xl=5;var ua=100,wl=101,yl=102,ml=103,Bl=104,Sl=200,zl=201,Dl=202,Tl=203,jc=204,Rc=205,Xl=206,gl=207,Wl=208,jl=209,Rl=210,ql=211,Ol=212,Hl=213,kl=214,_i=0,$i=1,tu=2,Ra=3,eu=4,nu=5,ru=6,au=7,qc=0,Vl=1,Ml=2,_n=0,Oc=1,Hc=2,kc=3,Vc=4,Mc=5,Lc=6,Nc=7,Pc="attached",Ll="detached",Qc=300,yr=301,qr=302,Ks=303,_s=304,Jn=1e3,mn=1001,qa=1002,se=1003,_a=1004;var $s=1005;var ge=1006,zu=1007;var $n=1008;var sn=1009,Ec=1010,Ic=1011,$a=1012,Du=1013,Ln=1014,$e=1015,tn=1016,Tu=1017,Xu=1018,fa=1020,Gc=35902,Jc=35899,Uc=1021,Cc=1022,Dn=1023,Un=1026,tr=1027,gu=1028,Wu=1029,Or=1030,ju=1031;var Ru=1033,ti=33776,ei=33777,ni=33778,ri=33779,qu=35840,Ou=35841,Hu=35842,ku=35843,Vu=36196,Mu=37492,Lu=37496,Nu=37488,Qu=37489,ai=37490,Eu=37491,Iu=37808,Gu=37809,Ju=37810,Uu=37811,Cu=37812,Fu=37813,Yu=37814,Zu=37815,Ku=37816,_u=37817,$u=37818,tf=37819,ef=37820,nf=37821,rf=36492,af=36494,sf=36495,uf=36283,ff=36284,si=36285,cf=36286;var Cr=2300,Fr=2301,Zi=2302,pc=2303,bc=2400,hc=2401,xc=2402,Nl=2500;var Fc=0,ii=1,ts=2,Ql=3200;var Af=0,El=1,mr="",he="srgb",Ye="srgb-linear",Ts="linear",$t="srgb";var Ki=7680;var Il=519,Gl=512,Jl=513,Ul=514,Yc=515,Cl=516,Fl=517,Zc=518,Kc=519,_c=35044;var $c="300 es",Bn=2e3,Oa=2001;function vd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Pd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pd.Float16Array=Float16Array);function pd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ha(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Yl(){let r=Ha("canvas");return r.style.display="block",r}var Do={},ka=null;function Xs(...r){let t="THREE."+r.shift();ka?ka("log",t,...r):console.log(t,...r)}function Zl(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function zt(...r){r=Zl(r);let t="THREE."+r.shift();if(ka)ka("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function qt(...r){r=Zl(r);let t="THREE."+r.shift();if(ka)ka("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Sn(...r){let t=r.join(" ");t in Do||(Do[t]=!0,zt(...r))}function Kl(r,t,e){return new Promise(function(n,a){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:a();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var _l={[_i]:_i,[tu]:ru,[eu]:eu,[Ra]:nu,[$i]:$i,[ru]:tu,[au]:au,[nu]:Ra},Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let a=n[t];if(a!==void 0){let s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let a=n.slice(0);for(let s=0,i=a.length;s<i;s++)a[s].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],To=1234567,zs=Math.PI/180,Yr=180/Math.PI;function er(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[r&255]+Ie[r>>8&255]+Ie[r>>16&255]+Ie[r>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Et(r,t,e){return Math.max(t,Math.min(e,r))}function tA(r,t){return(r%t+t)%t}function bd(r,t,e,n,a){return n+(r-t)*(a-n)/(e-t)}function hd(r,t,e){return r!==t?(e-r)/(t-r):0}function Ds(r,t,e){return(1-e)*r+e*t}function xd(r,t,e,n){return Ds(r,t,1-Math.exp(-e*n))}function wd(r,t=1){return t-Math.abs(tA(r,t*2)-t)}function yd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function md(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Bd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Sd(r,t){return r+Math.random()*(t-r)}function zd(r){return r*(.5-Math.random())}function Dd(r){r!==void 0&&(To=r);let t=To+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Td(r){return r*zs}function Xd(r){return r*Yr}function gd(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Wd(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function ui(r){return Math.pow(2,Math.floor(Math.log2(r)))}function jd(r,t,e,n,a){let s=Math.cos,i=Math.sin,u=s(e/2),f=i(e/2),c=s((t+n)/2),A=i((t+n)/2),o=s((t-n)/2),l=i((t-n)/2),d=s((n-t)/2),b=i((n-t)/2);switch(a){case"XYX":r.set(u*A,f*o,f*l,u*c);break;case"YZY":r.set(f*l,u*A,f*o,u*c);break;case"ZXZ":r.set(f*o,f*l,u*A,u*c);break;case"XZX":r.set(u*A,f*b,f*d,u*c);break;case"YXY":r.set(f*d,u*A,f*b,u*c);break;case"ZYZ":r.set(f*b,f*d,u*A,u*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function of(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eA(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function nA(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var lf={DEG2RAD:zs,RAD2DEG:Yr,generateUUID:er,clamp:Et,euclideanModulo:tA,mapLinear:bd,inverseLerp:hd,lerp:Ds,damp:xd,pingpong:wd,smoothstep:yd,smootherstep:md,randInt:Bd,randFloat:Sd,randFloatSpread:zd,seededRandom:Dd,degToRad:Td,radToDeg:Xd,isPowerOfTwo:gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:ui,setQuaternionFromProperEuler:jd,normalize:nA,denormalize:eA},Xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Et(this.x,t.x,e.x),this.y=Et(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Et(this.x,t,e),this.y=Et(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Et(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),a=Math.sin(e),s=this.x-t.x,i=this.y-t.y;return this.x=s*n-i*a+t.x,this.y=s*a+i*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,s,i,u){let f=n[a+0],c=n[a+1],A=n[a+2],o=n[a+3],l=s[i+0],d=s[i+1],b=s[i+2],h=s[i+3];if(o!==h||f!==l||c!==d||A!==b){let P=f*l+c*d+A*b+o*h;P<0&&(l=-l,d=-d,b=-b,h=-h,P=-P);let p=1-u;if(P<.9995){let x=Math.acos(P),z=Math.sin(x);p=Math.sin(p*x)/z,u=Math.sin(u*x)/z,f=f*p+l*u,c=c*p+d*u,A=A*p+b*u,o=o*p+h*u}else{f=f*p+l*u,c=c*p+d*u,A=A*p+b*u,o=o*p+h*u;let x=1/Math.sqrt(f*f+c*c+A*A+o*o);f*=x,c*=x,A*=x,o*=x}}t[e]=f,t[e+1]=c,t[e+2]=A,t[e+3]=o}static multiplyQuaternionsFlat(t,e,n,a,s,i){let u=n[a],f=n[a+1],c=n[a+2],A=n[a+3],o=s[i],l=s[i+1],d=s[i+2],b=s[i+3];return t[e]=u*b+A*o+f*d-c*l,t[e+1]=f*b+A*l+c*o-u*d,t[e+2]=c*b+A*d+u*l-f*o,t[e+3]=A*b-u*o-f*l-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,a=t._y,s=t._z,i=t._order,u=Math.cos,f=Math.sin,c=u(n/2),A=u(a/2),o=u(s/2),l=f(n/2),d=f(a/2),b=f(s/2);switch(i){case"XYZ":this._x=l*A*o+c*d*b,this._y=c*d*o-l*A*b,this._z=c*A*b+l*d*o,this._w=c*A*o-l*d*b;break;case"YXZ":this._x=l*A*o+c*d*b,this._y=c*d*o-l*A*b,this._z=c*A*b-l*d*o,this._w=c*A*o+l*d*b;break;case"ZXY":this._x=l*A*o-c*d*b,this._y=c*d*o+l*A*b,this._z=c*A*b+l*d*o,this._w=c*A*o-l*d*b;break;case"ZYX":this._x=l*A*o-c*d*b,this._y=c*d*o+l*A*b,this._z=c*A*b-l*d*o,this._w=c*A*o+l*d*b;break;case"YZX":this._x=l*A*o+c*d*b,this._y=c*d*o+l*A*b,this._z=c*A*b-l*d*o,this._w=c*A*o-l*d*b;break;case"XZY":this._x=l*A*o-c*d*b,this._y=c*d*o-l*A*b,this._z=c*A*b+l*d*o,this._w=c*A*o+l*d*b;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+i)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],a=e[4],s=e[8],i=e[1],u=e[5],f=e[9],c=e[2],A=e[6],o=e[10],l=n+u+o;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(A-f)*d,this._y=(s-c)*d,this._z=(i-a)*d}else if(n>u&&n>o){let d=2*Math.sqrt(1+n-u-o);this._w=(A-f)/d,this._x=.25*d,this._y=(a+i)/d,this._z=(s+c)/d}else if(u>o){let d=2*Math.sqrt(1+u-n-o);this._w=(s-c)/d,this._x=(a+i)/d,this._y=.25*d,this._z=(f+A)/d}else{let d=2*Math.sqrt(1+o-n-u);this._w=(i-a)/d,this._x=(s+c)/d,this._y=(f+A)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Et(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,a=t._y,s=t._z,i=t._w,u=e._x,f=e._y,c=e._z,A=e._w;return this._x=n*A+i*u+a*c-s*f,this._y=a*A+i*f+s*u-n*c,this._z=s*A+i*c+n*f-a*u,this._w=i*A-n*u-a*f-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,a=t._y,s=t._z,i=t._w,u=this.dot(t);u<0&&(n=-n,a=-a,s=-s,i=-i,u=-u);let f=1-e;if(u<.9995){let c=Math.acos(u),A=Math.sin(c);f=Math.sin(f*c)/A,e=Math.sin(e*c)/A,this._x=this._x*f+n*e,this._y=this._y*f+a*e,this._z=this._z*f+s*e,this._w=this._w*f+i*e,this._onChangeCallback()}else this._x=this._x*f+n*e,this._y=this._y*f+a*e,this._z=this._z*f+s*e,this._w=this._w*f+i*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*a,this.y=s[1]*e+s[4]*n+s[7]*a,this.z=s[2]*e+s[5]*n+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,a=this.z,s=t.elements,i=1/(s[3]*e+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*a+s[12])*i,this.y=(s[1]*e+s[5]*n+s[9]*a+s[13])*i,this.z=(s[2]*e+s[6]*n+s[10]*a+s[14])*i,this}applyQuaternion(t){let e=this.x,n=this.y,a=this.z,s=t.x,i=t.y,u=t.z,f=t.w,c=2*(i*a-u*n),A=2*(u*e-s*a),o=2*(s*n-i*e);return this.x=e+f*c+i*o-u*A,this.y=n+f*A+u*c-s*o,this.z=a+f*o+s*A-i*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*a,this.y=s[1]*e+s[5]*n+s[9]*a,this.z=s[2]*e+s[6]*n+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Et(this.x,t.x,e.x),this.y=Et(this.y,t.y,e.y),this.z=Et(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Et(this.x,t,e),this.y=Et(this.y,t,e),this.z=Et(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,a=t.y,s=t.z,i=e.x,u=e.y,f=e.z;return this.x=a*f-s*u,this.y=s*i-n*f,this.z=n*u-a*i,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nf.copy(this).projectOnVector(t),this.sub(Nf)}reflect(t){return this.sub(Nf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Et(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nf=new q,Xo=new Je,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,a,s,i,u,f,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,i,u,f,c)}set(t,e,n,a,s,i,u,f,c){let A=this.elements;return A[0]=t,A[1]=a,A[2]=u,A[3]=e,A[4]=s,A[5]=f,A[6]=n,A[7]=i,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,a=e.elements,s=this.elements,i=n[0],u=n[3],f=n[6],c=n[1],A=n[4],o=n[7],l=n[2],d=n[5],b=n[8],h=a[0],P=a[3],p=a[6],x=a[1],z=a[4],S=a[7],D=a[2],w=a[5],v=a[8];return s[0]=i*h+u*x+f*D,s[3]=i*P+u*z+f*w,s[6]=i*p+u*S+f*v,s[1]=c*h+A*x+o*D,s[4]=c*P+A*z+o*w,s[7]=c*p+A*S+o*v,s[2]=l*h+d*x+b*D,s[5]=l*P+d*z+b*w,s[8]=l*p+d*S+b*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],i=t[4],u=t[5],f=t[6],c=t[7],A=t[8];return e*i*A-e*u*c-n*s*A+n*u*f+a*s*c-a*i*f}invert(){let t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],i=t[4],u=t[5],f=t[6],c=t[7],A=t[8],o=A*i-u*c,l=u*f-A*s,d=c*s-i*f,b=e*o+n*l+a*d;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/b;return t[0]=o*h,t[1]=(a*c-A*n)*h,t[2]=(u*n-a*i)*h,t[3]=l*h,t[4]=(A*e-a*f)*h,t[5]=(a*s-u*e)*h,t[6]=d*h,t[7]=(n*f-c*e)*h,t[8]=(i*e-n*s)*h,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,s,i,u){let f=Math.cos(s),c=Math.sin(s);return this.set(n*f,n*c,-n*(f*i+c*u)+i+t,-a*c,a*f,-a*(-c*i+f*u)+u+e,0,0,1),this}scale(t,e){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qf.makeScale(t,e)),this}rotate(t){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qf.makeRotation(-t)),this}translate(t,e){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qf=new Vt,go=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wo=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let r={enabled:!0,workingColorSpace:Ye,spaces:{},convert:function(a,s,i){return this.enabled===!1||s===i||!s||!i||(this.spaces[s].transfer===$t&&(a.r=vr(a.r),a.g=vr(a.g),a.b=vr(a.b)),this.spaces[s].primaries!==this.spaces[i].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===$t&&(a.r=ja(a.r),a.g=ja(a.g),a.b=ja(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===mr?Ts:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,i){return a.copy(this.spaces[i].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ye]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:go,fromXYZ:Wo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:he},outputColorSpaceConfig:{drawingBufferColorSpace:he}},[he]:{primaries:t,whitePoint:n,transfer:$t,toXYZ:go,fromXYZ:Wo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:he}}}),r}var Gt=Rd();function vr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ja(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ba,su=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ba===void 0&&(ba=Ha("canvas")),ba.width=t.width,ba.height=t.height;let a=ba.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),n=ba}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let a=n.getImageData(0,0,t.width,t.height),s=a.data;for(let i=0;i<s.length;i++)s[i]=vr(s[i]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vr(e[n]/255)*255):e[n]=vr(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,Va=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let i=0,u=a.length;i<u;i++)a[i].isDataTexture?s.push(Ef(a[i].image)):s.push(Ef(a[i]))}else s=Ef(a);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ef(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?su.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Od=0,If=new q,We=class r extends Cn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=mn,a=mn,s=ge,i=$n,u=Dn,f=sn,c=r.DEFAULT_ANISOTROPY,A=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=er(),this.name="",this.source=new Va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=i,this.anisotropy=c,this.format=u,this.internalFormat=null,this.type=f,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Qc;We.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,a=1){this.x=t,this.y=e,this.z=n,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,a){return this.x=t,this.y=e,this.z=n,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,a=this.z,s=this.w,i=t.elements;return this.x=i[0]*e+i[4]*n+i[8]*a+i[12]*s,this.y=i[1]*e+i[5]*n+i[9]*a+i[13]*s,this.z=i[2]*e+i[6]*n+i[10]*a+i[14]*s,this.w=i[3]*e+i[7]*n+i[11]*a+i[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Et(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,a,s,f=t.elements,c=f[0],A=f[4],o=f[8],l=f[1],d=f[5],b=f[9],h=f[2],P=f[6],p=f[10];if(Math.abs(A-l)<.01&&Math.abs(o-h)<.01&&Math.abs(b-P)<.01){if(Math.abs(A+l)<.1&&Math.abs(o+h)<.1&&Math.abs(b+P)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(c+1)/2,S=(d+1)/2,D=(p+1)/2,w=(A+l)/4,v=(o+h)/4,B=(b+P)/4;return z>S&&z>D?z<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(z),a=w/n,s=v/n):S>D?S<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(S),n=w/a,s=B/a):D<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(D),n=v/s,a=B/s),this.set(n,a,s,e),this}let x=Math.sqrt((P-b)*(P-b)+(o-h)*(o-h)+(l-A)*(l-A));return Math.abs(x)<.001&&(x=1),this.x=(P-b)/x,this.y=(o-h)/x,this.z=(l-A)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Et(this.x,t.x,e.x),this.y=Et(this.y,t.y,e.y),this.z=Et(this.z,t.z,e.z),this.w=Et(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Et(this.x,t,e),this.y=Et(this.y,t,e),this.z=Et(this.z,t,e),this.w=Et(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},iu=class extends Cn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e),this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=new We({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,i=this.textures.length;s<i;s++){let u=this.textures[s],f=u.images?u.images[0]:u.image;f.width=t,f.height=e,f.depth=n,u.isData3DTexture!==!0&&(u.isArrayTexture=f.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=t,a.image.height=e,a.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let a=Object.assign({},t.textures[e].image);this.textures[e].source=new Va(a)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Me=class extends iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gs=class extends We{constructor(t=null,e=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=se,this.minFilter=se,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uu=class extends We{constructor(t=null,e=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=se,this.minFilter=se,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ot=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,a,s,i,u,f,c,A,o,l,d,b,h,P){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,i,u,f,c,A,o,l,d,b,h,P)}set(t,e,n,a,s,i,u,f,c,A,o,l,d,b,h,P){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=a,p[1]=s,p[5]=i,p[9]=u,p[13]=f,p[2]=c,p[6]=A,p[10]=o,p[14]=l,p[3]=d,p[7]=b,p[11]=h,p[15]=P,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,a=1/ha.setFromMatrixColumn(t,0).length(),s=1/ha.setFromMatrixColumn(t,1).length(),i=1/ha.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*i,e[9]=n[9]*i,e[10]=n[10]*i,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,a=t.y,s=t.z,i=Math.cos(n),u=Math.sin(n),f=Math.cos(a),c=Math.sin(a),A=Math.cos(s),o=Math.sin(s);if(t.order==="XYZ"){let l=i*A,d=i*o,b=u*A,h=u*o;e[0]=f*A,e[4]=-f*o,e[8]=c,e[1]=d+b*c,e[5]=l-h*c,e[9]=-u*f,e[2]=h-l*c,e[6]=b+d*c,e[10]=i*f}else if(t.order==="YXZ"){let l=f*A,d=f*o,b=c*A,h=c*o;e[0]=l+h*u,e[4]=b*u-d,e[8]=i*c,e[1]=i*o,e[5]=i*A,e[9]=-u,e[2]=d*u-b,e[6]=h+l*u,e[10]=i*f}else if(t.order==="ZXY"){let l=f*A,d=f*o,b=c*A,h=c*o;e[0]=l-h*u,e[4]=-i*o,e[8]=b+d*u,e[1]=d+b*u,e[5]=i*A,e[9]=h-l*u,e[2]=-i*c,e[6]=u,e[10]=i*f}else if(t.order==="ZYX"){let l=i*A,d=i*o,b=u*A,h=u*o;e[0]=f*A,e[4]=b*c-d,e[8]=l*c+h,e[1]=f*o,e[5]=h*c+l,e[9]=d*c-b,e[2]=-c,e[6]=u*f,e[10]=i*f}else if(t.order==="YZX"){let l=i*f,d=i*c,b=u*f,h=u*c;e[0]=f*A,e[4]=h-l*o,e[8]=b*o+d,e[1]=o,e[5]=i*A,e[9]=-u*A,e[2]=-c*A,e[6]=d*o+b,e[10]=l-h*o}else if(t.order==="XZY"){let l=i*f,d=i*c,b=u*f,h=u*c;e[0]=f*A,e[4]=-o,e[8]=c*A,e[1]=l*o+h,e[5]=i*A,e[9]=d*o-b,e[2]=b*o-d,e[6]=u*A,e[10]=h*o+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hd,t,kd)}lookAt(t,e,n){let a=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),zr.crossVectors(n,on),zr.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),zr.crossVectors(n,on)),zr.normalize(),wi.crossVectors(on,zr),a[0]=zr.x,a[4]=wi.x,a[8]=on.x,a[1]=zr.y,a[5]=wi.y,a[9]=on.y,a[2]=zr.z,a[6]=wi.z,a[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,a=e.elements,s=this.elements,i=n[0],u=n[4],f=n[8],c=n[12],A=n[1],o=n[5],l=n[9],d=n[13],b=n[2],h=n[6],P=n[10],p=n[14],x=n[3],z=n[7],S=n[11],D=n[15],w=a[0],v=a[4],B=a[8],W=a[12],X=a[1],H=a[5],k=a[9],R=a[13],V=a[2],I=a[6],F=a[10],E=a[14],K=a[3],G=a[7],_=a[11],bt=a[15];return s[0]=i*w+u*X+f*V+c*K,s[4]=i*v+u*H+f*I+c*G,s[8]=i*B+u*k+f*F+c*_,s[12]=i*W+u*R+f*E+c*bt,s[1]=A*w+o*X+l*V+d*K,s[5]=A*v+o*H+l*I+d*G,s[9]=A*B+o*k+l*F+d*_,s[13]=A*W+o*R+l*E+d*bt,s[2]=b*w+h*X+P*V+p*K,s[6]=b*v+h*H+P*I+p*G,s[10]=b*B+h*k+P*F+p*_,s[14]=b*W+h*R+P*E+p*bt,s[3]=x*w+z*X+S*V+D*K,s[7]=x*v+z*H+S*I+D*G,s[11]=x*B+z*k+S*F+D*_,s[15]=x*W+z*R+S*E+D*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],a=t[8],s=t[12],i=t[1],u=t[5],f=t[9],c=t[13],A=t[2],o=t[6],l=t[10],d=t[14],b=t[3],h=t[7],P=t[11],p=t[15],x=f*d-c*l,z=u*d-c*o,S=u*l-f*o,D=i*d-c*A,w=i*l-f*A,v=i*o-u*A;return e*(h*x-P*z+p*S)-n*(b*x-P*D+p*w)+a*(b*z-h*D+p*v)-s*(b*S-h*w+P*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],a=t[8],s=t[1],i=t[5],u=t[9],f=t[2],c=t[6],A=t[10];return e*(i*A-u*c)-n*(s*A-u*f)+a*(s*c-i*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],i=t[4],u=t[5],f=t[6],c=t[7],A=t[8],o=t[9],l=t[10],d=t[11],b=t[12],h=t[13],P=t[14],p=t[15],x=e*u-n*i,z=e*f-a*i,S=e*c-s*i,D=n*f-a*u,w=n*c-s*u,v=a*c-s*f,B=A*h-o*b,W=A*P-l*b,X=A*p-d*b,H=o*P-l*h,k=o*p-d*h,R=l*p-d*P,V=x*R-z*k+S*H+D*X-w*W+v*B;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/V;return t[0]=(u*R-f*k+c*H)*I,t[1]=(a*k-n*R-s*H)*I,t[2]=(h*v-P*w+p*D)*I,t[3]=(l*w-o*v-d*D)*I,t[4]=(f*X-i*R-c*W)*I,t[5]=(e*R-a*X+s*W)*I,t[6]=(P*S-b*v-p*z)*I,t[7]=(A*v-l*S+d*z)*I,t[8]=(i*k-u*X+c*B)*I,t[9]=(n*X-e*k-s*B)*I,t[10]=(b*w-h*S+p*x)*I,t[11]=(o*S-A*w-d*x)*I,t[12]=(u*W-i*H-f*B)*I,t[13]=(e*H-n*W+a*B)*I,t[14]=(h*z-b*D-P*x)*I,t[15]=(A*D-o*z+l*x)*I,this}scale(t){let e=this.elements,n=t.x,a=t.y,s=t.z;return e[0]*=n,e[4]*=a,e[8]*=s,e[1]*=n,e[5]*=a,e[9]*=s,e[2]*=n,e[6]*=a,e[10]*=s,e[3]*=n,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),a=Math.sin(e),s=1-n,i=t.x,u=t.y,f=t.z,c=s*i,A=s*u;return this.set(c*i+n,c*u-a*f,c*f+a*u,0,c*u+a*f,A*u+n,A*f-a*i,0,c*f-a*u,A*f+a*i,s*f*f+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,s,i){return this.set(1,n,s,0,t,1,i,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){let a=this.elements,s=e._x,i=e._y,u=e._z,f=e._w,c=s+s,A=i+i,o=u+u,l=s*c,d=s*A,b=s*o,h=i*A,P=i*o,p=u*o,x=f*c,z=f*A,S=f*o,D=n.x,w=n.y,v=n.z;return a[0]=(1-(h+p))*D,a[1]=(d+S)*D,a[2]=(b-z)*D,a[3]=0,a[4]=(d-S)*w,a[5]=(1-(l+p))*w,a[6]=(P+x)*w,a[7]=0,a[8]=(b+z)*v,a[9]=(P-x)*v,a[10]=(1-(l+h))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let i=ha.set(a[0],a[1],a[2]).length(),u=ha.set(a[4],a[5],a[6]).length(),f=ha.set(a[8],a[9],a[10]).length();s<0&&(i=-i),qn.copy(this);let c=1/i,A=1/u,o=1/f;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=A,qn.elements[5]*=A,qn.elements[6]*=A,qn.elements[8]*=o,qn.elements[9]*=o,qn.elements[10]*=o,e.setFromRotationMatrix(qn),n.x=i,n.y=u,n.z=f,this}makePerspective(t,e,n,a,s,i,u=Bn,f=!1){let c=this.elements,A=2*s/(e-t),o=2*s/(n-a),l=(e+t)/(e-t),d=(n+a)/(n-a),b,h;if(f)b=s/(i-s),h=i*s/(i-s);else if(u===Bn)b=-(i+s)/(i-s),h=-2*i*s/(i-s);else if(u===Oa)b=-i/(i-s),h=-i*s/(i-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return c[0]=A,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=o,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=h,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,a,s,i,u=Bn,f=!1){let c=this.elements,A=2/(e-t),o=2/(n-a),l=-(e+t)/(e-t),d=-(n+a)/(n-a),b,h;if(f)b=1/(i-s),h=i/(i-s);else if(u===Bn)b=-2/(i-s),h=-(i+s)/(i-s);else if(u===Oa)b=-1/(i-s),h=-s/(i-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return c[0]=A,c[4]=0,c[8]=0,c[12]=l,c[1]=0,c[5]=o,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=b,c[14]=h,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ha=new q,qn=new Ot,Hd=new q(0,0,0),kd=new q(1,1,1),zr=new q,wi=new q,on=new q,jo=new Ot,Ro=new Je,Vn=class r{constructor(t=0,e=0,n=0,a=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let a=t.elements,s=a[0],i=a[4],u=a[8],f=a[1],c=a[5],A=a[9],o=a[2],l=a[6],d=a[10];switch(e){case"XYZ":this._y=Math.asin(Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-A,d),this._z=Math.atan2(-i,s)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(u,d),this._z=Math.atan2(f,c)):(this._y=Math.atan2(-o,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-o,d),this._z=Math.atan2(-i,c)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-i,c));break;case"YZX":this._z=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-o,s)):(this._x=0,this._y=Math.atan2(u,d));break;case"XZY":this._z=Math.asin(-Et(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(u,s)):(this._x=Math.atan2(-A,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ro.setFromEuler(this),this.setFromQuaternion(Ro,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vd=0,qo=new q,xa=new Je,fr=new Ot,yi=new q,Ps=new q,Md=new q,Ld=new Je,Oo=new q(1,0,0),Ho=new q(0,1,0),ko=new q(0,0,1),Vo={type:"added"},Nd={type:"removed"},wa={type:"childadded",child:null},Gf={type:"childremoved",child:null},Jf=!0,Uf=!0,we=class r extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new q,e=new Vn,n=new Je,a=new q(1,1,1);function s(){n.setFromEuler(e,!1)}function i(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(i),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Vt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Jf,this.matrixWorldAutoUpdate=Uf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xa.setFromAxisAngle(t,e),this.quaternion.multiply(xa),this}rotateOnWorldAxis(t,e){return xa.setFromAxisAngle(t,e),this.quaternion.premultiply(xa),this}rotateX(t){return this.rotateOnAxis(Oo,t)}rotateY(t){return this.rotateOnAxis(Ho,t)}rotateZ(t){return this.rotateOnAxis(ko,t)}translateOnAxis(t,e){return qo.copy(t).applyQuaternion(this.quaternion),this.position.add(qo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oo,t)}translateY(t){return this.translateOnAxis(Ho,t)}translateZ(t){return this.translateOnAxis(ko,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yi.copy(t):yi.set(t,e,n);let a=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(Ps,yi,this.up):fr.lookAt(yi,Ps,this.up),this.quaternion.setFromRotationMatrix(fr),a&&(fr.extractRotation(a.matrixWorld),xa.setFromRotationMatrix(fr),this.quaternion.premultiply(xa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vo),wa.child=t,this.dispatchEvent(wa),wa.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd),Gf.child=t,this.dispatchEvent(Gf),Gf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fr.multiply(t.parent.matrixWorld)),t.applyMatrix4(fr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vo),wa.child=t,this.dispatchEvent(wa),wa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){let i=this.children[n].getObjectByProperty(t,e);if(i!==void 0)return i}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let a=this.children;for(let s=0,i=a.length;s<i;s++)a[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,a=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*a,s[13]+=n-s[1]*e-s[5]*n-s[9]*a,s[14]+=a-s[2]*e-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let i=0,u=s.length;i<u;i++)s[i].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(u=>({...u})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(u,f){return u[f.uuid]===void 0&&(u[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let f=u.shapes;if(Array.isArray(f))for(let c=0,A=f.length;c<A;c++){let o=f[c];s(t.shapes,o)}else s(t.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let f=0,c=this.material.length;f<c;f++)u.push(s(t.materials,this.material[f]));a.material=u}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let u=0;u<this.children.length;u++)a.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let u=0;u<this.animations.length;u++){let f=this.animations[u];a.animations.push(s(t.animations,f))}}if(e){let u=i(t.geometries),f=i(t.materials),c=i(t.textures),A=i(t.images),o=i(t.shapes),l=i(t.skeletons),d=i(t.animations),b=i(t.nodes);u.length>0&&(n.geometries=u),f.length>0&&(n.materials=f),c.length>0&&(n.textures=c),A.length>0&&(n.images=A),o.length>0&&(n.shapes=o),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),b.length>0&&(n.nodes=b)}return n.object=a,n;function i(u){let f=[];for(let c in u){let A=u[c];delete A.metadata,f.push(A)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let a=t.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uf=t}};we.DEFAULT_UP=new q(0,1,0);var He=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qd={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let a=null,s=null,i=null,u=this._targetRay,f=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){i=!0;for(let h of t.hand.values()){let P=e.getJointPose(h,n),p=this._getHandJoint(c,h);P!==null&&(p.matrix.fromArray(P.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=P.radius),p.visible=P!==null}let A=c.joints["index-finger-tip"],o=c.joints["thumb-tip"],l=A.position.distanceTo(o.position),d=.02,b=.005;c.inputState.pinching&&l>d+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&l<=d-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(f.matrix.fromArray(s.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,s.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(s.linearVelocity)):f.hasLinearVelocity=!1,s.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(s.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:t,target:this})));u!==null&&(a=e.getPose(t.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return u!==null&&(u.visible=a!==null),f!==null&&(f.visible=s!==null),c!==null&&(c.visible=i!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Cf(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=he){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,a=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Gt.colorSpaceToWorking(this,a),this}setHSL(t,e,n,a=Gt.workingColorSpace){if(t=tA(t,1),e=Et(e,0,1),n=Et(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,i=2*n-s;this.r=Cf(i,s,t+1/3),this.g=Cf(i,s,t),this.b=Cf(i,s,t-1/3)}return Gt.colorSpaceToWorking(this,a),this}setStyle(t,e=he){function n(s){s!==void 0&&parseFloat(s)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,i=a[1],u=a[2];switch(i){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=a[1],i=s.length;if(i===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(i===6)return this.setHex(parseInt(s,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=he){let n=$l[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}copyLinearToSRGB(t){return this.r=ja(t.r),this.g=ja(t.g),this.b=ja(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=he){return Gt.workingToColorSpace(Ge.copy(this),t),Math.round(Et(Ge.r*255,0,255))*65536+Math.round(Et(Ge.g*255,0,255))*256+Math.round(Et(Ge.b*255,0,255))}getHexString(t=he){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,a=Ge.g,s=Ge.b,i=Math.max(n,a,s),u=Math.min(n,a,s),f,c,A=(u+i)/2;if(u===i)f=0,c=0;else{let o=i-u;switch(c=A<=.5?o/(i+u):o/(2-i-u),i){case n:f=(a-s)/o+(a<s?6:0);break;case a:f=(s-n)/o+2;break;case s:f=(n-a)/o+4;break}f/=6}return t.h=f,t.s=c,t.l=A,t}getRGB(t,e=Gt.workingColorSpace){return Gt.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=he){Gt.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,a=Ge.b;return t!==he?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Er),On.s===0&&(On.h=Er.h),Er.s===0&&(Er.h=On.h);let n=Ds(On.h,Er.h,e),a=Ds(On.s,Er.s,e),s=Ds(On.l,Er.l,e);return this.setHSL(n,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*a,this.g=s[1]*e+s[4]*n+s[7]*a,this.b=s[2]*e+s[5]*n+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Dt;Dt.NAMES=$l;var js=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zr=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new q,cr=new q,Ff=new q,Ar=new q,ya=new q,ma=new q,Mo=new q,Yf=new q,Zf=new q,Kf=new q,_f=new Zt,$f=new Zt,tc=new Zt,Rs=class r{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,a){a.subVectors(n,e),Hn.subVectors(t,e),a.cross(Hn);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,n,a,s){Hn.subVectors(a,e),cr.subVectors(n,e),Ff.subVectors(t,e);let i=Hn.dot(Hn),u=Hn.dot(cr),f=Hn.dot(Ff),c=cr.dot(cr),A=cr.dot(Ff),o=i*c-u*u;if(o===0)return s.set(0,0,0),null;let l=1/o,d=(c*f-u*A)*l,b=(i*A-u*f)*l;return s.set(1-d-b,b,d)}static containsPoint(t,e,n,a){return this.getBarycoord(t,e,n,a,Ar)===null?!1:Ar.x>=0&&Ar.y>=0&&Ar.x+Ar.y<=1}static getInterpolation(t,e,n,a,s,i,u,f){return this.getBarycoord(t,e,n,a,Ar)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,Ar.x),f.addScaledVector(i,Ar.y),f.addScaledVector(u,Ar.z),f)}static getInterpolatedAttribute(t,e,n,a,s,i){return _f.setScalar(0),$f.setScalar(0),tc.setScalar(0),_f.fromBufferAttribute(t,e),$f.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,a),i.setScalar(0),i.addScaledVector(_f,s.x),i.addScaledVector($f,s.y),i.addScaledVector(tc,s.z),i}static isFrontFacing(t,e,n,a){return Hn.subVectors(n,e),cr.subVectors(t,e),Hn.cross(cr).dot(a)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,a){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,n,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Hn.cross(cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,a,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,a,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,a=this.b,s=this.c,i,u;ya.subVectors(a,n),ma.subVectors(s,n),Yf.subVectors(t,n);let f=ya.dot(Yf),c=ma.dot(Yf);if(f<=0&&c<=0)return e.copy(n);Zf.subVectors(t,a);let A=ya.dot(Zf),o=ma.dot(Zf);if(A>=0&&o<=A)return e.copy(a);let l=f*o-A*c;if(l<=0&&f>=0&&A<=0&&f-A>0)return i=f/(f-A),e.copy(n).addScaledVector(ya,i);Kf.subVectors(t,s);let d=ya.dot(Kf),b=ma.dot(Kf);if(b>=0&&d<=b)return e.copy(s);let h=d*c-f*b;if(h<=0&&c>=0&&b<=0)return u=c/(c-b),e.copy(n).addScaledVector(ma,u);let P=A*b-d*o;if(P<=0&&o-A>=0&&d-b>=0)return Mo.subVectors(s,a),u=(o-A)/(o-A+(d-b)),e.copy(a).addScaledVector(Mo,u);let p=1/(P+h+l);return i=h*p,u=l*p,e.copy(n).addScaledVector(ya,i).addScaledVector(ma,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ze=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let i=0,u=s.count;i<u;i++)t.isMesh===!0?t.getVertexPosition(i,kn):kn.fromBufferAttribute(s,i),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mi.copy(n.boundingBox)),mi.applyMatrix4(t.matrixWorld),this.union(mi)}let a=t.children;for(let s=0,i=a.length;s<i;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ps),Bi.subVectors(this.max,ps),Ba.subVectors(t.a,ps),Sa.subVectors(t.b,ps),za.subVectors(t.c,ps),!ec(Ed,Ba,Sa,za,Bi)))return!1;Dr.subVectors(Sa,Ba),Tr.subVectors(za,Sa),Ir.subVectors(Ba,za);let e=[0,-Dr.z,Dr.y,0,-Tr.z,Tr.y,0,-Ir.z,Ir.y,Dr.z,0,-Dr.x,Tr.z,0,-Tr.x,Ir.z,0,-Ir.x,-Dr.y,Dr.x,0,-Tr.y,Tr.x,0,-Ir.y,Ir.x,0];return ec(e,Ba,Sa,za,Bi)?(Si.crossVectors(Dr,Tr),e=[Si.x,Si.y,Si.z],ec(e,Ba,Sa,za,Bi)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(or),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},or=[new q,new q,new q,new q,new q,new q,new q,new q],kn=new q,mi=new Ze,Ba=new q,Sa=new q,za=new q,Dr=new q,Tr=new q,Ir=new q,ps=new q,Bi=new q,Si=new q,Gr=new q,Ed=[1,0,0,0,1,0,0,0,1];function ec(r,t,e,n,a){for(let s=0,i=r.length-3;s<=i;s+=3){Gr.fromArray(r,s);let u=a.x*Math.abs(Gr.x)+a.y*Math.abs(Gr.y)+a.z*Math.abs(Gr.z),f=t.dot(Gr),c=e.dot(Gr),A=n.dot(Gr);if(Math.max(-Math.max(f,c,A),Math.min(f,c,A))>u)return!1}return!0}var Se=new q,zi=new Xt,Id=0,xe=class extends Cn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[n+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zi.fromBufferAttribute(this,e),zi.applyMatrix3(t),this.setXY(e,zi.x,zi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eA(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nA(t,this.array)}};var La=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Na=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gd=new Ze,bs=new q,nc=new q,nn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gd.setFromPoints(t).getCenter(n);let a=0;for(let s=0,i=t.length;s<i;s++)a=Math.max(a,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),a=(n-this.radius)*.5;this.center.addScaledVector(bs,a/n),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(nc)),this.expandByPoint(bs.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jd=0,yn=new Ot,rc=new we,Da=new q,ln=new Ze,hs=new Ze,En=new q,Di=new q,Ti=new q,ye=class r extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?Na:La)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Da).negate(),this.translate(Da.x,Da.y,Da.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let a=0,s=t.length;a<s;a++){let i=t[a];n.push(i.x,i.y,i.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let a=0;a<n;a++){let s=t[a];e.setXYZ(a,s.x,s.y,s.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){let s=e[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Di.addVectors(this.boundingBox.min,ln.min),Ti.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Di),this.boundingBox.expandByPoint(Ti)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){let u=e[s];hs.setFromBufferAttribute(u),this.morphTargetsRelative?(Di.addVectors(ln.min,hs.min),Ti.addVectors(ln.max,hs.max),ln.expandByPoint(Di),ln.expandByPoint(Ti)):(ln.expandByPoint(hs.min),ln.expandByPoint(hs.max))}ln.getCenter(n);let a=0;for(let s=0,i=t.count;s<i;s++)En.fromBufferAttribute(t,s),a=Math.max(a,n.distanceToSquared(En));if(e)for(let s=0,i=e.length;s<i;s++){let u=e[s],f=this.morphTargetsRelative;for(let c=0,A=u.count;c<A;c++)En.fromBufferAttribute(u,c),f&&(Da.fromBufferAttribute(t,c),En.add(Da)),a=Math.max(a,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,a=e.normal,s=e.uv,i=this.getAttribute("tangent");(i===void 0||i.count!==n.count)&&(i=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",i));let u=[],f=[],c=new Uint8Array(n.count);for(let W=0;W<n.count;W++)u[W]=new q,f[W]=new q;let A=new q,o=new q,l=new q,d=new Xt,b=new Xt,h=new Xt,P=new q,p=new q;function x(W,X,H){c[W]=c[X]=c[H]=1,A.fromBufferAttribute(n,W),o.fromBufferAttribute(n,X),l.fromBufferAttribute(n,H),d.fromBufferAttribute(s,W),b.fromBufferAttribute(s,X),h.fromBufferAttribute(s,H),o.sub(A),l.sub(A),b.sub(d),h.sub(d);let k=1/(b.x*h.y-h.x*b.y);isFinite(k)&&(P.copy(o).multiplyScalar(h.y).addScaledVector(l,-b.y).multiplyScalar(k),p.copy(l).multiplyScalar(b.x).addScaledVector(o,-h.x).multiplyScalar(k),u[W].add(P),u[X].add(P),u[H].add(P),f[W].add(p),f[X].add(p),f[H].add(p))}let z=this.groups;z.length===0&&(z=[{start:0,count:t.count}]);for(let W=0,X=z.length;W<X;++W){let H=z[W],k=H.start,R=H.count;for(let V=k,I=Math.min(t.count,k+R);V<I;V+=3)x(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let S=new q,D=new q,w=new q,v=new q;function B(W){w.fromBufferAttribute(a,W),v.copy(w);let X=u[W];S.copy(X),S.sub(w.multiplyScalar(w.dot(X))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),D.crossVectors(v,X);let k=D.dot(f[W])<0?-1:1;i.setXYZW(W,S.x,S.y,S.z,k)}for(let W=0,X=n.count;W<X;++W)c[W]&&B(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let a=new q,s=new q,i=new q,u=new q,f=new q,c=new q,A=new q,o=new q;if(t)for(let l=0,d=t.count;l<d;l+=3){let b=t.getX(l+0),h=t.getX(l+1),P=t.getX(l+2);a.fromBufferAttribute(e,b),s.fromBufferAttribute(e,h),i.fromBufferAttribute(e,P),A.subVectors(i,s),o.subVectors(a,s),A.cross(o),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,h),c.fromBufferAttribute(n,P),u.add(A),f.add(A),c.add(A),n.setXYZ(b,u.x,u.y,u.z),n.setXYZ(h,f.x,f.y,f.z),n.setXYZ(P,c.x,c.y,c.z)}else for(let l=0,d=e.count;l<d;l+=3)a.fromBufferAttribute(e,l+0),s.fromBufferAttribute(e,l+1),i.fromBufferAttribute(e,l+2),A.subVectors(i,s),o.subVectors(a,s),A.cross(o),n.setXYZ(l+0,A.x,A.y,A.z),n.setXYZ(l+1,A.x,A.y,A.z),n.setXYZ(l+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(u,f){let c=u.array,A=u.itemSize,o=u.normalized,l=new c.constructor(f.length*A),d=0,b=0;for(let h=0,P=f.length;h<P;h++){u.isInterleavedBufferAttribute?d=f[h]*u.data.stride+u.offset:d=f[h]*A;for(let p=0;p<A;p++)l[b++]=c[d++]}return new xe(l,A,o)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,a=this.attributes;for(let u in a){let f=a[u],c=t(f,n);e.setAttribute(u,c)}let s=this.morphAttributes;for(let u in s){let f=[],c=s[u];for(let A=0,o=c.length;A<o;A++){let l=c[A],d=t(l,n);f.push(d)}e.morphAttributes[u]=f}e.morphTargetsRelative=this.morphTargetsRelative;let i=this.groups;for(let u=0,f=i.length;u<f;u++){let c=i[u];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let c in f)f[c]!==void 0&&(t[c]=f[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let f in n){let c=n[f];t.data.attributes[f]=c.toJSON(t.data)}let a={},s=!1;for(let f in this.morphAttributes){let c=this.morphAttributes[f],A=[];for(let o=0,l=c.length;o<l;o++){let d=c[o];A.push(d.toJSON(t.data))}A.length>0&&(a[f]=A,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let i=this.groups;i.length>0&&(t.data.groups=JSON.parse(JSON.stringify(i)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let a=t.attributes;for(let c in a){let A=a[c];this.setAttribute(c,A.clone(e))}let s=t.morphAttributes;for(let c in s){let A=[],o=s[c];for(let l=0,d=o.length;l<d;l++)A.push(o[l].clone(e));this.morphAttributes[c]=A}this.morphTargetsRelative=t.morphTargetsRelative;let i=t.groups;for(let c=0,A=i.length;c<A;c++){let o=i[c];this.addGroup(o.start,o.count,o.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_c,this.updateRanges=[],this.version=0,this.uuid=er()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let a=0,s=this.stride;a<s;a++)this.array[t+a]=e.array[n+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lo(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=er()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Fe=new q,Ea=class r{constructor(t,e,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=a,this._normalizationScale=t!==void 0?of(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Xs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eA(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nA(t,this.data.array)}},ac=new q,Ud=new q,Cd=new Vt,dn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,a){return this.normal.set(t,e,n),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let a=ac.subVectors(n,e).cross(Ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let a=t.delta(ac),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let i=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(i<0||i>1)?null:e.copy(t.start).addScaledVector(a,i)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cd.getNormalMatrix(t),a=this.coplanarPoint(ac).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fd=0,rn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Ka,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Rc,this.blendEquation=ua,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){let i=[];for(let u in s){let f=s[u];delete f.metadata,i.push(f)}return i}if(e){let s=a(t.textures),i=a(t.images);s.length>0&&(n.textures=s),i.length>0&&(n.images=i)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let a=e.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var lr=new q,sc=new q,Xi=new q,gi=new q,Kr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,lr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=lr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(lr.copy(this.origin).addScaledVector(this.direction,e),lr.distanceToSquared(t))}distanceSqToSegment(t,e,n,a){sc.copy(t).add(e).multiplyScalar(.5),Xi.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(sc);let s=t.distanceTo(e)*.5,i=-this.direction.dot(Xi),u=gi.dot(this.direction),f=-gi.dot(Xi),c=gi.lengthSq(),A=Math.abs(1-i*i),o,l,d,b;if(A>0)if(o=i*f-u,l=i*u-f,b=s*A,o>=0)if(l>=-b)if(l<=b){let h=1/A;o*=h,l*=h,d=o*(o+i*l+2*u)+l*(i*o+l+2*f)+c}else l=s,o=Math.max(0,-(i*l+u)),d=-o*o+l*(l+2*f)+c;else l=-s,o=Math.max(0,-(i*l+u)),d=-o*o+l*(l+2*f)+c;else l<=-b?(o=Math.max(0,-(-i*s+u)),l=o>0?-s:Math.min(Math.max(-s,-f),s),d=-o*o+l*(l+2*f)+c):l<=b?(o=0,l=Math.min(Math.max(-s,-f),s),d=l*(l+2*f)+c):(o=Math.max(0,-(i*s+u)),l=o>0?s:Math.min(Math.max(-s,-f),s),d=-o*o+l*(l+2*f)+c);else l=i>0?-s:s,o=Math.max(0,-(i*l+u)),d=-o*o+l*(l+2*f)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,o),a&&a.copy(sc).addScaledVector(Xi,l),d}intersectSphere(t,e){if(t.radius<0)return null;lr.subVectors(t.center,this.origin);let n=lr.dot(this.direction),a=lr.dot(lr)-n*n,s=t.radius*t.radius;if(a>s)return null;let i=Math.sqrt(s-a),u=n-i,f=n+i;return f<0?null:u<0?this.at(f,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,a,s,i,u,f,c=1/this.direction.x,A=1/this.direction.y,o=1/this.direction.z,l=this.origin;return c>=0?(n=(t.min.x-l.x)*c,a=(t.max.x-l.x)*c):(n=(t.max.x-l.x)*c,a=(t.min.x-l.x)*c),A>=0?(s=(t.min.y-l.y)*A,i=(t.max.y-l.y)*A):(s=(t.max.y-l.y)*A,i=(t.min.y-l.y)*A),n>i||s>a||((s>n||isNaN(n))&&(n=s),(i<a||isNaN(a))&&(a=i),o>=0?(u=(t.min.z-l.z)*o,f=(t.max.z-l.z)*o):(u=(t.max.z-l.z)*o,f=(t.min.z-l.z)*o),n>f||u>a)||((u>n||n!==n)&&(n=u),(f<a||a!==a)&&(a=f),a<0)?null:this.at(n>=0?n:a,e)}intersectsBox(t){return this.intersectBox(t,lr)!==null}intersectTriangle(t,e,n,a,s){let i=this.origin,u=this.direction,f=u.x,c=u.y,A=u.z,o=t.x-i.x,l=t.y-i.y,d=t.z-i.z,b=e.x-i.x,h=e.y-i.y,P=e.z-i.z,p=n.x-i.x,x=n.y-i.y,z=n.z-i.z,S=Math.abs(f),D=Math.abs(c),w=Math.abs(A),v,B,W,X,H,k,R,V,I,F,E,K;if(S>=D&&S>=w?(W=f,k=o,I=b,K=p,f>=0?(v=c,B=A,X=l,H=d,R=h,V=P,F=x,E=z):(v=A,B=c,X=d,H=l,R=P,V=h,F=z,E=x)):D>=w?(W=c,k=l,I=h,K=x,c>=0?(v=A,B=f,X=d,H=o,R=P,V=b,F=z,E=p):(v=f,B=A,X=o,H=d,R=b,V=P,F=p,E=z)):(W=A,k=d,I=P,K=z,A>=0?(v=f,B=c,X=o,H=l,R=b,V=h,F=p,E=x):(v=c,B=f,X=l,H=o,R=h,V=b,F=x,E=p)),W===0)return null;let G=v/W,_=B/W,bt=1/W,ht=X-G*k,Ct=H-_*k,Y=R-G*I,vt=V-_*I,wt=F-G*K,gt=E-_*K,Pt=wt*vt-gt*Y,Lt=ht*gt-Ct*wt,me=Y*Ct-vt*ht;if(a){if(Pt<0||Lt<0||me<0)return null}else if((Pt<0||Lt<0||me<0)&&(Pt>0||Lt>0||me>0))return null;let Wt=Pt+Lt+me;if(Wt===0)return null;let te=bt*(Pt*k+Lt*I+me*K);return(Wt>0?te<0:te>0)?null:this.at(te/Wt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},No=new Ot,Jr=new Kr,Wi=new nn,Qo=new q,ji=new q,Ri=new q,qi=new q,Eo=new q,Io=new q,Go=new q,Oi=new Xt,Hi=new Xt,ki=new Xt,ic=new Zt,Vi=new Zt,Jo=new q,Mi=new q,ie=class extends we{constructor(t=new ye,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,i=a.length;s<i;s++){let u=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let a=this.geometry,s=a.attributes[t],i=a.morphAttributes[t],u=a.morphTargetsRelative;n.fromBufferAttribute(s,e);let f=this.morphTargetInfluences;if(i&&f){Vi.setScalar(0);for(let c=0,A=i.length;c<A;c++){let o=f[c];o!==0&&(ic.fromBufferAttribute(i[c],e),u?Vi.addScaledVector(ic,o):Vi.addScaledVector(ic.sub(n),o))}n.add(Vi)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(s),Jr.copy(t.ray).recast(t.near),!(Wi.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Wi,Qo)===null||Jr.origin.distanceToSquared(Qo)>(t.far-t.near)**2))&&(No.copy(s).invert(),Jr.copy(t.ray).applyMatrix4(No),!(n.boundingBox!==null&&Jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jr)))}_computeIntersections(t,e,n){let a,s=this.geometry,i=this.material,u=s.index,f=s.attributes.position,c=s.attributes.uv,A=s.attributes.uv1,o=s.attributes.normal,l=s.groups,d=s.drawRange;if(u!==null)if(Array.isArray(i))for(let b=0,h=l.length;b<h;b++){let P=l[b],p=i[P.materialIndex],x=Math.max(P.start,d.start),z=Math.min(u.count,Math.min(P.start+P.count,d.start+d.count));for(let S=x,D=z;S<D;S+=3){let w=u.getX(S),v=u.getX(S+1),B=u.getX(S+2);a=Li(this,p,t,n,c,A,o,w,v,B),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=P.materialIndex,e.push(a))}}else{let b=Math.max(0,d.start),h=Math.min(u.count,d.start+d.count);for(let P=b,p=h;P<p;P+=3){let x=u.getX(P),z=u.getX(P+1),S=u.getX(P+2);a=Li(this,i,t,n,c,A,o,x,z,S),a&&(a.faceIndex=Math.floor(P/3),e.push(a))}}else if(f!==void 0)if(Array.isArray(i))for(let b=0,h=l.length;b<h;b++){let P=l[b],p=i[P.materialIndex],x=Math.max(P.start,d.start),z=Math.min(f.count,Math.min(P.start+P.count,d.start+d.count));for(let S=x,D=z;S<D;S+=3){let w=S,v=S+1,B=S+2;a=Li(this,p,t,n,c,A,o,w,v,B),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=P.materialIndex,e.push(a))}}else{let b=Math.max(0,d.start),h=Math.min(f.count,d.start+d.count);for(let P=b,p=h;P<p;P+=3){let x=P,z=P+1,S=P+2;a=Li(this,i,t,n,c,A,o,x,z,S),a&&(a.faceIndex=Math.floor(P/3),e.push(a))}}}};function Yd(r,t,e,n,a,s,i,u){let f;if(t.side===Le?f=n.intersectTriangle(i,s,a,!0,u):f=n.intersectTriangle(a,s,i,t.side===Kn,u),f===null)return null;Mi.copy(u),Mi.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Mi);return c<e.near||c>e.far?null:{distance:c,point:Mi.clone(),object:r}}function Li(r,t,e,n,a,s,i,u,f,c){r.getVertexAttribute("position",u,ji),r.getVertexAttribute("position",f,Ri),r.getVertexAttribute("position",c,qi);let A=Yd(r,t,e,n,ji,Ri,qi,Jo);if(A){let o=new q;Rs.getBarycoord(Jo,ji,Ri,qi,o),a&&(r.getVertexAttribute("uv",u,Oi),r.getVertexAttribute("uv",f,Hi),r.getVertexAttribute("uv",c,ki),A.uv=new Xt().addScaledVector(Oi,o.x).addScaledVector(Hi,o.y).addScaledVector(ki,o.z)),s&&(r.getVertexAttribute("uv1",u,Oi),r.getVertexAttribute("uv1",f,Hi),r.getVertexAttribute("uv1",c,ki),A.uv1=new Xt().addScaledVector(Oi,o.x).addScaledVector(Hi,o.y).addScaledVector(ki,o.z)),i&&(r.getVertexAttribute("normal",u,Eo),r.getVertexAttribute("normal",f,Io),r.getVertexAttribute("normal",c,Go),A.normal=new q().addScaledVector(Eo,o.x).addScaledVector(Io,o.y).addScaledVector(Go,o.z),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let l={a:u,b:f,c,normal:new q,materialIndex:0};Rs.getNormal(ji,Ri,qi,l.normal),A.face=l,A.barycoord=o}return A}var xs=new Zt,Uo=new Zt,Co=new Zt,Fo=new Zt,ws=new Zt,Ni=new q,uc=new nn,Yo=new Ot,fc=new Kr,qs=class extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pc,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ze),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ni),this.boundingBox.expandByPoint(Ni)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ni),this.boundingSphere.expandByPoint(Ni)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,a=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(a),t.ray.intersectsSphere(uc)!==!1&&(Yo.copy(a).invert(),fc.copy(t.ray).applyMatrix4(Yo),!(this.boundingBox!==null&&fc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ws.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ws),n.x=ws.x,n.y=ws.y,n.z=ws.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Zt,e=this.geometry.attributes.skinWeight;for(let n=0,a=e.count;n<a;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ll?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,a=this.geometry;Uo.fromBufferAttribute(a.attributes.skinIndex,t),Co.fromBufferAttribute(a.attributes.skinWeight,t),e.isVector4?(xs.copy(e),e.set(0,0,0,0)):(xs.set(e.x,e.y,e.z,1),e.set(0,0,0)),xs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let i=Co.getComponent(s);if(i!==0){let u=Uo.getComponent(s);Fo.copy(xs).applyMatrix4(n.boneInverses[u]).applyMatrix4(n.bones[u].matrixWorld),e.addScaledVector(Fo,i)}}return e.isVector4&&(e.w=xs.w),e.applyMatrix4(this.bindMatrixInverse)}},Ia=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ga=class extends We{constructor(t=null,e=1,n=1,a,s,i,u,f,c=se,A=se,o,l){super(null,i,u,f,c,A,a,s,o,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zo=new Ot,Zd=new Ot,Os=class r{constructor(t=[],e=[]){this.uuid=er(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,a=this.bones.length;n<a;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,a=this.boneTexture;for(let s=0,i=t.length;s<i;s++){let u=t[s]?t[s].matrixWorld:Zd;Zo.multiplyMatrices(u,e[s]),Zo.toArray(n,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ga(e,t,t,Dn,$e);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let a=this.bones[e];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,a=t.bones.length;n<a;n++){let s=t.bones[n],i=e[s];i===void 0&&(zt("Skeleton: No bone found with UUID:",s),i=new Ia),this.bones.push(i),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let a=0,s=e.length;a<s;a++){let i=e[a];t.bones.push(i.uuid);let u=n[a];t.boneInverses.push(u.toArray())}return t}},Pr=class extends xe{constructor(t,e,n,a=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ta=new Ot,Ko=new Ot,Qi=[],_o=new Ze,Kd=new Ot,ys=new ie,ms=new nn,_r=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,Kd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ze),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ta),_o.copy(t.boundingBox).applyMatrix4(Ta),this.boundingBox.union(_o)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ta),ms.copy(t.boundingSphere).applyMatrix4(Ta),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,i=t*s+1;for(let u=0;u<n.length;u++)n[u]=a[i+u]}raycast(t,e){let n=this.matrixWorld,a=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,Ta),Ko.multiplyMatrices(n,Ta),ys.matrixWorld=Ko,ys.raycast(t,Qi);for(let i=0,u=Qi.length;i<u;i++){let f=Qi[i];f.instanceId=s,f.object=this,e.push(f)}Qi.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(a*this.count),a,this.count,gu,$e));let s=this.morphTexture.source.data.data,i=0;for(let c=0;c<n.length;c++)i+=n[c];let u=this.geometry.morphTargetsRelative?1:1-i,f=a*t;return s[f]=u,s.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ur=new nn,_d=new Xt(.5,.5),Ei=new q,Wr=class{constructor(t=new dn,e=new dn,n=new dn,a=new dn,s=new dn,i=new dn){this.planes=[t,e,n,a,s,i]}set(t,e,n,a,s,i){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(n),u[3].copy(a),u[4].copy(s),u[5].copy(i),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let a=this.planes,s=t.elements,i=s[0],u=s[1],f=s[2],c=s[3],A=s[4],o=s[5],l=s[6],d=s[7],b=s[8],h=s[9],P=s[10],p=s[11],x=s[12],z=s[13],S=s[14],D=s[15];if(a[0].setComponents(c-i,d-A,p-b,D-x).normalize(),a[1].setComponents(c+i,d+A,p+b,D+x).normalize(),a[2].setComponents(c+u,d+o,p+h,D+z).normalize(),a[3].setComponents(c-u,d-o,p-h,D-z).normalize(),n)a[4].setComponents(f,l,P,S).normalize(),a[5].setComponents(c-f,d-l,p-P,D-S).normalize();else if(a[4].setComponents(c-f,d-l,p-P,D-S).normalize(),e===Bn)a[5].setComponents(c+f,d+l,p+P,D+S).normalize();else if(e===Oa)a[5].setComponents(f,l,P,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let e=_d.distanceTo(t.center);return Ur.radius=.7071067811865476+e,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let e=this.planes,n=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let a=e[n];if(Ei.x=a.normal.x>0?t.max.x:t.min.x,Ei.y=a.normal.y>0?t.max.y:t.min.y,Ei.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Ei)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$o=new Ot,fu=class r{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let a=0;a<e.length;a++){let s=e[a];$o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new Wr),n[a].setFromProjectionMatrix($o,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let a=0;a<t._count;a++)e[a]===void 0&&(e[a]=new Wr),e[a].copy(n[a]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Ja=class extends rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cu=new q,Au=new q,tl=new Ot,Bs=new Kr,Ii=new nn,cc=new q,el=new q,$r=class extends we{constructor(t=new ye,e=new Ja){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let a=1,s=e.count;a<s;a++)cu.fromBufferAttribute(e,a-1),Au.fromBufferAttribute(e,a),n[a]=n[a-1],n[a]+=cu.distanceTo(Au);t.setAttribute("lineDistance",new ae(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,i=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(a),Ii.radius+=s,t.ray.intersectsSphere(Ii)===!1)return;tl.copy(a).invert(),Bs.copy(t.ray).applyMatrix4(tl);let u=s/a.getMaxScaleOnAxis(),f=u*u,c=this.isLineSegments?2:1,A=n.index,l=n.attributes.position;if(A!==null){let d=Math.max(0,i.start),b=Math.min(A.count,i.start+i.count);for(let h=d,P=b-1;h<P;h+=c){let p=A.getX(h),x=A.getX(h+1),z=Gi(this,t,Bs,f,p,x,h);z&&e.push(z)}if(this.isLineLoop){let h=A.getX(b-1),P=A.getX(d),p=Gi(this,t,Bs,f,h,P,b-1);p&&e.push(p)}}else{let d=Math.max(0,i.start),b=Math.min(l.count,i.start+i.count);for(let h=d,P=b-1;h<P;h+=c){let p=Gi(this,t,Bs,f,h,h+1,h);p&&e.push(p)}if(this.isLineLoop){let h=Gi(this,t,Bs,f,b-1,d,b-1);h&&e.push(h)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,i=a.length;s<i;s++){let u=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=s}}}}};function Gi(r,t,e,n,a,s,i){let u=r.geometry.attributes.position;if(cu.fromBufferAttribute(u,a),Au.fromBufferAttribute(u,s),e.distanceSqToSegment(cu,Au,cc,el)>n)return;cc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(cc);if(!(c<t.near||c>t.far))return{distance:c,point:el.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var nl=new q,rl=new q,Hs=class extends $r{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let a=0,s=e.count;a<s;a+=2)nl.fromBufferAttribute(e,a),rl.fromBufferAttribute(e,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+nl.distanceTo(rl);t.setAttribute("lineDistance",new ae(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ks=class extends $r{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},jr=class extends rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},al=new Ot,wc=new Kr,Ji=new nn,Ui=new q,ta=class extends we{constructor(t=new ye,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,i=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(a),Ji.radius+=s,t.ray.intersectsSphere(Ji)===!1)return;al.copy(a).invert(),wc.copy(t.ray).applyMatrix4(al);let u=s/a.getMaxScaleOnAxis(),f=u*u,c=n.index,o=n.attributes.position;if(c!==null){let l=Math.max(0,i.start),d=Math.min(c.count,i.start+i.count);for(let b=l,h=d;b<h;b++){let P=c.getX(b);Ui.fromBufferAttribute(o,P),sl(Ui,P,f,a,t,e,this)}}else{let l=Math.max(0,i.start),d=Math.min(o.count,i.start+i.count);for(let b=l,h=d;b<h;b++)Ui.fromBufferAttribute(o,b),sl(Ui,b,f,a,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,i=a.length;s<i;s++){let u=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=s}}}}};function sl(r,t,e,n,a,s,i){let u=wc.distanceSqToPoint(r);if(u<e){let f=new q;wc.closestPointToPoint(r,f),f.applyMatrix4(n);let c=a.ray.origin.distanceTo(f);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(u),point:f,index:t,face:null,faceIndex:null,barycoord:null,object:i})}}var Vs=class extends We{constructor(t=[],e=yr,n,a,s,i,u,f,c,A){super(t,e,n,a,s,i,u,f,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends We{constructor(t,e,n,a,s,i,u,f,c){super(t,e,n,a,s,i,u,f,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mn=class extends We{constructor(t,e,n=Ln,a,s,i,u=se,f=se,c,A=Un,o=1){if(A!==Un&&A!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:t,height:e,depth:o};super(l,a,s,i,u,f,A,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Va(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ls=class extends Mn{constructor(t,e=Ln,n=yr,a,s,i=se,u=se,f,c=Un){let A={width:t,height:t,depth:1},o=[A,A,A,A,A,A];super(t,t,e,n,a,s,i,u,f,c),this.image=o,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ns=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ua=class r extends ye{constructor(t=1,e=1,n=1,a=1,s=1,i=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:a,heightSegments:s,depthSegments:i};let u=this;a=Math.floor(a),s=Math.floor(s),i=Math.floor(i);let f=[],c=[],A=[],o=[],l=0,d=0;b("z","y","x",-1,-1,n,e,t,i,s,0),b("z","y","x",1,-1,n,e,-t,i,s,1),b("x","z","y",1,1,t,n,e,a,i,2),b("x","z","y",1,-1,t,n,-e,a,i,3),b("x","y","z",1,-1,t,e,n,a,s,4),b("x","y","z",-1,-1,t,e,-n,a,s,5),this.setIndex(f),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(A,3)),this.setAttribute("uv",new ae(o,2));function b(h,P,p,x,z,S,D,w,v,B,W){let X=S/v,H=D/B,k=S/2,R=D/2,V=w/2,I=v+1,F=B+1,E=0,K=0,G=new q;for(let _=0;_<F;_++){let bt=_*H-R;for(let ht=0;ht<I;ht++){let Ct=ht*X-k;G[h]=Ct*x,G[P]=bt*z,G[p]=V,c.push(G.x,G.y,G.z),G[h]=0,G[P]=0,G[p]=w>0?1:-1,A.push(G.x,G.y,G.z),o.push(ht/v),o.push(1-_/B),E+=1}}for(let _=0;_<B;_++)for(let bt=0;bt<v;bt++){let ht=l+bt+I*_,Ct=l+bt+I*(_+1),Y=l+(bt+1)+I*(_+1),vt=l+(bt+1)+I*_;f.push(ht,Ct,vt),f.push(Ct,Y,vt),K+=6}u.addGroup(d,K,W),d+=K,l+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fn=class r extends ye{constructor(t=1,e=1,n=1,a=32,s=1,i=!1,u=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:a,heightSegments:s,openEnded:i,thetaStart:u,thetaLength:f};let c=this;a=Math.floor(a),s=Math.floor(s);let A=[],o=[],l=[],d=[],b=0,h=[],P=n/2,p=0;x(),i===!1&&(t>0&&z(!0),e>0&&z(!1)),this.setIndex(A),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(d,2));function x(){let S=new q,D=new q,w=0,v=(e-t)/n;for(let B=0;B<=s;B++){let W=[],X=B/s,H=X*(e-t)+t;for(let k=0;k<=a;k++){let R=k/a,V=R*f+u,I=Math.sin(V),F=Math.cos(V);D.x=H*I,D.y=-X*n+P,D.z=H*F,o.push(D.x,D.y,D.z),S.set(I,v,F).normalize(),l.push(S.x,S.y,S.z),d.push(R,1-X),W.push(b++)}h.push(W)}for(let B=0;B<a;B++)for(let W=0;W<s;W++){let X=h[W][B],H=h[W+1][B],k=h[W+1][B+1],R=h[W][B+1];(t>0||W!==0)&&(A.push(X,H,R),w+=3),(e>0||W!==s-1)&&(A.push(H,k,R),w+=3)}c.addGroup(p,w,0),p+=w}function z(S){let D=b,w=new Xt,v=new q,B=0,W=S===!0?t:e,X=S===!0?1:-1;for(let k=1;k<=a;k++)o.push(0,P*X,0),l.push(0,X,0),d.push(.5,.5),b++;let H=b;for(let k=0;k<=a;k++){let V=k/a*f+u,I=Math.cos(V),F=Math.sin(V);v.x=W*F,v.y=P*X,v.z=W*I,o.push(v.x,v.y,v.z),l.push(0,X,0),w.x=I*.5+.5,w.y=F*.5*X+.5,d.push(w.x,w.y),b++}for(let k=0;k<a;k++){let R=D+k,V=H+k;S===!0?A.push(V,V+1,R):A.push(V+1,V,R),B+=3}c.addGroup(p,B,S===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ou=class r extends ye{constructor(t=[],e=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:a};let s=[],i=[];u(a),c(n),A(),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(s.slice(),3)),this.setAttribute("uv",new ae(i,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function u(x){let z=new q,S=new q,D=new q;for(let w=0;w<e.length;w+=3)d(e[w+0],z),d(e[w+1],S),d(e[w+2],D),f(z,S,D,x)}function f(x,z,S,D){let w=D+1,v=[];for(let B=0;B<=w;B++){v[B]=[];let W=x.clone().lerp(S,B/w),X=z.clone().lerp(S,B/w),H=w-B;for(let k=0;k<=H;k++)k===0&&B===w?v[B][k]=W:v[B][k]=W.clone().lerp(X,k/H)}for(let B=0;B<w;B++)for(let W=0;W<2*(w-B)-1;W++){let X=Math.floor(W/2);W%2===0?(l(v[B][X+1]),l(v[B+1][X]),l(v[B][X])):(l(v[B][X+1]),l(v[B+1][X+1]),l(v[B+1][X]))}}function c(x){let z=new q;for(let S=0;S<s.length;S+=3)z.x=s[S+0],z.y=s[S+1],z.z=s[S+2],z.normalize().multiplyScalar(x),s[S+0]=z.x,s[S+1]=z.y,s[S+2]=z.z}function A(){let x=new q;for(let z=0;z<s.length;z+=3){x.x=s[z+0],x.y=s[z+1],x.z=s[z+2];let S=P(x)/2/Math.PI+.5,D=p(x)/Math.PI+.5;i.push(S,1-D)}b(),o()}function o(){for(let x=0;x<i.length;x+=6){let z=i[x+0],S=i[x+2],D=i[x+4],w=Math.max(z,S,D),v=Math.min(z,S,D);w>.9&&v<.1&&(z<.2&&(i[x+0]+=1),S<.2&&(i[x+2]+=1),D<.2&&(i[x+4]+=1))}}function l(x){s.push(x.x,x.y,x.z)}function d(x,z){let S=x*3;z.x=t[S+0],z.y=t[S+1],z.z=t[S+2]}function b(){let x=new q,z=new q,S=new q,D=new q,w=new Xt,v=new Xt,B=new Xt;for(let W=0,X=0;W<s.length;W+=9,X+=6){x.set(s[W+0],s[W+1],s[W+2]),z.set(s[W+3],s[W+4],s[W+5]),S.set(s[W+6],s[W+7],s[W+8]),w.set(i[X+0],i[X+1]),v.set(i[X+2],i[X+3]),B.set(i[X+4],i[X+5]),D.copy(x).add(z).add(S).divideScalar(3);let H=P(D);h(w,X+0,x,H),h(v,X+2,z,H),h(B,X+4,S,H)}}function h(x,z,S,D){D<0&&x.x===1&&(i[z]=x.x-1),S.x===0&&S.z===0&&(i[z]=D/2/Math.PI+.5)}function P(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var lu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,a=this.getPoint(0),s=0;e.push(0);for(let i=1;i<=t;i++)n=this.getPoint(i/t),s+=n.distanceTo(a),e.push(s),a=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),a=0,s=n.length,i;e?i=e:i=t*n[s-1];let u=0,f=s-1,c;for(;u<=f;)if(a=Math.floor(u+(f-u)/2),c=n[a]-i,c<0)u=a+1;else if(c>0)f=a-1;else{f=a;break}if(a=f,n[a]===i)return a/(s-1);let A=n[a],l=n[a+1]-A,d=(i-A)/l;return(a+d)/(s-1)}getTangent(t,e){let a=t-1e-4,s=t+1e-4;a<0&&(a=0),s>1&&(s=1);let i=this.getPoint(a),u=this.getPoint(s),f=e||(i.isVector2?new Xt:new q);return f.copy(u).sub(i).normalize(),f}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,a=[],s=[],i=[],u=new q,f=new Ot;for(let d=0;d<=t;d++){let b=d/t;a[d]=this.getTangentAt(b,new q)}s[0]=new q,i[0]=new q;let c=Number.MAX_VALUE,A=Math.abs(a[0].x),o=Math.abs(a[0].y),l=Math.abs(a[0].z);A<=c&&(c=A,n.set(1,0,0)),o<=c&&(c=o,n.set(0,1,0)),l<=c&&n.set(0,0,1),u.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],u),i[0].crossVectors(a[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),i[d]=i[d-1].clone(),u.crossVectors(a[d-1],a[d]),u.length()>Number.EPSILON){u.normalize();let b=Math.acos(Et(a[d-1].dot(a[d]),-1,1));s[d].applyMatrix4(f.makeRotationAxis(u,b))}i[d].crossVectors(a[d],s[d])}if(e===!0){let d=Math.acos(Et(s[0].dot(s[t]),-1,1));d/=t,a[0].dot(u.crossVectors(s[0],s[t]))>0&&(d=-d);for(let b=1;b<=t;b++)s[b].applyMatrix4(f.makeRotationAxis(a[b],d*b)),i[b].crossVectors(a[b],s[b])}return{tangents:a,normals:s,binormals:i}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function rA(){let r=0,t=0,e=0,n=0;function a(s,i,u,f){r=s,t=u,e=-3*s+3*i-2*u-f,n=2*s-2*i+u+f}return{initCatmullRom:function(s,i,u,f,c){a(i,u,c*(u-s),c*(f-i))},initNonuniformCatmullRom:function(s,i,u,f,c,A,o){let l=(i-s)/c-(u-s)/(c+A)+(u-i)/A,d=(u-i)/A-(f-i)/(A+o)+(f-u)/o;l*=A,d*=A,a(i,u,l,d)},calc:function(s){let i=s*s,u=i*s;return r+t*s+e*i+n*u}}}var il=new q,ul=new q,Ac=new rA,oc=new rA,lc=new rA,Qs=class extends lu{constructor(t=[],e=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=a}getPoint(t,e=new q){let n=e,a=this.points,s=a.length,i=(s-(this.closed?0:1))*t,u=Math.floor(i),f=i-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/s)+1)*s:f===0&&u===s-1&&(u=s-2,f=1);let c,A;this.closed||u>0?c=a[(u-1)%s]:(ul.subVectors(a[0],a[1]).add(a[0]),c=ul);let o=a[u%s],l=a[(u+1)%s];if(this.closed||u+2<s?A=a[(u+2)%s]:(il.subVectors(a[s-1],a[s-2]).add(a[s-1]),A=il),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(o),d),h=Math.pow(o.distanceToSquared(l),d),P=Math.pow(l.distanceToSquared(A),d);h<1e-4&&(h=1),b<1e-4&&(b=h),P<1e-4&&(P=h),Ac.initNonuniformCatmullRom(c.x,o.x,l.x,A.x,b,h,P),oc.initNonuniformCatmullRom(c.y,o.y,l.y,A.y,b,h,P),lc.initNonuniformCatmullRom(c.z,o.z,l.z,A.z,b,h,P)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,o.x,l.x,A.x,this.tension),oc.initCatmullRom(c.y,o.y,l.y,A.y,this.tension),lc.initCatmullRom(c.z,o.z,l.z,A.z,this.tension));return n.set(Ac.calc(f),oc.calc(f),lc.calc(f)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(new q().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Es=class r extends ou{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var vn=class r extends ye{constructor(t=1,e=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:a};let s=t/2,i=e/2,u=Math.floor(n),f=Math.floor(a),c=u+1,A=f+1,o=t/u,l=e/f,d=[],b=[],h=[],P=[];for(let p=0;p<A;p++){let x=p*l-i;for(let z=0;z<c;z++){let S=z*o-s;b.push(S,-x,0),h.push(0,0,1),P.push(z/u),P.push(1-p/f)}}for(let p=0;p<f;p++)for(let x=0;x<u;x++){let z=x+c*p,S=x+c*(p+1),D=x+1+c*(p+1),w=x+1+c*p;d.push(z,S,w),d.push(S,D,w)}this.setIndex(d),this.setAttribute("position",new ae(b,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(P,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Is=class r extends ye{constructor(t=1,e=32,n=16,a=0,s=Math.PI*2,i=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:a,phiLength:s,thetaStart:i,thetaLength:u},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let f=Math.min(i+u,Math.PI),c=0,A=[],o=new q,l=new q,d=[],b=[],h=[],P=[];for(let p=0;p<=n;p++){let x=[],z=p/n,S=i+z*u,D=t*Math.cos(S),w=Math.sqrt(t*t-D*D),v=0;p===0&&i===0?v=.5/e:p===n&&f===Math.PI&&(v=-.5/e);for(let B=0;B<=e;B++){let W=B/e,X=a+W*s;o.x=-w*Math.cos(X),o.y=D,o.z=w*Math.sin(X),b.push(o.x,o.y,o.z),l.copy(o).normalize(),h.push(l.x,l.y,l.z),P.push(W+v,1-z),x.push(c++)}A.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let z=A[p][x+1],S=A[p][x],D=A[p+1][x],w=A[p+1][x+1];(p!==0||i>0)&&d.push(z,S,w),(p!==n-1||f<Math.PI)&&d.push(S,D,w)}this.setIndex(d),this.setAttribute("position",new ae(b,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(P,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ca(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let a=r[e][n];if(fl(a))a.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone();else if(Array.isArray(a))if(fl(a[0])){let s=[];for(let i=0,u=a.length;i<u;i++)s[i]=a[i].clone();t[e][n]=s}else t[e][n]=a.slice();else t[e][n]=a}}return t}function Ue(r){let t={};for(let e=0;e<r.length;e++){let n=ca(r[e]);for(let a in n)t[a]=n[a]}return t}function fl(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function $d(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function aA(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}var df={clone:ca,merge:Ue},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ca(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let a in this.uniforms){let i=this.uniforms[a].value;i&&i.isTexture?e.uniforms[a]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[a]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[a]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[a]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[a]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[a]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[a]={type:"m4",value:i.toArray()}:e.uniforms[a]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let a=t.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=e[a.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(a.value);break;case"v2":this.uniforms[n].value=new Xt().fromArray(a.value);break;case"v3":this.uniforms[n].value=new q().fromArray(a.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(a.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(a.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},du=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Af,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_e=class extends ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var vu=class extends rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ql,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pu=class extends rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Ss(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function nv(r){function t(a,s){return r[a]-r[s]}let e=r.length,n=new Array(e);for(let a=0;a!==e;++a)n[a]=a;return n.sort(t),n}function cl(r,t,e){let n=r.length,a=new r.constructor(n);for(let s=0,i=0;i!==n;++s){let u=e[s]*t;for(let f=0;f!==t;++f)a[i++]=r[u+f]}return a}function rv(r,t,e,n){let a=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[a++];if(s===void 0)return;let i=s[n];if(i!==void 0)if(Array.isArray(i))do i=s[n],i!==void 0&&(t.push(s.time),e.push(...i)),s=r[a++];while(s!==void 0);else if(i.toArray!==void 0)do i=s[n],i!==void 0&&(t.push(s.time),i.toArray(e,e.length)),s=r[a++];while(s!==void 0);else do i=s[n],i!==void 0&&(t.push(s.time),e.push(i)),s=r[a++];while(s!==void 0)}var Yn=class{constructor(t,e,n,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,a=e[n],s=e[n-1];n:{t:{let i;e:{r:if(!(t<a)){for(let u=n+2;;){if(a===void 0){if(t<s)break r;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===u)break;if(s=a,a=e[++n],t<a)break t}i=e.length;break e}if(!(t>=s)){let u=e[1];t<u&&(n=2,s=u);for(let f=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(a=s,s=e[--n-1],t>=s)break t}i=n,n=0;break e}break n}for(;n<i;){let u=n+i>>>1;t<e[u]?i=u:n=u+1}if(a=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,a)}return this.interpolate_(n,s,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=t*a;for(let i=0;i!==a;++i)e[i]=n[s+i];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pu=class extends Yn{constructor(t,e,n,a){super(t,e,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,n){let a=this.parameterPositions,s=t-2,i=t+1,u=a[s],f=a[i];if(u===void 0)switch(this.getSettings_().endingStart){case hc:s=t,u=2*e-n;break;case xc:s=a.length-2,u=e+a[s]-a[s+1];break;default:s=t,u=n}if(f===void 0)switch(this.getSettings_().endingEnd){case hc:i=t,f=2*n-e;break;case xc:i=1,f=n+a[1]-a[0];break;default:i=t-1,f=e}let c=(n-e)*.5,A=this.valueSize;this._weightPrev=c/(e-u),this._weightNext=c/(f-n),this._offsetPrev=s*A,this._offsetNext=i*A}interpolate_(t,e,n,a){let s=this.resultBuffer,i=this.sampleValues,u=this.valueSize,f=t*u,c=f-u,A=this._offsetPrev,o=this._offsetNext,l=this._weightPrev,d=this._weightNext,b=(n-e)/(a-e),h=b*b,P=h*b,p=-l*P+2*l*h-l*b,x=(1+l)*P+(-1.5-2*l)*h+(-.5+l)*b+1,z=(-1-d)*P+(1.5+d)*h+.5*b,S=d*P-d*h;for(let D=0;D!==u;++D)s[D]=p*i[A+D]+x*i[c+D]+z*i[f+D]+S*i[o+D];return s}},bu=class extends Yn{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t,e,n,a){let s=this.resultBuffer,i=this.sampleValues,u=this.valueSize,f=t*u,c=f-u,A=(n-e)/(a-e),o=1-A;for(let l=0;l!==u;++l)s[l]=i[c+l]*o+i[f+l]*A;return s}},hu=class extends Yn{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t){return this.copySampleValue_(t-1)}},xu=class extends Yn{interpolate_(t,e,n,a){let s=this.resultBuffer,i=this.sampleValues,u=this.valueSize,f=t*u,c=f-u,A=this.inTangents,o=this.outTangents;if(!A||!o){let b=(n-e)/(a-e),h=1-b;for(let P=0;P!==u;++P)s[P]=i[c+P]*h+i[f+P]*b;return s}let l=u*2,d=t-1;for(let b=0;b!==u;++b){let h=i[c+b],P=i[f+b],p=d*l+b*2,x=o[p],z=o[p+1],S=t*l+b*2,D=A[S],w=A[S+1],v=sv(n,e,x,D,a);s[b]=t1(v,h,z,w,P)}return s}};function t1(r,t,e,n,a){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*a}function av(r,t,e,n,a){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(a-n)}function sv(r,t,e,n,a){let s=(r-t)/(a-t);for(let i=0;i<8;i++){let u=t1(s,t,e,n,a)-r;if(Math.abs(u)<1e-10)break;let f=av(s,t,e,n,a);if(Math.abs(f)<1e-10)break;s=Math.max(0,Math.min(1,s-u/f))}return s}var an=class{constructor(t,e,n,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(n.interpolation=a),Ss(t.settings)&&(n.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Fr:e=this.InterpolantFactoryMethodLinear;break;case Zi:e=this.InterpolantFactoryMethodSmooth;break;case pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Zi;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,a=e.length;n!==a;++n)e[n]+=t;Ss(this.settings)&&(Al(this.settings.inTangents,t),Al(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,a=e.length;n!==a;++n)e[n]*=t;Ss(this.settings)&&(ol(this.settings.inTangents,t),ol(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,a=n.length,s=0,i=a-1;for(;s!==a&&n[s]<t;)++s;for(;i!==-1&&n[i]>e;)--i;if(++i,s!==0||i!==a){s>=i&&(i=Math.max(i,1),s=i-1);let u=this.getValueSize();this.times=n.slice(s,i),this.values=this.values.slice(s*u,i*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,a=this.values,s=n.length;s===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let i=null;for(let u=0;u!==s;u++){let f=n[u];if(typeof f=="number"&&isNaN(f)){qt("KeyframeTrack: Time is not a valid number.",this,u,f),t=!1;break}if(i!==null&&i>f){qt("KeyframeTrack: Out of order keys.",this,u,f,i),t=!1;break}i=f}if(a!==void 0&&pd(a))for(let u=0,f=a.length;u!==f;++u){let c=a[u];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,u,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===Zi,s=t.length-1,i=1;for(let u=1;u<s;++u){let f=!1,c=t[u],A=t[u+1];if(c!==A&&(u!==1||c!==t[0]))if(a)f=!0;else{let o=u*n,l=o-n,d=o+n;for(let b=0;b!==n;++b){let h=e[o+b];if(h!==e[l+b]||h!==e[d+b]){f=!0;break}}}if(f){if(u!==i){t[i]=t[u];let o=u*n,l=i*n;for(let d=0;d!==n;++d)e[l+d]=e[o+d]}++i}}if(s>0){t[i]=t[s];for(let u=s*n,f=i*n,c=0;c!==n;++c)e[f+c]=e[u+c];++i}return i!==t.length?(this.times=t.slice(0,i),this.values=e.slice(0,i*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,a=new n(this.name,t,e);return a.createInterpolant=this.createInterpolant,Ss(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Al(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function ol(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Fr;var pr=class extends an{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Cr;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends an{constructor(t,e,n,a){super(t,e,n,a)}};Gs.prototype.ValueTypeName="color";var br=class extends an{constructor(t,e,n,a){super(t,e,n,a)}};br.prototype.ValueTypeName="number";var wu=class extends Yn{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t,e,n,a){let s=this.resultBuffer,i=this.sampleValues,u=this.valueSize,f=(n-e)/(a-e),c=t*u;for(let A=c+u;c!==A;c+=4)Je.slerpFlat(s,0,i,c-u,i,c,f);return s}},hr=class extends an{constructor(t,e,n,a){super(t,e,n,a)}InterpolantFactoryMethodLinear(t){return new wu(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends an{constructor(t,e,n){super(t,e,n)}};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Cr;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends an{constructor(t,e,n,a){super(t,e,n,a)}};Rr.prototype.ValueTypeName="vector";var Js=class{constructor(t="",e=-1,n=[],a=Nl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=a,this.uuid=er(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,a=1/(t.fps||1);for(let i=0,u=n.length;i!==u;++i)e.push(uv(n[i]).scale(a));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,a={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,i=n.length;s!==i;++s)e.push(an.toJSON(n[s]));return a}static CreateFromMorphTargetSequence(t,e,n,a){let s=e.length,i=[];for(let u=0;u<s;u++){let f=[],c=[];f.push((u+s-1)%s,u,(u+1)%s),c.push(0,1,0);let A=nv(f);f=cl(f,1,A),c=cl(c,1,A),!a&&f[0]===0&&(f.push(s),c.push(c[0])),i.push(new br(".morphTargetInfluences["+e[u].name+"]",f,c).scale(1/n))}return new this(t,-1,i)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let a=t;n=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<n.length;a++)if(n[a].name===e)return n[a];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let a={},s=/^([\w-]*?)([\d]+)$/;for(let u=0,f=t.length;u<f;u++){let c=t[u],A=c.name.match(s);if(A&&A.length>1){let o=A[1],l=a[o];l||(a[o]=l=[]),l.push(c)}}let i=[];for(let u in a)i.push(this.CreateFromMorphTargetSequence(u,a[u],e,n));return i}resetDuration(){let t=this.tracks,e=0;for(let n=0,a=t.length;n!==a;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function iv(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return br;case"vector":case"vector2":case"vector3":case"vector4":return Rr;case"color":return Gs;case"quaternion":return hr;case"bool":case"boolean":return pr;case"string":return xr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function uv(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=iv(r.type);if(r.times===void 0){let n=[],a=[];rv(r.keys,n,a,"value"),r.times=n,r.values=a}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),Ss(r.settings)&&(e.settings={inTangents:gr(r.settings.inTangents,Float32Array),outTangents:gr(r.settings.outTangents,Float32Array)}),e}var Gn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(ll(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!ll(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ll(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var yu=class{constructor(t,e,n){let a=this,s=!1,i=0,u=0,f,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){u++,s===!1&&a.onStart!==void 0&&a.onStart(A,i,u),s=!0},this.itemEnd=function(A){i++,a.onProgress!==void 0&&a.onProgress(A,i,u),i===u&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(A){a.onError!==void 0&&a.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),f?f(A):A},this.setURLModifier=function(A){return f=A,this},this.addHandler=function(A,o){return c.push(A,o),this},this.removeHandler=function(A){let o=c.indexOf(A);return o!==-1&&c.splice(o,2),this},this.getHandler=function(A){for(let o=0,l=c.length;o<l;o+=2){let d=c[o],b=c[o+1];if(d.global&&(d.lastIndex=0),d.test(A))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new yu,Zn=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(a,s){n.load(t,a,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr={},yc=class extends Error{constructor(t,e){super(t),this.response=e}},Ca=class extends Zn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,a){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Gn.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(dr[t]!==void 0){dr[t].push({onLoad:e,onProgress:n,onError:a});return}dr[t]=[],dr[t].push({onLoad:e,onProgress:n,onError:a});let i=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),u=this.mimeType,f=this.responseType;fetch(i).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let A=dr[t],o=c.body.getReader(),l=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=l?parseInt(l):0,b=d!==0,h=0,P=new ReadableStream({start(p){x();function x(){o.read().then(({done:z,value:S})=>{if(z)p.close();else{h+=S.byteLength;let D=new ProgressEvent("progress",{lengthComputable:b,loaded:h,total:d});for(let w=0,v=A.length;w<v;w++){let B=A[w];B.onProgress&&B.onProgress(D)}p.enqueue(S),x()}},z=>{p.error(z)})}}});return new Response(P)}else throw new yc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(f){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(A=>new DOMParser().parseFromString(A,u));case"json":return c.json();default:if(u==="")return c.text();{let o=/charset="?([^;"\s]*)"?/i.exec(u),l=o&&o[1]?o[1].toLowerCase():void 0,d=new TextDecoder(l);return c.arrayBuffer().then(b=>d.decode(b))}}}).then(c=>{Gn.add(`file:${t}`,c);let A=dr[t];delete dr[t];for(let o=0,l=A.length;o<l;o++){let d=A[o];d.onLoad&&d.onLoad(c)}}).catch(c=>{let A=dr[t];if(A===void 0)throw this.manager.itemError(t),c;delete dr[t];for(let o=0,l=A.length;o<l;o++){let d=A[o];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xa=new WeakMap,mu=class extends Zn{constructor(t){super(t)}load(t,e,n,a){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,i=Gn.get(`image:${t}`);if(i!==void 0){if(i.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(i),s.manager.itemEnd(t)},0);else{let o=Xa.get(i);o===void 0&&(o=[],Xa.set(i,o)),o.push({onLoad:e,onError:a})}return i}let u=Ha("img");function f(){A(),e&&e(this);let o=Xa.get(this)||[];for(let l=0;l<o.length;l++){let d=o[l];d.onLoad&&d.onLoad(this)}Xa.delete(this),s.manager.itemEnd(t)}function c(o){A(),a&&a(o),Gn.remove(`image:${t}`);let l=Xa.get(this)||[];for(let d=0;d<l.length;d++){let b=l[d];b.onError&&b.onError(o)}Xa.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function A(){u.removeEventListener("load",f,!1),u.removeEventListener("error",c,!1)}return u.addEventListener("load",f,!1),u.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),Gn.add(`image:${t}`,u),s.manager.itemStart(t),u.fetchPriority=this.priority,u.src=t,u}};var ea=class extends Zn{constructor(t){super(t)}load(t,e,n,a){let s=new We,i=new mu(this.manager);return i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin),i.setPath(this.path),i.load(t,function(u){s.image=u,s.needsUpdate=!0,e!==void 0&&e(s)},n,a),s}},na=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Us=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dc=new Ot,dl=new q,vl=new q,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,a){dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,i=a?a.z/s.x:1,u=a?a.w/s.y:1,f=a?a.x/s.x:0,c=a?a.y/s.y:0;t.coordinateSystem===Oa||t.reversedDepth?e.set(.5*i,0,0,.5*i+f,0,.5*u,0,.5*u+c,0,0,1,0,0,0,0,1):e.set(.5*i,0,0,.5*i+f,0,.5*u,0,.5*u+c,0,0,.5,.5,0,0,0,1),e.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ci=new q,Fi=new Je,In=new q,ra=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ci,Fi,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ci,Fi,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let a=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ci,Fi,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ci,Fi,In.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Xr=new q,Pl=new Xt,pl=new Xt,Xe=class extends ra{constructor(t=50,e=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,pl),e.subVectors(pl,Pl)}setViewOffset(t,e,n,a,s,i){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,a=this.aspect*n,s=-.5*a,i=this.view;if(this.view!==null&&this.view.enabled){let f=i.fullWidth,c=i.fullHeight;s+=i.offsetX*a/f,e-=i.offsetY*n/c,a*=i.width/f,n*=i.height/c}let u=this.filmOffset;u!==0&&(s+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mc=class extends Fa{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Yr*2*t.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||a!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=a,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Cs=class extends na{constructor(t,e,n=0,a=Math.PI/3,s=0,i=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=a,this.penumbra=s,this.decay=i,this.map=null,this.shadow=new mc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Bc=class extends Fa{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},Fs=class extends na{constructor(t,e,n=0,a=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},aa=class extends ra{constructor(t=-1,e=1,n=1,a=-1,s=.1,i=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=a,this.near=s,this.far=i,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,a,s,i){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=n-t,i=n+t,u=a+e,f=a-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,i=s+c*this.view.width,u-=A*this.view.offsetY,f=u-A*this.view.height}this.projectionMatrix.makeOrthographic(s,i,u,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sc=class extends Fa{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var wr=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var vc=new WeakMap,Ys=class extends Zn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&zt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&zt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,a){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,i=Gn.get(`image-bitmap:${t}`);if(i!==void 0){if(s.manager.itemStart(t),i.then){i.then(c=>{vc.has(i)===!0?(a&&a(vc.get(i)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(i),s.manager.itemEnd(t)},0);return}let u={};u.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",u.headers=this.requestHeader,u.priority=this.priority,u.cache=this.cache,u.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let f=fetch(t,u).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gn.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){a&&a(c),vc.set(f,c),Gn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Gn.add(`image-bitmap:${t}`,f),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ga=-90,Wa=1,Ya=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Xe(ga,Wa,t,e);a.layers=this.layers,this.add(a);let s=new Xe(ga,Wa,t,e);s.layers=this.layers,this.add(s);let i=new Xe(ga,Wa,t,e);i.layers=this.layers,this.add(i);let u=new Xe(ga,Wa,t,e);u.layers=this.layers,this.add(u);let f=new Xe(ga,Wa,t,e);f.layers=this.layers,this.add(f);let c=new Xe(ga,Wa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,a,s,i,u,f]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),i.up.set(0,0,1),i.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),i.up.set(0,0,-1),i.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,i,u,f,c,A]=this.children,o=t.getRenderTarget(),l=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let h=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let P=!1;t.isWebGLRenderer===!0?P=t.state.buffers.depth.getReversed():P=t.reversedDepthBuffer,t.setRenderTarget(n,0,a),P&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,a),P&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(n,2,a),P&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,3,a),P&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(n,4,a),P&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=h,t.setRenderTarget(n,5,a),P&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(o,l,d),t.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Bu=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sA="\\[\\]\\.:\\/",fv=new RegExp("["+sA+"]","g"),iA="[^"+sA+"]",cv="[^"+sA.replace("\\.","")+"]",Av=/((?:WC+[\/:])*)/.source.replace("WC",iA),ov=/(WCOD+)?/.source.replace("WCOD",cv),lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iA),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iA),vv=new RegExp("^"+Av+ov+lv+dv+"$"),Pv=["material","materials","bones","map"],Yi=["__proto__","constructor","prototype"],zc=class{constructor(t,e,n){let a=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,a)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=n.length;a!==s;++a)n[a].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fv,"")}static parseTrackName(t){let e=vv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=n.nodeName.substring(a+1);Pv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let i=0;i<s.length;i++){let u=s[i];if(u.name===e||u.uuid===e)return u;let f=n(u.children);if(f)return f}return null},a=n(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)t[e++]=n[a]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,a=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yi.includes(n)||Yi.includes(e.objectIndex)||Yi.includes(a)||Yi.includes(s)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===c){c=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let i=t[a];if(i===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(i[s]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}f=this.BindingType.ArrayElement,this.resolvedProperty=i,this.propertyIndex=s}else i.fromArray!==void 0&&i.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=i):Array.isArray(i)?(f=this.BindingType.EntireArray,this.resolvedProperty=i):this.propertyName=a;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=zc;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O8=new Float32Array(1);var Dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,a){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=a,this}};function uA(r,t,e,n){let a=pv(n);switch(e){case Uc:return r*t;case gu:return r*t/a.components*a.byteLength;case Wu:return r*t/a.components*a.byteLength;case Or:return r*t*2/a.components*a.byteLength;case ju:return r*t*2/a.components*a.byteLength;case Cc:return r*t*3/a.components*a.byteLength;case Dn:return r*t*4/a.components*a.byteLength;case Ru:return r*t*4/a.components*a.byteLength;case ti:case ei:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ni:case ri:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ou:case ku:return Math.max(r,16)*Math.max(t,8)/4;case qu:case Hu:return Math.max(r,8)*Math.max(t,8)/2;case Vu:case Mu:case Nu:case Qu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Lu:case ai:case Eu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Gu:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ju:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Yu:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Zu:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ku:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case _u:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case $u:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case tf:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ef:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case nf:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case rf:case af:case sf:return Math.ceil(r/4)*Math.ceil(t/4)*16;case uf:case ff:return Math.ceil(r/4)*Math.ceil(t/4)*8;case si:case cf:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pv(r){switch(r){case sn:case Ec:return{byteLength:1,components:1};case $a:case Ic:case tn:return{byteLength:2,components:1};case Tu:case Xu:return{byteLength:2,components:4};case Ln:case Du:case $e:return{byteLength:4,components:1};case Gc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function m1(){let r=null,t=!1,e=null,n=null;function a(s,i){n=r.requestAnimationFrame(a),e(s,i)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(a),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function hv(r){let t=new WeakMap;function e(f,c){let A=f.array,o=f.usage,l=A.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,A,o),f.onUploadCallback();let b;if(A instanceof Float32Array)b=r.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)b=r.HALF_FLOAT;else if(A instanceof Uint16Array)b=r.UNSIGNED_SHORT;else if(A instanceof Int16Array)b=r.SHORT;else if(A instanceof Uint32Array)b=r.UNSIGNED_INT;else if(A instanceof Int32Array)b=r.INT;else if(A instanceof Int8Array)b=r.BYTE;else if(A instanceof Uint8Array)b=r.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)b=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:d,type:b,bytesPerElement:A.BYTES_PER_ELEMENT,version:f.version,size:l}}function n(f,c,A){let o=c.array,l=c.updateRanges;if(r.bindBuffer(A,f),l.length===0)r.bufferSubData(A,0,o);else{l.sort(a);let d=0;for(let b=1;b<l.length;b++){let h=l[d],P=l[b];P.start<=h.start+h.count+1?h.count=Math.max(h.count,P.start+P.count-h.start):(++d,l[d]=P)}l.length=d+1;for(let b=0,h=l.length;b<h;b++){let P=l[b];r.bufferSubData(A,P.start*o.BYTES_PER_ELEMENT,o,P.start,P.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(f,c){return f.start-c.start}function s(f){return f.isInterleavedBufferAttribute&&(f=f.data),t.get(f)}function i(f){f.isInterleavedBufferAttribute&&(f=f.data);let c=t.get(f);c&&(r.deleteBuffer(c.buffer),t.delete(f))}function u(f,c){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){let o=t.get(f);(!o||o.version<f.version)&&t.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let A=t.get(f);if(A===void 0)t.set(f,e(f,c));else if(A.version<f.version){if(A.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,f,c),A.version=f.version}}return{get:s,remove:i,update:u}}var xv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,yv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,Dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tv=`#ifdef USE_BATCHING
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
#endif`,Xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rv=`#ifdef USE_IRIDESCENCE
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
#endif`,qv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ev=`#define PI 3.141592653589793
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
} // validated`,Iv=`vec3 transformedNormal = objectNormal;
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
#endif`,Gv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t9=`#ifdef USE_ENVMAP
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
#endif`,e9=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n9=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r9=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a9=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s9=`#ifdef USE_GRADIENTMAP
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
}`,i9=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u9=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f9=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c9=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A9=`#ifdef USE_ANISOTROPY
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
#endif`,o9=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l9=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d9=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v9=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P9=`PhysicalMaterial material;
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
#endif`,p9=`uniform sampler2D dfgLUT;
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
}`,b9=`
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
#endif`,h9=`#if defined( RE_IndirectDiffuse )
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
#endif`,x9=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w9=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y9=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m9=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B9=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S9=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z9=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D9=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T9=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X9=`#if defined( USE_POINTS_UV )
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
#endif`,g9=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W9=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j9=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R9=`#if defined( USE_MORPHCOLORS )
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
#endif`,q9=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O9=`#ifdef USE_MORPHTARGETS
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
#endif`,H9=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k9=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V9=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M9=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L9=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N9=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q9=`#ifdef USE_NORMALMAP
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
#endif`,E9=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I9=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G9=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J9=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U9=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C9=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F9=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y9=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z9=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K9=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_9=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$9=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform float backgroundBlurriness;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,I0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,J0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:xv,alphahash_pars_fragment:wv,alphamap_fragment:yv,alphamap_pars_fragment:mv,alphatest_fragment:Bv,alphatest_pars_fragment:Sv,aomap_fragment:zv,aomap_pars_fragment:Dv,batching_pars_vertex:Tv,batching_vertex:Xv,begin_vertex:gv,beginnormal_vertex:Wv,bsdfs:jv,iridescence_fragment:Rv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Hv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:Vv,color_fragment:Mv,color_pars_fragment:Lv,color_pars_vertex:Nv,color_vertex:Qv,common:Ev,defaultnormal_vertex:Iv,displacementmap_pars_vertex:Gv,displacementmap_vertex:Jv,emissivemap_fragment:Uv,emissivemap_pars_fragment:Cv,colorspace_fragment:Fv,colorspace_pars_fragment:Yv,envmap_fragment:Zv,envmap_common_pars_fragment:Kv,envmap_pars_fragment:_v,envmap_pars_vertex:$v,envmap_physical_pars_fragment:A9,envmap_vertex:t9,fog_vertex:e9,fog_pars_vertex:n9,fog_fragment:r9,fog_pars_fragment:a9,gradientmap_pars_fragment:s9,lightmap_pars_fragment:i9,lights_lambert_fragment:u9,lights_lambert_pars_fragment:f9,lights_pars_begin:c9,lights_toon_fragment:o9,lights_toon_pars_fragment:l9,lights_phong_fragment:d9,lights_phong_pars_fragment:v9,lights_physical_fragment:P9,lights_physical_pars_fragment:p9,lights_fragment_begin:b9,lights_fragment_maps:h9,lights_fragment_end:x9,lightprobes_pars_fragment:w9,logdepthbuf_fragment:y9,logdepthbuf_pars_fragment:m9,logdepthbuf_pars_vertex:B9,logdepthbuf_vertex:S9,map_fragment:z9,map_pars_fragment:D9,map_particle_fragment:T9,map_particle_pars_fragment:X9,metalnessmap_fragment:g9,metalnessmap_pars_fragment:W9,morphinstance_vertex:j9,morphcolor_vertex:R9,morphnormal_vertex:q9,morphtarget_pars_vertex:O9,morphtarget_vertex:H9,normal_fragment_begin:k9,normal_fragment_maps:V9,normal_pars_fragment:M9,normal_pars_vertex:L9,normal_vertex:N9,normalmap_pars_fragment:Q9,clearcoat_normal_fragment_begin:E9,clearcoat_normal_fragment_maps:I9,clearcoat_pars_fragment:G9,iridescence_pars_fragment:J9,opaque_fragment:U9,packing:C9,premultiplied_alpha_fragment:F9,project_vertex:Y9,dithering_fragment:Z9,dithering_pars_fragment:K9,roughnessmap_fragment:_9,roughnessmap_pars_fragment:$9,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:s0,skinning_vertex:i0,skinnormal_vertex:u0,specularmap_fragment:f0,specularmap_pars_fragment:c0,tonemapping_fragment:A0,tonemapping_pars_fragment:o0,transmission_fragment:l0,transmission_pars_fragment:d0,uv_pars_fragment:v0,uv_pars_vertex:P0,uv_vertex:p0,worldpos_vertex:b0,background_vert:h0,background_frag:x0,backgroundCube_vert:w0,backgroundCube_frag:y0,cube_vert:m0,cube_frag:B0,depth_vert:S0,depth_frag:z0,distance_vert:D0,distance_frag:T0,equirect_vert:X0,equirect_frag:g0,linedashed_vert:W0,linedashed_frag:j0,meshbasic_vert:R0,meshbasic_frag:q0,meshlambert_vert:O0,meshlambert_frag:H0,meshmatcap_vert:k0,meshmatcap_frag:V0,meshnormal_vert:M0,meshnormal_frag:L0,meshphong_vert:N0,meshphong_frag:Q0,meshphysical_vert:E0,meshphysical_frag:I0,meshtoon_vert:G0,meshtoon_frag:J0,points_vert:U0,points_frag:C0,shadow_vert:F0,shadow_frag:Y0,sprite_vert:Z0,sprite_frag:K0},Ai=class extends Me{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},a=[n,n,n,n,n,n];this.texture=new Vs(a),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ua(5,5,5),s=new Ke({name:"CubemapFromEquirect",uniforms:ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:ia});s.uniforms.tEquirect.value=e;let i=new ie(a,s),u=e.minFilter;return e.minFilter===$n&&(e.minFilter=ge),new Ya(1,10,this).update(t,i),e.minFilter=u,i.geometry.dispose(),i.material.dispose(),this}clear(t,e=!0,n=!0,a=!0){let s=t.getRenderTarget();for(let i=0;i<6;i++)t.setRenderTarget(this,i),t.clear(e,n,a);t.setRenderTarget(s)}},bf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new ie(new Ua(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yr||t.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=n1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let i=t.width>>e;t.viewport.set(0,0,i,i),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hf(r,t,e){return new Ai(r,{minFilter:$n,generateMipmaps:t,type:tn,colorSpace:Ye,depthBuffer:e})}function rs(r,t,e){return new Ke({name:r,uniforms:t,vertexShader:It.cube_vert,fragmentShader:e,side:Le,blending:ia,depthTest:!1,depthWrite:!1})}function e1(r){return rs(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function n1(r){return rs(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _0=256,r1=256,$0=512,AA=class{constructor(t){this._cubeMapGenerator=new bf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let a=e*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,i=Math.min(Math.max(ui(6/s),16),_0),u=Math.min(2*i,r1),f=2/u,c=2/i,A=Math.max(Math.sqrt(Math.max(s*s-c*c/3-f*f/6,0)),.25*c);n!==null&&n.width!==i&&(n.dispose(),n=null),n===null&&(n=hf(i,!1,!1),n.texture.minFilter=ge);let o=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=tP());let l=this._blurMaterial.uniforms;return l.envMap.value=o.texture,l.falloff.value=-.5/(A*A),l.level.value=Math.log2(o.width/u),l.sourceSize.value=u,l.radius.value=i>16?Math.ceil(4*A/f):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,a=t.mapping===yr||t.mapping===qr?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(ui(a),r1),$0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hf(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function tP(){return rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},rr={basic:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Ue([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Ue([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Ue([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Ue([dt.points,dt.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Ue([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Ue([dt.common,dt.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Ue([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Ue([dt.sprite,dt.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:Ue([dt.common,dt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:Ue([dt.lights,dt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};rr.physical={uniforms:Ue([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var Pf={r:0,b:0,g:0},eP=new Ot,B1=new Vt;B1.set(-1,0,0,0,1,0,0,0,1);function nP(r,t,e,n,a,s){let i=new Dt(0),u=a===!0?0:1,f,c,A=null,o=0,l=null,d=new WeakMap,b=null;function h(D){let w=D.isScene===!0?D.background:null;if(w&&w.isTexture){let v=w.mapping;(v===yr||v===qr||v===Ks||v===_s)&&D.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=P(D):w=t.get(w)}return w}function P(D){let w=D.background,v=d.get(D);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(D,v));let B=D.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==B){let W=w.image;if(!(W&&(w.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;b===null&&(b=new AA(r)),v.renderTarget=b.fromTexture(w,B,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=B}return v.renderTarget.texture}function p(D){let w=!1,v=h(D);v===null?z(i,u):v&&v.isColor&&(z(v,1),w=!0);let B=r.xr.getEnvironmentBlendMode();B==="additive"?e.buffers.color.setClear(0,0,0,1,s):B==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(D,w){let v=h(w);v&&v.isCubeTexture?(c===void 0&&(c=new ie(new Ua(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ca(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(B,W,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eP.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(B1),c.material.toneMapped=Gt.getTransfer(v.colorSpace)!==$t,(A!==v||o!==v.version||l!==r.toneMapping)&&(c.material.needsUpdate=!0,A=v,o=v.version,l=r.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(f===void 0&&(f=new ie(new vn(2,2),new Ke({name:"BackgroundMaterial",uniforms:ca(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=v,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.toneMapped=Gt.getTransfer(v.colorSpace)!==$t,v.matrixAutoUpdate===!0&&v.updateMatrix(),f.material.uniforms.uvTransform.value.copy(v.matrix),(A!==v||o!==v.version||l!==r.toneMapping)&&(f.material.needsUpdate=!0,A=v,o=v.version,l=r.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null))}function z(D,w){D.getRGB(Pf,aA(r)),e.buffers.color.setClear(Pf.r,Pf.g,Pf.b,w,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return i},setClearColor:function(D,w=1){i.set(D),u=w,z(i,u)},getClearAlpha:function(){return u},setClearAlpha:function(D){u=D,z(i,u)},render:p,addToRenderList:x,dispose:S}}function rP(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},a=l(null),s=a,i=!1;function u(H,k,R,V,I){let F=!1,E=o(H,V,R,k);s!==E&&(s=E,c(s.object)),F=d(H,V,R,I),F&&b(H,V,R,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(F||i)&&(i=!1,S(H,k,R,V),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function f(){return r.createVertexArray()}function c(H){return r.bindVertexArray(H)}function A(H){return r.deleteVertexArray(H)}function o(H,k,R,V){let I=V.wireframe===!0,F=n[k.id];F===void 0&&(F={},n[k.id]=F);let E=H.isInstancedMesh===!0?H.id:0,K=F[E];K===void 0&&(K={},F[E]=K);let G=K[R.id];G===void 0&&(G={},K[R.id]=G);let _=G[I];return _===void 0&&(_=l(f()),G[I]=_),_}function l(H){let k=[],R=[],V=[];for(let I=0;I<e;I++)k[I]=0,R[I]=0,V[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:R,attributeDivisors:V,object:H,attributes:{},index:null}}function d(H,k,R,V){let I=s.attributes,F=k.attributes,E=0,K=R.getAttributes();for(let G in K)if(K[G].location>=0){let bt=I[G],ht=F[G];if(ht===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(ht=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(ht=H.instanceColor)),bt===void 0||bt.attribute!==ht||ht&&bt.data!==ht.data)return!0;E++}return s.attributesNum!==E||s.index!==V}function b(H,k,R,V){let I={},F=k.attributes,E=0,K=R.getAttributes();for(let G in K)if(K[G].location>=0){let bt=F[G];bt===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(bt=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(bt=H.instanceColor));let ht={};ht.attribute=bt,bt&&bt.data&&(ht.data=bt.data),I[G]=ht,E++}s.attributes=I,s.attributesNum=E,s.index=V}function h(){let H=s.newAttributes;for(let k=0,R=H.length;k<R;k++)H[k]=0}function P(H){p(H,0)}function p(H,k){let R=s.newAttributes,V=s.enabledAttributes,I=s.attributeDivisors;R[H]=1,V[H]===0&&(r.enableVertexAttribArray(H),V[H]=1),I[H]!==k&&(r.vertexAttribDivisor(H,k),I[H]=k)}function x(){let H=s.newAttributes,k=s.enabledAttributes;for(let R=0,V=k.length;R<V;R++)k[R]!==H[R]&&(r.disableVertexAttribArray(R),k[R]=0)}function z(H,k,R,V,I,F,E){E===!0?r.vertexAttribIPointer(H,k,R,I,F):r.vertexAttribPointer(H,k,R,V,I,F)}function S(H,k,R,V){h();let I=V.attributes,F=R.getAttributes(),E=k.defaultAttributeValues;for(let K in F){let G=F[K];if(G.location>=0){let _=I[K];if(_===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(_=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(_=H.instanceColor)),_!==void 0){let bt=_.normalized,ht=_.itemSize,Ct=t.get(_);if(Ct===void 0)continue;let Y=Ct.buffer,vt=Ct.type,wt=Ct.bytesPerElement,gt=vt===r.INT||vt===r.UNSIGNED_INT||_.gpuType===Du;if(_.isInterleavedBufferAttribute){let Pt=_.data,Lt=Pt.isInterleavedBuffer===!0?Pt.stride:Pt.itemSize,me=_.offset;if(Pt.isInstancedInterleavedBuffer||Pt.isInstancedBufferAttribute){for(let Wt=0;Wt<G.locationSize;Wt++)p(G.location+Wt,Pt.meshPerAttribute);H.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Wt=0;Wt<G.locationSize;Wt++)P(G.location+Wt);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Wt=0;Wt<G.locationSize;Wt++)z(G.location+Wt,ht/G.locationSize,vt,bt,Lt*wt,(me+ht/G.locationSize*Wt)*wt,gt)}else{if(_.isInstancedBufferAttribute){for(let Pt=0;Pt<G.locationSize;Pt++)p(G.location+Pt,_.meshPerAttribute);H.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=_.meshPerAttribute*_.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)P(G.location+Pt);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Pt=0;Pt<G.locationSize;Pt++)z(G.location+Pt,ht/G.locationSize,vt,bt,ht*wt,ht/G.locationSize*Pt*wt,gt)}}else if(E!==void 0){let bt=E[K];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(G.location,bt);break;case 3:r.vertexAttrib3fv(G.location,bt);break;case 4:r.vertexAttrib4fv(G.location,bt);break;default:r.vertexAttrib1fv(G.location,bt)}}}}x()}function D(){W();for(let H in n){let k=n[H];for(let R in k){let V=k[R];for(let I in V){let F=V[I];for(let E in F)A(F[E].object),delete F[E];delete V[I]}}delete n[H]}}function w(H){if(n[H.id]===void 0)return;let k=n[H.id];for(let R in k){let V=k[R];for(let I in V){let F=V[I];for(let E in F)A(F[E].object),delete F[E];delete V[I]}}delete n[H.id]}function v(H){for(let k in n){let R=n[k];for(let V in R){let I=R[V];if(I[H.id]===void 0)continue;let F=I[H.id];for(let E in F)A(F[E].object),delete F[E];delete I[H.id]}}}function B(H){for(let k in n){let R=n[k],V=H.isInstancedMesh===!0?H.id:0,I=R[V];if(I!==void 0){for(let F in I){let E=I[F];for(let K in E)A(E[K].object),delete E[K];delete I[F]}delete R[V],Object.keys(R).length===0&&delete n[k]}}}function W(){X(),i=!0,s!==a&&(s=a,c(s.object))}function X(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:W,resetDefaultState:X,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfObject:B,releaseStatesOfProgram:v,initAttributes:h,enableAttribute:P,disableUnusedAttributes:x}}function aP(r,t,e){let n;function a(f){n=f}function s(f,c){r.drawArrays(n,f,c),e.update(c,n,1)}function i(f,c,A){A!==0&&(r.drawArraysInstanced(n,f,c,A),e.update(c,n,A))}function u(f,c,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,c,0,A);let l=0;for(let d=0;d<A;d++)l+=c[d];e.update(l,n,1)}this.setMode=a,this.render=s,this.renderInstances=i,this.renderMultiDraw=u}function sP(r,t,e,n){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function i(v){return!(v!==Dn&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(v){let B=v===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==sn&&v!==$e&&!B&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function f(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",A=f(c);A!==c&&(zt("WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);let o=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=e.logarithmicDepthBuffer===!0&&o===!1;e.reversedDepthBuffer===!0&&o===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&o===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=r.getParameter(r.MAX_TEXTURE_SIZE),P=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),z=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:f,textureFormatReadable:i,textureTypeReadable:u,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:o,maxTextures:d,maxVertexTextures:b,maxTextureSize:h,maxCubemapSize:P,maxAttributes:p,maxVertexUniforms:x,maxVaryings:z,maxFragmentUniforms:S,maxSamples:D,samples:w}}function iP(r){let t=this,e=null,n=0,a=!1,s=!1,i=new dn,u=new Vt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(o,l){let d=o.length!==0||l||n!==0||a;return a=l,n=o.length,d},this.beginShadows=function(){s=!0,A(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(o,l){e=A(o,l,0)},this.setState=function(o,l,d){let b=o.clippingPlanes,h=o.clipIntersection,P=o.clipShadows,p=r.get(o);if(!a||b===null||b.length===0||s&&!P)s?A(null):c();else{let x=s?0:n,z=x*4,S=p.clippingState||null;f.value=S,S=A(b,l,z,d);for(let D=0;D!==z;++D)S[D]=e[D];p.clippingState=S,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=x}};function c(){f.value!==e&&(f.value=e,f.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(o,l,d,b){let h=o!==null?o.length:0,P=null;if(h!==0){if(P=f.value,b!==!0||P===null){let p=d+h*4,x=l.matrixWorldInverse;u.getNormalMatrix(x),(P===null||P.length<p)&&(P=new Float32Array(p));for(let z=0,S=d;z!==h;++z,S+=4)i.copy(o[z]).applyMatrix4(x,u),i.normal.toArray(P,S),P[S+3]=i.constant}f.value=P,f.needsUpdate=!0}return t.numPlanes=h,t.numIntersection=0,P}}var a1=256,uP=3,fP=20,S1=256,z1=16,cP=3,AP=new q,oP=new Dt,ns=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,a=100,s={}){let{size:i=256,position:u=AP}=s,f=this._renderer;this._setSize(i);let c=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let o=f.autoClear,l=f.autoClearColor,d=f.autoClearDepth,b=f.autoClearStencil,h=t.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,h===null&&(t.background=f.getClearColor(oP));let P=new Ya(n,a,A);return P.position.copy(u),P.update(f,t),f.autoClear=o,f.autoClearColor=l,f.autoClearDepth=d,f.autoClearStencil=b,t.background=h,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(a1,ui(t))}_fromTexture(t,e){t.mapping===yr||t.mapping===qr?this._setSize(t.image.length===0?a1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hf(t,!1,!1),n=Math.log2(t)-uP;for(let a=0;a<=n;a++)e.texture.mipmaps.push({width:t>>a,height:t>>a});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lP(),this._integrationMaterial=dP());let e=this._cubeSize,n=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/z1);for(let i=0;i<=n;i++){let u=r.lodToRoughness(i,n);if(i>n-cP)s.roughness.value=u,this._cubeMapGenerator.render(t,i,this._integrationMaterial);else{let f=u>0?Math.log2(e)+.5*Math.log2(6/(S1*Math.pow(u,4)))+.5:0;a.roughness.value=u,a.lodBias.value=f,this._cubeMapGenerator.render(t,i,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vP());let n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),a.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function lP(){return rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S1}u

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
	`)}function dP(){return rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:z1}},`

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
	`)}function vP(){return rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fP}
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
	`)}function PP(r){let t=new WeakMap,e=new WeakMap,n=null;function a(l,d=!1){return l==null?null:d?i(l):s(l)}function s(l){if(l&&l.isTexture){let d=l.mapping;if(d===Ks||d===_s)if(t.has(l)){let b=t.get(l).texture;return u(b,l.mapping)}else{let b=l.image;if(b&&b.height>0){let h=new Ai(b.height);return h.fromEquirectangularTexture(r,l),t.set(l,h),l.addEventListener("dispose",c),u(h.texture,l.mapping)}else return null}}return l}function i(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let d=l.mapping,b=d===Ks||d===_s,h=d===yr||d===qr;if(b||h){let P=e.get(l),p=P!==void 0?P.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==p)return n===null&&(n=new ns(r)),P=b?n.fromEquirectangular(l,P):n.fromCubemap(l,P),P.texture.pmremVersion=l.pmremVersion,e.set(l,P),P.texture;if(P!==void 0)return P.texture;{let x=l.image;return b&&x&&x.height>0||h&&x&&f(x)?(n===null&&(n=new ns(r)),P=b?n.fromEquirectangular(l):n.fromCubemap(l),P.texture.pmremVersion=l.pmremVersion,e.set(l,P),l.addEventListener("dispose",A),P.texture):null}}}return l}function u(l,d){return d===Ks?l.mapping=yr:d===_s&&(l.mapping=qr),l}function f(l){let d=0,b=6;for(let h=0;h<b;h++)l[h]!==void 0&&d++;return d===b}function c(l){let d=l.target;d.removeEventListener("dispose",c);let b=t.get(d);b!==void 0&&(t.delete(d),b.dispose())}function A(l){let d=l.target;d.removeEventListener("dispose",A);let b=e.get(d);b!==void 0&&(e.delete(d),b.dispose())}function o(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:o}}function pP(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let a=r.getExtension(n);return t[n]=a,a}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let a=e(n);return a===null&&Sn("WebGLRenderer: "+n+" extension not supported."),a}}}function bP(r,t,e,n){let a={},s=new WeakMap,i=new FinalizationRegistry(b=>delete a[b]);function u(b){f(b.target)}function f(b){b.index!==null&&t.remove(b.index);for(let P in b.attributes)t.remove(b.attributes[P]);b.removeEventListener("dispose",u),delete a[b.id],i.unregister(b);let h=s.get(b);h&&(t.remove(h),s.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,e.memory.geometries--}function c(b,h){return a[h.id]!==void 0||(h.addEventListener("dispose",u),a[h.id]=new WeakRef(h),i.register(h,h.id,h),e.memory.geometries++),h}function A(b){let h=b.attributes;for(let P in h)t.update(h[P],r.ARRAY_BUFFER)}function o(b){let h=b.index,P=b.attributes.position,p=0;if(P===void 0)return;let x=h!==null?h.count:P.count-1,z=P.count>=65535?Na:La,S=new z(Math.ceil(x/3)*6,1),D=S.array;if(h!==null){let v=h.array;p=h.version;for(let B=0,W=0;B<x;B+=3){let X=v[B+0],H=v[B+1],k=v[B+2];D[W++]=X,D[W++]=H,D[W++]=H,D[W++]=k,D[W++]=k,D[W++]=X}}else{p=P.version;for(let v=0,B=0;v<x;v+=3){let W=v+0,X=v+1,H=v+2;D[B++]=W,D[B++]=X,D[B++]=X,D[B++]=H,D[B++]=H,D[B++]=W}}S.version=p;let w=s.get(b);w&&t.remove(w),s.set(b,S)}function l(b){let h=s.get(b);if(h){let P=b.index;P!==null&&h.version<P.version&&o(b)}else o(b);return s.get(b)}function d(){for(let b in a){let h=a[b].deref();h!==void 0&&f(h)}}return{get:c,update:A,getWireframeAttribute:l,dispose:d}}function hP(r,t,e){let n;function a(o){n=o}let s,i;function u(o){s=o.type,i=o.bytesPerElement}function f(o,l){r.drawElements(n,l,s,o*i),e.update(l,n,1)}function c(o,l,d){d!==0&&(r.drawElementsInstanced(n,l,s,o*i,d),e.update(l,n,d))}function A(o,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,s,o,0,d);let h=0;for(let P=0;P<d;P++)h+=l[P];e.update(h,n,1)}this.setMode=a,this.setIndex=u,this.render=f,this.renderInstances=c,this.renderMultiDraw=A}function xP(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,i,u){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=u*(s/3);break;case r.LINES:e.lines+=u*(s/2);break;case r.LINE_STRIP:e.lines+=u*(s-1);break;case r.LINE_LOOP:e.lines+=u*s;break;case r.POINTS:e.points+=u*s;break;default:qt("WebGLInfo: Unknown draw mode:",i);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:n}}function wP(r,t,e){let n=new WeakMap,a=new Zt;function s(i,u,f){let c=i.morphTargetInfluences,A=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,o=A!==void 0?A.length:0,l=n.get(u);if(l===void 0||l.count!==o){let W=function(){v.dispose(),n.delete(u),u.removeEventListener("dispose",W)};l!==void 0&&l.texture.dispose();let d=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,h=u.morphAttributes.color!==void 0,P=u.morphAttributes.position||[],p=u.morphAttributes.normal||[],x=u.morphAttributes.color||[],z=0;d===!0&&(z=1),b===!0&&(z=2),h===!0&&(z=3);let S=u.attributes.position.count*z,D=1;S>t.maxTextureSize&&(D=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*D*4*o),v=new gs(w,S,D,o);v.type=$e,v.needsUpdate=!0;let B=z*4;for(let X=0;X<o;X++){let H=P[X],k=p[X],R=x[X],V=S*D*4*X;for(let I=0;I<H.count;I++){let F=I*B;d===!0&&(a.fromBufferAttribute(H,I),w[V+F+0]=a.x,w[V+F+1]=a.y,w[V+F+2]=a.z,w[V+F+3]=0),b===!0&&(a.fromBufferAttribute(k,I),w[V+F+4]=a.x,w[V+F+5]=a.y,w[V+F+6]=a.z,w[V+F+7]=0),h===!0&&(a.fromBufferAttribute(R,I),w[V+F+8]=a.x,w[V+F+9]=a.y,w[V+F+10]=a.z,w[V+F+11]=R.itemSize===4?a.w:1)}}l={count:o,texture:v,size:new Xt(S,D)},n.set(u,l),u.addEventListener("dispose",W)}if(i.isInstancedMesh===!0&&i.morphTexture!==null)f.getUniforms().setValue(r,"morphTexture",i.morphTexture,e);else{let d=0;for(let h=0;h<c.length;h++)d+=c[h];let b=u.morphTargetsRelative?1:1-d;f.getUniforms().setValue(r,"morphTargetBaseInfluence",b),f.getUniforms().setValue(r,"morphTargetInfluences",c)}f.getUniforms().setValue(r,"morphTargetsTexture",l.texture,e),f.getUniforms().setValue(r,"morphTargetsTextureSize",l.size)}return{update:s}}function yP(r,t,e,n,a){let s=new WeakMap;function i(c){let A=a.render.frame,o=c.geometry,l=t.get(c,o);if(s.get(l)!==A&&(t.update(l),s.set(l,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",f)===!1&&c.addEventListener("dispose",f),s.get(c)!==A&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,A))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==A&&(d.update(),s.set(d,A))}return l}function u(){s=new WeakMap}function f(c){let A=c.target;A.removeEventListener("dispose",f),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:i,dispose:u}}var mP={[Oc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[Vc]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Nc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function BP(r,t,e,n,a,s){let i=new Me(t,e,{type:r,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,f=null,c=null,A=new ye;A.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new ae([0,2,0,0,2,0],2));let o=new du({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ie(A,o),d=new aa(-1,1,1,-1,0,1),b=null,h=null,P=!1,p,x=null,z=[],S=!1,D=performance.now();this.setSize=function(w,v){i.setSize(w,v),u!==null&&u.setSize(w,v),f!==null&&f.setSize(w,v);for(let B=0;B<z.length;B++){let W=z[B];W.setSize&&W.setSize(w,v)}},this.setEffects=function(w){z=w,S=z.length>0&&z[0].isRenderPass===!0;let v=i.width,B=i.height;z.length>0&&u===null&&(u=new Me(v,B,{type:tn,depthBuffer:!1,stencilBuffer:!1}),f=new Me(v,B,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let W=a===!0&&z.some(X=>X.needsDepthTexture===!0);W!==(i.depthTexture!==null)&&(W===!0&&c===null&&(c=new Mn(v,B),s===!0&&(c.format=tr,c.type=fa)),i.dispose(),i.depthTexture=W?c:null,i.resolveDepthBuffer=W,i.storeMultisampledDepthBuffer=W);for(let X=0;X<z.length;X++){let H=z[X];H.setSize&&H.setSize(v,B),W&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(w,v){if(P||w.toneMapping===_n&&z.length===0)return!1;if(x=v,v!==null){let B=v.width,W=v.height;(i.width!==B||i.height!==W)&&this.setSize(B,W)}return S===!1&&w.setRenderTarget(i),p=w.toneMapping,w.toneMapping=_n,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=p,P=!0;let v=performance.now(),B=(v-D)/1e3;D=v;let W=i,X=u;for(let H=0;H<z.length;H++){let k=z[H];k.enabled!==!1&&(k.render(w,X,W,B),k.needsSwap!==!1&&(W=X,X=X===u?f:u))}if(b!==w.outputColorSpace||h!==w.toneMapping){b=w.outputColorSpace,h=w.toneMapping,o.defines={},Gt.getTransfer(b)===$t&&(o.defines.SRGB_TRANSFER="");let H=mP[h];H&&(o.defines[H]=""),o.needsUpdate=!0}o.uniforms.tDiffuse.value=W.texture,w.setRenderTarget(x),w.render(l,d),x=null,P=!1},this.isCompositing=function(){return P},this.dispose=function(){i.dispose(),u!==null&&u.dispose(),f!==null&&f.dispose(),c!==null&&c.dispose(),A.dispose(),o.dispose()}}var D1=new We,T1=new Mn(1,1),X1=new Ls(1),g1=new gs,W1=new uu,j1=new Vs,s1=[],i1=[],u1=new Float32Array(16),f1=new Float32Array(9),c1=new Float32Array(4);function as(r,t,e){let n=r[0];if(n<=0||n>0)return r;let a=t*e,s=s1[a];if(s===void 0&&(s=new Float32Array(a),s1[a]=s),t!==0){n.toArray(s,0);for(let i=1,u=0;i!==t;++i)u+=e,r[i].toArray(s,u)}return s}function Re(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function qe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function wf(r,t){let e=i1[t];e===void 0&&(e=new Int32Array(t),i1[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function SP(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function zP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;r.uniform2fv(this.addr,t),qe(e,t)}}function DP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;r.uniform3fv(this.addr,t),qe(e,t)}}function TP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;r.uniform4fv(this.addr,t),qe(e,t)}}function XP(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Re(e,n))return;c1.set(n),r.uniformMatrix2fv(this.addr,!1,c1),qe(e,n)}}function gP(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Re(e,n))return;f1.set(n),r.uniformMatrix3fv(this.addr,!1,f1),qe(e,n)}}function WP(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Re(e,n))return;u1.set(n),r.uniformMatrix4fv(this.addr,!1,u1),qe(e,n)}}function jP(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function RP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;r.uniform2iv(this.addr,t),qe(e,t)}}function qP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;r.uniform3iv(this.addr,t),qe(e,t)}}function OP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;r.uniform4iv(this.addr,t),qe(e,t)}}function HP(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function kP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;r.uniform2uiv(this.addr,t),qe(e,t)}}function VP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;r.uniform3uiv(this.addr,t),qe(e,t)}}function MP(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;r.uniform4uiv(this.addr,t),qe(e,t)}}function yf(r){return r.version===0&&(r.compareFunction=Kc,r.needsUpdate=!0),r}function LP(r,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(r.uniform1i(this.addr,a),n[0]=a);let s;this.type===r.SAMPLER_2D_SHADOW?s=yf(T1):s=D1,e.setTexture2D(t||s,a)}function NP(r,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(r.uniform1i(this.addr,a),n[0]=a),e.setTexture3D(t||W1,a)}function QP(r,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(r.uniform1i(this.addr,a),n[0]=a);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=yf(X1):s=j1,e.setTextureCube(t||s,a)}function EP(r,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(r.uniform1i(this.addr,a),n[0]=a),e.setTexture2DArray(t||g1,a)}function IP(r){switch(r){case 5126:return SP;case 35664:return zP;case 35665:return DP;case 35666:return TP;case 35674:return XP;case 35675:return gP;case 35676:return WP;case 5124:case 35670:return jP;case 35667:case 35671:return RP;case 35668:case 35672:return qP;case 35669:case 35673:return OP;case 5125:return HP;case 36294:return kP;case 36295:return VP;case 36296:return MP;case 35678:case 36198:case 36298:case 36306:case 35682:return LP;case 35679:case 36299:case 36307:return NP;case 35680:case 36300:case 36308:case 36293:return QP;case 36289:case 36303:case 36311:case 36292:return EP}}function GP(r,t){r.uniform1fv(this.addr,t)}function JP(r,t){let e=as(t,this.size,2);r.uniform2fv(this.addr,e)}function UP(r,t){let e=as(t,this.size,3);r.uniform3fv(this.addr,e)}function CP(r,t){let e=as(t,this.size,4);r.uniform4fv(this.addr,e)}function FP(r,t){let e=as(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function YP(r,t){let e=as(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function ZP(r,t){let e=as(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function KP(r,t){r.uniform1iv(this.addr,t)}function _P(r,t){r.uniform2iv(this.addr,t)}function $P(r,t){r.uniform3iv(this.addr,t)}function tp(r,t){r.uniform4iv(this.addr,t)}function ep(r,t){r.uniform1uiv(this.addr,t)}function np(r,t){r.uniform2uiv(this.addr,t)}function rp(r,t){r.uniform3uiv(this.addr,t)}function ap(r,t){r.uniform4uiv(this.addr,t)}function sp(r,t,e){let n=this.cache,a=t.length,s=wf(e,a);Re(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));let i;this.type===r.SAMPLER_2D_SHADOW?i=yf(T1):i=D1;for(let u=0;u!==a;++u)e.setTexture2D(t[u]||i,s[u])}function ip(r,t,e){let n=this.cache,a=t.length,s=wf(e,a);Re(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let i=0;i!==a;++i)e.setTexture3D(t[i]||W1,s[i])}function up(r,t,e){let n=this.cache,a=t.length,s=wf(e,a);Re(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));let i;this.type===r.SAMPLER_CUBE_SHADOW?i=yf(X1):i=j1;for(let u=0;u!==a;++u)e.setTextureCube(t[u]||i,s[u])}function fp(r,t,e){let n=this.cache,a=t.length,s=wf(e,a);Re(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let i=0;i!==a;++i)e.setTexture2DArray(t[i]||g1,s[i])}function cp(r){switch(r){case 5126:return GP;case 35664:return JP;case 35665:return UP;case 35666:return CP;case 35674:return FP;case 35675:return YP;case 35676:return ZP;case 5124:case 35670:return KP;case 35667:case 35671:return _P;case 35668:case 35672:return $P;case 35669:case 35673:return tp;case 5125:return ep;case 36294:return np;case 36295:return rp;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return ip;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return fp}}var oA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=IP(e.type)}},lA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cp(e.type)}},dA=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let a=this.seq;for(let s=0,i=a.length;s!==i;++s){let u=a[s];u.setValue(t,e[u.id],n)}}},fA=/(\w+)(\])?(\[|\.)?/g;function A1(r,t){r.seq.push(t),r.map[t.id]=t}function Ap(r,t,e){let n=r.name,a=n.length;for(fA.lastIndex=0;;){let s=fA.exec(n),i=fA.lastIndex,u=s[1],f=s[2]==="]",c=s[3];if(f&&(u=u|0),c===void 0||c==="["&&i+2===a){A1(e,c===void 0?new oA(u,r,t):new lA(u,r,t));break}else{let o=e.map[u];o===void 0&&(o=new dA(u),A1(e,o)),e=o}}}var es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let u=t.getActiveUniform(e,i),f=t.getUniformLocation(e,u.name);Ap(u,f,this)}let a=[],s=[];for(let i of this.seq)i.type===t.SAMPLER_2D_SHADOW||i.type===t.SAMPLER_CUBE_SHADOW||i.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(i):s.push(i);a.length>0&&(this.seq=a.concat(s))}setValue(t,e,n,a){let s=this.map[e];s!==void 0&&s.setValue(t,n,a)}setOptional(t,e,n){let a=e[n];a!==void 0&&this.setValue(t,n,a)}static upload(t,e,n,a){for(let s=0,i=e.length;s!==i;++s){let u=e[s],f=n[u.id];f.needsUpdate!==!1&&u.setValue(t,f.value,a)}}static seqWithValue(t,e){let n=[];for(let a=0,s=t.length;a!==s;++a){let i=t[a];i.id in e&&n.push(i)}return n}};function o1(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var op=37297,lp=0;function dp(r,t){let e=r.split(`
`),n=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let i=a;i<s;i++){let u=i+1;n.push(`${u===t?">":" "} ${u}: ${e[i]}`)}return n.join(`
`)}var l1=new Vt;function vp(r){Gt._getMatrix(l1,Gt.workingColorSpace,r);let t=`mat3( ${l1.elements.map(e=>e.toFixed(4))} )`;switch(Gt.getTransfer(r)){case Ts:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function d1(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let i=/ERROR: 0:(\d+)/.exec(s);if(i){let u=parseInt(i[1]);return e.toUpperCase()+`

`+s+`

`+dp(r.getShaderSource(t),u)}else return s}function Pp(r,t){let e=vp(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pp={[Oc]:"Linear",[Hc]:"Reinhard",[kc]:"Cineon",[Vc]:"ACESFilmic",[Lc]:"AgX",[Nc]:"Neutral",[Mc]:"Custom"};function bp(r,t){let e=pp[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pf=new q;function hp(){Gt.getLuminanceCoefficients(pf);let r=pf.x.toFixed(4),t=pf.y.toFixed(4),e=pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xp(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ci).join(`
`)}function wp(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yp(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=r.getActiveAttrib(t,a),i=s.name,u=1;s.type===r.FLOAT_MAT2&&(u=2),s.type===r.FLOAT_MAT3&&(u=3),s.type===r.FLOAT_MAT4&&(u=4),e[i]={type:s.type,location:r.getAttribLocation(t,i),locationSize:u}}return e}function ci(r){return r!==""}function v1(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function P1(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function vA(r){return r.replace(mp,Bp)}function Bp(r,t){let e=It[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vA(e)}var Sp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p1(r){return r.replace(Sp,zp)}function zp(r,t,e,n){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function b1(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Dp={[Zs]:"SHADOWMAP_TYPE_PCF",[Za]:"SHADOWMAP_TYPE_VSM"};function Tp(r){return Dp[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xp={[qr]:"ENVMAP_MODE_REFRACTION"};function gp(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Xp[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wp={[qc]:"ENVMAP_BLENDING_MULTIPLY",[Vl]:"ENVMAP_BLENDING_MIX",[Ml]:"ENVMAP_BLENDING_ADD"};function jp(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Wp[r.combine]||"ENVMAP_BLENDING_NONE"}function Rp(r,t,e,n){let a=r.getContext(),s=e.defines,i=e.vertexShader,u=e.fragmentShader,f=Tp(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=gp(e),o=jp(e),l=xp(e),d=wp(s),b=a.createProgram(),h,P,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ci).join(`
`),h.length>0&&(h+=`
`),P=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ci).join(`
`),P.length>0&&(P+=`
`)):(h=[b1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ci).join(`
`),P=[b1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+A:"",e.envMap?"#define "+o:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?It.tonemapping_pars_fragment:"",e.toneMapping!==_n?bp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Pp("linearToOutputTexel",e.outputColorSpace),hp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ci).join(`
`)),i=vA(i),i=v1(i,e),i=P1(i,e),u=vA(u),u=v1(u,e),u=P1(u,e),i=p1(i),u=p1(u),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,h=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,P=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+P);let x=p+h+i,z=p+P+u,S=o1(a,a.VERTEX_SHADER,x),D=o1(a,a.FRAGMENT_SHADER,z);a.attachShader(b,S),a.attachShader(b,D),e.index0AttributeName!==void 0?a.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b);function w(X){if(r.debug.checkShaderErrors){let H=a.getProgramInfoLog(b)||"",k=a.getShaderInfoLog(S)||"",R=a.getShaderInfoLog(D)||"",V=H.trim(),I=k.trim(),F=R.trim(),E=!0,K=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(E=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(a,b,S,D);else{let G=d1(a,S,"vertex"),_=d1(a,D,"fragment");qt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+V+`
`+G+`
`+_)}else V!==""?zt("WebGLProgram: Program Info Log:",V):(I===""||F==="")&&(K=!1);K&&(X.diagnostics={runnable:E,programLog:V,vertexShader:{log:I,prefix:h},fragmentShader:{log:F,prefix:P}})}a.deleteShader(S),a.deleteShader(D),v=new es(a,b),B=yp(a,b)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let B;this.getAttributes=function(){return B===void 0&&w(this),B};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=a.getProgramParameter(b,op)),W},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lp++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=D,this}var qp=0,PA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let a=this._getShaderCacheForMaterial(t);return a.has(e)===!1&&(a.add(e),e.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pA(t),e.set(t,n)),n}},pA=class{constructor(t){this.id=qp++,this.code=t,this.usedTimes=0}};function Op(r){return r===Or||r===ai||r===si}function Hp(r,t,e,n,a,s){let i=new Ws,u=new PA,f=new Set,c=[],A=new Map,o=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return f.add(v),v===0?"uv":`uv${v}`}function b(v,B,W,X,H,k){let R=X.fog,V=H.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?X.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,E=t.get(v.envMap||I,F),K=l[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&zt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let _=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,bt=_!==void 0?_.length:0,ht=0;V.morphAttributes.position!==void 0&&(ht=1),V.morphAttributes.normal!==void 0&&(ht=2),V.morphAttributes.color!==void 0&&(ht=3);let Ct,Y,vt,wt;if(K){let lt=rr[K];Ct=lt.vertexShader,Y=lt.fragmentShader}else{Ct=v.vertexShader,Y=v.fragmentShader;let lt=u.getVertexShaderStage(v),Qt=u.getFragmentShaderStage(v);u.update(v,lt,Qt),vt=lt.id,wt=Qt.id}let gt=r.getRenderTarget(),Pt=r.state.buffers.depth.getReversed(),Lt=H.isInstancedMesh===!0,me=H.isBatchedMesh===!0,Wt=!!v.map,te=!!v.matcap,Ae=!!E,Ft=Ae&&E.isPMREMTexture===!0,ke=!!v.aoMap,pe=!!v.lightMap,bn=!!v.bumpMap&&v.wireframe===!1,oe=!!v.normalMap,Wn=!!v.displacementMap,Ve=!!v.emissiveMap,An=!!v.metalnessMap,hn=!!v.roughnessMap,xn=v.anisotropy>0,O=v.clearcoat>0,wn=v.diffuseRoughness>0,le=v.dispersion>0,de=v.retroreflectivity>0,it=v.iridescence>0,De=v.sheen>0,jt=v.transmission>0,Mt=xn&&!!v.anisotropyMap,T=O&&!!v.clearcoatMap,y=O&&!!v.clearcoatNormalMap,M=O&&!!v.clearcoatRoughnessMap,tt=wn&&!!v.diffuseRoughnessMap,Z=it&&!!v.iridescenceMap,at=it&&!!v.iridescenceThicknessMap,ut=De&&!!v.sheenColorMap,U=De&&!!v.sheenRoughnessMap,C=!!v.specularMap,st=!!v.specularColorMap,xt=!!v.specularIntensityMap,g=jt&&!!v.transmissionMap,J=jt&&!!v.thicknessMap,et=!!v.gradientMap,rt=!!v.alphaMap,At=v.alphaTest>0,ot=!!v.alphaHash,Rt=!!v.extensions,nt=_n;v.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(nt=r.toneMapping);let Nt=Ft?E.isCompressedCubeTexture?E.image[0].mipmaps:E.mipmaps:null,St={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Ct,fragmentShader:Y,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:me,batchingColor:me&&H._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&H.instanceColor!==null,instancingMorph:Lt&&H.morphTexture!==null,outputColorSpace:gt===null?r.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Wt,matcap:te,envMap:Ae,envMapMode:Ae&&E.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Nt.length-1:null,envMapSize:Ft?Nt[0].width:null,aoMap:ke,lightMap:pe,bumpMap:bn,normalMap:oe,displacementMap:Wn,emissiveMap:Ve,normalMapObjectSpace:oe&&v.normalMapType===El,normalMapTangentSpace:oe&&v.normalMapType===Af,packedNormalMap:oe&&v.normalMapType===Af&&Op(v.normalMap.format),metalnessMap:An,roughnessMap:hn,anisotropy:xn,anisotropyMap:Mt,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:M,diffuseRoughness:wn,diffuseRoughnessMap:tt,dispersion:le,retroreflection:de,iridescence:it,iridescenceMap:Z,iridescenceThicknessMap:at,sheen:De,sheenColorMap:ut,sheenRoughnessMap:U,specularMap:C,specularColorMap:st,specularIntensityMap:xt,transmission:jt,transmissionMap:g,thicknessMap:J,gradientMap:et,opaque:v.transparent===!1&&v.blending===Ka&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:At,alphaHash:ot,combine:v.combine,mapUv:Wt&&d(v.map.channel),aoMapUv:ke&&d(v.aoMap.channel),lightMapUv:pe&&d(v.lightMap.channel),bumpMapUv:bn&&d(v.bumpMap.channel),normalMapUv:oe&&d(v.normalMap.channel),displacementMapUv:Wn&&d(v.displacementMap.channel),emissiveMapUv:Ve&&d(v.emissiveMap.channel),metalnessMapUv:An&&d(v.metalnessMap.channel),roughnessMapUv:hn&&d(v.roughnessMap.channel),anisotropyMapUv:Mt&&d(v.anisotropyMap.channel),clearcoatMapUv:T&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:M&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:U&&d(v.sheenRoughnessMap.channel),specularMapUv:C&&d(v.specularMap.channel),specularColorMapUv:st&&d(v.specularColorMap.channel),specularIntensityMapUv:xt&&d(v.specularIntensityMap.channel),transmissionMapUv:g&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:rt&&d(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(oe||xn),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&(Wt||rt),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&oe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:o,reversedDepthBuffer:Pt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:ht,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(lt=>lt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&W.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:Wt&&v.map.isVideoTexture===!0&&Gt.getTransfer(v.map.colorSpace)===$t,decodeVideoTextureEmissive:Ve&&v.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(v.emissiveMap.colorSpace)===$t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===je,flipSided:v.side===Le,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Rt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&v.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return St.vertexUv1s=f.has(1),St.vertexUv2s=f.has(2),St.vertexUv3s=f.has(3),f.clear(),St}function h(v){let B=[];if(v.shaderID?B.push(v.shaderID):(B.push(v.customVertexShaderID),B.push(v.customFragmentShaderID)),v.defines!==void 0)for(let W in v.defines)B.push(W),B.push(v.defines[W]);return v.isRawShaderMaterial===!1&&(P(B,v),p(B,v)),B.push(v.customProgramCacheKey),B.join()}function P(v,B){v.push(B.precision),v.push(B.outputColorSpace),v.push(B.envMapMode),v.push(B.envMapPMREM),v.push(B.envMapMaxLod),v.push(B.envMapSize),v.push(B.mapUv),v.push(B.alphaMapUv),v.push(B.lightMapUv),v.push(B.aoMapUv),v.push(B.bumpMapUv),v.push(B.normalMapUv),v.push(B.displacementMapUv),v.push(B.emissiveMapUv),v.push(B.metalnessMapUv),v.push(B.roughnessMapUv),v.push(B.anisotropyMapUv),v.push(B.clearcoatMapUv),v.push(B.clearcoatNormalMapUv),v.push(B.clearcoatRoughnessMapUv),v.push(B.diffuseRoughnessMapUv),v.push(B.iridescenceMapUv),v.push(B.iridescenceThicknessMapUv),v.push(B.sheenColorMapUv),v.push(B.sheenRoughnessMapUv),v.push(B.specularMapUv),v.push(B.specularColorMapUv),v.push(B.specularIntensityMapUv),v.push(B.transmissionMapUv),v.push(B.thicknessMapUv),v.push(B.combine),v.push(B.fogExp2),v.push(B.sizeAttenuation),v.push(B.morphTargetsCount),v.push(B.numSunLights),v.push(B.numDirLights),v.push(B.numPointLights),v.push(B.numSpotLights),v.push(B.numSpotLightMaps),v.push(B.numHemiLights),v.push(B.numRectAreaLights),v.push(B.numSunLightShadows),v.push(B.numDirLightShadows),v.push(B.numPointLightShadows),v.push(B.numSpotLightShadows),v.push(B.numSpotLightShadowsWithMaps),v.push(B.numLightProbeGrids),v.push(B.shadowMapType),v.push(B.toneMapping),v.push(B.numClippingPlanes),v.push(B.numClipIntersection),v.push(B.depthPacking)}function p(v,B){i.disableAll(),B.instancing&&i.enable(0),B.instancingColor&&i.enable(1),B.instancingMorph&&i.enable(2),B.matcap&&i.enable(3),B.envMap&&i.enable(4),B.normalMapObjectSpace&&i.enable(5),B.normalMapTangentSpace&&i.enable(6),B.clearcoat&&i.enable(7),B.iridescence&&i.enable(8),B.alphaTest&&i.enable(9),B.vertexColors&&i.enable(10),B.vertexAlphas&&i.enable(11),B.vertexUv1s&&i.enable(12),B.vertexUv2s&&i.enable(13),B.vertexUv3s&&i.enable(14),B.vertexTangents&&i.enable(15),B.anisotropy&&i.enable(16),B.alphaHash&&i.enable(17),B.batching&&i.enable(18),B.dispersion&&i.enable(19),B.retroreflection&&i.enable(24),B.diffuseRoughness&&i.enable(25),B.batchingColor&&i.enable(20),B.gradientMap&&i.enable(21),B.packedNormalMap&&i.enable(22),B.vertexNormals&&i.enable(23),v.push(i.mask),i.disableAll(),B.fog&&i.enable(0),B.useFog&&i.enable(1),B.flatShading&&i.enable(2),B.logarithmicDepthBuffer&&i.enable(3),B.reversedDepthBuffer&&i.enable(4),B.skinning&&i.enable(5),B.morphTargets&&i.enable(6),B.morphNormals&&i.enable(7),B.morphColors&&i.enable(8),B.premultipliedAlpha&&i.enable(9),B.shadowMapEnabled&&i.enable(10),B.doubleSided&&i.enable(11),B.flipSided&&i.enable(12),B.useDepthPacking&&i.enable(13),B.dithering&&i.enable(14),B.transmission&&i.enable(15),B.sheen&&i.enable(16),B.opaque&&i.enable(17),B.pointsUvs&&i.enable(18),B.decodeVideoTexture&&i.enable(19),B.decodeVideoTextureEmissive&&i.enable(20),B.alphaToCoverage&&i.enable(21),B.numLightProbeGrids>0&&i.enable(22),B.hasPositionAttribute&&i.enable(23),v.push(i.mask)}function x(v){let B=l[v.type],W;if(B){let X=rr[B];W=df.clone(X.uniforms)}else W=v.uniforms;return W}function z(v,B){let W=A.get(B);return W!==void 0?++W.usedTimes:(W=new Rp(r,B,v,a),c.push(W),A.set(B,W)),W}function S(v){if(--v.usedTimes===0){let B=c.indexOf(v);c[B]=c[c.length-1],c.pop(),A.delete(v.cacheKey),v.destroy()}}function D(v){u.remove(v)}function w(){u.dispose()}return{getParameters:b,getProgramCacheKey:h,getUniforms:x,acquireProgram:z,releaseProgram:S,releaseShaderCache:D,programs:c,dispose:w}}function kp(){let r=new WeakMap;function t(i){return r.has(i)}function e(i){let u=r.get(i);return u===void 0&&(u={},r.set(i,u)),u}function n(i){r.delete(i)}function a(i,u,f){r.get(i)[u]=f}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:a,dispose:s}}function Vp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function h1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function x1(){let r=[],t=0,e=[],n=[],a=[];function s(){t=0,e.length=0,n.length=0,a.length=0}function i(l){let d=0;return l.isInstancedMesh&&(d+=2),l.isSkinnedMesh&&(d+=1),d}function u(l,d,b,h,P,p){let x=r[t];return x===void 0?(x={id:l.id,object:l,geometry:d,material:b,materialVariant:i(l),groupOrder:h,renderOrder:l.renderOrder,z:P,group:p},r[t]=x):(x.id=l.id,x.object=l,x.geometry=d,x.material=b,x.materialVariant=i(l),x.groupOrder=h,x.renderOrder=l.renderOrder,x.z=P,x.group=p),t++,x}function f(l,d,b,h,P,p,x){x.reversedDepth===!0&&(P=-P);let z=u(l,d,b,h,P,p);b.transmission>0?n.push(z):b.transparent===!0?a.push(z):e.push(z)}function c(l,d,b,h,P,p){let x=u(l,d,b,h,P,p);b.transmission>0?n.unshift(x):b.transparent===!0?a.unshift(x):e.unshift(x)}function A(l,d){e.length>1&&e.sort(l||Vp),n.length>1&&n.sort(d||h1),a.length>1&&a.sort(d||h1)}function o(){for(let l=t,d=r.length;l<d;l++){let b=r[l];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:e,transmissive:n,transparent:a,init:s,push:f,unshift:c,finish:o,sort:A}}function Mp(){let r=new WeakMap;function t(n,a){let s=r.get(n),i;return s===void 0?(i=new x1,r.set(n,[i])):a>=s.length?(i=new x1,s.push(i)):i=s[a],i}function e(){r=new WeakMap}return{get:t,dispose:e}}function Lp(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Dt};break;case"SpotLight":e={position:new q,direction:new q,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new q,halfWidth:new q,halfHeight:new q};break}return r[t.id]=e,e}}}function Np(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Qp=0;function Ep(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ip(r){let t=new Lp,e=Np(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new q,s=new Ot,i=new Ot;function u(c){let A=0,o=0,l=0,d=0,b=0,h=0,P=0,p=0,x=0,z=0,S=0,D=0,w=0,v=0,B=0,W=0;c.sort(Ep);for(let H=0,k=c.length;H<k;H++){let R=c[H],V=R.color,I=R.intensity,F=R.distance,E=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Or?E=R.shadow.map.texture:E=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)A+=V.r*I,o+=V.g*I,l+=V.b*I;else if(R.isSunLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,_=e.get(R);_.shadowIntensity=G.intensity,_.shadowBias=G.bias,_.shadowNormalBias=G.normalBias,_.shadowRadius=G.radius,_.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[b]=_,n.sunShadowMap[b]=E;let bt=G.getViewportCount();for(let ht=0;ht<bt;ht++)n.sunShadowMatrix[h+ht]=G.getMatrix(ht),n.sunShadowCascade[h+ht]=G._cascadeData[ht];h+=bt,b++}n.sun[d]=K,d++}else if(R.isDirectionalLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,_=e.get(R);_.shadowIntensity=G.intensity,_.shadowBias=G.bias,_.shadowNormalBias=G.normalBias,_.shadowRadius=G.radius,_.shadowMapSize=G.mapSize,n.directionalShadow[P]=_,n.directionalShadowMap[P]=E,n.directionalShadowMatrix[P]=R.shadow.matrix,D++}n.directional[P]=K,P++}else if(R.isSpotLight){let K=t.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(V).multiplyScalar(I),K.distance=F,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,n.spot[x]=K;let G=R.shadow;if(R.map&&(n.spotLightMap[B]=R.map,B++,G.updateMatrices(R),R.castShadow&&W++),n.spotLightMatrix[x]=G.matrix,R.castShadow){let _=e.get(R);_.shadowIntensity=G.intensity,_.shadowBias=G.bias,_.shadowNormalBias=G.normalBias,_.shadowRadius=G.radius,_.shadowMapSize=G.mapSize,n.spotShadow[x]=_,n.spotShadowMap[x]=E,v++}x++}else if(R.isRectAreaLight){let K=t.get(R);K.color.copy(V).multiplyScalar(I),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),n.rectArea[z]=K,z++}else if(R.isPointLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){let G=R.shadow,_=e.get(R);_.shadowIntensity=G.intensity,_.shadowBias=G.bias,_.shadowNormalBias=G.normalBias,_.shadowRadius=G.radius,_.shadowMapSize=G.mapSize,_.shadowCameraNear=G.camera.near,_.shadowCameraFar=G.camera.far,n.pointShadow[p]=_,n.pointShadowMap[p]=E,n.pointShadowMatrix[p]=R.shadow.matrix,w++}n.point[p]=K,p++}else if(R.isHemisphereLight){let K=t.get(R);K.skyColor.copy(R.color).multiplyScalar(I),K.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[S]=K,S++}}z>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=o,n.ambient[2]=l;let X=n.hash;(X.sunLength!==d||X.directionalLength!==P||X.pointLength!==p||X.spotLength!==x||X.rectAreaLength!==z||X.hemiLength!==S||X.numSunShadows!==b||X.numDirectionalShadows!==D||X.numPointShadows!==w||X.numSpotShadows!==v||X.numSpotMaps!==B)&&(n.sun.length=d,n.directional.length=P,n.spot.length=x,n.rectArea.length=z,n.point.length=p,n.hemi.length=S,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=h,n.sunShadowCascade.length=h,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+B-W,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=W,X.sunLength=d,X.directionalLength=P,X.pointLength=p,X.spotLength=x,X.rectAreaLength=z,X.hemiLength=S,X.numSunShadows=b,X.numDirectionalShadows=D,X.numPointShadows=w,X.numSpotShadows=v,X.numSpotMaps=B,n.version=Qp++)}function f(c,A){let o=0,l=0,d=0,b=0,h=0,P=0,p=A.matrixWorldInverse;for(let x=0,z=c.length;x<z;x++){let S=c[x];if(S.isSunLight){let D=n.sun[o];D.direction.setFromMatrixPosition(S.matrixWorld),D.direction.transformDirection(p),o++}else if(S.isDirectionalLight){let D=n.directional[l];D.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(p),l++}else if(S.isSpotLight){let D=n.spot[b];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(p),D.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(p),b++}else if(S.isRectAreaLight){let D=n.rectArea[h];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(p),i.identity(),s.copy(S.matrixWorld),s.premultiply(p),i.extractRotation(s),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),D.halfWidth.applyMatrix4(i),D.halfHeight.applyMatrix4(i),h++}else if(S.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let D=n.hemi[P];D.direction.setFromMatrixPosition(S.matrixWorld),D.direction.transformDirection(p),P++}}}return{setup:u,setupView:f,state:n}}function w1(r){let t=new Ip(r),e=[],n=[],a=[];function s(o){A.camera=o,e.length=0,n.length=0,a.length=0}function i(o){o.isLightProbeGrid?a.push(o):e.push(o)}function u(o){n.push(o)}function f(){t.setup(e),a.sort((o,l)=>o.priority-l.priority||o.id-l.id)}function c(o){t.setupView(e,o)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:A,setupLights:f,setupLightsView:c,pushLight:i,pushShadow:u}}function Gp(r){let t=new WeakMap;function e(a,s=0){let i=t.get(a),u;return i===void 0?(u=new w1(r),t.set(a,[u])):s>=i.length?(u=new w1(r),i.push(u)):u=i[s],u}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Up=`uniform sampler2D shadow_pass;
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
}`,Cp=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Fp=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],y1=new Ot,fi=new q,cA=new q;function Yp(r,t,e){let n=new Wr,a=new Xt,s=new Xt,i=new Zt,u=new vu,f=new Pu,c={},A=e.maxTextureSize,o={[Kn]:Le,[Le]:Kn,[je]:je},l=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Jp,fragmentShader:Up}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let b=new ye;b.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ie(b,l),P=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let p=this.type;this.render=function(w,v,B){if(P.enabled===!1||P.autoUpdate===!1&&P.needsUpdate===!1||w.length===0)return;this.type===Su&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let W=r.getRenderTarget(),X=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),k=r.state;k.setBlending(ia),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let R=p!==this.type;R&&v.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(I=>I.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,I=w.length;V<I;V++){let F=w[V],E=F.shadow;if(E===void 0){zt("WebGLShadowMap:",F,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;a.copy(E.mapSize);let K=E.getFrameExtents();a.multiply(K),s.copy(E.mapSize),(a.x>A||a.y>A)&&(a.x>A&&(s.x=Math.floor(A/K.x),a.x=s.x*K.x,E.mapSize.x=s.x),a.y>A&&(s.y=Math.floor(A/K.y),a.y=s.y*K.y,E.mapSize.y=s.y));let G=r.state.buffers.depth.getReversed();if(E.camera._reversedDepth=G,E.map===null||R===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Za){if(F.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Me(a.x,a.y,{format:Or,type:tn,minFilter:ge,magFilter:ge,generateMipmaps:!1}),E.map.texture.name=F.name+".shadowMap",E.map.depthTexture=new Mn(a.x,a.y,$e),E.map.depthTexture.name=F.name+".shadowMapDepth",E.map.depthTexture.format=Un,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=se,E.map.depthTexture.magFilter=se}else F.isPointLight?(E.map=new Ai(a.x),E.map.depthTexture=new Ls(a.x,Ln)):(E.map=new Me(a.x,a.y),E.map.depthTexture=new Mn(a.x,a.y,Ln)),E.map.depthTexture.name=F.name+".shadowMap",E.map.depthTexture.format=Un,this.type===Zs?(E.map.depthTexture.compareFunction=G?Zc:Yc,E.map.depthTexture.minFilter=ge,E.map.depthTexture.magFilter=ge):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=se,E.map.depthTexture.magFilter=se);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==a.x||E.map.height!==a.y)&&E.map.setSize(a.x,a.y);let _=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();F.isPointLight!==!0&&E.updateMatrices(F,B);let bt=(E.camera.layers.mask&4294967294)!==0?E.camera.layers:B.layers;for(let ht=0;ht<_;ht++){let Ct=E.getCamera(ht);if(F.isPointLight){let Y=E.camera,vt=E.matrix,wt=F.distance||Y.far;wt!==Y.far&&(Y.far=wt,Y.updateProjectionMatrix()),fi.setFromMatrixPosition(F.matrixWorld),Y.position.copy(fi),cA.copy(Y.position),cA.add(Cp[ht]),Y.up.copy(Fp[ht]),Y.lookAt(cA),Y.updateMatrixWorld(),vt.makeTranslation(-fi.x,-fi.y,-fi.z),y1.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),E._frustum.setFromProjectionMatrix(y1,Y.coordinateSystem,Y.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)r.setRenderTarget(E.map,ht),r.clear();else{ht===0&&(r.setRenderTarget(E.map),r.clear());let Y=E.getViewport(ht);i.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),k.viewport(i)}n=E.getFrustum(ht),S(v,B,Ct,F,bt,this.type)}E.isPointLightShadow!==!0&&this.type===Za&&x(E,B),E.needsUpdate=!1}p=this.type,P.needsUpdate=!1,r.setRenderTarget(W,X,H)};function x(w,v){let B=t.update(h);l.defines.VSM_SAMPLES!==w.blurSamples&&(l.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Me(a.x,a.y,{format:Or,type:tn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),l.uniforms.shadow_pass.value=w.map.depthTexture,l.uniforms.resolution.value.set(w.map.width,w.map.height),l.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(v,null,B,l,h,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(v,null,B,d,h,null)}function z(w,v,B,W){let X=null,H=B.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)X=H;else if(X=B.isPointLight===!0?f:u,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=X.uuid,R=v.uuid,V=c[k];V===void 0&&(V={},c[k]=V);let I=V[R];I===void 0&&(I=X.clone(),V[R]=I,v.addEventListener("dispose",D)),X=I}if(X.visible=v.visible,X.wireframe=v.wireframe,W===Za?X.side=v.shadowSide!==null?v.shadowSide:v.side:X.side=v.shadowSide!==null?v.shadowSide:o[v.side],X.alphaMap=v.alphaMap,X.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,X.map=v.map,X.clipShadows=v.clipShadows,X.clippingPlanes=v.clippingPlanes,X.clipIntersection=v.clipIntersection,X.displacementMap=v.displacementMap,X.displacementScale=v.displacementScale,X.displacementBias=v.displacementBias,X.wireframeLinewidth=v.wireframeLinewidth,X.linewidth=v.linewidth,B.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let k=r.properties.get(X);k.light=B}return X}function S(w,v,B,W,X,H){if(w.visible===!1)return;if(w.layers.test(X)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&H===Za)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld);let V=t.update(w),I=w.material;if(Array.isArray(I)){let F=V.groups;for(let E=0,K=F.length;E<K;E++){let G=F[E],_=I[G.materialIndex];if(_&&_.visible){let bt=z(w,_,W,H);w.onBeforeShadow(r,w,v,B,V,bt,G),r.renderBufferDirect(B,null,V,bt,w,G),w.onAfterShadow(r,w,v,B,V,bt,G)}}}else if(I.visible){let F=z(w,I,W,H);w.onBeforeShadow(r,w,v,B,V,F,null),r.renderBufferDirect(B,null,V,F,w,null),w.onAfterShadow(r,w,v,B,V,F,null)}}let R=w.children;for(let V=0,I=R.length;V<I;V++)S(R[V],v,B,W,X,H)}function D(w){w.target.removeEventListener("dispose",D);for(let B in c){let W=c[B],X=w.target.uuid;X in W&&(W[X].dispose(),delete W[X])}}}function Zp(r,t){function e(){let g=!1,J=new Zt,et=null,rt=new Zt(0,0,0,0);return{setMask:function(At){et!==At&&!g&&(r.colorMask(At,At,At,At),et=At)},setLocked:function(At){g=At},setClear:function(At,ot,Rt,nt,Nt){Nt===!0&&(At*=nt,ot*=nt,Rt*=nt),J.set(At,ot,Rt,nt),rt.equals(J)===!1&&(r.clearColor(At,ot,Rt,nt),rt.copy(J))},reset:function(){g=!1,et=null,rt.set(-1,0,0,0)}}}function n(){let g=!1,J=!1,et=null,rt=null,At=null;return{setReversed:function(ot){if(J!==ot){let Rt=t.get("EXT_clip_control");ot?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),J=ot;let nt=At;At=null,this.setClear(nt)}},getReversed:function(){return J},setTest:function(ot){ot?Pt(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(ot){et!==ot&&!g&&(r.depthMask(ot),et=ot)},setFunc:function(ot){if(J&&(ot=_l[ot]),rt!==ot){switch(ot){case _i:r.depthFunc(r.NEVER);break;case $i:r.depthFunc(r.ALWAYS);break;case tu:r.depthFunc(r.LESS);break;case Ra:r.depthFunc(r.LEQUAL);break;case eu:r.depthFunc(r.EQUAL);break;case nu:r.depthFunc(r.GEQUAL);break;case ru:r.depthFunc(r.GREATER);break;case au:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}rt=ot}},setLocked:function(ot){g=ot},setClear:function(ot){At!==ot&&(At=ot,J&&(ot=1-ot),r.clearDepth(ot))},reset:function(){g=!1,et=null,rt=null,At=null,J=!1}}}function a(){let g=!1,J=null,et=null,rt=null,At=null,ot=null,Rt=null,nt=null,Nt=null;return{setTest:function(St){g||(St?Pt(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(St){J!==St&&!g&&(r.stencilMask(St),J=St)},setFunc:function(St,lt,Qt){(et!==St||rt!==lt||At!==Qt)&&(r.stencilFunc(St,lt,Qt),et=St,rt=lt,At=Qt)},setOp:function(St,lt,Qt){(ot!==St||Rt!==lt||nt!==Qt)&&(r.stencilOp(St,lt,Qt),ot=St,Rt=lt,nt=Qt)},setLocked:function(St){g=St},setClear:function(St){Nt!==St&&(r.clearStencil(St),Nt=St)},reset:function(){g=!1,J=null,et=null,rt=null,At=null,ot=null,Rt=null,nt=null,Nt=null}}}let s=new e,i=new n,u=new a,f={},c=new WeakMap,A={},o={},l={},d=new WeakMap,b=[],h=null,P=!1,p=null,x=null,z=null,S=null,D=null,w=null,v=null,B=new Dt(0,0,0),W=0,X=!1,H=null,k=null,R=null,V=null,I=null,F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,K=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),E=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),E=K>=2);let _=null,bt={},ht=r.getParameter(r.SCISSOR_BOX),Ct=r.getParameter(r.VIEWPORT),Y=new Zt().fromArray(ht),vt=new Zt().fromArray(Ct);function wt(g,J,et,rt){let At=new Uint8Array(4),ot=r.createTexture();r.bindTexture(g,ot),r.texParameteri(g,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(g,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Rt=0;Rt<et;Rt++)g===r.TEXTURE_3D||g===r.TEXTURE_2D_ARRAY?r.texImage3D(J,0,r.RGBA,1,1,rt,0,r.RGBA,r.UNSIGNED_BYTE,At):r.texImage2D(J+Rt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,At);return ot}let gt={};gt[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),gt[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),gt[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),i.setClear(1),u.setClear(0),Pt(r.DEPTH_TEST),i.setFunc(Ra),oe(!1),Wn(Tc),Pt(r.CULL_FACE),pe(ia);function Pt(g){A[g]!==!0&&(r.enable(g),A[g]=!0)}function Lt(g){A[g]!==!1&&(r.disable(g),A[g]=!1)}function me(g,J){return g===r.FRAMEBUFFER?l[r.DRAW_FRAMEBUFFER]===J&&l[r.READ_FRAMEBUFFER]===J?!1:(r.bindFramebuffer(r.FRAMEBUFFER,J),l[r.DRAW_FRAMEBUFFER]=J,l[r.READ_FRAMEBUFFER]=J,!0):l[g]===J?!1:(r.bindFramebuffer(g,J),l[g]=J,!0)}function Wt(g){return g===r.FRAMEBUFFER&&(g=r.DRAW_FRAMEBUFFER),l[g]||null}function te(g,J){let et=b,rt=!1;if(g){et=d.get(J),et===void 0&&(et=[],d.set(J,et));let At=g.textures;if(et.length!==At.length||et[0]!==r.COLOR_ATTACHMENT0){for(let ot=0,Rt=At.length;ot<Rt;ot++)et[ot]=r.COLOR_ATTACHMENT0+ot;et.length=At.length,rt=!0}}else et[0]!==r.BACK&&(et[0]=r.BACK,rt=!0);rt&&r.drawBuffers(et)}function Ae(g){return h!==g?(r.useProgram(g),h=g,!0):!1}let Ft={[ua]:r.FUNC_ADD,[wl]:r.FUNC_SUBTRACT,[yl]:r.FUNC_REVERSE_SUBTRACT};Ft[ml]=r.MIN,Ft[Bl]=r.MAX;let ke={[Sl]:r.ZERO,[zl]:r.ONE,[Dl]:r.SRC_COLOR,[jc]:r.SRC_ALPHA,[Rl]:r.SRC_ALPHA_SATURATE,[Wl]:r.DST_COLOR,[Xl]:r.DST_ALPHA,[Tl]:r.ONE_MINUS_SRC_COLOR,[Rc]:r.ONE_MINUS_SRC_ALPHA,[jl]:r.ONE_MINUS_DST_COLOR,[gl]:r.ONE_MINUS_DST_ALPHA,[ql]:r.CONSTANT_COLOR,[Ol]:r.ONE_MINUS_CONSTANT_COLOR,[Hl]:r.CONSTANT_ALPHA,[kl]:r.ONE_MINUS_CONSTANT_ALPHA};function pe(g,J,et,rt,At,ot,Rt,nt,Nt,St){if(g===ia){P===!0&&(Lt(r.BLEND),P=!1);return}if(P===!1&&(Pt(r.BLEND),P=!0),g!==xl){if(g!==p||St!==X){if((x!==ua||D!==ua)&&(r.blendEquation(r.FUNC_ADD),x=ua,D=ua),St)switch(g){case Ka:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xc:r.blendFunc(r.ONE,r.ONE);break;case gc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qt("WebGLState: Invalid blending: ",g);break}else switch(g){case Ka:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case gc:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",g);break}z=null,S=null,w=null,v=null,B.set(0,0,0),W=0,p=g,X=St}return}At=At||J,ot=ot||et,Rt=Rt||rt,(J!==x||At!==D)&&(r.blendEquationSeparate(Ft[J],Ft[At]),x=J,D=At),(et!==z||rt!==S||ot!==w||Rt!==v)&&(r.blendFuncSeparate(ke[et],ke[rt],ke[ot],ke[Rt]),z=et,S=rt,w=ot,v=Rt),(nt.equals(B)===!1||Nt!==W)&&(r.blendColor(nt.r,nt.g,nt.b,Nt),B.copy(nt),W=Nt),p=g,X=!1}function bn(g,J){g.side===je?Lt(r.CULL_FACE):Pt(r.CULL_FACE);let et=g.side===Le;J&&(et=!et),oe(et),g.blending===Ka&&g.transparent===!1?pe(ia):pe(g.blending,g.blendEquation,g.blendSrc,g.blendDst,g.blendEquationAlpha,g.blendSrcAlpha,g.blendDstAlpha,g.blendColor,g.blendAlpha,g.premultipliedAlpha),i.setFunc(g.depthFunc),i.setTest(g.depthTest),i.setMask(g.depthWrite),s.setMask(g.colorWrite);let rt=g.stencilWrite;u.setTest(rt),rt&&(u.setMask(g.stencilWriteMask),u.setFunc(g.stencilFunc,g.stencilRef,g.stencilFuncMask),u.setOp(g.stencilFail,g.stencilZFail,g.stencilZPass)),An(g.polygonOffset,g.polygonOffsetFactor,g.polygonOffsetUnits),g.alphaToCoverage===!0?Pt(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function oe(g){H!==g&&(g?r.frontFace(r.CW):r.frontFace(r.CCW),H=g)}function Wn(g){g!==bl?(Pt(r.CULL_FACE),g!==k&&(g===Tc?r.cullFace(r.BACK):g===hl?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),k=g}function Ve(g){g!==R&&(E&&r.lineWidth(g),R=g)}function An(g,J,et){g?(Pt(r.POLYGON_OFFSET_FILL),(V!==J||I!==et)&&(V=J,I=et,i.getReversed()&&(J=-J,et=-et),r.polygonOffset(J,et))):Lt(r.POLYGON_OFFSET_FILL)}function hn(g){g?Pt(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function xn(g){g===void 0&&(g=r.TEXTURE0+F-1),_!==g&&(r.activeTexture(g),_=g)}function O(g,J,et){et===void 0&&(_===null?et=r.TEXTURE0+F-1:et=_);let rt=bt[et];rt===void 0&&(rt={type:void 0,texture:void 0},bt[et]=rt),(rt.type!==g||rt.texture!==J)&&(_!==et&&(r.activeTexture(et),_=et),r.bindTexture(g,J||gt[g]),rt.type=g,rt.texture=J)}function wn(){let g=bt[_];g!==void 0&&g.type!==void 0&&(r.bindTexture(g.type,null),g.type=void 0,g.texture=void 0)}function le(){try{r.compressedTexImage2D(...arguments)}catch(g){qt("WebGLState:",g)}}function de(){try{r.compressedTexImage3D(...arguments)}catch(g){qt("WebGLState:",g)}}function it(){try{r.texSubImage2D(...arguments)}catch(g){qt("WebGLState:",g)}}function De(){try{r.texSubImage3D(...arguments)}catch(g){qt("WebGLState:",g)}}function jt(){try{r.compressedTexSubImage2D(...arguments)}catch(g){qt("WebGLState:",g)}}function Mt(){try{r.compressedTexSubImage3D(...arguments)}catch(g){qt("WebGLState:",g)}}function T(){try{r.texStorage2D(...arguments)}catch(g){qt("WebGLState:",g)}}function y(){try{r.texStorage3D(...arguments)}catch(g){qt("WebGLState:",g)}}function M(){try{r.texImage2D(...arguments)}catch(g){qt("WebGLState:",g)}}function tt(){try{r.texImage3D(...arguments)}catch(g){qt("WebGLState:",g)}}function Z(g){return o[g]!==void 0?o[g]:r.getParameter(g)}function at(g,J){o[g]!==J&&(r.pixelStorei(g,J),o[g]=J)}function ut(g){Y.equals(g)===!1&&(r.scissor(g.x,g.y,g.z,g.w),Y.copy(g))}function U(g){vt.equals(g)===!1&&(r.viewport(g.x,g.y,g.z,g.w),vt.copy(g))}function C(g,J){let et=c.get(J);et===void 0&&(et=new WeakMap,c.set(J,et));let rt=et.get(g);rt===void 0&&(rt=r.getUniformBlockIndex(J,g.name),r.uniformBlockBinding(J,rt,rt),et.set(g,rt))}function st(g,J,et){let At=c.get(J).get(g);f[At]!==et&&(r.bindBufferBase(r.UNIFORM_BUFFER,At,et),f[At]=et)}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),A={},o={},_=null,bt={},l={},f={},d=new WeakMap,b=[],h=null,P=!1,p=null,x=null,z=null,S=null,D=null,w=null,v=null,B=new Dt(0,0,0),W=0,X=!1,H=null,k=null,R=null,V=null,I=null,Y.set(0,0,r.canvas.width,r.canvas.height),vt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),i.reset(),u.reset()}return{buffers:{color:s,depth:i,stencil:u},enable:Pt,disable:Lt,bindFramebuffer:me,getBoundFramebuffer:Wt,drawBuffers:te,useProgram:Ae,setBlending:pe,setMaterial:bn,setFlipSided:oe,setCullFace:Wn,setLineWidth:Ve,setPolygonOffset:An,setScissorTest:hn,activeTexture:xn,bindTexture:O,unbindTexture:wn,compressedTexImage2D:le,compressedTexImage3D:de,texImage2D:M,texImage3D:tt,pixelStorei:at,getParameter:Z,updateUBOMapping:C,uniformBlockBinding:st,texStorage2D:T,texStorage3D:y,texSubImage2D:it,texSubImage3D:De,compressedTexSubImage2D:jt,compressedTexSubImage3D:Mt,scissor:ut,viewport:U,reset:xt}}function Kp(r,t,e,n,a,s,i){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,A=new WeakMap,o=new Set,l,d=new WeakMap,b=new Set,h=new FinalizationRegistry(T=>b.delete(T)),P=!1;try{P=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,y){return P?new OffscreenCanvas(T,y):Ha("canvas")}function x(T,y,M){let tt=1,Z=Mt(T);if((Z.width>M||Z.height>M)&&(tt=M/Math.max(Z.width,Z.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let at=Math.floor(tt*Z.width),ut=Math.floor(tt*Z.height);l===void 0&&(l=p(at,ut));let U=y?p(at,ut):l;return U.width=at,U.height=ut,U.getContext("2d").drawImage(T,0,0,at,ut),zt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+at+"x"+ut+")."),U}else return"data"in T&&zt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function z(T){return T.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){r.generateMipmap(T)}function D(T){return T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?r.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(T,y,M,tt,Z,at=!1){if(T!==null){if(r[T]!==void 0)return r[T];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=y;if(y===r.RED&&(M===r.FLOAT&&(U=r.R32F),M===r.HALF_FLOAT&&(U=r.R16F),M===r.UNSIGNED_BYTE&&(U=r.R8),M===r.UNSIGNED_SHORT&&ut&&(U=ut.R16_EXT),M===r.SHORT&&ut&&(U=ut.R16_SNORM_EXT)),y===r.RED_INTEGER&&(M===r.UNSIGNED_BYTE&&(U=r.R8UI),M===r.UNSIGNED_SHORT&&(U=r.R16UI),M===r.UNSIGNED_INT&&(U=r.R32UI),M===r.BYTE&&(U=r.R8I),M===r.SHORT&&(U=r.R16I),M===r.INT&&(U=r.R32I)),y===r.RG&&(M===r.FLOAT&&(U=r.RG32F),M===r.HALF_FLOAT&&(U=r.RG16F),M===r.UNSIGNED_BYTE&&(U=r.RG8),M===r.UNSIGNED_SHORT&&ut&&(U=ut.RG16_EXT),M===r.SHORT&&ut&&(U=ut.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(M===r.UNSIGNED_BYTE&&(U=r.RG8UI),M===r.UNSIGNED_SHORT&&(U=r.RG16UI),M===r.UNSIGNED_INT&&(U=r.RG32UI),M===r.BYTE&&(U=r.RG8I),M===r.SHORT&&(U=r.RG16I),M===r.INT&&(U=r.RG32I)),y===r.RGB_INTEGER&&(M===r.UNSIGNED_BYTE&&(U=r.RGB8UI),M===r.UNSIGNED_SHORT&&(U=r.RGB16UI),M===r.UNSIGNED_INT&&(U=r.RGB32UI),M===r.BYTE&&(U=r.RGB8I),M===r.SHORT&&(U=r.RGB16I),M===r.INT&&(U=r.RGB32I)),y===r.RGBA_INTEGER&&(M===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),M===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),M===r.UNSIGNED_INT&&(U=r.RGBA32UI),M===r.BYTE&&(U=r.RGBA8I),M===r.SHORT&&(U=r.RGBA16I),M===r.INT&&(U=r.RGBA32I)),y===r.RGB&&(M===r.UNSIGNED_SHORT&&ut&&(U=ut.RGB16_EXT),M===r.SHORT&&ut&&(U=ut.RGB16_SNORM_EXT),M===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),M===r.UNSIGNED_INT_10F_11F_11F_REV&&(U=r.R11F_G11F_B10F)),y===r.RGBA){let C=at?Ts:Gt.getTransfer(Z);M===r.FLOAT&&(U=r.RGBA32F),M===r.HALF_FLOAT&&(U=r.RGBA16F),M===r.UNSIGNED_BYTE&&(U=C===$t?r.SRGB8_ALPHA8:r.RGBA8),M===r.UNSIGNED_SHORT&&ut&&(U=ut.RGBA16_EXT),M===r.SHORT&&ut&&(U=ut.RGBA16_SNORM_EXT),M===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),M===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return(U===r.R16F||U===r.R32F||U===r.RG16F||U===r.RG32F||U===r.RGBA16F||U===r.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function v(T,y){let M;return T?y===null||y===Ln||y===fa?M=r.DEPTH24_STENCIL8:y===$e?M=r.DEPTH32F_STENCIL8:y===$a&&(M=r.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ln||y===fa?M=r.DEPTH_COMPONENT24:y===$e?M=r.DEPTH_COMPONENT32F:y===$a&&(M=r.DEPTH_COMPONENT16),M}function B(T,y){return z(T)===!0||T.isFramebufferTexture&&T.minFilter!==se&&T.minFilter!==ge?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function W(T){let y=new WeakRef(T);n.get(T).__ref=y,b.add(y),h.register(T,y,y)}function X(T){let y=n.get(T).__ref;y!==void 0&&(b.delete(y),h.unregister(y))}function H(T){R(T.target)}function k(T){V(T.target)}function R(T){T.removeEventListener("dispose",H),X(T),F(T),T.isVideoTexture&&A.delete(T),T.isHTMLTexture&&o.delete(T)}function V(T){T.removeEventListener("dispose",k),X(T),K(T)}function I(){for(let T of b){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):R(y))}b.clear(),o.clear()}function F(T){let y=n.get(T);if(y.__webglInit===void 0)return;let M=T.source,tt=d.get(M);if(tt){let Z=tt[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(T),Object.keys(tt).length===0&&d.delete(M)}n.remove(T)}function E(T){let y=n.get(T);r.deleteTexture(y.__webglTexture);let M=T.source,tt=d.get(M);delete tt[y.__cacheKey],i.memory.textures--}function K(T){let y=n.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let M=T.depthTexture;if(M&&M.renderTarget===T&&R(M),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let at=0;at<y.__webglFramebuffer[Z].length;at++)r.deleteFramebuffer(y.__webglFramebuffer[Z][at]);else r.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)r.deleteFramebuffer(y.__webglFramebuffer[Z]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=T.textures;for(let Z=0,at=tt.length;Z<at;Z++){let ut=n.get(tt[Z]);ut.__webglTexture&&(r.deleteTexture(ut.__webglTexture),i.memory.textures--),n.remove(tt[Z])}n.remove(T)}let G=0;function _(){G=0}function bt(){return G}function ht(T){G=T}function Ct(){let T=G;return T>=a.maxTextures&&zt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),G+=1,T}function Y(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function vt(T,y){let M=n.get(T);if(T.isVideoTexture&&De(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&M.__version!==T.version){let tt=T.image;if(tt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(M,T,y);return}}else T.isExternalTexture&&(M.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,M.__webglTexture,r.TEXTURE0+y)}function wt(T,y){let M=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&M.__version!==T.version){pe(M,T,y);return}else T.isExternalTexture&&(M.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,M.__webglTexture,r.TEXTURE0+y)}function gt(T,y){let M=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&M.__version!==T.version){pe(M,T,y);return}e.bindTexture(r.TEXTURE_3D,M.__webglTexture,r.TEXTURE0+y)}function Pt(T,y){let M=n.get(T);if(T.version>0&&M.__version!==T.version){bn(M,T,y);return}e.bindTexture(r.TEXTURE_CUBE_MAP,M.__webglTexture,r.TEXTURE0+y)}let Lt={[Jn]:r.REPEAT,[mn]:r.CLAMP_TO_EDGE,[qa]:r.MIRRORED_REPEAT},me={[se]:r.NEAREST,[_a]:r.NEAREST_MIPMAP_NEAREST,[$s]:r.NEAREST_MIPMAP_LINEAR,[ge]:r.LINEAR,[zu]:r.LINEAR_MIPMAP_NEAREST,[$n]:r.LINEAR_MIPMAP_LINEAR},Wt={[Gl]:r.NEVER,[Kc]:r.ALWAYS,[Jl]:r.LESS,[Yc]:r.LEQUAL,[Ul]:r.EQUAL,[Zc]:r.GEQUAL,[Cl]:r.GREATER,[Fl]:r.NOTEQUAL};function te(T,y){let M=y.magFilter,tt=y.minFilter;if(y.type===$e&&y.format!==Un&&y.format!==tr&&t.has("OES_texture_float_linear")===!1&&((M!==se||tt!==se&&tt!==_a)&&Sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),M=se,tt=tt!==se&&tt!==ge&&y.mipmaps.length>0?_a:se),r.texParameteri(T,r.TEXTURE_WRAP_S,Lt[y.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,Lt[y.wrapT]),(T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY)&&r.texParameteri(T,r.TEXTURE_WRAP_R,Lt[y.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,me[M]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,me[tt]),y.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,Wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===se||y.minFilter!==$s&&y.minFilter!==$n||y.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ae(T,y){let M=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",H),W(y));let tt=y.source,Z=d.get(tt);Z===void 0&&(Z={},d.set(tt,Z));let at=Y(y);if(at!==T.__cacheKey){Z[at]===void 0&&(Z[at]={texture:r.createTexture(),usedTimes:0},i.memory.textures++,M=!0),Z[at].usedTimes++;let ut=Z[T.__cacheKey];ut!==void 0&&(Z[T.__cacheKey].usedTimes--,ut.usedTimes===0&&E(y)),T.__cacheKey=at,T.__webglTexture=Z[at].texture}return M}function Ft(T,y,M){return Math.floor(Math.floor(T/M)/y)}function ke(T,y,M,tt){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,M,tt,y.data);else{at.sort((xt,g)=>xt.start-g.start);let ut=0;for(let xt=1;xt<at.length;xt++){let g=at[ut],J=at[xt],et=g.start+g.count,rt=Ft(J.start,y.width,4),At=Ft(g.start,y.width,4);J.start<=et+1&&rt===At&&Ft(J.start+J.count-1,y.width,4)===rt?g.count=Math.max(g.count,J.start+J.count-g.start):(++ut,at[ut]=J)}at.length=ut+1;let U=e.getParameter(r.UNPACK_ROW_LENGTH),C=e.getParameter(r.UNPACK_SKIP_PIXELS),st=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let xt=0,g=at.length;xt<g;xt++){let J=at[xt],et=Math.floor(J.start/4),rt=Math.ceil(J.count/4),At=et%y.width,ot=Math.floor(et/y.width),Rt=rt,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,At),e.pixelStorei(r.UNPACK_SKIP_ROWS,ot),e.texSubImage2D(r.TEXTURE_2D,0,At,ot,Rt,nt,M,tt,y.data)}T.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,U),e.pixelStorei(r.UNPACK_SKIP_PIXELS,C),e.pixelStorei(r.UNPACK_SKIP_ROWS,st)}}function pe(T,y,M){let tt=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=r.TEXTURE_3D);let Z=Ae(T,y),at=y.source;e.bindTexture(tt,T.__webglTexture,r.TEXTURE0+M);let ut=n.get(at);if(at.version!==ut.__version||Z===!0){if(e.activeTexture(r.TEXTURE0+M),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let nt=Gt.getPrimaries(Gt.workingColorSpace),Nt=y.colorSpace===mr?null:Gt.getPrimaries(y.colorSpace),St=y.colorSpace===mr||nt===Nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let C=x(y.image,!1,a.maxTextureSize);C=jt(y,C);let st=s.convert(y.format,y.colorSpace),xt=s.convert(y.type),g=w(y.internalFormat,st,xt,y.normalized,y.colorSpace,y.isVideoTexture);te(tt,y);let J,et=y.mipmaps,rt=y.isVideoTexture!==!0,At=ut.__version===void 0||Z===!0,ot=at.dataReady,Rt=B(y,C);if(y.isDepthTexture)g=v(y.format===tr,y.type),At&&(rt?e.texStorage2D(r.TEXTURE_2D,1,g,C.width,C.height):e.texImage2D(r.TEXTURE_2D,0,g,C.width,C.height,0,st,xt,null));else if(y.isDataTexture)if(et.length>0){rt&&At&&e.texStorage2D(r.TEXTURE_2D,Rt,g,et[0].width,et[0].height);for(let nt=0,Nt=et.length;nt<Nt;nt++)J=et[nt],rt?ot&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,J.width,J.height,st,xt,J.data):e.texImage2D(r.TEXTURE_2D,nt,g,J.width,J.height,0,st,xt,J.data);y.generateMipmaps=!1}else rt?(At&&e.texStorage2D(r.TEXTURE_2D,Rt,g,C.width,C.height),ot&&ke(y,C,st,xt)):e.texImage2D(r.TEXTURE_2D,0,g,C.width,C.height,0,st,xt,C.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&At&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,g,et[0].width,et[0].height,C.depth);for(let nt=0,Nt=et.length;nt<Nt;nt++)if(J=et[nt],y.format!==Dn)if(st!==null)if(rt){if(ot)if(y.layerUpdates.size>0){let St=uA(J.width,J.height,y.format,y.type);for(let lt of y.layerUpdates){let Qt=J.data.subarray(lt*St/J.data.BYTES_PER_ELEMENT,(lt+1)*St/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,lt,J.width,J.height,1,st,Qt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,J.width,J.height,C.depth,st,J.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,g,J.width,J.height,C.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?ot&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,J.width,J.height,C.depth,st,xt,J.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,g,J.width,J.height,C.depth,0,st,xt,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&At&&e.texStorage2D(r.TEXTURE_2D,Rt,g,et[0].width,et[0].height);for(let nt=0,Nt=et.length;nt<Nt;nt++)J=et[nt],y.format!==Dn?st!==null?rt?ot&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,J.width,J.height,st,J.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,g,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?ot&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,J.width,J.height,st,xt,J.data):e.texImage2D(r.TEXTURE_2D,nt,g,J.width,J.height,0,st,xt,J.data)}else if(y.isDataArrayTexture)if(rt){if(At&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,g,C.width,C.height,C.depth),ot)if(y.layerUpdates.size>0){let nt=uA(C.width,C.height,y.format,y.type);for(let Nt of y.layerUpdates){let St=C.data.subarray(Nt*nt/C.data.BYTES_PER_ELEMENT,(Nt+1)*nt/C.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Nt,C.width,C.height,1,st,xt,St)}y.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,st,xt,C.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,g,C.width,C.height,C.depth,0,st,xt,C.data);else if(y.isData3DTexture)rt?(At&&e.texStorage3D(r.TEXTURE_3D,Rt,g,C.width,C.height,C.depth),ot&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,st,xt,C.data)):e.texImage3D(r.TEXTURE_3D,0,g,C.width,C.height,C.depth,0,st,xt,C.data);else if(y.isFramebufferTexture){if(At)if(rt)e.texStorage2D(r.TEXTURE_2D,Rt,g,C.width,C.height);else{let nt=C.width,Nt=C.height;for(let St=0;St<Rt;St++)e.texImage2D(r.TEXTURE_2D,St,g,nt,Nt,0,st,xt,null),nt>>=1,Nt>>=1}}else if(y.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),C.hasAttribute("drawable")||C.setAttribute("drawable",""),C.parentNode!==nt){nt.appendChild(C),o.add(y),nt.onpaint=Qt=>{let Be=Qt.changedElements;for(let jn of o)Be.includes(jn.image)&&(jn.needsUpdate=!0)},nt.requestPaint();return}let Nt;try{Nt=nt.getElementImageDefaultSize(C)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;nt.requestPaint();return}let St=Math.ceil(Nt.width),lt=Math.ceil(Nt.height);if(St===0||lt===0)return;(At||T.__width!==St||T.__height!==lt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,St,lt,0,r.RGBA,r.UNSIGNED_BYTE,null),T.__width=St,T.__height=lt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,C,{width:St,height:lt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&At){let nt=Mt(et[0]);e.texStorage2D(r.TEXTURE_2D,Rt,g,nt.width,nt.height)}for(let nt=0,Nt=et.length;nt<Nt;nt++)J=et[nt],rt?ot&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,st,xt,J):e.texImage2D(r.TEXTURE_2D,nt,g,st,xt,J);y.generateMipmaps=!1}else if(rt){if(At){let nt=Mt(C);e.texStorage2D(r.TEXTURE_2D,Rt,g,nt.width,nt.height)}ot&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st,xt,C)}else e.texImage2D(r.TEXTURE_2D,0,g,st,xt,C);z(y)&&y.mipmapsAutoUpdate===!0&&S(tt),ut.__version=at.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function bn(T,y,M){if(y.image.length!==6)return;let tt=Ae(T,y),Z=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+M);let at=n.get(Z);if(Z.version!==at.__version||tt===!0){e.activeTexture(r.TEXTURE0+M);let ut=Gt.getPrimaries(Gt.workingColorSpace),U=y.colorSpace===mr?null:Gt.getPrimaries(y.colorSpace),C=y.colorSpace===mr||ut===U?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);let st=y.isCompressedTexture||y.image[0].isCompressedTexture,xt=y.image[0]&&y.image[0].isDataTexture,g=[];for(let lt=0;lt<6;lt++)!st&&!xt?g[lt]=x(y.image[lt],!0,a.maxCubemapSize):g[lt]=xt?y.image[lt].image:y.image[lt],g[lt]=jt(y,g[lt]);let J=g[0],et=s.convert(y.format,y.colorSpace),rt=s.convert(y.type),At=w(y.internalFormat,et,rt,y.normalized,y.colorSpace),ot=y.isVideoTexture!==!0,Rt=at.__version===void 0||tt===!0,nt=Z.dataReady,Nt=B(y,J);te(r.TEXTURE_CUBE_MAP,y);let St;if(y.isDepthTexture){if(At=v(y.format===tr,y.type),Rt)if(ot)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,At,J.width,J.height);else for(let lt=0;lt<6;lt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,At,J.width,J.height,0,et,rt,null)}else if(st){ot&&Rt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Nt,At,J.width,J.height);for(let lt=0;lt<6;lt++){St=g[lt].mipmaps;for(let Qt=0;Qt<St.length;Qt++){let Be=St[Qt];y.format!==Dn?et!==null?ot?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt,0,0,Be.width,Be.height,et,Be.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt,At,Be.width,Be.height,0,Be.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt,0,0,Be.width,Be.height,et,rt,Be.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt,At,Be.width,Be.height,0,et,rt,Be.data)}}}else{if(St=y.mipmaps,ot&&Rt){St.length>0&&Nt++;let lt=Mt(g[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Nt,At,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(xt){ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,g[lt].width,g[lt].height,et,rt,g[lt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,At,g[lt].width,g[lt].height,0,et,rt,g[lt].data);for(let Qt=0;Qt<St.length;Qt++){let jn=St[Qt].image[lt].image;ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt+1,0,0,jn.width,jn.height,et,rt,jn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt+1,At,jn.width,jn.height,0,et,rt,jn.data)}}else{ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,et,rt,g[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,At,et,rt,g[lt]);for(let Qt=0;Qt<St.length;Qt++){let Be=St[Qt];ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt+1,0,0,et,rt,Be.image[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt+1,At,et,rt,Be.image[lt])}}}z(y)&&y.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),at.__version=Z.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function oe(T,y,M,tt,Z,at){let ut=s.convert(M.format,M.colorSpace),U=s.convert(M.type),C=w(M.internalFormat,ut,U,M.normalized,M.colorSpace),st=n.get(y),xt=n.get(M);if(xt.__renderTarget=y,!st.__hasExternalTextures){let g=Math.max(1,y.width>>at),J=Math.max(1,y.height>>at);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?e.texImage3D(Z,at,C,g,J,y.depth,0,ut,U,null):e.texImage2D(Z,at,C,g,J,0,ut,U,null)}e.bindFramebuffer(r.FRAMEBUFFER,T),it(y)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,Z,xt.__webglTexture,0,de(y)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,Z,xt.__webglTexture,at),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Wn(T,y,M){if(r.bindRenderbuffer(r.RENDERBUFFER,T),y.depthBuffer){let tt=y.depthTexture,Z=tt&&tt.isDepthTexture?tt.type:null,at=v(y.stencilBuffer,Z),ut=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;it(y)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,de(y),at,y.width,y.height):M?r.renderbufferStorageMultisample(r.RENDERBUFFER,de(y),at,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,at,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,T)}else{let tt=y.textures;for(let Z=0;Z<tt.length;Z++){let at=tt[Z],ut=s.convert(at.format,at.colorSpace),U=s.convert(at.type),C=w(at.internalFormat,ut,U,at.normalized,at.colorSpace);it(y)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,de(y),C,y.width,y.height):M?r.renderbufferStorageMultisample(r.RENDERBUFFER,de(y),C,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,C,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ve(T,y,M){let tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(y.depthTexture);Z.__renderTarget=y;let at=tt?y.depthTexture.image[0]:y.depthTexture.image;(!Z.__webglTexture||at.width!==y.width||at.height!==y.height)&&(at.width=y.width,at.height=y.height,y.depthTexture.needsUpdate=!0),tt?Pt(y.depthTexture,0):vt(y.depthTexture,0);let ut=Z.__webglTexture,U=de(y),C=tt?r.TEXTURE_CUBE_MAP_POSITIVE_X+M:r.TEXTURE_2D,st=y.depthTexture.format===tr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===Un)it(y)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,C,ut,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,st,C,ut,0);else if(y.depthTexture.format===tr)it(y)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,C,ut,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,st,C,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(T){let y=n.get(T),M=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",Z)};tt.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=tt}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(M)for(let tt=0;tt<6;tt++)Ve(y.__webglFramebuffer[tt],T,tt);else T.texture.mipmaps.length>0?Ve(y.__webglFramebuffer[0],T,0):Ve(y.__webglFramebuffer,T,0);else if(M){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=r.createRenderbuffer(),Wn(y.__webglDepthbuffer[tt],T,!1);else{let Z=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Wn(y.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,at)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function hn(T,y,M){let tt=n.get(T);y!==void 0&&oe(tt.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),M!==void 0&&An(T)}function xn(T){let y=T.texture,M=n.get(T),tt=n.get(y);T.addEventListener("dispose",k),W(T);let Z=T.textures,at=T.isWebGLCubeRenderTarget===!0,ut=Z.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=y.version,i.memory.textures++),at){M.__webglFramebuffer=[];for(let U=0;U<6;U++)if(y.mipmaps.length>0){M.__webglFramebuffer[U]=[];for(let C=0;C<y.mipmaps.length;C++)M.__webglFramebuffer[U][C]=r.createFramebuffer()}else M.__webglFramebuffer[U]=r.createFramebuffer()}else{if(y.mipmaps.length>0){M.__webglFramebuffer=[];for(let U=0;U<y.mipmaps.length;U++)M.__webglFramebuffer[U]=r.createFramebuffer()}else M.__webglFramebuffer=r.createFramebuffer();if(ut)for(let U=0,C=Z.length;U<C;U++){let st=n.get(Z[U]);st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture(),i.memory.textures++)}if(T.samples>0&&it(T)===!1){M.__webglMultisampledFramebuffer=r.createFramebuffer(),M.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer);for(let U=0;U<Z.length;U++){let C=Z[U];M.__webglColorRenderbuffer[U]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,M.__webglColorRenderbuffer[U]);let st=s.convert(C.format,C.colorSpace),xt=s.convert(C.type),g=w(C.internalFormat,st,xt,C.normalized,C.colorSpace,T.isXRRenderTarget===!0),J=de(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,g,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.RENDERBUFFER,M.__webglColorRenderbuffer[U])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(M.__webglDepthRenderbuffer=r.createRenderbuffer(),Wn(M.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(at){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),te(r.TEXTURE_CUBE_MAP,y);for(let U=0;U<6;U++)if(y.mipmaps.length>0)for(let C=0;C<y.mipmaps.length;C++)oe(M.__webglFramebuffer[U][C],T,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,C);else oe(M.__webglFramebuffer[U],T,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);z(y)?S(r.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let U=0,C=Z.length;U<C;U++){let st=Z[U],xt=n.get(st),g=r.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(g=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(g,xt.__webglTexture),te(g,st),oe(M.__webglFramebuffer,T,st,r.COLOR_ATTACHMENT0+U,g,0),z(st)&&S(g)}e.unbindTexture()}else{let U=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(U,tt.__webglTexture),te(U,y),y.mipmaps.length>0)for(let C=0;C<y.mipmaps.length;C++)oe(M.__webglFramebuffer[C],T,y,r.COLOR_ATTACHMENT0,U,C);else oe(M.__webglFramebuffer,T,y,r.COLOR_ATTACHMENT0,U,0);z(y)?S(U):y.mipmaps.length>0&&r.texParameteri(U,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&An(T)}function O(T){let y=T.textures;for(let M=0,tt=y.length;M<tt;M++){let Z=y[M];if(z(Z)&&Z.mipmapsAutoUpdate===!0){let at=D(T),ut=n.get(Z).__webglTexture;e.bindTexture(at,ut),S(at),e.unbindTexture()}}}let wn=[];function le(T){if(T.samples>0){if(it(T)===!1){let y=T.textures,M=T.width,tt=T.height,Z=r.COLOR_BUFFER_BIT,at=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=n.get(T),U=y.length>1;if(U)for(let st=0;st<y.length;st++)e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let st=0;st<y.length;st++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),U){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ut.__webglColorRenderbuffer[st]);let xt=n.get(y[st]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,xt,0)}r.blitFramebuffer(0,0,M,tt,0,0,M,tt,Z,r.NEAREST),f===!0&&(wn.length=0,wn.push(r.COLOR_ATTACHMENT0+st),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&wn.push(at),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,wn))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),U)for(let st=0;st<y.length;st++){e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,ut.__webglColorRenderbuffer[st]);let xt=n.get(y[st]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.TEXTURE_2D,xt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&f){let y=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function de(T){return Math.min(a.maxSamples,T.samples)}function it(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function De(T){let y=i.render.frame;A.get(T)!==y&&(A.set(T,y),T.update())}function jt(T,y){let M=T.colorSpace,tt=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||M!==Ye&&M!==mr&&(Gt.getTransfer(M)===$t?(tt!==Dn||Z!==sn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",M)),y}function Mt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=_,this.getTextureUnits=bt,this.setTextureUnits=ht,this.setTexture2D=vt,this.setTexture2DArray=wt,this.setTexture3D=gt,this.setTextureCube=Pt,this.rebindTextures=hn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=it,this.dispose=I}function _p(r,t){function e(n,a=mr){let s,i=Gt.getTransfer(a);if(n===sn)return r.UNSIGNED_BYTE;if(n===Tu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Xu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return r.BYTE;if(n===Ic)return r.SHORT;if(n===$a)return r.UNSIGNED_SHORT;if(n===Du)return r.INT;if(n===Ln)return r.UNSIGNED_INT;if(n===$e)return r.FLOAT;if(n===tn)return r.HALF_FLOAT;if(n===Uc)return r.ALPHA;if(n===Cc)return r.RGB;if(n===Dn)return r.RGBA;if(n===Un)return r.DEPTH_COMPONENT;if(n===tr)return r.DEPTH_STENCIL;if(n===gu)return r.RED;if(n===Wu)return r.RED_INTEGER;if(n===Or)return r.RG;if(n===ju)return r.RG_INTEGER;if(n===Ru)return r.RGBA_INTEGER;if(n===ti||n===ei||n===ni||n===ri)if(i===$t)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ti)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ei)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ni)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ri)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ti)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ei)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ni)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ri)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qu||n===Ou||n===Hu||n===ku)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ou)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vu||n===Mu||n===Lu||n===Nu||n===Qu||n===ai||n===Eu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vu||n===Mu)return i===$t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Lu)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nu)return s.COMPRESSED_R11_EAC;if(n===Qu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ai)return s.COMPRESSED_RG11_EAC;if(n===Eu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Iu||n===Gu||n===Ju||n===Uu||n===Cu||n===Fu||n===Yu||n===Zu||n===Ku||n===_u||n===$u||n===tf||n===ef||n===nf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Iu)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gu)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ju)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fu)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yu)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zu)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ku)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_u)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$u)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tf)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ef)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nf)return i===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rf||n===af||n===sf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===rf)return i===$t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===af)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uf||n===ff||n===si||n===cf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===uf)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ff)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===si)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fa?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var $p=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t8=`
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

}`,bA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ns(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:$p,fragmentShader:t8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hA=class extends Cn{constructor(t,e){super();let n=this,a=null,s=1,i=null,u="local-floor",f=1,c=null,A=null,o=null,l=null,d=null,b=null,h=typeof XRWebGLBinding<"u",P=new bA,p={},x=e.getContextAttributes(),z=null,S=null,D=[],w=[],v=new Xt,B=null,W=null,X=new Xe;X.viewport=new Zt;let H=new Xe;H.viewport=new Zt;let k=[X,H],R=new Bu,V=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let vt=D[Y];return vt===void 0&&(vt=new Ma,D[Y]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Y){let vt=D[Y];return vt===void 0&&(vt=new Ma,D[Y]=vt),vt.getGripSpace()},this.getHand=function(Y){let vt=D[Y];return vt===void 0&&(vt=new Ma,D[Y]=vt),vt.getHandSpace()};function F(Y){let vt=w.indexOf(Y.inputSource);if(vt===-1)return;let wt=D[vt];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,c||i),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function E(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",E),a.removeEventListener("inputsourceschange",K);for(let Y=0;Y<D.length;Y++){let vt=w[Y];vt!==null&&(w[Y]=null,D[Y].disconnect(vt))}V=null,I=null,P.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(z),d=null,l=null,o=null,a=null,S=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(v.width,v.height,!1),W!==null){let Y=W.camera;Y.fov=W.fov,Y.zoom=W.zoom,Y.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){u=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||i},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return o===null&&h&&(o=new XRWebGLBinding(a,e)),o},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(z=t.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",E),a.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(v),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,gt=null,Pt=null;x.depth&&(Pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?tr:Un,gt=x.stencil?fa:Ln);let Lt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:s};o=this.getBinding(),l=o.createProjectionLayer(Lt),a.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),S=new Me(l.textureWidth,l.textureHeight,{format:Dn,type:sn,depthTexture:new Mn(l.textureWidth,l.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(a,e,wt),a.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Me(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(f),c=null,i=await a.requestReferenceSpace(u),Ct.setContext(a),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function K(Y){for(let vt=0;vt<Y.removed.length;vt++){let wt=Y.removed[vt],gt=w.indexOf(wt);gt>=0&&(w[gt]=null,D[gt].disconnect(wt))}for(let vt=0;vt<Y.added.length;vt++){let wt=Y.added[vt],gt=w.indexOf(wt);if(gt===-1){for(let Lt=0;Lt<D.length;Lt++)if(Lt>=w.length){w.push(wt),gt=Lt;break}else if(w[Lt]===null){w[Lt]=wt,gt=Lt;break}if(gt===-1)break}let Pt=D[gt];Pt&&Pt.connect(wt)}}function G(Y,vt){vt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(vt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let vt=Y.near,wt=Y.far;P.texture!==null&&(P.depthNear>0&&(vt=P.depthNear),P.depthFar>0&&(wt=P.depthFar)),R.near=H.near=X.near=vt,R.far=H.far=X.far=wt,(V!==R.near||I!==R.far)&&(a.updateRenderState({depthNear:R.near,depthFar:R.far}),V=R.near,I=R.far),R.layers.mask=Y.layers.mask|6,X.layers.mask=R.layers.mask&-5,H.layers.mask=R.layers.mask&-3;let gt=Y.parent,Pt=R.cameras;G(R,gt);for(let Lt=0;Lt<Pt.length;Lt++)G(Pt[Lt],gt);R.projectionMatrix.copy(X.projectionMatrix),R.projectionMatrixInverse.copy(X.projectionMatrixInverse),W===null&&Y.isPerspectiveCamera&&(W={camera:Y,fov:Y.fov,zoom:Y.zoom}),_(Y,R,gt)};function _(Y,vt,wt){wt===null?Y.matrix.copy(vt.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(vt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(vt.projectionMatrix),Y.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Yr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(l===null&&d===null))return f},this.setFoveation=function(Y){f=Y,l!==null&&(l.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(R)},this.getCameraTexture=function(Y){return p[Y]};let bt=null;function ht(Y,vt){if(A=vt.getViewerPose(c||i),b=vt,A!==null){let wt=A.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let gt=!1;wt.length!==R.cameras.length&&(R.cameras.length=0,gt=!0);for(let Wt=0;Wt<wt.length;Wt++){let te=wt[Wt],Ae=null;if(d!==null)Ae=d.getViewport(te);else{let ke=o.getViewSubImage(l,te);Ae=ke.viewport,Wt===0&&(t.setRenderTargetTextures(S,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(S))}let Ft=k[Wt];Ft===void 0&&(Ft=new Xe,Ft.layers.enable(Wt),Ft.viewport=new Zt,k[Wt]=Ft),Ft.matrix.fromArray(te.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(te.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Wt===0&&(R.matrix.copy(Ft.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),gt===!0&&R.cameras.push(Ft)}let Pt=a.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&h){o=n.getBinding();let Wt=o.getDepthInformation(wt[0]);Wt&&Wt.isValid&&Wt.texture&&P.init(Wt,a.renderState)}if(Pt&&Pt.includes("camera-access")&&h){t.state.unbindTexture(),o=n.getBinding();for(let Wt=0;Wt<wt.length;Wt++){let te=wt[Wt].camera;if(te){let Ae=p[te];Ae||(Ae=new Ns,p[te]=Ae);let Ft=o.getCameraImage(te);Ae.sourceTexture=Ft}}}}for(let wt=0;wt<D.length;wt++){let gt=w[wt],Pt=D[wt];gt!==null&&Pt!==void 0&&Pt.update(gt,vt,c||i)}bt&&bt(Y,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),b=null}let Ct=new m1;Ct.setAnimationLoop(ht),this.setAnimationLoop=function(Y){bt=Y},this.dispose=function(){}}},e8=new Ot,R1=new Vt;R1.set(-1,0,0,0,1,0,0,0,1);function n8(r,t){function e(P,p){P.matrixAutoUpdate===!0&&P.updateMatrix(),p.value.copy(P.matrix)}function n(P,p){p.color.getRGB(P.fogColor.value,aA(r)),p.isFog?(P.fogNear.value=p.near,P.fogFar.value=p.far):p.isFogExp2&&(P.fogDensity.value=p.density)}function a(P,p,x,z,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(P,p):p.isMeshLambertMaterial?(s(P,p),p.envMap&&(P.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(P,p),o(P,p)):p.isMeshPhongMaterial?(s(P,p),A(P,p),p.envMap&&(P.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(P,p),l(P,p),p.isMeshPhysicalMaterial&&d(P,p,S)):p.isMeshMatcapMaterial?(s(P,p),b(P,p)):p.isMeshDepthMaterial?s(P,p):p.isMeshDistanceMaterial?(s(P,p),h(P,p)):p.isMeshNormalMaterial?s(P,p):p.isLineBasicMaterial?(i(P,p),p.isLineDashedMaterial&&u(P,p)):p.isPointsMaterial?f(P,p,x,z):p.isSpriteMaterial?c(P,p):p.isShadowMaterial?(P.color.value.copy(p.color),P.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(P,p){P.opacity.value=p.opacity,p.color&&P.diffuse.value.copy(p.color),p.emissive&&P.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(P.map.value=p.map,e(p.map,P.mapTransform)),p.alphaMap&&(P.alphaMap.value=p.alphaMap,e(p.alphaMap,P.alphaMapTransform)),p.bumpMap&&(P.bumpMap.value=p.bumpMap,e(p.bumpMap,P.bumpMapTransform),P.bumpScale.value=p.bumpScale,p.side===Le&&(P.bumpScale.value*=-1)),p.normalMap&&(P.normalMap.value=p.normalMap,e(p.normalMap,P.normalMapTransform),P.normalScale.value.copy(p.normalScale),p.side===Le&&P.normalScale.value.negate()),p.displacementMap&&(P.displacementMap.value=p.displacementMap,e(p.displacementMap,P.displacementMapTransform),P.displacementScale.value=p.displacementScale,P.displacementBias.value=p.displacementBias),p.emissiveMap&&(P.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,P.emissiveMapTransform)),p.specularMap&&(P.specularMap.value=p.specularMap,e(p.specularMap,P.specularMapTransform)),p.alphaTest>0&&(P.alphaTest.value=p.alphaTest);let x=t.get(p),z=x.envMap,S=x.envMapRotation;z&&(P.envMap.value=z,P.envMapRotation.value.setFromMatrix4(e8.makeRotationFromEuler(S)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&P.envMapRotation.value.premultiply(R1),P.reflectivity.value=p.reflectivity,P.ior.value=p.ior,P.refractionRatio.value=p.refractionRatio),p.lightMap&&(P.lightMap.value=p.lightMap,P.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,P.lightMapTransform)),p.aoMap&&(P.aoMap.value=p.aoMap,P.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,P.aoMapTransform))}function i(P,p){P.diffuse.value.copy(p.color),P.opacity.value=p.opacity,p.map&&(P.map.value=p.map,e(p.map,P.mapTransform))}function u(P,p){P.dashSize.value=p.dashSize,P.totalSize.value=p.dashSize+p.gapSize,P.scale.value=p.scale}function f(P,p,x,z){P.diffuse.value.copy(p.color),P.opacity.value=p.opacity,P.size.value=p.size*x,P.scale.value=z*.5,p.map&&(P.map.value=p.map,e(p.map,P.uvTransform)),p.alphaMap&&(P.alphaMap.value=p.alphaMap,e(p.alphaMap,P.alphaMapTransform)),p.alphaTest>0&&(P.alphaTest.value=p.alphaTest)}function c(P,p){P.diffuse.value.copy(p.color),P.opacity.value=p.opacity,P.rotation.value=p.rotation,p.map&&(P.map.value=p.map,e(p.map,P.mapTransform)),p.alphaMap&&(P.alphaMap.value=p.alphaMap,e(p.alphaMap,P.alphaMapTransform)),p.alphaTest>0&&(P.alphaTest.value=p.alphaTest)}function A(P,p){P.specular.value.copy(p.specular),P.shininess.value=Math.max(p.shininess,1e-4)}function o(P,p){p.gradientMap&&(P.gradientMap.value=p.gradientMap)}function l(P,p){P.metalness.value=p.metalness,p.metalnessMap&&(P.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,P.metalnessMapTransform)),P.roughness.value=p.roughness,p.roughnessMap&&(P.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,P.roughnessMapTransform)),p.envMap&&(P.envMapIntensity.value=p.envMapIntensity)}function d(P,p,x){P.ior.value=p.ior,p.diffuseRoughness>0&&(P.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(P.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,P.diffuseRoughnessMapTransform))),p.sheen>0&&(P.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),P.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(P.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,P.sheenColorMapTransform)),p.sheenRoughnessMap&&(P.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,P.sheenRoughnessMapTransform))),p.clearcoat>0&&(P.clearcoat.value=p.clearcoat,P.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(P.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,P.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(P.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,P.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(P.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,P.clearcoatNormalMapTransform),P.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&P.clearcoatNormalScale.value.negate())),p.dispersion>0&&(P.dispersion.value=p.dispersion),p.retroreflectivity>0&&(P.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(P.iridescence.value=p.iridescence,P.iridescenceIOR.value=p.iridescenceIOR,P.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,P.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(P.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,P.iridescenceMapTransform)),p.iridescenceThicknessMap&&(P.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,P.iridescenceThicknessMapTransform))),p.transmission>0&&(P.transmission.value=p.transmission,P.transmissionSamplerMap.value=x.texture,P.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(P.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,P.transmissionMapTransform)),P.thickness.value=p.thickness,p.thicknessMap&&(P.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,P.thicknessMapTransform)),P.attenuationDistance.value=p.attenuationDistance,P.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(P.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(P.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,P.anisotropyMapTransform))),P.specularIntensity.value=p.specularIntensity,P.specularColor.value.copy(p.specularColor),p.specularColorMap&&(P.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,P.specularColorMapTransform)),p.specularIntensityMap&&(P.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,P.specularIntensityMapTransform))}function b(P,p){p.matcap&&(P.matcap.value=p.matcap)}function h(P,p){let x=t.get(p).light;P.referencePosition.value.setFromMatrixPosition(x.matrixWorld),P.nearDistance.value=x.shadow.camera.near,P.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function r8(r,t,e,n){let a={},s={};function i(x,z){let S=z.program;n.uniformBlockBinding(x,S,a[x.id])}function u(x,z){let S=a[x.id];S===void 0&&(b(x),S=f(x),a[x.id]=S,x.addEventListener("dispose",P));let D=z.program;n.updateUBOMapping(x,D);let w=t.render.frame;s[x.id]!==w&&(c(x),s[x.id]=w)}function f(x){let z=r.createBuffer(),S=x.__size,D=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,z),r.bufferData(r.UNIFORM_BUFFER,S,D),r.bindBuffer(r.UNIFORM_BUFFER,null),z}function c(x){let z=a[x.id],S=x.uniforms,D=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,z);for(let w=0,v=S.length;w<v;w++){let B=S[w];if(Array.isArray(B))for(let W=0,X=B.length;W<X;W++)A(B[W],w,W,D);else A(B,w,0,D)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function A(x,z,S,D){if(l(x,z,S,D)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let B=0;for(let W=0;W<v.length;W++){let X=v[W],H=h(X,!0);o(X,x.__data,B),B+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else o(v,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,x.__data)}}function o(x,z,S){typeof x=="number"||typeof x=="boolean"?z[S]=x:x.isMatrix3?(z[S]=x.elements[0],z[S+1]=x.elements[1],z[S+2]=x.elements[2],z[S+3]=0,z[S+4]=x.elements[3],z[S+5]=x.elements[4],z[S+6]=x.elements[5],z[S+7]=0,z[S+8]=x.elements[6],z[S+9]=x.elements[7],z[S+10]=x.elements[8],z[S+11]=0):ArrayBuffer.isView(x)?z.set(x.subarray(0,z.length-S),S):x.toArray(z,S)}function l(x,z,S,D){let w=x.value,v=z+"_"+S;if(Array.isArray(w)){D[v]===void 0&&(D[v]=[]);let B=D[v],W=!1;for(let X=0;X<w.length;X++)d(w[X],B,X)===!0&&(W=!0);return W}return d(w,D,v)}function d(x,z,S){if(z[S]===void 0)return typeof x=="number"||typeof x=="boolean"?z[S]=x:ArrayBuffer.isView(x)?z[S]=x.slice():z[S]=x.clone(),!0;{let D=z[S];if(typeof x=="number"||typeof x=="boolean"){if(D!==x)return z[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(D.equals(x)===!1)return D.copy(x),!0}}return!1}function b(x){let z=x.uniforms,S=0,D=16;for(let v=0,B=z.length;v<B;v++){let W=Array.isArray(z[v])?z[v]:[z[v]];for(let X=0,H=W.length;X<H;X++){let k=W[X],R=Array.isArray(k.value)?k.value:[k.value],V=Array.isArray(z[v])||Array.isArray(k.value),I=S;for(let E=0,K=R.length;E<K;E++){let G=R[E],_=h(G,V),bt=S%D,ht=bt%_.boundary,Ct=bt+ht;S+=ht,Ct!==0&&D-Ct<_.storage&&(S+=D-Ct),E===0&&(I=S),S+=_.storage}let F=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new F((S-I)/Float32Array.BYTES_PER_ELEMENT),k.__offset=I}}let w=S%D;return w>0&&(S+=D-w),x.__size=S,x.__cache={},this}function h(x,z){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",x),z===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function P(x){let z=x.target;z.removeEventListener("dispose",P),r.deleteBuffer(a[z.id]),delete a[z.id],delete s[z.id]}function p(){for(let x in a)r.deleteBuffer(a[x]);a={},s={}}return{bind:i,update:u,dispose:p}}var a8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nr=null;function s8(){return nr===null&&(nr=new Ga(a8,16,16,Or,tn),nr.name="DFG_LUT",nr.minFilter=ge,nr.magFilter=ge,nr.wrapS=mn,nr.wrapT=mn,nr.generateMipmaps=!1,nr.needsUpdate=!0),nr}var xf=class{constructor(t={}){let{canvas:e=Yl(),context:n=null,depth:a=!0,stencil:s=!1,alpha:i=!1,antialias:u=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:o=!1,reversedDepthBuffer:l=!1,outputBufferType:d=sn}=t;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=i;let h=d,P=new Set([Ru,ju,Wu]),p=new Set([sn,Ln,$a,fa,Tu,Xu]),x=new Uint32Array(4),z=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,w=null,v=[],B=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,H=!1,k=null,R=null,V=null,I=null;this._outputColorSpace=he;let F=0,E=0,K=null,G=-1,_=null,bt=new Zt,ht=new Zt,Ct=null,Y=new Dt(0),vt=0,wt=e.width,gt=e.height,Pt=1,Lt=null,me=null,Wt=new Zt(0,0,wt,gt),te=new Zt(0,0,wt,gt),Ae=!1,Ft=new Wr,ke=new fu,pe=!1,bn=!1,oe=new Ot,Wn=new q,Ve=new Zt,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function xn(){return K===null?Pt:1}let O=n;function wn(m,j){return e.getContext(m,j)}let le,de,it,De,jt,Mt,T,y,M,tt,Z,at,ut,U,C,st,xt,g,J,et,rt,At,ot;try{let m={alpha:!0,depth:a,stencil:s,antialias:u,premultipliedAlpha:f,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:o};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",lt,!1),O===null){let j="webgl2";if(O=wn(j,m),O===null)throw wn(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(m){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),qt("WebGLRenderer: "+m.message),m}function Rt(){le=new pP(O),le.init(),rt=new _p(O,le),de=new sP(O,le,t,rt),it=new Zp(O,le),de.reversedDepthBuffer&&l&&it.buffers.depth.setReversed(!0),R=O.createFramebuffer(),V=O.createFramebuffer(),I=O.createFramebuffer(),De=new xP(O),jt=new kp,Mt=new Kp(O,le,it,jt,de,rt,De),T=new PP(X),y=new hv(O),At=new rP(O,y),M=new bP(O,y,De,At),tt=new yP(O,M,y,At,De),g=new wP(O,de,Mt),C=new iP(jt),Z=new Hp(X,T,le,de,At,C),at=new n8(X,jt),ut=new Mp,U=new Gp(le),xt=new nP(X,T,it,tt,b,f),st=new Yp(X,tt,de),ot=new r8(O,De,de,it),J=new aP(O,le,De),et=new hP(O,le,De),De.programs=Z.programs,X.capabilities=de,X.extensions=le,X.properties=jt,X.renderLists=ut,X.shadowMap=st,X.state=it,X.info=De}h!==sn&&(W=new BP(h,e.width,e.height,u,a,s));let nt=new hA(X,O);this.xr=nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let m=le.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=le.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return Pt},this.setPixelRatio=function(m){m===void 0||m===Pt||(Pt=m,this.setSize(wt,gt,!1))},this.getSize=function(m){return m.set(wt,gt)},this.setSize=function(m,j,Q=!0){if(nt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=m,gt=j,e.width=Math.floor(m*Pt),e.height=Math.floor(j*Pt),Q===!0&&(e.style.width=m+"px",e.style.height=j+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,m,j)},this.getDrawingBufferSize=function(m){return m.set(wt*Pt,gt*Pt).floor()},this.setDrawingBufferSize=function(m,j,Q){wt=m,gt=j,Pt=Q,e.width=Math.floor(m*Q),e.height=Math.floor(j*Q),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,m,j)},this.setEffects=function(m){if(h===sn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let j=0;j<m.length;j++)if(m[j].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(bt)},this.getViewport=function(m){return m.copy(Wt)},this.setViewport=function(m,j,Q,L){m.isVector4?Wt.set(m.x,m.y,m.z,m.w):Wt.set(m,j,Q,L),it.viewport(bt.copy(Wt).multiplyScalar(xn()).round())},this.getScissor=function(m){return m.copy(te)},this.setScissor=function(m,j,Q,L){m.isVector4?te.set(m.x,m.y,m.z,m.w):te.set(m,j,Q,L),it.scissor(ht.copy(te).multiplyScalar(xn()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(m){it.setScissorTest(Ae=m)},this.setOpaqueSort=function(m){Lt=m},this.setTransparentSort=function(m){me=m},this.getClearColor=function(m){return m.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(m=!0,j=!0,Q=!0){let L=0;if(m){let N=!1;if(K!==null){let ft=K.texture.format;N=P.has(ft)}if(N){let ft=K.texture.type,yt=p.has(ft),ct=xt.getClearColor(),pt=xt.getClearAlpha(),Tt=ct.r,Ht=ct.g,Yt=ct.b;yt?(x[0]=Tt,x[1]=Ht,x[2]=Yt,x[3]=pt,O.clearBufferuiv(O.COLOR,0,x)):(z[0]=Tt,z[1]=Ht,z[2]=Yt,z[3]=pt,O.clearBufferiv(O.COLOR,0,z))}else L|=O.COLOR_BUFFER_BIT}j&&(L|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(L|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&O.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),k=m},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),W!==null&&W.dispose(),xt.dispose(),ut.dispose(),U.dispose(),Mt.dispose(),jt.dispose(),T.dispose(),tt.dispose(),M.dispose(),At.dispose(),ot.dispose(),Z.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",po),nt.removeEventListener("sessionend",bo),Lr.stop()};function Nt(m){m.preventDefault(),Xs("WebGLRenderer: Context Lost."),H=!0}function St(){Xs("WebGLRenderer: Context Restored."),H=!1;let m=De.autoReset,j=st.enabled,Q=st.autoUpdate,L=st.needsUpdate,N=st.type;Rt(),De.autoReset=m,st.enabled=j,st.autoUpdate=Q,st.needsUpdate=L,st.type=N}function lt(m){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function Qt(m){let j=m.target;j.removeEventListener("dispose",Qt),Be(j)}function Be(m){jn(m),jt.remove(m)}function jn(m){let j=jt.get(m).programs;j!==void 0&&(j.forEach(function(Q){Z.releaseProgram(Q)}),(m.isShaderMaterial||m.isNodeMaterial)&&Z.releaseShaderCache(m))}this.renderBufferDirect=function(m,j,Q,L,N,ft){j===null&&(j=An);let yt=N.isMesh&&N.matrixWorld.determinantAffine()<0,ct=od(m,j,Q,L,N);it.setMaterial(L,yt);let pt=Q.index,Tt=1;if(L.wireframe===!0){if(pt=M.getWireframeAttribute(Q),pt===void 0)return;Tt=2}let Ht=Q.drawRange,Yt=Q.attributes.position,Bt=Ht.start*Tt,Ut=(Ht.start+Ht.count)*Tt;ft!==null&&(Bt=Math.max(Bt,ft.start*Tt),Ut=Math.min(Ut,(ft.start+ft.count)*Tt)),pt!==null?(Bt=Math.max(Bt,0),Ut=Math.min(Ut,pt.count)):Yt!=null&&(Bt=Math.max(Bt,0),Ut=Math.min(Ut,Yt.count));let be=Ut-Bt;if(be<0||be===1/0)return;At.setup(N,L,ct,Q,pt);let re,ee=J;if(pt!==null&&(re=y.get(pt),ee=et,ee.setIndex(re)),N.isMesh)L.wireframe===!0?(it.setLineWidth(L.wireframeLinewidth*xn()),ee.setMode(O.LINES)):ee.setMode(O.TRIANGLES);else if(N.isLine){let Qe=L.linewidth;Qe===void 0&&(Qe=1),it.setLineWidth(Qe*xn()),N.isLineSegments?ee.setMode(O.LINES):N.isLineLoop?ee.setMode(O.LINE_LOOP):ee.setMode(O.LINE_STRIP)}else N.isPoints?ee.setMode(O.POINTS):N.isSprite&&ee.setMode(O.TRIANGLES);if(N.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ee.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Qe=N._multiDrawStarts,mt=N._multiDrawCounts,Ce=N._multiDrawCount,_t=pt?y.get(pt).bytesPerElement:1,Nr=jt.get(L).currentProgram.getUniforms();for(let Ee=0;Ee<Ce;Ee++)Nr.setValue(O,"_gl_DrawID",Ee),ee.render(Qe[Ee]/_t,mt[Ee])}else if(N.isInstancedMesh)ee.renderInstances(Bt,be,N.count);else if(Q.isInstancedBufferGeometry){let Qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,mt=Math.min(Q.instanceCount,Qe);ee.renderInstances(Bt,be,mt)}else ee.render(Bt,be)};function Po(m,j,Q,L){k!==null&&m.isNodeMaterial&&k.setObject(L,m),pe===!0&&C.setState(m,Q,!1),m.transparent===!0&&m.side===je&&m.forceSinglePass===!1?(m.side=Le,m.needsUpdate=!0,vs(m,j,L),m.side=Kn,m.needsUpdate=!0,vs(m,j,L),m.side=je):vs(m,j,L)}this.compile=function(m,j,Q=null){Q===null&&(Q=m),k!==null&&k.renderStart(m,j,Q),w=U.get(Q),w.init(j),B.push(w),Q.traverseVisible(function(N){N.isLight&&N.layers.test(j.layers)&&(w.pushLight(N),N.castShadow&&w.pushShadow(N))}),m!==Q&&m.traverseVisible(function(N){N.isLight&&N.layers.test(j.layers)&&(w.pushLight(N),N.castShadow&&w.pushShadow(N))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),bn=this.localClippingEnabled,pe=C.init(this.clippingPlanes,bn),pe===!0&&C.setGlobalState(this.clippingPlanes,j),k!==null&&st.render(w.state.shadowsArray,Q,j);let L=new Set;return m.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ft=N.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){let ct=ft[yt];Po(ct,Q,j,N),L.add(ct)}else Po(ft,Q,j,N),L.add(ft)}),w=B.pop(),k!==null&&k.renderEnd(),L},this.compileAsync=function(m,j,Q=null){let L=this.compile(m,j,Q);return new Promise(N=>{function ft(){if(L.forEach(function(yt){let pt=jt.get(yt).currentProgram;(pt===void 0||pt.isReady())&&L.delete(yt)}),L.size===0){N(m);return}setTimeout(ft,10)}le.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Mf=null;function cd(m){Mf&&Mf(m)}function po(){Lr.stop()}function bo(){Lr.start()}let Lr=new m1;Lr.setAnimationLoop(cd),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(m){Mf=m,nt.setAnimationLoop(m),m===null?Lr.stop():Lr.start()},nt.addEventListener("sessionstart",po),nt.addEventListener("sessionend",bo),this.render=function(m,j){if(j!==void 0&&j.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;k!==null&&k.renderStart(m,j);let Q=nt.enabled===!0&&nt.isPresenting===!0,L=W!==null&&(K===null||Q)&&W.begin(X,K);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(j),j=nt.getCamera()),m.isScene===!0&&m.onBeforeRender(X,m,j,K),w=U.get(m,B.length),w.init(j),w.state.textureUnits=Mt.getTextureUnits(),B.push(w),oe.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?ke.setFromArrayCamera(j):Ft.setFromProjectionMatrix(oe,Bn,j.reversedDepth),bn=this.localClippingEnabled,pe=C.init(this.clippingPlanes,bn),D=ut.get(m,v.length),D.init(),v.push(D),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let yt=X.xr.getDepthSensingMesh();yt!==null&&Lf(yt,j,-1/0,X.sortObjects)}Lf(m,j,0,X.sortObjects),D.finish(),k!==null&&k.updateLights(w.state.lightsArray),X.sortObjects===!0&&D.sort(Lt,me),hn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,hn&&xt.addToRenderList(D,m),this.info.autoReset===!0&&this.info.reset(),pe===!0&&C.beginShadows();let N=w.state.shadowsArray;if(st.render(N,m,j),pe===!0&&C.endShadows(),(L&&W.hasRenderPass())===!1){let yt=D.opaque,ct=D.transmissive;if(w.setupLights(),j.isArrayCamera){let pt=j.cameras;if(ct.length>0)for(let Tt=0,Ht=pt.length;Tt<Ht;Tt++){let Yt=pt[Tt];xo(yt,ct,m,Yt)}hn&&xt.render(m);for(let Tt=0,Ht=pt.length;Tt<Ht;Tt++){let Yt=pt[Tt];ho(D,m,Yt,Yt.viewport)}}else ct.length>0&&xo(yt,ct,m,j),hn&&xt.render(m),ho(D,m,j)}K!==null&&E===0&&(Mt.updateMultisampleRenderTarget(K),Mt.updateRenderTargetMipmap(K)),L&&W.end(X),m.isScene===!0&&m.onAfterRender(X,m,j),At.resetDefaultState(),G=-1,_=null,B.pop(),B.length>0?(w=B[B.length-1],Mt.setTextureUnits(w.state.textureUnits),pe===!0&&C.setGlobalState(X.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?D=v[v.length-1]:D=null,k!==null&&k.renderEnd()};function Lf(m,j,Q,L){if(m.visible===!1)return;if(m.layers.test(j.layers)){if(m.isGroup)Q=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(j);else if(m.isLight)w.pushLight(m),m.castShadow&&w.pushShadow(m);else if(m.isSprite){let yt=j.isArrayCamera?ke:Ft;if(!m.frustumCulled||m.intersectsFrustum(yt)){L&&Ve.setFromMatrixPosition(m.matrixWorld).applyMatrix4(oe);let ct=tt.update(m),pt=m.material;pt.visible&&D.push(m,ct,pt,Q,Ve.z,null,j)}}else if(m.isMesh||m.isLine||m.isPoints){let yt=j.isArrayCamera?ke:Ft;if(!m.frustumCulled||m.intersectsFrustum(yt)){let ct=tt.update(m),pt=m.material;if(L&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),Ve.copy(m.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ve.copy(ct.boundingSphere.center)),Ve.applyMatrix4(m.matrixWorld).applyMatrix4(oe)),Array.isArray(pt)){let Tt=ct.groups;for(let Ht=0,Yt=Tt.length;Ht<Yt;Ht++){let Bt=Tt[Ht],Ut=pt[Bt.materialIndex];Ut&&Ut.visible&&D.push(m,ct,Ut,Q,Ve.z,Bt,j)}}else pt.visible&&D.push(m,ct,pt,Q,Ve.z,null,j)}}}let ft=m.children;for(let yt=0,ct=ft.length;yt<ct;yt++)Lf(ft[yt],j,Q,L)}function ho(m,j,Q,L){let{opaque:N,transmissive:ft,transparent:yt}=m;w.setupLightsView(Q),pe===!0&&C.setGlobalState(X.clippingPlanes,Q),L&&it.viewport(bt.copy(L)),N.length>0&&hi(N,j,Q),ft.length>0&&hi(ft,j,Q),yt.length>0&&hi(yt,j,Q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function xo(m,j,Q,L){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[L.id]===void 0){let Bt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[L.id]=new Me(1,1,{generateMipmaps:!0,type:Bt?tn:sn,minFilter:$n,samples:Math.max(4,de.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let ft=w.state.transmissionRenderTarget[L.id],yt=L.viewport||bt;ft.setSize(yt.z*X.transmissionResolutionScale,yt.w*X.transmissionResolutionScale);let ct=X.getRenderTarget(),pt=X.getActiveCubeFace(),Tt=X.getActiveMipmapLevel();X.setRenderTarget(ft),X.getClearColor(Y),vt=X.getClearAlpha(),vt<1&&X.setClearColor(16777215,.5),X.clear(),hn&&xt.render(Q);let Ht=X.toneMapping;X.toneMapping=_n;let Yt=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),w.setupLightsView(L),pe===!0&&C.setGlobalState(X.clippingPlanes,L),hi(m,Q,L),Mt.updateMultisampleRenderTarget(ft),Mt.updateRenderTargetMipmap(ft),le.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Ut=0,be=j.length;Ut<be;Ut++){let re=j[Ut],{object:ee,geometry:Qe,material:mt,group:Ce}=re;if(mt.side===je&&ee.layers.test(L.layers)){let _t=mt.side;mt.side=Le,mt.needsUpdate=!0,wo(ee,Q,L,Qe,mt,Ce),mt.side=_t,mt.needsUpdate=!0,Bt=!0}}Bt===!0&&(Mt.updateMultisampleRenderTarget(ft),Mt.updateRenderTargetMipmap(ft))}X.setRenderTarget(ct,pt,Tt),X.setClearColor(Y,vt),Yt!==void 0&&(L.viewport=Yt),X.toneMapping=Ht}function hi(m,j,Q){let L=j.isScene===!0?j.overrideMaterial:null;for(let N=0,ft=m.length;N<ft;N++){let yt=m[N],{object:ct,geometry:pt,group:Tt}=yt,Ht=yt.material;Ht.allowOverride===!0&&L!==null&&(Ht=L),ct.layers.test(Q.layers)&&wo(ct,j,Q,pt,Ht,Tt)}}function wo(m,j,Q,L,N,ft){k!==null&&N.isNodeMaterial&&k.setObject(m,N),m.onBeforeRender(X,j,Q,L,N,ft),m.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),N.onBeforeRender(X,j,Q,L,m,ft),N.transparent===!0&&N.side===je&&N.forceSinglePass===!1?(N.side=Le,N.needsUpdate=!0,X.renderBufferDirect(Q,j,L,N,m,ft),N.side=Kn,N.needsUpdate=!0,X.renderBufferDirect(Q,j,L,N,m,ft),N.side=je):X.renderBufferDirect(Q,j,L,N,m,ft),m.onAfterRender(X,j,Q,L,N,ft)}function yo(m){let j=0;for(let Q of m)Q.texture!==null&&j++;return j}function vs(m,j,Q){j.isScene!==!0&&(j=An);let L=jt.get(m),N=w.state.lights,ft=w.state.shadowsArray,yt=N.state.version,ct=Z.getParameters(m,N.state,ft,j,Q,w.state.lightProbeGridArray),pt=Z.getProgramCacheKey(ct),Tt=L.programs;L.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?j.environment:null,L.fog=j.fog;let Ht=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;L.envMap=T.get(m.envMap||L.environment,Ht),L.envMapRotation=L.environment!==null&&m.envMap===null?j.environmentRotation:m.envMapRotation,Tt===void 0&&(m.addEventListener("dispose",Qt),Tt=new Map,L.programs=Tt,L.programVariants=new Map);let Yt=Tt.get(pt);if(Yt!==void 0){if(L.currentProgram===Yt&&L.lightsStateVersion===yt)return Bo(m,ct),Yt}else ct.uniforms=Z.getUniforms(m),k!==null&&m.isNodeMaterial&&k.build(m,Q,ct),m.onBeforeCompile(ct,X),Yt=Z.acquireProgram(ct,pt),Tt.set(pt,Yt),L.uniforms=ct.uniforms;let Bt=L.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(Bt.clippingPlanes=C.uniform),Bo(m,ct),L.needsLights=dd(m),L.lightsStateVersion=yt,L.needsLights&&(Bt.ambientLightColor.value=N.state.ambient,Bt.sunLights.value=N.state.sun,Bt.sunLightShadows.value=N.state.sunShadow,Bt.directionalLights.value=N.state.directional,Bt.directionalLightShadows.value=N.state.directionalShadow,Bt.spotLights.value=N.state.spot,Bt.spotLightShadows.value=N.state.spotShadow,Bt.rectAreaLights.value=N.state.rectArea,Bt.ltc_1.value=N.state.rectAreaLTC1,Bt.ltc_2.value=N.state.rectAreaLTC2,Bt.pointLights.value=N.state.point,Bt.pointLightShadows.value=N.state.pointShadow,Bt.hemisphereLights.value=N.state.hemi,Bt.sunShadowMatrix.value=N.state.sunShadowMatrix,Bt.sunShadowCascade.value=N.state.sunShadowCascade,Bt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Bt.spotLightMatrix.value=N.state.spotLightMatrix,Bt.spotLightMap.value=N.state.spotLightMap,Bt.pointShadowMatrix.value=N.state.pointShadowMatrix),L.numLightProbeGrids=yo(w.state.lightProbeGridArray),L.currentProgram=Yt,L.uniformsList=null,Yt}function Ad(m,j,Q,L,N){let ft=jt.get(m),yt=ft.currentProgram.id+","+L+","+N,ct=ft.programVariants.get(yt);return ct===void 0?(ct=vs(m,j,Q),ft.programVariants.set(yt,ct)):(ft.currentProgram=ct,ft.uniformsList=null,ft.outputColorSpace=L,ft.toneMapping=N),ct}function mo(m){if(m.uniformsList===null){let j=m.currentProgram.getUniforms();m.uniformsList=es.seqWithValue(j.seq,m.uniforms)}return m.uniformsList}function Bo(m,j){let Q=jt.get(m);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.batchingColor=j.batchingColor,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.instancingMorph=j.instancingMorph,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}function od(m,j,Q,L,N){j.isScene!==!0&&(j=An),Mt.resetTextureUnits();let ft=j.fog,yt=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?j.environment:null,ct=K===null?X.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Gt.workingColorSpace,pt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Tt=T.get(L.envMap||yt,pt),Ht=L.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Yt=!!Q.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Bt=!!Q.morphAttributes.position,Ut=!!Q.morphAttributes.normal,be=!!Q.morphAttributes.color,re=_n;L.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(re=X.toneMapping);let ee=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Qe=ee!==void 0?ee.length:0,mt=jt.get(L),Ce=w.state.lights;if(pe===!0&&(bn===!0||m!==_)){let fe=m===_&&L.id===G;C.setState(L,m,fe)}let _t=!1,Nr=!1;L.version===mt.__version?mt.needsLights&&mt.lightsStateVersion!==Ce.state.version||N.isBatchedMesh&&mt.batching===!1||!N.isBatchedMesh&&mt.batching===!0||N.isBatchedMesh&&mt.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&mt.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&mt.instancing===!1||!N.isInstancedMesh&&mt.instancing===!0||N.isSkinnedMesh&&mt.skinning===!1||!N.isSkinnedMesh&&mt.skinning===!0||N.isInstancedMesh&&mt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&mt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&mt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&mt.instancingMorph===!1&&N.morphTexture!==null||mt.envMap!==Tt||L.fog===!0&&mt.fog!==ft||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==C.numPlanes||mt.numIntersection!==C.numIntersection)||mt.vertexAlphas!==Ht||mt.vertexTangents!==Yt||mt.morphTargets!==Bt||mt.morphNormals!==Ut||mt.morphColors!==be||mt.morphTargetsCount!==Qe||mt.numLightProbeGrids!==yo(w.state.lightProbeGridArray)?_t=!0:(mt.outputColorSpace!==ct||mt.toneMapping!==re)&&(Nr=!0):(_t=!0,mt.__version=L.version);let Ee=mt.currentProgram;(_t===!0||Nr===!0)&&(Ee=Nr===!0?Ad(L,j,N,ct,re):vs(L,j,N),k&&L.isNodeMaterial&&k.onUpdateProgram(L,Ee,mt));let xi=!1,Sr=!1,Qr=!1,Kt=Ee.getUniforms(),Oe=mt.uniforms;if(it.useProgram(Ee.program)&&(xi=!0,Sr=!0,Qr=!0),L.id!==G&&(G=L.id,Sr=!0),xi||_!==m){it.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),Kt.setValue(O,"projectionMatrix",m.projectionMatrix),Kt.setValue(O,"viewMatrix",m.matrixWorldInverse);let Te=Kt.map.cameraPosition;Te!==void 0&&Te.setValue(O,Wn.setFromMatrixPosition(m.matrixWorld)),de.logarithmicDepthBuffer&&Kt.setValue(O,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&Kt.setValue(O,"isOrthographic",m.isOrthographicCamera===!0),_!==m&&(_=m,Sr=!0,Qr=!0)}if(mt.needsLights&&(Ce.state.sunShadowMap.length>0&&Kt.setValue(O,"sunShadowMap",Ce.state.sunShadowMap,Mt),Ce.state.directionalShadowMap.length>0&&Kt.setValue(O,"directionalShadowMap",Ce.state.directionalShadowMap,Mt),Ce.state.spotShadowMap.length>0&&Kt.setValue(O,"spotShadowMap",Ce.state.spotShadowMap,Mt),Ce.state.pointShadowMap.length>0&&Kt.setValue(O,"pointShadowMap",Ce.state.pointShadowMap,Mt)),N.isSkinnedMesh){Kt.setOptional(O,N,"bindMatrix"),Kt.setOptional(O,N,"bindMatrixInverse");let fe=N.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),Kt.setValue(O,"boneTexture",fe.boneTexture,Mt))}N.isBatchedMesh&&(Kt.setOptional(O,N,"batchingTexture"),Kt.setValue(O,"batchingTexture",N._matricesTexture,Mt),Kt.setOptional(O,N,"batchingIdTexture"),Kt.setValue(O,"batchingIdTexture",N._indirectTexture,Mt),Kt.setOptional(O,N,"batchingColorTexture"),N._colorsTexture!==null&&Kt.setValue(O,"batchingColorTexture",N._colorsTexture,Mt));let Rn=Q.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&g.update(N,Q,Ee),(Sr||mt.receiveShadow!==N.receiveShadow)&&(mt.receiveShadow=N.receiveShadow,Kt.setValue(O,"receiveShadow",N.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&j.environment!==null&&(Oe.envMapIntensity.value=j.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=s8()),Sr){if(Kt.setValue(O,"toneMappingExposure",X.toneMappingExposure),mt.needsLights&&ld(Oe,Qr),ft&&L.fog===!0&&at.refreshFogUniforms(Oe,ft),at.refreshMaterialUniforms(Oe,L,Pt,gt,w.state.transmissionRenderTarget[m.id]),mt.needsLights&&mt.numLightProbeGrids>0){let fe=S,Te=0;for(let Qn of w.state.lightProbeGridArray)Qn.texture!==null&&(fe.textures[Te]=Qn.texture,fe.min[Te]=Qn.boundingBox.min,fe.max[Te]=Qn.boundingBox.max,fe.resolution[Te]=Qn.resolution,fe.intensity[Te]=Qn.intensity,Te++);for(let Qn in fe)fe[Qn].length=Te;Oe.probesSH.value=fe.textures,Oe.probesMin.value=fe.min,Oe.probesMax.value=fe.max,Oe.probesResolution.value=fe.resolution,Oe.probesIntensity.value=fe.intensity}es.upload(O,mo(mt),Oe,Mt)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(es.upload(O,mo(mt),Oe,Mt),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&Kt.setValue(O,"center",N.center),Kt.setValue(O,"modelViewMatrix",N.modelViewMatrix),Kt.setValue(O,"normalMatrix",N.normalMatrix),Kt.setValue(O,"modelMatrix",N.matrixWorld),L.uniformsGroups!==void 0){let fe=L.uniformsGroups;for(let Te=0,Qn=fe.length;Te<Qn;Te++){let zo=fe[Te];ot.update(zo,Ee),ot.bind(zo,Ee)}}return Ee}function ld(m,j){m.ambientLightColor.needsUpdate=j,m.sunLights.needsUpdate=j,m.sunLightShadows.needsUpdate=j,m.directionalLights.needsUpdate=j,m.directionalLightShadows.needsUpdate=j,m.pointLights.needsUpdate=j,m.pointLightShadows.needsUpdate=j,m.spotLights.needsUpdate=j,m.spotLightShadows.needsUpdate=j,m.rectAreaLights.needsUpdate=j,m.hemisphereLights.needsUpdate=j}function dd(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(m,j,Q){let L=jt.get(m);L.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),jt.get(m.texture).__webglTexture=j,jt.get(m.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:Q,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,j){let Q=jt.get(m);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(m,j=0,Q=0){K=m,F=j,E=Q;let L=null,N=!1,ft=!1;if(m){let ct=jt.get(m);if(ct.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(O.FRAMEBUFFER,ct.__webglFramebuffer),bt.copy(m.viewport),ht.copy(m.scissor),Ct=m.scissorTest,it.viewport(bt),it.scissor(ht),it.setScissorTest(Ct),G=-1;return}else if(ct.__webglFramebuffer===void 0)Mt.setupRenderTarget(m);else if(ct.__hasExternalTextures)Mt.rebindTextures(m,jt.get(m.texture).__webglTexture,jt.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let Ht=m.depthTexture;if(ct.__boundDepthTexture!==Ht){if(Ht!==null&&jt.has(Ht)&&(m.width!==Ht.image.width||m.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(m)}}let pt=m.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(ft=!0);let Tt=jt.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(Tt[j])?L=Tt[j][Q]:L=Tt[j],N=!0):m.samples>0&&Mt.useMultisampledRTT(m)===!1?L=jt.get(m).__webglMultisampledFramebuffer:Array.isArray(Tt)?L=Tt[Q]:L=Tt,bt.copy(m.viewport),ht.copy(m.scissor),Ct=m.scissorTest}else bt.copy(Wt).multiplyScalar(Pt).round(),ht.copy(te).multiplyScalar(Pt).round(),Ct=Ae;if(Q!==0&&(L=R),it.bindFramebuffer(O.FRAMEBUFFER,L)&&it.drawBuffers(m,L),it.viewport(bt),it.scissor(ht),it.setScissorTest(Ct),N){let ct=jt.get(m.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct.__webglTexture,Q)}else if(ft){let ct=j;for(let pt=0;pt<m.textures.length;pt++){let Tt=jt.get(m.textures[pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+pt,Tt.__webglTexture,Q,ct)}}else if(m!==null&&Q!==0){let ct=jt.get(m.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,Q)}G=-1};function So(m){let j=jt.get(m);return(j.__readFormat!==m.format||j.__readType!==m.type)&&(j.__readFormat=m.format,j.__readType=m.type,j.__formatReadable=de.textureFormatReadable(m.format),j.__typeReadable=de.textureTypeReadable(m.type)),j}this.readRenderTargetPixels=function(m,j,Q,L,N,ft,yt,ct=0){if(!(m&&m.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=jt.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&yt!==void 0&&(pt=pt[yt]),Array.isArray(pt)&&(pt=pt[0]),pt){let Tt=it.getBoundFramebuffer(O.READ_FRAMEBUFFER);it.bindFramebuffer(O.READ_FRAMEBUFFER,pt);try{let Ht=m.textures[ct],Yt=Ht.format,Bt=Ht.type;m.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ct);let Ut=So(Ht);if(Ut.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=m.width-L&&Q>=0&&Q<=m.height-N&&O.readPixels(j,Q,L,N,rt.convert(Yt),rt.convert(Bt),ft)}finally{it.bindFramebuffer(O.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(m,j,Q,L,N,ft,yt,ct=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=jt.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&yt!==void 0&&(pt=pt[yt]),Array.isArray(pt)&&(pt=pt[0]),pt)if(j>=0&&j<=m.width-L&&Q>=0&&Q<=m.height-N){let Tt=it.getBoundFramebuffer(O.READ_FRAMEBUFFER);it.bindFramebuffer(O.READ_FRAMEBUFFER,pt);let Ht=m.textures[ct],Yt=Ht.format,Bt=Ht.type;m.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ct);let Ut=So(Ht);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,be),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(j,Q,L,N,rt.convert(Yt),rt.convert(Bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(O.READ_FRAMEBUFFER,Tt);let re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kl(O,re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(be),O.deleteSync(re),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,j=null,Q=0){let L=Math.pow(2,-Q),N=Math.floor(m.image.width*L),ft=Math.floor(m.image.height*L),yt=j!==null?j.x:0,ct=j!==null?j.y:0;Mt.setTexture2D(m,0),it.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,yt,ct,N,ft),it.unbindTexture()},this.copyTextureToTexture=function(m,j,Q=null,L=null,N=0,ft=0){let yt,ct,pt,Tt,Ht,Yt,Bt,Ut,be,re=m.isCompressedTexture?m.mipmaps[ft]:m.image;if(Q!==null)yt=Q.max.x-Q.min.x,ct=Q.max.y-Q.min.y,pt=Q.isBox3?Q.max.z-Q.min.z:1,Tt=Q.min.x,Ht=Q.min.y,Yt=Q.isBox3?Q.min.z:0;else{let Kt=Math.pow(2,-N);yt=Math.floor(m.width*Kt),ct=Math.floor(m.height*Kt),m.isDataArrayTexture?pt=re.depth:m.isData3DTexture?pt=Math.floor(re.depth*Kt):pt=1,Tt=0,Ht=0,Yt=0}L!==null?(Bt=L.x,Ut=L.y,be=L.z):(Bt=0,Ut=0,be=0);let ee=rt.convert(j.format),Qe=rt.convert(j.type),mt;j.isData3DTexture?(Mt.setTexture3D(j,0),mt=O.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Mt.setTexture2DArray(j,0),mt=O.TEXTURE_2D_ARRAY):(Mt.setTexture2D(j,0),mt=O.TEXTURE_2D),it.activeTexture(O.TEXTURE0),it.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,j.flipY),it.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),it.pixelStorei(O.UNPACK_ALIGNMENT,j.unpackAlignment);let Ce=it.getParameter(O.UNPACK_ROW_LENGTH),_t=it.getParameter(O.UNPACK_IMAGE_HEIGHT),Nr=it.getParameter(O.UNPACK_SKIP_PIXELS),Ee=it.getParameter(O.UNPACK_SKIP_ROWS),xi=it.getParameter(O.UNPACK_SKIP_IMAGES);it.pixelStorei(O.UNPACK_ROW_LENGTH,re.width),it.pixelStorei(O.UNPACK_IMAGE_HEIGHT,re.height),it.pixelStorei(O.UNPACK_SKIP_PIXELS,Tt),it.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),it.pixelStorei(O.UNPACK_SKIP_IMAGES,Yt);let Sr=m.isDataArrayTexture||m.isData3DTexture,Qr=j.isDataArrayTexture||j.isData3DTexture;if(m.isDepthTexture){let Kt=jt.get(m),Oe=jt.get(j),Rn=jt.get(Kt.__renderTarget),fe=jt.get(Oe.__renderTarget);it.bindFramebuffer(O.READ_FRAMEBUFFER,Rn.__webglFramebuffer),it.bindFramebuffer(O.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Te=0;Te<pt;Te++)Sr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.get(m).__webglTexture,N,Yt+Te),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.get(j).__webglTexture,ft,be+Te)),O.blitFramebuffer(Tt,Ht,Tt+yt,Ht+ct,Bt,Ut,Bt+yt,Ut+ct,O.DEPTH_BUFFER_BIT,O.NEAREST);it.bindFramebuffer(O.READ_FRAMEBUFFER,null),it.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(N!==0||m.isRenderTargetTexture||jt.has(m)){let Kt=jt.get(m),Oe=jt.get(j);it.bindFramebuffer(O.READ_FRAMEBUFFER,V),it.bindFramebuffer(O.DRAW_FRAMEBUFFER,I);for(let Rn=0;Rn<pt;Rn++)Sr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,N,Yt+Rn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,N),Qr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.__webglTexture,ft,be+Rn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Oe.__webglTexture,ft),N!==0?O.blitFramebuffer(Tt,Ht,Tt+yt,Ht+ct,Bt,Ut,Bt+yt,Ut+ct,O.COLOR_BUFFER_BIT,O.NEAREST):Qr?O.copyTexSubImage3D(mt,ft,Bt,Ut,be+Rn,Tt,Ht,yt,ct):O.copyTexSubImage2D(mt,ft,Bt,Ut,Tt,Ht,yt,ct);it.bindFramebuffer(O.READ_FRAMEBUFFER,null),it.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Qr?m.isDataTexture||m.isData3DTexture?O.texSubImage3D(mt,ft,Bt,Ut,be,yt,ct,pt,ee,Qe,re.data):j.isCompressedArrayTexture?O.compressedTexSubImage3D(mt,ft,Bt,Ut,be,re.width,re.height,pt,ee,re.data):O.texSubImage3D(mt,ft,Bt,Ut,be,yt,ct,pt,ee,Qe,re):m.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,Bt,Ut,yt,ct,ee,Qe,re.data):m.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,Bt,Ut,re.width,re.height,ee,re.data):O.texSubImage2D(O.TEXTURE_2D,ft,Bt,Ut,yt,ct,ee,Qe,re);it.pixelStorei(O.UNPACK_ROW_LENGTH,Ce),it.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),it.pixelStorei(O.UNPACK_SKIP_PIXELS,Nr),it.pixelStorei(O.UNPACK_SKIP_ROWS,Ee),it.pixelStorei(O.UNPACK_SKIP_IMAGES,xi),ft===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&O.generateMipmap(mt),it.unbindTexture()},this.initRenderTarget=function(m){jt.get(m).__webglFramebuffer===void 0&&Mt.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Mt.setTextureCube(m,0):m.isData3DTexture?Mt.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Mt.setTexture2DArray(m,0):Mt.setTexture2D(m,0),it.unbindTexture()},this.resetState=function(){F=0,E=0,K=null,it.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Gt._getUnpackColorSpace()}};var mf={idle:"./assets/idle.wav",drive:"./assets/drive.wav",start:"./assets/start.wav"};var oi=class r extends ie{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,a=e.color!==void 0?new Dt(e.color):new Dt(8355711),s=e.textureWidth||512,i=e.textureHeight||512,u=e.clipBias||0,f=e.shader||r.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,A=new dn,o=new q,l=new q,d=new q,b=new Ot,h=new q(0,0,-1),P=new Zt,p=new q,x=new q,z=new Zt,S=new Ot,D=new Me(s,i,{samples:c,type:tn}),w=new Ke({name:f.name!==void 0?f.name:"unspecified",uniforms:df.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});w.uniforms.tDiffuse.value=D.texture,w.uniforms.color.value=a,w.uniforms.textureMatrix.value=S,this.material=w,this.onBeforeRender=function(v,B,W){let X=this.getReflectionCamera(W);if(l.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(W.matrixWorld),b.extractRotation(n.matrixWorld),o.set(0,0,1),o.applyMatrix4(b),p.subVectors(l,d),p.dot(o)>0===!0&&this.forceUpdate===!1)return;p.reflect(o).negate(),p.add(l),b.extractRotation(W.matrixWorld),h.set(0,0,-1),h.applyMatrix4(b),h.add(d),x.subVectors(l,h),x.reflect(o).negate(),x.add(l),X.position.copy(p),X.up.set(0,1,0),X.up.applyMatrix4(b),X.up.reflect(o),X.lookAt(x),X.far=W.far,X.updateMatrixWorld(),X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrix.elements[8]*=-1,X.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(X.projectionMatrix),S.multiply(X.matrixWorldInverse),S.multiply(n.matrixWorld),A.setFromNormalAndCoplanarPoint(o,l),A.applyMatrix4(X.matrixWorldInverse),P.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let k=X.projectionMatrix;X.isOrthographicCamera?(z.x=(Math.sign(P.x)+k.elements[8])/k.elements[0],z.y=(Math.sign(P.y)+k.elements[9])/k.elements[5],z.z=-W.far,z.w=1):(z.x=(Math.sign(P.x)+k.elements[8])/k.elements[0],z.y=(Math.sign(P.y)+k.elements[9])/k.elements[5],z.z=-1,z.w=(1+k.elements[10])/k.elements[14]),P.multiplyScalar(2/P.dot(z)),k.elements[2]=P.x,k.elements[6]=P.y,X.isOrthographicCamera?(k.elements[10]=P.z-u,k.elements[14]=P.w-1):(k.elements[10]=P.z+1-u,k.elements[14]=P.w),n.visible=!1;let R=v.getRenderTarget(),V=v.xr.enabled,I=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(D),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(B,X),v.xr.enabled=V,v.shadowMap.autoUpdate=I,v.setRenderTarget(R);let F=W.viewport;F!==void 0&&v.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return D},this.dispose=()=>{super.dispose(),D.dispose(),n.material.dispose()},this.getReflectionCamera=function(v){let B=this._reflectionCameras.get(v);return B===void 0&&(B=v.clone(),this._reflectionCameras.set(v,B)),B}}};oi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var u8=new Float64Array(1),Lb=new Int32Array(u8.buffer);function xA(r,t){if(t===Fc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===ts||t===ii){let e=r.getIndex();if(e===null){let s=[],i=r.getAttribute("position");if(i!==void 0){for(let u=0;u<i.count;u++)s.push(u);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,a=[];if(t===ts)for(let s=1;s<=n;s++)a.push(e.getX(0)),a.push(e.getX(s)),a.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(a.push(e.getX(s)),a.push(e.getX(s+1)),a.push(e.getX(s+2))):(a.push(e.getX(s+2)),a.push(e.getX(s+1)),a.push(e.getX(s)));return a.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var q1={litC:"./assets/litC.jpg",litN:"./assets/litN.jpg",barkC:"./assets/barkC.jpg",barkN:"./assets/barkN.jpg",rockC:"./assets/rockC.jpg",rockN:"./assets/rockN.jpg",leaf:"./assets/leaf.webp",branch:"./assets/branch.webp"};function O1(r){let t=new Map,e=new Map,n=r.clone();return H1(r,n,function(a,s){t.set(s,a),e.set(a,s)}),n.traverse(function(a){if(!a.isSkinnedMesh)return;let s=a,i=t.get(a),u=i.skeleton.bones;s.skeleton=i.skeleton.clone(),s.bindMatrix.copy(i.bindMatrix),s.skeleton.bones=u.map(function(f){return e.get(f)}),s.bind(s.skeleton,s.bindMatrix)}),n}function H1(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)H1(r.children[n],t.children[n],e)}var Bf=class extends Zn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new DA(e)}),this.register(function(e){return new TA(e)}),this.register(function(e){return new XA(e)}),this.register(function(e){return new VA(e)}),this.register(function(e){return new MA(e)}),this.register(function(e){return new LA(e)}),this.register(function(e){return new WA(e)}),this.register(function(e){return new jA(e)}),this.register(function(e){return new RA(e)}),this.register(function(e){return new qA(e)}),this.register(function(e){return new zA(e)}),this.register(function(e){return new OA(e)}),this.register(function(e){return new gA(e)}),this.register(function(e){return new kA(e)}),this.register(function(e){return new HA(e)}),this.register(function(e){return new BA(e)}),this.register(function(e){return new Sf(e,Jt.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Sf(e,Jt.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new NA(e)})}load(t,e,n,a){let s=this,i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){let c=wr.extractUrlBase(t);i=wr.resolveURL(c,this.path)}else i=wr.extractUrlBase(t);this.manager.itemStart(t);let u=function(c){a?a(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},f=new Ca(this.manager);f.setPriority(this.priority),f.setCache(this.cache),f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(t,function(c){try{s.parse(c,i,function(A){e(A),s.manager.itemEnd(t)},u)}catch(A){u(A)}},n,u)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,a){let s,i={},u={},f=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(f.decode(new Uint8Array(t,0,4))===N1){try{i[Jt.KHR_BINARY_GLTF]=new QA(t)}catch(o){a&&a(o);return}s=JSON.parse(i[Jt.KHR_BINARY_GLTF].content)}else s=JSON.parse(f.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new FA(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let A=0;A<this.pluginCallbacks.length;A++){let o=this.pluginCallbacks[A](c);o.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[o.name]=o,i[o.name]=!0}if(s.extensionsUsed)for(let A=0;A<s.extensionsUsed.length;++A){let o=s.extensionsUsed[A],l=s.extensionsRequired||[];switch(o){case Jt.KHR_MATERIALS_UNLIT:i[o]=new SA;break;case Jt.KHR_DRACO_MESH_COMPRESSION:i[o]=new EA(s,this.dracoLoader);break;case Jt.KHR_TEXTURE_TRANSFORM:i[o]=new IA;break;case Jt.KHR_MESH_QUANTIZATION:i[o]=new GA;break;default:l.indexOf(o)>=0&&u[o]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+o+'".')}}c.setExtensions(i),c.setPlugins(u),c.parse(n,a)}parseAsync(t,e){let n=this;return new Promise(function(a,s){n.parse(t,e,a,s)})}};function f8(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Pe(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var Jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},BA=class{constructor(t){this.parser=t,this.name=Jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,a=e.length;n<a;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,a=e.cache.get(n);if(a)return a;let s=e.json,f=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,A=new Dt(16777215);f.color!==void 0&&A.setRGB(f.color[0],f.color[1],f.color[2],Ye);let o=f.range!==void 0?f.range:0;switch(f.type){case"directional":c=new sa(A),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fs(A),c.distance=o;break;case"spot":c=new Cs(A),c.distance=o,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,c.angle=f.spot.outerConeAngle,c.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}return c.position.set(0,0,0),ar(c,f),f.intensity!==void 0&&(c.intensity=f.intensity),c.name=e.createUniqueName(f.name||"light_"+t),a=Promise.resolve(c),e.cache.add(n,a),a}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],u=(s.extensions&&s.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(f){return n._getNodeRef(e.cache,u,f)})}},SA=class{constructor(){this.name=Jt.KHR_MATERIALS_UNLIT}getMaterialType(){return zn}extendParams(t,e,n){let a=[];t.color=new Dt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let i=s.baseColorFactor;t.color.setRGB(i[0],i[1],i[2],Ye),t.opacity=i[3]}s.baseColorTexture!==void 0&&a.push(n.assignTexture(t,"map",s.baseColorTexture,he))}return Promise.all(a)}},zA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},DA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Xt(s,s)}return Promise.all(a)}},TA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(a)}},XA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},gA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(a)}},WA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SHEEN}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];if(e.sheenColor=new Dt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],Ye)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,he)),n.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(a)}},jA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(a)}},RA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_VOLUME}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Dt().setRGB(s[0],s[1],s[2],Ye),Promise.all(a)}},qA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IOR}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},OA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&a.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new Dt().setRGB(s[0],s[1],s[2],Ye),n.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,he)),Promise.all(a)}},HA=class{constructor(t){this.parser=t,this.name=Jt.EXT_MATERIALS_BUMP}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&a.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(a)}},kA=class{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?_e:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let a=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(a)}},VA=class{constructor(t){this.parser=t,this.name=Jt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,a=n.textures[t];if(!a.extensions||!a.extensions[this.name])return null;let s=a.extensions[this.name],i=e.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,i)}},MA=class{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,a=n.json,s=a.textures[t];if(!s.extensions||!s.extensions[e])return null;let i=s.extensions[e],u=a.images[i.source],f=n.textureLoader;if(u.uri){let c=n.options.manager.getHandler(u.uri);c!==null&&(f=c)}return n.loadTextureImage(t,i.source,f)}},LA=class{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,a=n.json,s=a.textures[t];if(!s.extensions||!s.extensions[e])return null;let i=s.extensions[e],u=a.images[i.source],f=n.textureLoader;if(u.uri){let c=n.options.manager.getHandler(u.uri);c!==null&&(f=c)}return n.loadTextureImage(t,i.source,f)}},Sf=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let a=n.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(u){let f=a.byteOffset||0,c=a.byteLength||0,A=a.count,o=a.byteStride,l=new Uint8Array(u,f,c);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(A,o,l,a.mode,a.filter).then(function(d){return d.buffer}):i.ready.then(function(){let d=new ArrayBuffer(A*o);return i.decodeGltfBuffer(new Uint8Array(d),A,o,l,a.mode,a.filter),d})})}else return null}},NA=class{constructor(t){this.name=Jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let a=e.meshes[n.mesh];for(let c of a.primitives)if(c.mode!==Tn.TRIANGLES&&c.mode!==Tn.TRIANGLE_STRIP&&c.mode!==Tn.TRIANGLE_FAN&&c.mode!==void 0)return null;let i=n.extensions[this.name].attributes,u=[],f={};for(let c in i)u.push(this.parser.getDependency("accessor",i[c]).then(A=>(f[c]=A,f[c])));return u.length<1?null:(u.push(this.parser.createNodeMesh(t)),Promise.all(u).then(c=>{let A=c.pop(),o=A.isGroup?A.children:[A],l=c[0].count,d=[];for(let b of o){let h=new Ot,P=new q,p=new Je,x=new q(1,1,1),z=new _r(b.geometry,b.material,l);for(let D=0;D<l;D++)f.TRANSLATION&&P.fromBufferAttribute(f.TRANSLATION,D),f.ROTATION&&p.fromBufferAttribute(f.ROTATION,D),f.SCALE&&x.fromBufferAttribute(f.SCALE,D),z.setMatrixAt(D,h.compose(P,p,x));let S=null;for(let D in f)if(D==="_COLOR_0"){let w=f[D];z.instanceColor=new Pr(w.array,w.itemSize,w.normalized)}else if(D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE"){if(S===null){let v=z.geometry;S=new ye,S.name=v.name;for(let B in v.attributes)S.setAttribute(B,v.attributes[B]);for(let B in v.morphAttributes)S.morphAttributes[B]=v.morphAttributes[B];v.index!==null&&S.setIndex(v.index),S.morphTargetsRelative=v.morphTargetsRelative;for(let B of v.groups)S.addGroup(B.start,B.count,B.materialIndex);v.boundingBox!==null&&(S.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(S.boundingSphere=v.boundingSphere.clone()),S.drawRange.start=v.drawRange.start,S.drawRange.count=v.drawRange.count,S.userData=Object.assign({},v.userData),z.geometry=S}let w=f[D];S.setAttribute(D,new Pr(w.array,w.itemSize,w.normalized))}we.prototype.copy.call(z,b),this.parser.assignFinalMaterial(z),d.push(z)}return A.isGroup?(A.clear(),A.add(...d),A):d[0]}))}},N1="glTF",li=12,k1={JSON:1313821514,BIN:5130562},QA=class{constructor(t){this.name=Jt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,li),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==N1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-li,s=new DataView(t,li),i=0;for(;i<a;){let u=s.getUint32(i,!0);i+=4;let f=s.getUint32(i,!0);if(i+=4,f===k1.JSON){let c=new Uint8Array(t,li+i,u);this.content=n.decode(c)}else if(f===k1.BIN){let c=li+i;this.body=t.slice(c,c+u)}i+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},EA=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,a=this.dracoLoader,s=t.extensions[this.name].bufferView,i=t.extensions[this.name].attributes,u={},f={},c={};for(let A in i){let o=UA[A]||A.toLowerCase();u[o]=i[A]}for(let A in t.attributes){let o=UA[A]||A.toLowerCase();if(i[A]!==void 0){let l=n.accessors[t.attributes[A]],d=ss[l.componentType];c[o]=d.name,f[o]=l.normalized===!0}}return e.getDependency("bufferView",s).then(function(A){return new Promise(function(o,l){a.decodeDracoFile(A,function(d){for(let b in d.attributes){let h=d.attributes[b],P=f[b];P!==void 0&&(h.normalized=P)}o(d)},u,c,Ye,l)})})}},IA=class{constructor(){this.name=Jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),a=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*a,t.offset.x,-t.repeat.x*a,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},GA=class{constructor(){this.name=Jt.KHR_MESH_QUANTIZATION}},zf=class extends Yn{constructor(t,e,n,a){super(t,e,n,a)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=t*a*3+a;for(let i=0;i!==a;i++)e[i]=n[s+i];return e}interpolate_(t,e,n,a){let s=this.resultBuffer,i=this.sampleValues,u=this.valueSize,f=u*2,c=u*3,A=a-e,o=(n-e)/A,l=o*o,d=l*o,b=t*c,h=b-c,P=-2*d+3*l,p=d-l,x=1-P,z=p-l+o;for(let S=0;S!==u;S++){let D=i[h+S+u],w=i[h+S+f]*A,v=i[b+S+u],B=i[b+S]*A;s[S]=x*D+z*w+P*v+p*B}return s}},c8=new Je,JA=class extends zf{interpolate_(t,e,n,a){let s=super.interpolate_(t,e,n,a);return c8.fromArray(s).normalize().toArray(s),s}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},V1={9728:se,9729:ge,9984:_a,9985:zu,9986:$s,9987:$n},M1={33071:mn,33648:qa,10497:Jn},wA={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},UA={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},A8={CUBICSPLINE:void 0,LINEAR:Fr,STEP:Cr},yA={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o8(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ze({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),r.DefaultMaterial}function Aa(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ar(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function l8(r,t,e){let n=!1,a=!1,s=!1;for(let c=0,A=t.length;c<A;c++){let o=t[c];if(o.POSITION!==void 0&&(n=!0),o.NORMAL!==void 0&&(a=!0),o.COLOR_0!==void 0&&(s=!0),n&&a&&s)break}if(!n&&!a&&!s)return Promise.resolve(r);let i=[],u=[],f=[];for(let c=0,A=t.length;c<A;c++){let o=t[c];if(n){let l=o.POSITION!==void 0?e.getDependency("accessor",o.POSITION):r.attributes.position;i.push(l)}if(a){let l=o.NORMAL!==void 0?e.getDependency("accessor",o.NORMAL):r.attributes.normal;u.push(l)}if(s){let l=o.COLOR_0!==void 0?e.getDependency("accessor",o.COLOR_0):r.attributes.color;f.push(l)}}return Promise.all([Promise.all(i),Promise.all(u),Promise.all(f)]).then(function(c){let A=c[0],o=c[1],l=c[2];return n&&(r.morphAttributes.position=A),a&&(r.morphAttributes.normal=o),s&&(r.morphAttributes.color=l),r.morphTargetsRelative=!0,r})}function d8(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,a=e.length;n<a;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function v8(r){let t,e=r.extensions&&r.extensions[Jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+mA(e.attributes):t=r.indices+":"+mA(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,a=r.targets.length;n<a;n++)t+=":"+mA(r.targets[n]);return t}function mA(r){let t="",e=Object.keys(r).sort();for(let n=0,a=e.length;n<a;n++)t+=e[n]+":"+r[e[n]]+";";return t}function CA(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function P8(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var p8=new Ot,FA=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new f8,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,a=-1,s=!1,i=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let u=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(u)===!0;let f=u.match(/Version\/(\d+)/);a=n&&f?parseInt(f[1],10):-1,s=u.indexOf("Firefox")>-1,i=s?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||s&&i<98?(this.textureLoader=new ea(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ys(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ca(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){let u={scene:i[0][a.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:a.asset,parser:n,userData:{}};return Aa(s,u,a),ar(u,a),Promise.all(n._invokeAll(function(f){return f.afterRoot&&f.afterRoot(u)})).then(function(){for(let f of u.scenes)f.updateMatrixWorld();t(u)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let a=0,s=e.length;a<s;a++){let i=e[a].joints;for(let u=0,f=i.length;u<f;u++)t[i[u]].isBone=!0}for(let a=0,s=t.length;a<s;a++){let i=t[a];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let a=n.clone(),s=(i,u)=>{let f=this.associations.get(i);f!=null&&this.associations.set(u,f);for(let[c,A]of i.children.entries())s(A,u.children[c])};return s(n,a),a.name+="_instance_"+t.uses[e]++,a}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let a=t(e[n]);if(a)return a}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let a=0;a<e.length;a++){let s=t(e[a]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,a=this.cache.get(n);if(!a){switch(t){case"scene":a=this.loadScene(e);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":a=this.loadAccessor(e);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":a=this.loadBuffer(e);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":a=this.loadSkin(e);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":a=this.loadCamera(e);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!a)throw new Error("Unknown type: "+t);break}this.cache.add(n,a)}return a}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,a=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(a.map(function(s,i){return n.getDependency(t,i)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Jt.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(s,i){n.load(wr.resolveURL(e.uri,a.path),s,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let a=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+a)})}loadAccessor(t){let e=this,n=this.json,a=this.json.accessors[t];if(a.bufferView===void 0&&a.sparse===void 0){let i=wA[a.type],u=ss[a.componentType],f=a.normalized===!0,c=new u(a.count*i);return Promise.resolve(new xe(c,i,f))}let s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(i){let u=i[0],f=wA[a.type],c=ss[a.componentType],A=c.BYTES_PER_ELEMENT,o=A*f,l=a.byteOffset||0,d=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,b=a.normalized===!0,h,P;if(d&&d!==o){let p=Math.floor(l/d),x="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+p+":"+a.count,z=e.cache.get(x);z||(h=new c(u,p*d,a.count*d/A),z=new Qa(h,d/A),e.cache.add(x,z)),P=new Ea(z,f,l%d/A,b)}else u===null?h=new c(a.count*f):h=new c(u,l,a.count*f),P=new xe(h,f,b);if(a.sparse!==void 0){let p=wA.SCALAR,x=ss[a.sparse.indices.componentType],z=a.sparse.indices.byteOffset||0,S=a.sparse.values.byteOffset||0,D=new x(i[1],z,a.sparse.count*p),w=new c(i[2],S,a.sparse.count*f);u!==null&&(P=new xe(P.array.slice(),P.itemSize,P.normalized)),P.normalized=!1;for(let v=0,B=D.length;v<B;v++){let W=D[v];if(P.setX(W,w[v*f]),f>=2&&P.setY(W,w[v*f+1]),f>=3&&P.setZ(W,w[v*f+2]),f>=4&&P.setW(W,w[v*f+3]),f>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}P.normalized=b}return P})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,i=e.images[s],u=this.textureLoader;if(i.uri){let f=n.manager.getHandler(i.uri);f!==null&&(u=f)}return this.loadTextureImage(t,s,u)}loadTextureImage(t,e,n){let a=this,s=this.json,i=s.textures[t],u=s.images[e],f=(u.uri||u.bufferView)+":"+i.sampler;if(this.textureCache[f])return this.textureCache[f];let c=this.loadImageSource(e,n).then(function(A){A.flipY=!1,A.name=i.name||u.name||"",A.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(A.name=u.uri);let l=(s.samplers||{})[i.sampler]||{};return A.magFilter=V1[l.magFilter]||ge,A.minFilter=V1[l.minFilter]||$n,A.wrapS=M1[l.wrapS]||Jn,A.wrapT=M1[l.wrapT]||Jn,A.generateMipmaps=!A.isCompressedTexture&&A.minFilter!==se&&A.minFilter!==ge,a.associations.set(A,{textures:t}),A}).catch(function(){return null});return this.textureCache[f]=c,c}loadImageSource(t,e){let n=this,a=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(l=>l.clone());let i=a.images[t],u=self.URL||self.webkitURL,f=i.uri||"",c=!1,A;if(e.isKTX2Loader===!0&&i.bufferView!==void 0)A=n.getDependency("bufferView",i.bufferView).then(function(l){return new Promise(function(d,b){e.parse(l,d,b)})});else{if(i.bufferView!==void 0)f=n.getDependency("bufferView",i.bufferView).then(function(l){c=!0;let d=new Blob([l],{type:i.mimeType});return f=u.createObjectURL(d),f});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");A=Promise.resolve(f).then(function(l){return new Promise(function(d,b){let h=d;e.isImageBitmapLoader===!0&&(h=function(P){let p=new We(P);p.needsUpdate=!0,d(p)}),e.load(wr.resolveURL(l,s.path),h,void 0,b)})})}let o=A.then(function(l){return c===!0&&u.revokeObjectURL(f),ar(l,i),l.userData.mimeType=i.mimeType||P8(i.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),l});return this.sourceCache[t]=o,o}assignTexture(t,e,n,a){let s=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),s.extensions[Jt.KHR_TEXTURE_TRANSFORM]){let u=n.extensions!==void 0?n.extensions[Jt.KHR_TEXTURE_TRANSFORM]:void 0;if(u){let f=s.associations.get(i);i=s.extensions[Jt.KHR_TEXTURE_TRANSFORM].extendTexture(i,u),s.associations.set(i,f)}}return a!==void 0&&(i.colorSpace=a),t[e]=i,i})}assignFinalMaterial(t){let e=t.geometry,n=t.material,a=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,i=e.attributes.normal===void 0;if(t.isPoints){let u="PointsMaterial:"+n.uuid,f=this.cache.get(u);f||(f=new jr,rn.prototype.copy.call(f,n),f.color.copy(n.color),f.map=n.map,f.sizeAttenuation=!1,this.cache.add(u,f)),n=f}else if(t.isLine){let u="LineBasicMaterial:"+n.uuid,f=this.cache.get(u);f||(f=new Ja,rn.prototype.copy.call(f,n),f.color.copy(n.color),f.map=n.map,this.cache.add(u,f)),n=f}if(a||s||i){let u="ClonedMaterial:"+n.uuid+":";a&&(u+="derivative-tangents:"),s&&(u+="vertex-colors:"),i&&(u+="flat-shading:");let f=this.cache.get(u);f||(f=n.clone(),s&&(f.vertexColors=!0),i&&(f.flatShading=!0),a&&(f.normalScale&&(f.normalScale.y*=-1),f.clearcoatNormalScale&&(f.clearcoatNormalScale.y*=-1)),this.cache.add(u,f),this.associations.set(f,this.associations.get(n))),n=f}t.material=n}getMaterialType(){return ze}loadMaterial(t){let e=this,n=this.json,a=this.extensions,s=n.materials[t],i,u={},f=s.extensions||{},c=[];if(f[Jt.KHR_MATERIALS_UNLIT]){let o=a[Jt.KHR_MATERIALS_UNLIT];i=o.getMaterialType(),c.push(o.extendParams(u,s,e))}else{let o=s.pbrMetallicRoughness||{};if(u.color=new Dt(1,1,1),u.opacity=1,Array.isArray(o.baseColorFactor)){let l=o.baseColorFactor;u.color.setRGB(l[0],l[1],l[2],Ye),u.opacity=l[3]}o.baseColorTexture!==void 0&&c.push(e.assignTexture(u,"map",o.baseColorTexture,he)),u.metalness=o.metallicFactor!==void 0?o.metallicFactor:1,u.roughness=o.roughnessFactor!==void 0?o.roughnessFactor:1,o.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(u,"metalnessMap",o.metallicRoughnessTexture)),c.push(e.assignTexture(u,"roughnessMap",o.metallicRoughnessTexture))),i=this._invokeOne(function(l){return l.getMaterialType&&l.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(l){return l.extendMaterialParams&&l.extendMaterialParams(t,u)})))}s.doubleSided===!0&&(u.side=je);let A=s.alphaMode||yA.OPAQUE;if(A===yA.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,A===yA.MASK&&(u.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&i!==zn&&(c.push(e.assignTexture(u,"normalMap",s.normalTexture)),u.normalScale=new Xt(1,1),s.normalTexture.scale!==void 0)){let o=s.normalTexture.scale;u.normalScale.set(o,o)}if(s.occlusionTexture!==void 0&&i!==zn&&(c.push(e.assignTexture(u,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&i!==zn){let o=s.emissiveFactor;u.emissive=new Dt().setRGB(o[0],o[1],o[2],Ye)}return s.emissiveTexture!==void 0&&i!==zn&&c.push(e.assignTexture(u,"emissiveMap",s.emissiveTexture,he)),Promise.all(c).then(function(){let o=new i(u);return s.name&&(o.name=s.name),ar(o,s),e.associations.set(o,{materials:t}),s.extensions&&Aa(a,o,s),o})}createUniqueName(t){let e=ne.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,a=this.primitiveCache;function s(u){return n[Jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,e).then(function(f){return L1(f,u,e)})}let i=[];for(let u=0,f=t.length;u<f;u++){let c=t[u],A=v8(c),o=a[A];if(o)i.push(o.promise);else{let l;c.extensions&&c.extensions[Jt.KHR_DRACO_MESH_COMPRESSION]?l=s(c):l=L1(new ye,c,e),c.mode===Tn.TRIANGLE_STRIP?l=l.then(d=>xA(d,ii)):c.mode===Tn.TRIANGLE_FAN&&(l=l.then(d=>xA(d,ts))),a[A]={primitive:c,promise:l},i.push(l)}}return Promise.all(i)}loadMesh(t){let e=this,n=this.json,a=this.extensions,s=n.meshes[t],i=s.primitives,u=[];for(let f=0,c=i.length;f<c;f++){let A=i[f].material===void 0?o8(this.cache):this.getDependency("material",i[f].material);u.push(A)}return u.push(e.loadGeometries(i)),Promise.all(u).then(async function(f){let c=f.slice(0,f.length-1),A=f[f.length-1],o=[];for(let d=0,b=A.length;d<b;d++){let h=A[d],P=i[d],p,x=c[d];if(P.mode===Tn.TRIANGLES||P.mode===Tn.TRIANGLE_STRIP||P.mode===Tn.TRIANGLE_FAN||P.mode===void 0){let z=s.isSkinnedMesh===!0,S=h.hasAttribute("skinIndex")&&h.hasAttribute("skinWeight");z&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=z&&S?new qs(h,x):new ie(h,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(P.mode===Tn.LINES)p=new Hs(h,x);else if(P.mode===Tn.LINE_STRIP)p=new $r(h,x);else if(P.mode===Tn.LINE_LOOP)p=new ks(h,x);else if(P.mode===Tn.POINTS)p=new ta(h,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+P.mode);Object.keys(p.geometry.morphAttributes).length>0&&d8(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),ar(p,s),P.extensions&&Aa(a,p,P),e.assignFinalMaterial(p),o.push(p)}for(let d=0,b=o.length;d<b;d++)e.associations.set(o[d],{meshes:t,primitives:d});if(o.length===1)return s.extensions&&Aa(a,o[0],s),o[0];let l=new He;s.extensions&&Aa(a,l,s),e.associations.set(l,{meshes:t});for(let d=0,b=o.length;d<b;d++)l.add(o[d]);return l})}loadCamera(t){let e,n=this.json.cameras[t],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Xe(lf.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(e=new aa(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ar(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let a=0,s=e.joints.length;a<s;a++)n.push(this._loadNodeShallow(e.joints[a]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){let s=a.pop(),i=a,u=[],f=[];for(let c=0,A=i.length;c<A;c++){let o=i[c];if(o){u.push(o);let l=new Ot;s!==null&&l.fromArray(s.array,c*16),f.push(l)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Os(u,f)})}loadAnimation(t){let e=this.json,n=this,a=e.animations[t],s=a.name?a.name:"animation_"+t,i=[],u=[],f=[],c=[],A=[];for(let o=0,l=a.channels.length;o<l;o++){let d=a.channels[o],b=a.samplers[d.sampler],h=d.target,P=h.node,p=a.parameters!==void 0?a.parameters[b.input]:b.input,x=a.parameters!==void 0?a.parameters[b.output]:b.output;h.node!==void 0&&(i.push(this.getDependency("node",P)),u.push(this.getDependency("accessor",p)),f.push(this.getDependency("accessor",x)),c.push(b),A.push(h))}return Promise.all([Promise.all(i),Promise.all(u),Promise.all(f),Promise.all(c),Promise.all(A)]).then(function(o){let l=o[0],d=o[1],b=o[2],h=o[3],P=o[4],p=[];for(let z=0,S=l.length;z<S;z++){let D=l[z],w=d[z],v=b[z],B=h[z],W=P[z];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();let X=n._createAnimationTracks(D,w,v,B,W);if(X)for(let H=0;H<X.length;H++)p.push(X[H])}let x=new Js(s,void 0,p);return ar(x,a),x})}createNodeMesh(t){let e=this.json,n=this,a=e.nodes[t];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(s){let i=n._getNodeRef(n.meshCache,a.mesh,s);return a.weights!==void 0&&i.traverse(function(u){if(u.isMesh)for(let f=0,c=a.weights.length;f<c;f++)u.morphTargetInfluences[f]=a.weights[f]}),i})}loadNode(t){let e=this.json,n=this,a=e.nodes[t],s=n._loadNodeShallow(t),i=[],u=a.children||[];for(let c=0,A=u.length;c<A;c++)i.push(n.getDependency("node",u[c]));let f=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([s,Promise.all(i),f]).then(function(c){let A=c[0],o=c[1],l=c[2];l!==null&&A.traverse(function(d){d.isSkinnedMesh&&d.bind(l,p8)});for(let d=0,b=o.length;d<b;d++)A.add(o[d]);if(A.userData.pivot!==void 0&&o.length>0){let d=A.userData.pivot,b=o[0];A.pivot=new q().fromArray(d),A.position.x-=d[0],A.position.y-=d[1],A.position.z-=d[2],b.position.set(0,0,0),delete A.userData.pivot}return A})}_loadNodeShallow(t){let e=this.json,n=this.extensions,a=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],i=s.name?a.createUniqueName(s.name):"",u=[],f=a._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return f&&u.push(f),s.camera!==void 0&&u.push(a.getDependency("camera",s.camera).then(function(c){return a._getNodeRef(a.cameraCache,s.camera,c)})),a._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){u.push(c)}),this.nodeCache[t]=Promise.all(u).then(function(c){let A;if(s.isBone===!0?A=new Ia:c.length>1?A=new He:c.length===1?A=c[0]:A=new we,A!==c[0])for(let o=0,l=c.length;o<l;o++)A.add(c[o]);if(s.name&&(A.userData.name=s.name,A.name=i),ar(A,s),s.extensions&&Aa(n,A,s),s.matrix!==void 0){let o=new Ot;o.fromArray(s.matrix),A.applyMatrix4(o)}else s.translation!==void 0&&A.position.fromArray(s.translation),s.rotation!==void 0&&A.quaternion.fromArray(s.rotation),s.scale!==void 0&&A.scale.fromArray(s.scale);if(!a.associations.has(A))a.associations.set(A,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){let o=a.associations.get(A);a.associations.set(A,{...o})}return a.associations.get(A).nodes=t,A}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],a=this,s=new He;n.name&&(s.name=a.createUniqueName(n.name)),ar(s,n),n.extensions&&Aa(e,s,n);let i=n.nodes||[],u=[];for(let f=0,c=i.length;f<c;f++)u.push(a.getDependency("node",i[f]));return Promise.all(u).then(function(f){for(let A=0,o=f.length;A<o;A++){let l=f[A];l.parent!==null?s.add(O1(l)):s.add(l)}let c=A=>{let o=new Map;for(let[l,d]of a.associations)(l instanceof rn||l instanceof We)&&o.set(l,d);return A.traverse(l=>{let d=a.associations.get(l);d!=null&&o.set(l,d)}),o};return a.associations=c(s),s})}_createAnimationTracks(t,e,n,a,s){let i=[],u=t.name?t.name:t.uuid,f=[];function c(d){d.morphTargetInfluences&&f.push(d.name?d.name:d.uuid)}Hr[s.path]===Hr.weights?(c(t),t.isGroup&&t.children.forEach(c)):f.push(u);let A;switch(Hr[s.path]){case Hr.weights:A=br;break;case Hr.rotation:A=hr;break;case Hr.translation:case Hr.scale:A=Rr;break;default:n.itemSize===1?A=br:A=Rr;break}let o=a.interpolation!==void 0?A8[a.interpolation]:Fr,l=this._getArrayFromAccessor(n);for(let d=0,b=f.length;d<b;d++){let h=new A(f[d]+"."+Hr[s.path],e.array,l,o);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(h),i.push(h)}return i}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=CA(e.constructor),a=new Float32Array(e.length);for(let s=0,i=e.length;s<i;s++)a[s]=e[s]*n;e=a}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let a=this instanceof hr?JA:zf;return new a(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function b8(r,t,e){let n=t.attributes,a=new Ze;if(n.POSITION!==void 0){let u=e.json.accessors[n.POSITION],f=u.min,c=u.max;if(f!==void 0&&c!==void 0){if(a.set(new q(f[0],f[1],f[2]),new q(c[0],c[1],c[2])),u.normalized){let A=CA(ss[u.componentType]);a.min.multiplyScalar(A),a.max.multiplyScalar(A)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let u=new q,f=new q;for(let c=0,A=s.length;c<A;c++){let o=s[c];if(o.POSITION!==void 0){let l=e.json.accessors[o.POSITION],d=l.min,b=l.max;if(d!==void 0&&b!==void 0){if(f.setX(Math.max(Math.abs(d[0]),Math.abs(b[0]))),f.setY(Math.max(Math.abs(d[1]),Math.abs(b[1]))),f.setZ(Math.max(Math.abs(d[2]),Math.abs(b[2]))),l.normalized){let h=CA(ss[l.componentType]);f.multiplyScalar(h)}u.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(u)}r.boundingBox=a;let i=new nn;a.getCenter(i.center),i.radius=a.min.distanceTo(a.max)/2,r.boundingSphere=i}function L1(r,t,e){let n=t.attributes,a=[];function s(i,u){return e.getDependency("accessor",i).then(function(f){r.setAttribute(u,f)})}for(let i in n){let u=UA[i]||i.toLowerCase();u in r.attributes||a.push(s(n[i],u))}if(t.indices!==void 0&&!r.index){let i=e.getDependency("accessor",t.indices).then(function(u){r.setIndex(u)});a.push(i)}return Gt.workingColorSpace!==Ye&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Gt.workingColorSpace}" not supported.`),ar(r,t),b8(r,t,e),Promise.all(a).then(function(){return t.targets!==void 0?l8(r,t.targets,e):r})}var Q1=Promise.all(Array.from({length:5},(_,i)=>fetch("./assets/jeep-"+i+".part").then(r=>{if(!r.ok)throw Error("Jeep HTTP "+r.status);return r.arrayBuffer()}))).then(parts=>{let b=new Uint8Array(parts.reduce((n,p)=>n+p.byteLength,0)),offset=0;for(const p of parts){b.set(new Uint8Array(p),offset);offset+=p.byteLength}return b.buffer});var gf=new URLSearchParams(location.search),ve=(r,t,e)=>new q(r,t,e),E1=7,sr=()=>(E1=E1*16807%2147483647)/2147483647,kt=(r,t)=>r+sr()*(t-r),Df=(r,t)=>{let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Pa=(r,t)=>{let e=Math.floor(r),n=Math.floor(t),a=r-e,s=t-n;a=a*a*(3-2*a),s=s*s*(3-2*s);let i=Df(e,n),u=Df(e+1,n),f=Df(e,n+1),c=Df(e+1,n+1);return i+(u-i)*a+(f-i)*s+(i-u-f+c)*a*s},cn=(r,t)=>Pa(r,t)*.55+Pa(r*2.3,t*2.3)*.3+Pa(r*5.1,t*5.1)*.15,Ne=(r,t,e)=>{let n=Math.min(1,Math.max(0,(e-r)/(t-r)));return n*n*(3-2*n)},gn=new xf({antialias:!1,powerPreference:"high-performance"});var safariScale=Math.min(devicePixelRatio||1,1920/Math.max(1,innerWidth),1080/Math.max(1,innerHeight));gn.setPixelRatio(safariScale);gn.setSize(innerWidth,innerHeight);gn.shadowMap.enabled=!0;gn.shadowMap.type=Su;document.body.appendChild(gn.domElement);var en=new Zr,ao=new Dt(12037017);en.background=ao;en.fog=new js(ao,.022);var Xn=new Xe(34,innerWidth/innerHeight,.3,220);{let r=new Zr,t=new Ke({side:Le,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(vec3(.16,.09,.045),vec3(.42,.34,.25),smoothstep(-.1,.12,d.y));c=mix(c,vec3(1.25,1.28,1.32),smoothstep(.12,.7,d.y));
float t=step(.72,fract(sin(floor(atan(d.z,d.x)*26.)*91.7)*437.5));c*=1.-t*.55*(1.-smoothstep(.2,.55,d.y));gl_FragColor=vec4(c,1.);}`});r.add(new ie(new Is(10,48,32),t)),en.environment=new ns(gn).fromScene(r,.02).texture}en.add(new Us(14673648,4862754,.7));var ur=new sa(16769725,2.6);ur.castShadow=!0;ur.shadow.mapSize.set(2048,2048);Object.assign(ur.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:60});ur.shadow.bias=-4e-4;ur.shadow.normalBias=.03;ur.shadow.radius=3;en.add(ur,ur.target);var x8=new ea,so=vf,kr=(r,t)=>{let e=x8.load(q1[r]);return e.wrapS=e.wrapT=Jn,e.anisotropy=8,t&&(e.colorSpace=he),e},fn={litC:kr("litC",1),litN:kr("litN"),barkC:kr("barkC",1),barkN:kr("barkN"),rockC:kr("rockC",1),rockN:kr("rockN"),leaf:kr("leaf",1),branch:kr("branch",1)},Vr=62,pn=170,di=600;Xn.far=95;Xn.updateProjectionMatrix();var Br=r=>40+5*Math.sin(r*3)+3*Math.sin(r*5+1),io=(r,t)=>Math.hypot(r,t)-Br(Math.atan2(t,r)),va=(r,t=0)=>ve(Math.cos(r)*(Br(r)+t),0,Math.sin(r)*(Br(r)+t)),fs=new Qs([va(.16),va(.34,-1),ve(27,0,28),ve(9,0,22),ve(-4,0,3),ve(-20,0,-9),va(3.62,-1),va(3.82)],!1,"centripetal").getSpacedPoints(90),Nn=pn*2+1,cs=new Float32Array(Nn*Nn).fill(30);for(let r=0;r<90;r++){let t=fs[r],e=fs[r+1],n=e.x-t.x,a=e.z-t.z,s=n*n+a*a,i=u=>Math.round((u+pn/2)*2);for(let u=i(Math.min(t.z,e.z)-12);u<=i(Math.max(t.z,e.z)+12);u++)for(let f=i(Math.min(t.x,e.x)-12);f<=i(Math.max(t.x,e.x)+12);f++){if(f<0||u<0||f>=Nn||u>=Nn)continue;let c=f/2-pn/2-t.x,A=u/2-pn/2-t.z,o=Math.max(0,Math.min(1,(c*n+A*a)/s)),l=Math.hypot(c-n*o,A-a*o);l<cs[u*Nn+f]&&(cs[u*Nn+f]=l)}}var uo=(r,t)=>{let e=Math.max(0,Math.min(Nn-1.001,(r+pn/2)*2)),n=Math.max(0,Math.min(Nn-1.001,(t+pn/2)*2)),a=e|0,s=n|0,i=e-a,u=n-s,f=s*Nn+a;return(cs[f]*(1-i)+cs[f+1]*i)*(1-u)+(cs[f+Nn]*(1-i)+cs[f+Nn+1]*i)*u},I1,G1,J1,pa=(r,t)=>((r!==I1||t!==G1)&&(I1=r,G1=t,J1=Math.min(Math.abs(io(r,t)),uo(r,t))),J1),ls=(r,t)=>1-Ne(1.7,2.8,pa(r,t)+(cn(r*.6,t*.6)-.5)*.9),Wf=(r,t,e,n,a,s)=>1-Ne(a,s,Math.hypot(r-Math.cos(e)*(Br(e)+n),t-Math.sin(e)*(Br(e)+n))+(cn(r*.5,t*.5)-.5)*2),w8=(r,t)=>uo(r,t)+.5<Math.abs(io(r,t)),K1=(r,t)=>{let e=cn(r*.14+31,t*.14+4);return w8(r,t)?Ne(.42,.54,e):Math.max(Ne(.62,.72,e),Wf(r,t,1.35,0,2,4.5))},kf=(r,t)=>Math.max(Ne(.57,.68,cn(r*.065+20,t*.065+8)),Wf(r,t,.2,-8,3,6),Wf(r,t,1.9,7,3,7),Wf(r,t,4.4,-8,3,7))*Ne(2.8,5.5,pa(r,t)),y8=(r,t)=>{let e=r+(cn(r*.2,t*.2)-.5)*5,n=t+(cn(r*.2+7,t*.2)-.5)*5;return Ne(.57,.68,cn(e*.075+3,n*.075+5))},ds=(r,t)=>{let e=ls(r,t);return Math.max(y8(r,t)*(1-e),Ne(.25,.6,kf(r,t)+(cn(r*.5,t*.5)-.5)*.3),e*(.25+.75*K1(r,t)))},m8=(r,t)=>Ne(.45,.8,cn(r*.05+11,t*.05+2))*5.5*Ne(.4,.62,cn(r*.028+50,t*.028+9))*(.2+.8*Ne(2,9,pa(r,t)))*(1-kf(r,t))*Ne(6,15,Math.hypot(r-Br(0),t-7));function ue(r,t){let e=ds(r,t),n=m8(r,t),a=ls(r,t),s=1-Ne(0,.7,n),i=n+.06+(cn(r*1.5,t*1.5)-.5)*.11*(1-a*.7)+(Pa(r*7,t*7)-.5)*.025,u=Math.exp(-Math.pow((pa(r,t)-.95)/.34,2));return i-=a*(u*.07+K1(r,t)*u*.13*s),i-=kf(r,t)*(.24+cn(r*.5,t*.5)*.14),i-=e*(1-a)*s*(.04+Ne(.48,.7,cn(r*.33,t*.33+9))*.2),i}var B8=(r,t)=>ve(ue(r-.4,t)-ue(r+.4,t),.8,ue(r,t-.4)-ue(r,t+.4)).normalize();{let r=pn/di,t=di+1,e=new Float32Array(t*t),n=new Float32Array(t*t),a=new Float32Array(t*t);for(let c=0;c<t;c++)for(let A=0;A<t;A++){let o=A*r-pn/2,l=c*r-pn/2,d=c*t+A,b=ls(o,l),h=Math.exp(-Math.pow((pa(o,l)-.95)/.45,2));e[d]=ue(o,l),n[d]=ds(o,l)*(1-b*.6)+b*h*.4,a[d]=b}let s=new ze({roughness:.9});s.onBeforeCompile=c=>{Object.assign(c.uniforms,{litC:{value:fn.litC},litN:{value:fn.litN},rockC:{value:fn.rockC},rockN:{value:fn.rockN}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float mud,road;varying float vMud,vRoad;varying vec3 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMud=mud;vRoad=road;wp=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D litC,litN,rockC,rockN;varying float vMud,vRoad;varying vec3 wp;`).replace("#include <map_fragment>",`vec2 u1=wp.xz/3.1,u2=wp.xz/2.3;
vec3 lit=texture2D(litC,u1).rgb*vec3(.82,.64,.5);
float l=dot(texture2D(rockC,u2).rgb,vec3(.3,.59,.11));
float md=smoothstep(.25,.7,vMud+(l-.12)*1.4);
vec3 mudC=vec3(.07,.037,.019)*(.45+l*3.6);
float wet=md*(1.-smoothstep(-.005,.09,wp.y));
vec3 dirt=vec3(.125,.075,.042)*(.45+l*3.6);
vec3 base=mix(lit,dirt,smoothstep(.15,.75,vRoad));
diffuseColor.rgb=mix(base,mudC,md)*mix(1.,.55,wet);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.92,.24,md*smoothstep(.03,.18,l)),.12,wet);").replace("#include <normal_fragment_maps>",`vec2 nn=mix((texture2D(litN,u1).xy*2.-1.)*.9,(texture2D(rockN,u2).xy*2.-1.)*1.7,md)*(1.-wet*.5);
normal=normalize(normal+(viewMatrix*vec4(nn.x,0.,-nn.y,0.)).xyz);`)};let i=6,u=di/i,f=(c,A)=>e[Math.max(0,Math.min(di,A))*t+Math.max(0,Math.min(di,c))];for(let c=0;c<i;c++)for(let A=0;A<i;A++){let o=new vn(u*r,u*r,u,u);o.rotateX(-Math.PI/2),o.translate((A+.5)*u*r-pn/2,0,(c+.5)*u*r-pn/2);let l=o.attributes.position,d=o.attributes.normal,b=new Float32Array(l.count),h=new Float32Array(l.count);for(let p=0;p<l.count;p++){let x=A*u+p%(u+1),z=c*u+(p/(u+1)|0),S=z*t+x,D=ve(f(x-1,z)-f(x+1,z),2*r,f(x,z-1)-f(x,z+1)).normalize();l.setY(p,e[S]),d.setXYZ(p,D.x,D.y,D.z),b[p]=n[S],h[p]=a[S]}o.setAttribute("mud",new xe(b,1)),o.setAttribute("road",new xe(h,1)),o.computeBoundingSphere();let P=new ie(o,s);P.receiveShadow=!0,en.add(P)}}{let r={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},haze:{value:ao}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float time;uniform vec3 haze;varying vec4 u;varying vec3 w;
void main(){vec2 r=vec2(sin(w.x*7.+time*1.3)+sin(w.z*11.-time),sin(w.z*8.+time*1.1)+sin(w.x*13.))*.0022;
vec3 ref=texture2D(tDiffuse,u.xy/u.w+r).rgb;vec3 V=normalize(cameraPosition-w);float f=.22+.7*pow(1.-max(V.y,0.),3.);
vec3 c=mix(vec3(.07,.043,.022),ref,f);float d=length(cameraPosition-w);c=mix(c,haze,1.-exp(-d*d*.022*.022));gl_FragColor=vec4(c,1.);}`};vi=new oi(new vn(pn,pn),{shader:r,textureWidth:innerWidth*.6,textureHeight:innerHeight*.6,clipBias:.003,multisample:0}),vi.rotation.x=-Math.PI/2,vi.position.y=-.012,en.add(vi)}var vi,U1=new Ot,YA=new Je,S8=new Je,z8=new Vn,D8=new Dt,_1=ve(0,1,0);function ir(r,t,e,n,a){let s=new Map;for(let i of e){let u=(i.x/22|0)+","+(i.z/22|0)+(i.x<0)+(i.z<0);s.has(u)||s.set(u,[]),s.get(u).push(i)}for(let i of s.values()){let u=new _r(r,t,i.length);i.forEach((f,c)=>{YA.setFromEuler(z8.set(f.rx||0,f.ry||0,f.rz||0,"YXZ")),f.n&&YA.premultiply(S8.setFromUnitVectors(_1,f.n)),U1.compose(ve(f.x,f.y,f.z),YA,ve(f.sx,f.sy,f.sz)),u.setMatrixAt(c,U1),f.c&&u.setColorAt(c,D8.set(f.c))}),u.computeBoundingSphere(),u.castShadow=!!n,u.receiveShadow=!0,a&&u.layers.set(1),en.add(u)}}Xn.layers.enable(1);var Of=(r=Vr+5)=>[kt(-r,r),kt(-r,r)];{let r=["#ffffff","#ffd9a8","#e8b27a","#c99a6a","#fff0c0","#b98258"];for(let t=0;t<8;t++){let e=new vn(1,1,2,2);e.rotateX(-Math.PI/2);let n=e.attributes.position,a=e.attributes.uv;for(let u=0;u<n.count;u++){let f=n.getX(u),c=n.getZ(u);n.setY(u,(f*f*.55-c*c*.25)*(t%2?1:.5)+f*c*(t-4)*.08),a.setXY(u,(t%4+a.getX(u))/4*.5+(t>3?.5:0),(a.getY(u)+1)/2)}e.computeVertexNormals();let s=new ze({map:fn.leaf,alphaTest:.45,side:je,roughness:.6,color:14263925,envMapIntensity:.8});s.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float bl=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,bl*vec3(1.75,1.0,.45),.68);`)};let i=[];for(;i.length<7500;){let[u,f]=Of(),c=ds(u,f);if(sr()<c*.85||sr()<ls(u,f)*.85)continue;let A=kt(.28,.5);i.push({x:u,z:f,y:Math.max(ue(u,f),-.01)+kt(.015,.06),n:B8(u,f),ry:kt(0,6.28),rx:kt(-.15,.15),rz:kt(-.15,.15),sx:A,sy:A,sz:A,c:r[sr()*r.length|0]})}ir(e,s,i,!1,!0)}}function ZA(r,t){let e=new Es(1,r),n=e.attributes.position;for(let a=0;a<n.count;a++){let s=ve().fromBufferAttribute(n,a),i=1+(cn(s.x*1.8+s.z,s.y*1.8-s.z)-.5)*t;n.setXYZ(a,s.x*i,s.y*i,s.z*i)}return e.computeVertexNormals(),e}var bi=[],fo=[],co=r=>{for(let t=0;t<400;t++){let e=kt(-Vr+3,Vr-3),n=kt(-Vr+3,Vr-3);if(!(pa(e,n)<4.6||kf(e,n)>.2||Math.hypot(e-Br(0),n-6)<11)&&bi.every(a=>Math.hypot(a.x-e,a.z-n)>r+a.r)&&fo.every(a=>Math.hypot(a.x-e,a.z-n)>r+a.half))return[e,n]}return null};{let r=new ze({map:fn.barkC,normalMap:fn.barkN,normalScale:new Xt(1.6,1.6),roughness:.9,color:11573888}),t=new ze({color:10122056,roughness:.85}),e=(n,a,s,i,u)=>{let f=Math.cos(s),c=Math.sin(s),A=ue(n-f*i/2,a-c*i/2),o=ue(n+f*i/2,a+c*i/2),l=new Fn(u,u*1.12,i,22,14,!1),d=l.attributes.position,b=l.attributes.uv;for(let P=0;P<d.count;P++){let p=d.getX(P),x=d.getY(P),z=d.getZ(P),S=1+(Pa(Math.atan2(z,p)*3,x*2)-.5)*.2;d.setXYZ(P,p*S,x,z*S),b.setXY(P,b.getX(P)*2,b.getY(P)*i/2)}l.computeVertexNormals();let h=new ie(l,[r,t,t]);h.position.set(n,Math.max((A+o)/2,ue(n,a))+u*.75,a),h.quaternion.setFromUnitVectors(_1,ve(f*i,o-A,c*i).normalize()),h.castShadow=h.receiveShadow=!0,en.add(h),fo.push({x:n,z:a,ax:n-f*i/2,az:a-c*i/2,bx:n+f*i/2,bz:a+c*i/2,r:u,half:i/2})};for(let n=0;n<14;n++){let a=co(7);a&&e(a[0],a[1],kt(0,6.28),kt(3,5.5),kt(.34,.5))}}{let r=new ze({map:fn.rockC,normalMap:fn.rockN,roughness:.75,color:12036250}),t=[];for(let a=0;a<16;a++){let s=co(6);if(!s)continue;let[i,u]=s,f=kt(.7,1.4);t.push({x:i,z:u,y:ue(i,u)+f*.15,ry:kt(0,6),sx:f*1.15,sy:f*.75,sz:f}),bi.push({x:i,z:u,r:f*.95})}ir(ZA(4,.8),r,t,!0);let e=[];for(let a=0;a<600;a++){let[s,i]=Of(),u=kt(.08,.25);e.push({x:s,z:i,y:ue(s,i),ry:kt(0,6),sx:u*kt(.8,1.5),sy:u*.55,sz:u})}ir(ZA(2,.8),r,e,!1,!0);let n=[];for(let a=0;a<9e3;a++){let[s,i]=Of(),u=kt(.015,.055);n.push({x:s,z:i,y:ue(s,i)+u*.3,ry:kt(0,6),sx:u*1.4,sy:u*.7,sz:u})}ir(ZA(0,.5),r,n,!1,!0)}{let r=[];for(let n=0;n<12;n++){let a=sr()*6.28,s=kt(.08,.4),i=kt(.18,.5),u=.009,f=Math.cos(a)*.07,c=Math.sin(a)*.07;r.push(f-u,0,c,f+u,0,c,f+Math.cos(a)*s,i,c+Math.sin(a)*s)}let t=new ye;t.setAttribute("position",new ae(r,3)),t.computeVertexNormals();let e=[];for(;e.length<8e3;){let[n,a]=Of();if(ds(n,a)>.25||ls(n,a)>.1)continue;let s=kt(.6,1.5)*(Pa(n*.15,a*.15)>.6?1.8:1);e.push({x:n,z:a,y:ue(n,a),ry:kt(0,6),sx:s,sy:s,sz:s,c:sr()<.6?"#a88a50":"#6a6a36"})}ir(t,new ze({roughness:.9,side:je}),e,!1,!0)}{let r=new ze({map:fn.barkC,color:13217936}),t=(d,b)=>{ir(new Fn(.07,.09,.9,8),r,d.map(([h,P])=>({x:h,z:P,y:ue(h,P)+.4,sx:1,sy:1,sz:1,rz:kt(-.08,.08)})),!0),ir(new Fn(.085,.085,.14,10),new ze({color:b,emissive:b,emissiveIntensity:.5,roughness:.5}),d.map(([h,P])=>({x:h,z:P,y:ue(h,P)+.82,sx:1,sy:1,sz:1})),!1)},e=[],n=0;for(;n<6.25;){let d=va(n,3.1);uo(d.x,d.z)>3.2&&e.push([d.x,d.z]),n+=5.5/Br(n)}let a=[];for(let d=3;d<88;d+=4){let b=fs[d],h=fs[d+1],P=Math.hypot(h.x-b.x,h.z-b.z),p=b.x-(h.z-b.z)/P*3.1,x=b.z+(h.x-b.x)/P*3.1;pa(p,x)>2.9&&a.push([p,x])}t(e,16738816),t(a,2068479);let s=(d,b,h,P)=>{let p=document.createElement("canvas");p.width=512,p.height=128;let x=p.getContext("2d");x.fillStyle=b,x.fillRect(0,0,512,128),x.strokeStyle="#f3e6c8",x.lineWidth=8,x.strokeRect(8,8,496,112),x.fillStyle="#fff",x.font="bold 58px system-ui",x.textAlign="center",x.textBaseline="middle",x.fillText(d,256,68);let z=new Ms(p);z.colorSpace=he;let S=new ie(new vn(2.8,.7),new ze({map:z,emissive:16777215,emissiveMap:z,emissiveIntensity:.45,roughness:.8,side:je,fog:!1}));S.position.y=h,S.scale.setScalar(1.5),P.add(S)},i=fs.find((d,b)=>b>3&&Math.abs(io(d.x,d.z))>5.4)||fs[12],u=Math.atan2(i.z,i.x),f=va(u),c=new He,A=(i.x+f.x)/2,o=(i.z+f.z)/2;c.position.set(A,ue(A,o),o),c.rotation.y=Math.PI,s("\u2190 LARGO Y SECO","#8a3d0c",3.9,c),s("ATAJO CON LODO \u2192","#0f4d85",2.75,c);let l=new ie(new Fn(.13,.16,4.4,10),r);l.position.set(0,2.1,-.1),l.castShadow=!0,c.add(l),en.add(c),bi.push({x:A,z:o,r:.4}),window.__sign=[A,o]}var $A={camP:{value:ve()},carP:{value:ve()}},C1=r=>(r.onBeforeCompile=t=>{Object.assign(t.uniforms,$A),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 sw;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 sp=vec4(transformed,1.);
#ifdef USE_INSTANCING
sp=instanceMatrix*sp;
#endif
sw=(modelMatrix*sp).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 sw;uniform vec3 camP,carP;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
vec3 ab=carP-camP,ap=sw-camP;float tt=dot(ap,ab)/dot(ab,ab);
if(tt>-.1&&tt<.93){float dd=length(ap-ab*clamp(tt,0.,1.));float dith=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));if(dd<1.2+dith*1.4)discard;}`)},r);{let r=new Fn(.62,1,14,18,24,!0);r.translate(0,7,0);let t=r.attributes.position,e=r.attributes.uv;for(let o=0;o<t.count;o++){let l=t.getX(o),d=t.getY(o),b=t.getZ(o),h=Math.atan2(b,l),P=1+Math.exp(-d*1.5)*(1.1+.7*Math.sin(h*5)+.3*Math.sin(h*9+1))+(Pa(h*3,d*.9)-.5)*.22;t.setXYZ(o,l*P+Math.sin(d*.31)*.22,d,b*P+Math.sin(d*.23+2)*.18),e.setXY(o,e.getX(o)*3,d/2.6)}r.computeVertexNormals();let n=C1(new ze({map:fn.barkC,normalMap:fn.barkN,normalScale:new Xt(1.6,1.6),roughness:.95,color:10259062})),a=[],s=(o,l,d,b)=>{a.push({x:o,z:l,y:ue(o,l)-.25,ry:kt(0,6),rz:kt(-.04,.04),sx:d,sy:kt(.8,1.3),sz:d}),b&&bi.push({x:o,z:l,r:d*1.25})};for(let o=0;o<50;o++){let l=co(7.5);l&&s(l[0],l[1],kt(.3,.72),!0)}for(let o=0;o<1300;o++){let l=kt(-84,84),d=kt(-84,84);Math.max(Math.abs(l),Math.abs(d))>Vr+1&&s(l,d,kt(.22,.75))}let i=new Fn(.62,1.4,14,8,3,!0);i.translate(0,7,0);{let o=i.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*3,o.getY(l)*5.4)}let u=o=>Math.max(Math.abs(o.x),Math.abs(o.z))<=Vr+1;ir(r,n,a.filter(u),!0),ir(i,n,a.filter(o=>!u(o)),!1);let f=C1(new ze({map:fn.branch,alphaTest:.4,side:je,roughness:.8,color:14262384,emissive:2758150})),c=new vn(1,.62);{let o=c.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*.25+.25,o.getY(l)*.13+.72)}let A=[];for(let o=0;o<4200;o++){let l=a[sr()*a.length|0],d=sr()<.15,b=d?kt(.8,1.5):kt(1.6,3);A.push({x:l.x+kt(-2,2),z:l.z+kt(-2,2),y:ue(l.x,l.z)+(d?kt(.2,1.1):kt(4,9)),ry:kt(0,6),rx:kt(-.7,.7),rz:kt(-.4,.4),sx:b,sy:b,sz:b,c:["#ffffff","#ffc27a","#d88a4a","#e8d070"][sr()*4|0]})}ir(c,f,A,!1)}var Pn=new He,oa=new He;Pn.add(oa);en.add(Pn);var Pi=[],la={amt:{value:.15},inv:{value:new Ot}};function T8(r,t){let e=r.material.clone();r.material=e;let n=r.getWorldScale(ve()).x;e.onBeforeCompile=a=>{a.uniforms.amt=la.amt,a.uniforms.carInv=la.inv,a.uniforms.usc={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 carInv;uniform float usc;varying vec3 vc,vl;`).replace("#include <project_vertex>",`#include <project_vertex>
vc=(carInv*modelMatrix*vec4(transformed,1.)).xyz;vl=transformed*usc;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float amt;varying vec3 vc,vl;
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float nz=n3(vl*6.)*.6+n3(vl*19.)*.4;
float cover=${t?"amt*1.15":"amt*(1.-smoothstep(.35,1.25,vc.y+(n3(vc*3.)-.5)*.6))"};
float mk=smoothstep(1.-cover,1.-cover+.18,nz);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.125,.07,.032)*(.7+n3(vl*40.)*.8),mk);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.45,mk);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-mk;`)},e.customProgramCacheKey=()=>"mud"+t}so.itemStart("jeep");Q1.then(buffer=>new Bf().parseAsync(buffer,"")).then(r=>{let t=r.scene,e=new He;e.add(t),t.updateMatrixWorld(!0);let n={};t.traverse(o=>{if(!o.isMesh)return;if(/glows/i.test(o.name+o.parent.name)){o.visible=!1;return}let l=o.name.match(/Wheel(FL|FR|BL|BR)/);l&&(n[l[1]]??=[]).push(o),o.castShadow=o.receiveShadow=!0;let d=o.material;d.envMapIntensity=1.1,d.transmission>0&&(d.transmission=0,d.transparent=!0,d.opacity=.3,o.castShadow=!1),d.transparent||T8(o,!!l)});let a=o=>o.reduce((l,d)=>l.expandByObject(d),new Ze),s=o=>a(n[o]).getCenter(ve()),i=s("FL").add(s("FR")).multiplyScalar(.5),u=s("BL").add(s("BR")).multiplyScalar(.5),f=i.clone().sub(u);e.rotation.y=-Math.atan2(f.x,f.z),e.scale.setScalar(2.7/Math.hypot(f.x,f.z)),e.updateMatrixWorld(!0);let c=s("FL").add(s("FR")).add(s("BL")).add(s("BR")).multiplyScalar(.25),A=a(n.FL).getSize(ve()).y/2;e.position.set(-c.x,A-c.y,-c.z),e.updateMatrixWorld(!0);for(let o of["FL","FR","BL","BR"]){let l=s(o),d=new He,b=new He;d.position.copy(l),d.add(b),Pn.add(d),Pn.updateMatrixWorld(!0);for(let h of n[o])b.attach(h);Pi.push({pivot:d,spin:b,x:l.x,z:l.z,y:0,r:A,base:l.y})}oa.add(e),so.itemEnd("jeep")}).catch(r=>{console.error("[SAFARI] model:",r.message);window.ImmersaSafari.error();so.itemEnd("jeep")});var $1=[];{let r=new vn(.22,.22),t=r.attributes.uv;for(let n=0;n<t.count;n++)t.setXY(n,t.getX(n)/8,(t.getY(n)+1)/2);let e=new ze({map:fn.leaf,alphaTest:.45,side:je,color:14522965});for(let n=0;n<60;n++){let a=new ie(r,e);a.userData={dx:kt(-12,12),dz:kt(-12,12),y:kt(0,6),p:kt(0,6)},en.add(a),$1.push(a)}}var Ao=700,oo=new ye,As=new Float32Array(Ao*3).fill(-99),td=[...Array(Ao)].map(()=>({v:ve(),t:0}));oo.setAttribute("position",new xe(As,3));var lo=new ta(oo,new jr({color:4861466,size:.1}));lo.frustumCulled=!1;en.add(lo);var KA=0,X8=(r,t,e,n,a,s)=>{let i=td[KA=(KA+1)%Ao];i.t=.7,i.v.set(n+kt(-1,1),kt(1,s),a+kt(-1,1)),As.set([r,t,e],KA*3)},ed=1400,vo=new ye,nd=new Float32Array(ed*18);vo.setAttribute("position",new xe(nd,3));var rd=new ie(vo,new zn({color:1838854,transparent:!0,opacity:.42,depthWrite:!1,side:je,polygonOffset:!0,polygonOffsetFactor:-4}));rd.frustumCulled=!1;en.add(rd);var _A=0,to=[null,null];function g8(r,t,e,n,a){let s=Math.hypot(n,a)||1,i=-a/s*.16,u=n/s*.16,f=[ve(t+i,0,e+u),ve(t-i,0,e-u)];for(let A of f)A.y=ue(A.x,A.z)+.035;let c=to[r];c&&c[0].distanceTo(f[0])<.28||(c&&c[0].distanceTo(f[0])<1.2&&([c[0],c[1],f[1],c[0],f[1],f[0]].forEach((A,o)=>nd.set([A.x,A.y,A.z],_A*18+o*3)),_A=(_A+1)%ed,vo.attributes.position.needsUpdate=!0),to[r]=f)}var pi=new Me(2,2,{type:tn,samples:4});pi.depthTexture=new Mn(2,2);var Hf=new Ke({uniforms:{t:{value:pi.texture},d:{value:pi.depthTexture},px:{value:new Xt},focus:{value:10},near:{value:Xn.near},far:{value:Xn.far},time:{value:0},quality:{value:64}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D t,d;uniform vec2 px;uniform float focus,near,far,time;uniform int quality;varying vec2 v;
float z(vec2 u){float n=texture2D(d,u).x*2.-1.;return 2.*near*far/(far+near-n*(far-near));}
float coc(float k){float x=(k-focus)/k;return clamp((abs(x)-.09)*(x>0.?17.:14.),0.,12.);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){float zc=z(v),c=coc(zc);vec3 s=texture2D(t,v).rgb;float w=1.;float sc=px.y>0.?1./(px.y*1080.):1.;
for(int i=1;i<64;i++){if(i>=quality)break;float r=sqrt(float(i)/float(quality))*17.,a=float(i)*2.39996;vec2 u=v+vec2(cos(a),sin(a))*r*px*sc;
float zs=z(u),cs=coc(zs);if(zs>zc)cs=min(cs,c*2.);float k=smoothstep(r-1.5,r+.5,cs);s+=mix(s/w,texture2D(t,u).rgb,k);w+=1.;}
vec3 col=aces(s/w*1.02);col=pow(col,vec3(1./2.2));float l=dot(col,vec3(.3,.59,.11));col=mix(vec3(l),col,.94);col=mix(col,col*col*(3.-2.*col),.28);
col*=1.-.38*pow(length(v-.5)*1.25,2.4);col+=(fract(sin(dot(v+fract(time),vec2(12.9,78.2)))*43758.5)-.5)*.022;gl_FragColor=vec4(col,1.);}`}),ad=new Zr,W8=new ra;ad.add(new ie(new vn(2,2),Hf));var sd=()=>{gn.setSize(innerWidth,innerHeight),Xn.aspect=innerWidth/innerHeight,Xn.updateProjectionMatrix();let r=gn.getDrawingBufferSize(new Xt);pi.setSize(r.x,r.y),Hf.uniforms.px.value.set(1/r.x,1/r.y)};addEventListener("resize",sd);sd();var ce,us,da,jf,Rf=!1;function id(){if(ce){ce.resume().catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ce=new C;ce.onstatechange=()=>window.ImmersaSafari.sound(ce.state==="running");ce.resume().catch(()=>{});window.ImmersaSafari.sound(ce.state==="running");da=ce.createGain(),da.gain.value=.9,da.connect(ce.destination);let r=s=>fetch(s).then(r=>{if(!r.ok)throw Error("Safari audio HTTP "+r.status);return r.arrayBuffer()}).then(b=>ce.decodeAudioData(b));Promise.all([r(mf.start),r(mf.idle),r(mf.drive)]).then(([s,i,u])=>{let f=(c,A,o)=>{let l=ce.createBufferSource(),d=ce.createGain();return l.buffer=c,l.loop=o,d.gain.value=A,l.connect(d).connect(da),l.start(),{src:l,g:d}};f(s,1,!1),us={idle:f(i,0,!0),drive:f(u,0,!0),at:ce.currentTime+2},window.__snd=[s.duration,i.duration,u.duration]}).catch(s=>console.error("audio "+s.message));let t=ce.createBuffer(1,ce.sampleRate,ce.sampleRate),e=t.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=ce.createBufferSource();n.buffer=t,n.loop=!0;let a=ce.createBiquadFilter();a.type="bandpass",a.frequency.value=700,jf=ce.createGain(),jf.gain.value=0,n.connect(a).connect(jf).connect(da),n.start()}window.SafariAudioUnlock=id;function j8(){if(!ce||ce.state!=="running")return;let r=ce.createOscillator(),t=ce.createGain();r.frequency.setValueAtTime(110,ce.currentTime),r.frequency.exponentialRampToValueAtTime(30,ce.currentTime+.3),t.gain.setValueAtTime(.5,ce.currentTime),t.gain.exponentialRampToValueAtTime(.001,ce.currentTime+.35),r.connect(t).connect(ce.destination),Rf||(r.start(),r.stop(ce.currentTime+.4))}var $={x:+(gf.get("x")||Br(0)),z:+(gf.get("z")||0),yaw:+(gf.get("h")||0),vx:0,vz:0,mud:0,slope:0,road:0,water:0,spin:0},os=0,Mr={l:0,r:0},eo=null,no=+(gf.get("cam")||0),qf=0;window.immersa={setSteer:r=>eo=r===null?null:Math.max(-1,Math.min(1,r))};window.__S=$;addEventListener("keydown",r=>{id(),r.key.startsWith("Arrow")&&r.preventDefault(),r.key==="ArrowLeft"&&(Mr.l=1),r.key==="ArrowRight"&&(Mr.r=1),r.key==="c"&&(no=(no+1)%3),r.key==="m"&&da&&(Rf=!Rf,da.gain.value=Rf?0:.9)});addEventListener("keyup",r=>{r.key==="ArrowLeft"&&(Mr.l=0),r.key==="ArrowRight"&&(Mr.r=0)});addEventListener("pointerdown",id);addEventListener("blur",()=>Mr.l=Mr.r=0);var R8=(r,t,e)=>{let n=e.bx-e.ax,a=e.bz-e.az,s=Math.max(0,Math.min(1,((r-e.ax)*n+(t-e.az)*a)/(n*n+a*a))),i=e.ax+n*s,u=e.az+a*s;return[i,u,Math.hypot(r-i,t-u)]};function q8(r,t,e){let n=null,a=(i,u,f,c)=>{let A=e+c-f;A>0&&(!n||A>n.p)&&(n={p:A,nx:(r-i)/(f||1),nz:(t-u)/(f||1)})};for(let i of bi)Math.abs(i.x-r)<4&&Math.abs(i.z-t)<4&&a(i.x,i.z,Math.hypot(r-i.x,t-i.z),i.r);for(let i of fo)if(Math.abs(i.x-r)<6&&Math.abs(i.z-t)<6){let[u,f,c]=R8(r,t,i);a(u,f,c,i.r)}let s=Vr;return Math.abs(r)>s&&!n&&(n={p:Math.abs(r)-s,nx:-Math.sign(r),nz:0}),Math.abs(t)>s&&!n&&(n={p:Math.abs(t)-s,nx:0,nz:-Math.sign(t)}),n}function ud(r){let t=eo!==null?eo:Mr.r-Mr.l;os+=(t-os)*Math.min(1,r*5);let e=Math.sin($.yaw),n=Math.cos($.yaw),a=(ue($.x+e*1.35,$.z+n*1.35)-ue($.x-e*1.35,$.z-n*1.35))/2.7;$.slope+=(a-$.slope)*Math.min(1,r*5);let s=0,i=0;for(let[x,z]of[[.95,1.35],[-.95,1.35],[.95,-1.22],[-.95,-1.22]]){let S=$.x+x*n+z*e,D=$.z-x*e+z*n;s+=Math.max(0,-.012-ue(S,D))/4,i+=ds(S,D)/4}let u=Math.min(1,r*7);$.water=($.water||0)+(Ne(.008,.09,s)-($.water||0))*u,$.mud+=(Ne(.38,.72,i)-$.mud)*u,$.road=($.road||0)+(ls($.x,$.z)-($.road||0))*u;let f=$.water,c=$.mud*(1-f),A=$.road*(1-c)*(1-f),o=$.vx*e+$.vz*n,l=$.vx*n-$.vz*e,d=4.8+2.2*A-$.slope*($.slope>0?10:9);d*=(1-c*($.slope>.04?.55:.4))*(1-f*.4),d=Math.max(2.3,Math.min(9,d));let b=d<o?f>.3?3.2:c>.4?1.6:$.slope<-.06?.9:1.5:c>.4?.45:f>.3?.7:1.9;o+=(d-o)*Math.min(1,r*b);let h=(9+7*A)*(1-c)+2.6*c;h+=(3.5-h)*f,l*=Math.exp(-h*r);let P=(ue($.x+n,$.z-e)-ue($.x-n,$.z+e))/2;l-=P*r*(.5+c*4);let p=-os*(.95+c*.1-f*.15)*Math.min(1,.25+Math.abs(o)/3.5);$.spin=($.spin||0)+(p-($.spin||0))*Math.min(1,r*(c>.4?3.5:f>.3?4:9)),c>.4&&($.spin+=(Math.sin(un*2.6)+Math.sin(un*4.3)*.5)*r*.3*c,l-=$.spin*o*r*.35),$.yaw+=$.spin*r,$.vx=e*o+n*l,$.vz=n*o-e*l,$.x+=$.vx*r,$.z+=$.vz*r;for(let x of[1.35,0,-1.35]){e=Math.sin($.yaw),n=Math.cos($.yaw);let z=q8($.x+e*x,$.z+n*x,.9);if(!z)continue;$.x+=z.nx*z.p,$.z+=z.nz*z.p;let S=$.vx*z.nx+$.vz*z.nz;S<0&&($.vx-=z.nx*S,$.vz-=z.nz*S);let D=-(e*z.nx+n*z.nz);if(x<0||D<=0)continue;if(un-($.touch??-99)>.6){let X=e*-z.nz+n*z.nx;$.side=Math.abs(X)>.08?Math.sign(X):(os>0?-1:1)*(z.nx*n-z.nz*e>=0,1),D>.5&&($.hits=($.hits||0)+1,qf=Math.min(1,.3+o*.12),j8())}$.touch=un;let w=-z.nz*$.side,v=z.nx*$.side,B=Math.atan2(w,v);$.yaw+=Math.atan2(Math.sin(B-$.yaw),Math.cos(B-$.yaw))*Math.min(1,r*3.2*D),$.spin*=.8;let W=Math.max(2.2,Math.hypot($.vx,$.vz));$.vx+=(w*W-$.vx)*Math.min(1,r*6),$.vz+=(v*W-$.vz)*Math.min(1,r*6)}return{vf:o,vs:l,slip:c,water:f}}var Vf=document.createElement("div");Vf.style.cssText="position:fixed;top:52px;left:50%;transform:translateX(-50%);padding:8px 18px;border-radius:12px;background:#000a;font:700 18px system-ui;color:#fff;white-space:nowrap;display:none";Vf.innerHTML='<span style="color:#ffa04d">\u2190 LARGO Y SECO</span> &nbsp;|&nbsp; <span style="color:#6fc0ff">ATAJO CON LODO \u2192</span>';document.body.appendChild(Vf);var F1=va(.2),Y1=.2,Tf=ve(),Z1=ve(),ro=performance.now(),un=0,Xf=!0,is=null;var safariFrames=0,safariDelta=0;
function fd(r){const raw=Math.max(0,(r-ro)/1e3);let t=Math.min(.05,raw);ro=r,un+=t;
const bridge=window.ImmersaSafari;if(bridge.embedded)eo=bridge.steer();
if(++safariFrames>60){if(safariDelta/safariFrames>.034&&safariScale>.55){safariScale=Math.max(.55,safariScale*.82);gn.setPixelRatio(safariScale);Hf.uniforms.quality.value=Math.max(24,Math.floor(Hf.uniforms.quality.value*.7));pi.samples=2;sd()}safariFrames=0;safariDelta=0}else safariDelta+=Math.min(.15,raw);
let motion;if(bridge.driving())motion=ud(t);else{const steer=bridge.phase()==="paused"?0:(eo!==null?eo:Mr.r-Mr.l);os+=(steer-os)*Math.min(1,t*5);motion={vf:0,vs:0,slip:0,water:0}}
let{vf:e,vs:n,slip:a,water:s}=motion,i=Math.sin($.yaw),u=Math.cos($.yaw),f=u,c=i;la.amt.value=Math.max(.02,Math.min(1,la.amt.value+t*(a*Math.min(1,Math.abs(e)/2)*.45-(a<.1&&la.amt.value>.12?.012:0)-s*(.14+.08*Math.abs(e))))),lo.material.color.set(s>.4?13620948:4861466),window.__mud=la.amt.value,Vf.style.display=Math.hypot($.x-F1.x,$.z-F1.z)<11&&-Math.sin(Y1)*i+Math.cos(Y1)*u>.5?"block":"none",Pn.position.set($.x,0,$.z),Pn.rotation.set(0,$.yaw,0);let A=a>.4?3.2:s>.4?1.8:1;Pi.forEach((w,v)=>{let B=$.x+w.x*f+w.z*c,W=$.z-w.x*c+w.z*f,X=ue(B,W),H=Math.max(X,-.24);w.y=Xf?H:w.y+(H-w.y)*Math.min(1,t*16),w.pivot.position.y=w.base+w.y,w.spin.rotation.x+=e*A*t/w.r,w.pivot.rotation.y=w.z>0?-os*.42:0;let k=ds(B,W);if((k>.4||X<-.02)&&Math.abs(e)>.8){let R=(X<.02?4:2)*(A>1?2:1);if(w.z<0||X<0)for(let V=0;V<R;V++)sr()<.6&&X8(B,X+.1,W,-i*e*.25+(w.x>0?u:-u)*1.2,-u*e*.25+(w.x>0?-i:i)*1.2,2.2+a)}if(w.z<0){let R=w.x>0?0:1;k>.25?g8(R,B,W,$.vx,$.vz):to[R]=null}});let o=(w,v)=>(Pi[w].y+Pi[v].y)/2,l=(o(0,1)+o(2,3))/2,d=Math.atan2(o(0,1)-o(2,3),2.7),b=Math.atan2(o(0,2)-o(1,3),1.9);Pn.position.y=l,Pn.rotation.order="YXZ",Pn.rotation.x=-d,Pn.rotation.z=b;for(let w of Pi)w.pivot.position.y=w.base+w.y-l- - -d*0-(w.z*d+w.x*b);let h=Math.sin(un*23)*(.006*Math.abs(e)/5*(1-.7*$.road)+.018*a+.008*s);qf*=Math.exp(-t*5),oa.position.y=h+Math.sin(un*40)*qf*.06,oa.rotation.x+=(-.008*(e<2?1:0)-oa.rotation.x)*Math.min(1,t*3),oa.rotation.z+=(os*.035+n*.012-oa.rotation.z)*Math.min(1,t*5),Pn.updateMatrixWorld(!0),la.inv.value.copy(Pn.matrixWorld).invert(),td.forEach((w,v)=>{w.t>0?(w.t-=t,w.v.y-=9*t,As[v*3]+=w.v.x*t,As[v*3+1]+=w.v.y*t,As[v*3+2]+=w.v.z*t):As[v*3+1]=-99}),oo.attributes.position.needsUpdate=!0;for(let w of $1){let v=w.userData;v.y-=t*.5,v.y<0&&(v.y=6),w.position.set($.x+v.dx+Math.sin(un+v.p)*.7,l+v.y,$.z+v.dz),w.rotation.set(un*1.3+v.p,v.p,un+v.p)}let P=[[0,10.5,4.3],[2.5,11,3.9],[0,19,11]][no];is=is===null?$.yaw:is+Math.atan2(Math.sin($.yaw-is),Math.cos($.yaw-is))*Math.min(1,t*2.2);let p=is+Math.PI+P[0],x=$.x+Math.sin(p)*P[1],z=$.z+Math.cos(p)*P[1],S=ve(x,Math.max(l+P[2],ue(x,z)+2),z),D=ve($.x+i*1.8,1.2+l,$.z+u*1.8);if(Tf.lerp(S,Xf?1:Math.min(1,t*4)),Z1.lerp(D,Xf?1:Math.min(1,t*7)),Xn.position.set(Tf.x,Tf.y+Math.sin(un*47)*qf*.12,Tf.z),Xn.lookAt(Z1),$A.camP.value.copy(Xn.position),$A.carP.value.set($.x,l+1,$.z),ur.position.set($.x+8,l+15,$.z+5),ur.target.position.set($.x,l,$.z),Hf.uniforms.focus.value=Xn.position.distanceTo(Pn.position),Hf.uniforms.time.value=un,vi.material.uniforms.time.value=un,Xf=!1,us){let w=ce.currentTime,v=w>us.at?1:.2,B=Ne(.3,2.5,Math.abs(e)),W=.82+Math.abs(e)*.065+Math.max(0,$.slope)*.9+(a>.4?.28:0)+(s>.4?.15:0);us.drive.src.playbackRate.setTargetAtTime(W,w,.15),us.drive.g.gain.setTargetAtTime(v*B*(.85+Math.max(0,$.slope)),w,.2),us.idle.g.gain.setTargetAtTime(v*(1-B*.85),w,.2),jf.gain.setTargetAtTime(Math.max(a,s*1.4)*Math.min(1,Math.abs(e)/3)*.07,w,.1)}gn.setRenderTarget(pi),gn.render(en,Xn),gn.setRenderTarget(null),gn.render(ad,W8),window.__frames=(window.__frames||0)+1,window.ImmersaSafari.frame(),requestAnimationFrame(fd)}so.onError=()=>window.ImmersaSafari.error();gn.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault();window.ImmersaSafari.error()});so.onLoad=()=>{ro=performance.now(),requestAnimationFrame(fd)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
