(()=>{var bh=0,wf=1,wh=2;var Ia=1,al=2,cr=3,br=0,Nt=1,kt=2,Kn=0,xi=1,On=2,Tf=3,Af=4,Th=5,Jr=100,Ah=101,Ch=102,Eh=103,Rh=104,Ph=200,Ih=201,Dh=202,Lh=203,Fo=204,Bo=205,Uh=206,Fh=207,Bh=208,Nh=209,kh=210,Oh=211,zh=212,Vh=213,Hh=214,ol=0,ll=1,cl=2,gi=3,fl=4,ul=5,dl=6,hl=7,Cf=0,Gh=1,Wh=2,Rr=0,pl=1,ml=2,xl=3,vs=4,gl=5,vl=6,_l=7;var Ef=300,Ti=301,Ai=302,yl=303,Ml=304,Da=306,ss=1e3,Zr=1001,No=1002,pn=1003,qh=1004;var La=1005;var An=1006,Sl=1007;var fr=1008;var $n=1009,Rf=1010,Pf=1011,_s=1012,bl=1013,Qr=1014,jn=1015,xn=1016,wl=1017,Tl=1018,ys=1020,If=35902,Df=35899,Lf=1021,Uf=1022,zn=1023,as=1026,Ms=1027,Al=1028,Cl=1029,Ff=1030,El=1031;var Rl=1033,Ua=33776,Fa=33777,Ba=33778,Na=33779,Pl=35840,Il=35841,Dl=35842,Ll=35843,Ul=36196,Fl=37492,Bl=37496,Nl=37808,kl=37809,Ol=37810,zl=37811,Vl=37812,Hl=37813,Gl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,Zl=37819,Jl=37820,Kl=37821,$l=36492,jl=36494,Ql=36495,ec=36283,tc=36284,nc=36285,rc=36286;var la=2300,ko=2301,Uo=2302,mf=2400,xf=2401,gf=2402;var Xh=3200,Yh=3201;var Bf=0,Zh=1,Pr="",Ct="srgb",vi="srgb-linear",ca="linear",at="srgb";var mi=7680;var vf=519,Jh=512,Kh=513,$h=514,Nf=515,jh=516,Qh=517,ep=518,tp=519,_f=35044;var kf="300 es",Zn=2e3,fa=2001;var wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yd=1234567,aa=Math.PI/180,os=180/Math.PI;function Ss(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[r&255]+jt[r>>8&255]+jt[r>>16&255]+jt[r>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ze(r,e,t){return Math.max(e,Math.min(t,r))}function Of(r,e){return(r%e+e)%e}function D0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function L0(r,e,t){return r!==e?(t-r)/(e-r):0}function oa(r,e,t){return(1-t)*r+t*e}function U0(r,e,t,n){return oa(r,e,1-Math.exp(-t*n))}function F0(r,e=1){return e-Math.abs(Of(r,e*2)-e)}function B0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function N0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function k0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function O0(r,e){return r+Math.random()*(e-r)}function z0(r){return r*(.5-Math.random())}function V0(r){r!==void 0&&(Yd=r);let e=Yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H0(r){return r*aa}function G0(r){return r*os}function W0(r){return(r&r-1)===0&&r!==0}function q0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function X0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Y0(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),f=a((e+n)/2),d=s((e-n)/2),h=a((e-n)/2),u=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":r.set(o*f,l*d,l*h,o*c);break;case"YZY":r.set(l*h,o*f,l*d,o*c);break;case"ZXZ":r.set(l*d,l*h,o*f,o*c);break;case"XZX":r.set(o*f,l*p,l*u,o*c);break;case"YXY":r.set(l*u,o*f,l*p,o*c);break;case"ZYZ":r.set(l*p,l*u,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rs(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function on(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var bs={DEG2RAD:aa,RAD2DEG:os,generateUUID:Ss,clamp:Ze,euclideanModulo:Of,mapLinear:D0,inverseLerp:L0,lerp:oa,damp:U0,pingpong:F0,smoothstep:B0,smootherstep:N0,randInt:k0,randFloat:O0,randFloatSpread:z0,seededRandom:V0,degToRad:H0,radToDeg:G0,isPowerOfTwo:W0,ceilPowerOfTwo:q0,floorPowerOfTwo:X0,setQuaternionFromProperEuler:Y0,normalize:on,denormalize:rs},xe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tr=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],f=n[i+2],d=n[i+3],h=s[a+0],u=s[a+1],p=s[a+2],g=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=u,e[t+2]=p,e[t+3]=g;return}if(d!==g||l!==h||c!==u||f!==p){let x=1-o,m=l*h+c*u+f*p+d*g,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let T=Math.sqrt(M),y=Math.atan2(T,m*v);x=Math.sin(x*y)/T,o=Math.sin(o*y)/T}let _=o*v;if(l=l*x+h*_,c=c*x+u*_,f=f*x+p*_,d=d*x+g*_,x===1-o){let T=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=T,c*=T,f*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],f=n[i+3],d=s[a],h=s[a+1],u=s[a+2],p=s[a+3];return e[t]=o*p+f*d+l*u-c*h,e[t+1]=l*p+f*h+c*d-o*u,e[t+2]=c*p+f*u+o*h-l*d,e[t+3]=f*p-o*d-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(i/2),d=o(s/2),h=l(n/2),u=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"YXZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"ZXY":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"ZYX":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"YZX":this._x=h*f*d+c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d-h*u*p;break;case"XZY":this._x=h*f*d-c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d+h*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(s-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(s+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+i*c-s*l,this._y=i*f+a*l+s*o-n*c,this._z=s*f+a*c+n*l-i*o,this._w=a*f-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),f=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*f,this.y=n+l*f+o*c-s*d,this.z=i+l*d+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new k,Zd=new Tr,Je=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],p=n[8],g=i[0],x=i[3],m=i[6],v=i[1],M=i[4],_=i[7],T=i[2],y=i[5],E=i[8];return s[0]=a*g+o*v+l*T,s[3]=a*x+o*M+l*y,s[6]=a*m+o*_+l*E,s[1]=c*g+f*v+d*T,s[4]=c*x+f*M+d*y,s[7]=c*m+f*_+d*E,s[2]=h*g+u*v+p*T,s[5]=h*x+u*M+p*y,s[8]=h*m+u*_+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*s*f+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,h=o*l-f*s,u=c*s-a*l,p=t*d+n*h+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(i*c-f*n)*g,e[2]=(o*n-i*a)*g,e[3]=h*g,e[4]=(f*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=u*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new Je;function zf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ua(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function np(){let r=ua("canvas");return r.style.display="block",r}var Jd={};function ls(r){r in Jd||(Jd[r]=!0,console.warn(r))}function rp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Kd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let r={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pr?ca:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[vi]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:Kd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Kd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),r}var nt=Z0();function Sr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function is(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Hi,Oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=ua("canvas")),Hi.width=e.width,Hi.height=e.height;let i=Hi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Sr(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sr(t[n]/255)*255):t[n]=Sr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J0=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(qc(i[a].image)):s.push(qc(i[a]))}else s=qc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function qc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Oo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K0=0,Xc=new k,ln=class r extends wr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Zr,i=Zr,s=An,a=fr,o=zn,l=$n,c=r.DEFAULT_ANISOTROPY,f=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ss(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Zr:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Zr:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ef;ln.DEFAULT_ANISOTROPY=1;var ft=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(u+1)/2,T=(m+1)/2,y=(f+h)/4,E=(d+g)/4,I=(p+x)/4;return M>_&&M>T?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=y/n,s=E/n):_>T?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=y/i,s=I/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=E/s,i=I/s),this.set(n,i,s,t),this}let v=Math.sqrt((x-p)*(x-p)+(d-g)*(d-g)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(d-g)/v,this.z=(h-f)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends wr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new ln(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=Zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=Zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(s,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),fo.subVectors(this.max,js),Gi.subVectors(e.a,js),Wi.subVectors(e.b,js),qi.subVectors(e.c,js),Vr.subVectors(Wi,Gi),Hr.subVectors(qi,Wi),ui.subVectors(Gi,qi);let t=[0,-Vr.z,Vr.y,0,-Hr.z,Hr.y,0,-ui.z,ui.y,Vr.z,0,-Vr.x,Hr.z,0,-Hr.x,ui.z,0,-ui.x,-Vr.y,Vr.x,0,-Hr.y,Hr.x,0,-ui.y,ui.x,0];return!Yc(t,Gi,Wi,qi,fo)||(t=[1,0,0,0,1,0,0,0,1],!Yc(t,Gi,Wi,qi,fo))?!1:(uo.crossVectors(Vr,Hr),t=[uo.x,uo.y,uo.z],Yc(t,Gi,Wi,qi,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gr=[new k,new k,new k,new k,new k,new k,new k,new k],qn=new k,co=new ir,Gi=new k,Wi=new k,qi=new k,Vr=new k,Hr=new k,ui=new k,js=new k,fo=new k,uo=new k,di=new k;function Yc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){di.fromArray(r,s);let o=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),f=n.dot(di);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var $0=new ir,Qs=new k,Zc=new k,sr=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Zc)),this.expandByPoint(Qs.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vr=new k,Jc=new k,ho=new k,Gr=new k,Kc=new k,po=new k,$c=new k,fs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Jc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Jc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=Gr.dot(this.direction),l=-Gr.dot(ho),c=Gr.lengthSq(),f=Math.abs(1-a*a),d,h,u,p;if(f>0)if(d=a*l-o,h=a*o-l,p=s*f,d>=0)if(h>=-p)if(h<=p){let g=1/f;d*=g,h*=g,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),u=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Jc).addScaledVector(ho,h),u}intersectSphere(e,t){vr.subVectors(e.center,this.origin);let n=vr.dot(this.direction),i=vr.dot(vr)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,i,s){Kc.subVectors(t,e),po.subVectors(n,e),$c.crossVectors(Kc,po);let a=this.direction.dot($c),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gr.subVectors(this.origin,e);let l=o*this.direction.dot(po.crossVectors(Gr,po));if(l<0)return null;let c=o*this.direction.dot(Kc.cross(Gr));if(c<0||l+c>a)return null;let f=-o*Gr.dot($c);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class r{constructor(e,t,n,i,s,a,o,l,c,f,d,h,u,p,g,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,f,d,h,u,p,g,x)}set(e,t,n,i,s,a,o,l,c,f,d,h,u,p,g,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=d,m[14]=h,m[3]=u,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),s=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*f,u=a*d,p=o*f,g=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,u=l*d,p=c*f,g=c*d;t[0]=h+g*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=u*o-p,t[6]=g+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,u=l*d,p=c*f,g=c*d;t[0]=h-g*o,t[4]=-a*d,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*f,t[9]=g-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,u=a*d,p=o*f,g=o*d;t[0]=l*f,t[4]=p*c-u,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,u=a*c,p=o*l,g=o*c;t[0]=l*f,t[4]=g-h*d,t[8]=p*d+u,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=u*d+p,t[10]=h-g*d}else if(e.order==="XZY"){let h=a*l,u=a*c,p=o*l,g=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+g,t[5]=a*f,t[9]=u*d-p,t[2]=p*d-u,t[6]=o*f,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j0,e,Q0)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Wr.crossVectors(n,bn),Wr.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Wr.crossVectors(n,bn)),Wr.normalize(),mo.crossVectors(bn,Wr),i[0]=Wr.x,i[4]=mo.x,i[8]=bn.x,i[1]=Wr.y,i[5]=mo.y,i[9]=bn.y,i[2]=Wr.z,i[6]=mo.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],p=n[2],g=n[6],x=n[10],m=n[14],v=n[3],M=n[7],_=n[11],T=n[15],y=i[0],E=i[4],I=i[8],w=i[12],S=i[1],L=i[5],N=i[9],U=i[13],A=i[2],D=i[6],P=i[10],O=i[14],B=i[3],G=i[7],X=i[11],Y=i[15];return s[0]=a*y+o*S+l*A+c*B,s[4]=a*E+o*L+l*D+c*G,s[8]=a*I+o*N+l*P+c*X,s[12]=a*w+o*U+l*O+c*Y,s[1]=f*y+d*S+h*A+u*B,s[5]=f*E+d*L+h*D+u*G,s[9]=f*I+d*N+h*P+u*X,s[13]=f*w+d*U+h*O+u*Y,s[2]=p*y+g*S+x*A+m*B,s[6]=p*E+g*L+x*D+m*G,s[10]=p*I+g*N+x*P+m*X,s[14]=p*w+g*U+x*O+m*Y,s[3]=v*y+M*S+_*A+T*B,s[7]=v*E+M*L+_*D+T*G,s[11]=v*I+M*N+_*P+T*X,s[15]=v*w+M*U+_*O+T*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],u=e[14],p=e[3],g=e[7],x=e[11],m=e[15];return p*(+s*l*d-i*c*d-s*o*h+n*c*h+i*o*u-n*l*u)+g*(+t*l*u-t*c*h+s*a*h-i*a*u+i*c*f-s*l*f)+x*(+t*c*d-t*o*u-s*a*d+n*a*u+s*o*f-n*c*f)+m*(-i*o*f-t*l*d+t*o*h+i*a*d-n*a*h+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],u=e[11],p=e[12],g=e[13],x=e[14],m=e[15],v=d*x*c-g*h*c+g*l*u-o*x*u-d*l*m+o*h*m,M=p*h*c-f*x*c-p*l*u+a*x*u+f*l*m-a*h*m,_=f*g*c-p*d*c+p*o*u-a*g*u-f*o*m+a*d*m,T=p*d*l-f*g*l-p*o*h+a*g*h+f*o*x-a*d*x,y=t*v+n*M+i*_+s*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/y;return e[0]=v*E,e[1]=(g*h*s-d*x*s-g*i*u+n*x*u+d*i*m-n*h*m)*E,e[2]=(o*x*s-g*l*s+g*i*c-n*x*c-o*i*m+n*l*m)*E,e[3]=(d*l*s-o*h*s-d*i*c+n*h*c+o*i*u-n*l*u)*E,e[4]=M*E,e[5]=(f*x*s-p*h*s+p*i*u-t*x*u-f*i*m+t*h*m)*E,e[6]=(p*l*s-a*x*s-p*i*c+t*x*c+a*i*m-t*l*m)*E,e[7]=(a*h*s-f*l*s+f*i*c-t*h*c-a*i*u+t*l*u)*E,e[8]=_*E,e[9]=(p*d*s-f*g*s-p*n*u+t*g*u+f*n*m-t*d*m)*E,e[10]=(a*g*s-p*o*s+p*n*c-t*g*c-a*n*m+t*o*m)*E,e[11]=(f*o*s-a*d*s-f*n*c+t*d*c+a*n*u-t*o*u)*E,e[12]=T*E,e[13]=(f*g*i-p*d*i+p*n*h-t*g*h-f*n*x+t*d*x)*E,e[14]=(p*o*i-a*g*i-p*n*l+t*g*l+a*n*x-t*o*x)*E,e[15]=(a*d*i-f*o*i+f*n*l-t*d*l-a*n*h+t*o*h)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,f*o+n,f*l-i*a,0,c*l-i*o,f*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,d=o+o,h=s*c,u=s*f,p=s*d,g=a*f,x=a*d,m=o*d,v=l*c,M=l*f,_=l*d,T=n.x,y=n.y,E=n.z;return i[0]=(1-(g+m))*T,i[1]=(u+_)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(u-_)*y,i[5]=(1-(h+m))*y,i[6]=(x+v)*y,i[7]=0,i[8]=(p+M)*E,i[9]=(x-v)*E,i[10]=(1-(h+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Xi.set(i[0],i[1],i[2]).length(),a=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Xn.copy(this);let c=1/s,f=1/a,d=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Zn,l=!1){let c=this.elements,f=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),p,g;if(l)p=s/(a-s),g=a*s/(a-s);else if(o===Zn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===fa)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Zn,l=!1){let c=this.elements,f=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),u=-(n+i)/(n-i),p,g;if(l)p=1/(a-s),g=a/(a-s);else if(o===Zn)p=-2/(a-s),g=-(a+s)/(a-s);else if(o===fa)p=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new k,Xn=new ut,j0=new k(0,0,0),Q0=new k(1,1,1),Wr=new k,mo=new k,bn=new k,jd=new ut,Qd=new Tr,Jn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],f=i[9],d=i[2],h=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,eh=new k,Yi=new Tr,_r=new ut,xo=new k,ea=new k,tm=new k,nm=new Tr,th=new k(1,0,0),nh=new k(0,1,0),rh=new k(0,0,1),ih={type:"added"},rm={type:"removed"},Zi={type:"childadded",child:null},jc={type:"childremoved",child:null},Ft=class r extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new k,t=new Jn,n=new Tr,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Je}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(rh,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(ea,xo,this.up):_r.lookAt(xo,ea,this.up),this.quaternion.setFromRotationMatrix(_r),i&&(_r.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(_r),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ih),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ih),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ft.DEFAULT_UP=new k(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new k,yr=new k,Qc=new k,Mr=new k,Ji=new k,Ki=new k,sh=new k,ef=new k,tf=new k,nf=new k,rf=new ft,sf=new ft,af=new ft,Yr=class r{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Yn.subVectors(i,t),yr.subVectors(n,t),Qc.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(yr),l=Yn.dot(Qc),c=yr.dot(yr),f=yr.dot(Qc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,p=(a*f-o*l)*h;return s.set(1-u-p,p,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Mr)===null?!1:Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mr.x),l.addScaledVector(a,Mr.y),l.addScaledVector(o,Mr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return rf.setScalar(0),sf.setScalar(0),af.setScalar(0),rf.fromBufferAttribute(e,t),sf.fromBufferAttribute(e,n),af.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(rf,s.x),a.addScaledVector(sf,s.y),a.addScaledVector(af,s.z),a}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),yr.subVectors(e,t),Yn.cross(yr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),yr.subVectors(this.a,this.b),Yn.cross(yr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ji.subVectors(i,n),Ki.subVectors(s,n),ef.subVectors(e,n);let l=Ji.dot(ef),c=Ki.dot(ef);if(l<=0&&c<=0)return t.copy(n);tf.subVectors(e,i);let f=Ji.dot(tf),d=Ki.dot(tf);if(f>=0&&d<=f)return t.copy(i);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Ji,a);nf.subVectors(e,s);let u=Ji.dot(nf),p=Ki.dot(nf);if(p>=0&&u<=p)return t.copy(s);let g=u*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ki,o);let x=f*p-u*d;if(x<=0&&d-f>=0&&u-p>=0)return sh.subVectors(s,i),o=(d-f)/(d-f+(u-p)),t.copy(i).addScaledVector(sh,o);let m=1/(x+g+h);return a=g*m,o=h*m,t.copy(n).addScaledVector(Ji,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},go={h:0,s:0,l:0};function of(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=Of(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=of(a,s,e+1/3),this.g=of(a,s,e),this.b=of(a,s,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return nt.workingToColorSpace(Qt.copy(this),e),Math.round(Ze(Qt.r*255,0,255))*65536+Math.round(Ze(Qt.g*255,0,255))*256+Math.round(Ze(Qt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,i=Qt.g,s=Qt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Ct){nt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,i=Qt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qr),this.setHSL(qr.h+e,qr.s+t,qr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qr),e.getHSL(go);let n=oa(qr.h,go.h,t),i=oa(qr.s,go.s,t),s=oa(qr.l,go.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ee;Ee.NAMES=ip;var im=0,ar=class extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=xi,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Bo,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==br&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Jr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cn=class extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new k,vo=new xe,sm=0,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_f,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_f&&(e.usage=this.usage),e}};var pa=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ma=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},am=0,kn=new ut,lf=new Ft,$i=new k,wn=new ir,ta=new ir,Ht=new k,yt=class r extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zf(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return lf.lookAt(e),lf.updateMatrix(),this.applyMatrix4(lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(wn.min,ta.min),wn.expandByPoint(Ht),Ht.addVectors(wn.max,ta.max),wn.expandByPoint(Ht)):(wn.expandByPoint(ta.min),wn.expandByPoint(ta.max))}wn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ht.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ht.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(e,c),Ht.add($i)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let c=new k,f=new k,d=new k,h=new xe,u=new xe,p=new xe,g=new k,x=new k;function m(I,w,S){c.fromBufferAttribute(n,I),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),h.fromBufferAttribute(s,I),u.fromBufferAttribute(s,w),p.fromBufferAttribute(s,S),f.sub(c),d.sub(c),u.sub(h),p.sub(h);let L=1/(u.x*p.y-p.x*u.y);isFinite(L)&&(g.copy(f).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(L),x.copy(d).multiplyScalar(u.x).addScaledVector(f,-p.x).multiplyScalar(L),o[I].add(g),o[w].add(g),o[S].add(g),l[I].add(x),l[w].add(x),l[S].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,w=v.length;I<w;++I){let S=v[I],L=S.start,N=S.count;for(let U=L,A=L+N;U<A;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new k,_=new k,T=new k,y=new k;function E(I){T.fromBufferAttribute(i,I),y.copy(T);let w=o[I];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),_.crossVectors(y,w);let L=_.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,w=v.length;I<w;++I){let S=v[I],L=S.start,N=S.count;for(let U=L,A=L+N;U<A;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new k,s=new k,a=new k,o=new k,l=new k,c=new k,f=new k,d=new k;if(e)for(let h=0,u=e.count;h<u;h+=3){let p=e.getX(h+0),g=e.getX(h+1),x=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),f.subVectors(a,s),d.subVectors(i,s),f.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),d.subVectors(i,s),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,p=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?u=l[g]*o.data.stride+o.offset:u=l[g]*f;for(let m=0;m<f;m++)h[p++]=c[u++]}return new xt(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=e(h,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],d=s[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ah=new ut,hi=new fs,_o=new sr,oh=new k,yo=new k,Mo=new k,So=new k,cf=new k,bo=new k,lh=new k,wo=new k,et=class extends Ft{constructor(e=new yt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){bo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],d=s[l];f!==0&&(cf.fromBufferAttribute(d,e),a?bo.addScaledVector(cf,f):bo.addScaledVector(cf.sub(t),f))}t.add(bo)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),hi.copy(e.ray).recast(e.near),!(_o.containsPoint(hi.origin)===!1&&(hi.intersectSphere(_o,oh)===null||hi.origin.distanceToSquared(oh)>(e.far-e.near)**2))&&(ah.copy(s).invert(),hi.copy(e.ray).applyMatrix4(ah),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let x=h[p],m=a[x.materialIndex],v=Math.max(x.start,u.start),M=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let _=v,T=M;_<T;_+=3){let y=o.getX(_),E=o.getX(_+1),I=o.getX(_+2);i=To(this,m,e,n,c,f,d,y,E,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let x=p,m=g;x<m;x+=3){let v=o.getX(x),M=o.getX(x+1),_=o.getX(x+2);i=To(this,a,e,n,c,f,d,v,M,_),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let x=h[p],m=a[x.materialIndex],v=Math.max(x.start,u.start),M=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let _=v,T=M;_<T;_+=3){let y=_,E=_+1,I=_+2;i=To(this,m,e,n,c,f,d,y,E,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let x=p,m=g;x<m;x+=3){let v=x,M=x+1,_=x+2;i=To(this,a,e,n,c,f,d,v,M,_),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function om(r,e,t,n,i,s,a,o){let l;if(e.side===Nt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===br,o),l===null)return null;wo.copy(o),wo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:r}}function To(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,yo),r.getVertexPosition(l,Mo),r.getVertexPosition(c,So);let f=om(r,e,t,n,yo,Mo,So,lh);if(f){let d=new k;Yr.getBarycoord(lh,yo,Mo,So,d),i&&(f.uv=Yr.getInterpolatedAttribute(i,o,l,c,d,new xe)),s&&(f.uv1=Yr.getInterpolatedAttribute(s,o,l,c,d,new xe)),a&&(f.normal=Yr.getInterpolatedAttribute(a,o,l,c,d,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Yr.getNormal(yo,Mo,So,h.normal),f.face=h,f.barycoord=d}return f}var or=class r extends yt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function p(g,x,m,v,M,_,T,y,E,I,w){let S=_/E,L=T/I,N=_/2,U=T/2,A=y/2,D=E+1,P=I+1,O=0,B=0,G=new k;for(let X=0;X<P;X++){let Y=X*L-U;for(let J=0;J<D;J++){let Ce=J*S-N;G[g]=Ce*v,G[x]=Y*M,G[m]=A,c.push(G.x,G.y,G.z),G[g]=0,G[x]=0,G[m]=y>0?1:-1,f.push(G.x,G.y,G.z),d.push(J/E),d.push(1-X/I),O+=1}}for(let X=0;X<I;X++)for(let Y=0;Y<E;Y++){let J=h+Y+D*X,Ce=h+Y+D*(X+1),ce=h+(Y+1)+D*(X+1),le=h+(Y+1)+D*X;l.push(J,Ce,le),l.push(Ce,ce,le),B+=6}o.addGroup(u,B,w),u+=B,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ci(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(r){let e={};for(let t=0;t<r.length;t++){let n=Ci(r[t]);for(let i in n)e[i]=n[i]}return e}function lm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Vf(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Ir={clone:Ci,merge:en},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xa=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xr=new k,ch=new xe,fh=new xe,Bt=class extends xa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,ch,fh),t.subVectors(fh,ch)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,Qi=1,Ho=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(ji,Qi,e,t);i.layers=this.layers,this.add(i);let s=new Bt(ji,Qi,e,t);s.layers=this.layers,this.add(s);let a=new Bt(ji,Qi,e,t);a.layers=this.layers,this.add(a);let o=new Bt(ji,Qi,e,t);o.layers=this.layers,this.add(o);let l=new Bt(ji,Qi,e,t);l.layers=this.layers,this.add(l);let c=new Bt(ji,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(d,h,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ga=class extends ln{constructor(e=[],t=Ti,n,i,s,a,o,l,c,f){super(e,t,n,i,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Go=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ga(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new or(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:Kn});s.uniforms.tEquirect.value=t;let a=new et(i,s),o=t.minFilter;return t.minFilter===fr&&(t.minFilter=An),new Ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Tn=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},va=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ar=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Kr=class extends ln{constructor(e=null,t=1,n=1,i,s,a,o,l,c=pn,f=pn,d,h){super(null,a,o,l,c,f,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},es=new ut,uh=new ut,Ao=[],dh=new ir,dm=new ut,na=new et,ra=new sr,_a=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),dh.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),ra.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),e.ray.intersectsSphere(ra)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,es),uh.multiplyMatrices(n,es),na.matrixWorld=uh,na.raycast(e,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=s,l.object=this,t.push(l)}Ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(i*this.count),i,this.count,Al,jn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ff=new k,hm=new k,pm=new Je,rr=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ff.subVectors(n,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ff),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pm.getNormalMatrix(e),i=this.coplanarPoint(ff).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new sr,mm=new xe(.5,.5),Co=new k,hs=class{constructor(e=new rr,t=new rr,n=new rr,i=new rr,s=new rr,a=new rr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],d=s[5],h=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],v=s[12],M=s[13],_=s[14],T=s[15];if(i[0].setComponents(c-a,u-f,m-p,T-v).normalize(),i[1].setComponents(c+a,u+f,m+p,T+v).normalize(),i[2].setComponents(c+o,u+d,m+g,T+M).normalize(),i[3].setComponents(c-o,u-d,m-g,T-M).normalize(),n)i[4].setComponents(l,h,x,_).normalize(),i[5].setComponents(c-l,u-h,m-x,T-_).normalize();else if(i[4].setComponents(c-l,u-h,m-x,T-_).normalize(),t===Zn)i[5].setComponents(c+l,u+h,m+x,T+_).normalize();else if(t===fa)i[5].setComponents(l,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);let t=mm.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Co.x=i.normal.x>0?e.max.x:e.min.x,Co.y=i.normal.y>0?e.max.y:e.min.y,Co.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ps=class extends ar{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wo=new k,qo=new k,hh=new ut,ia=new fs,Eo=new sr,uf=new k,ph=new k,Xo=class extends Ft{constructor(e=new yt,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Wo.fromBufferAttribute(t,i-1),qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(qo);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=s,e.ray.intersectsSphere(Eo)===!1)return;hh.copy(i).invert(),ia.copy(e.ray).applyMatrix4(hh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,x=p-1;g<x;g+=c){let m=f.getX(g),v=f.getX(g+1),M=Ro(this,e,ia,l,m,v,g);M&&t.push(M)}if(this.isLineLoop){let g=f.getX(p-1),x=f.getX(u),m=Ro(this,e,ia,l,g,x,p-1);m&&t.push(m)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,x=p-1;g<x;g+=c){let m=Ro(this,e,ia,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=Ro(this,e,ia,l,p-1,u,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ro(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Wo.fromBufferAttribute(o,i),qo.fromBufferAttribute(o,s),t.distanceSqToSegment(Wo,qo,uf,ph)>n)return;uf.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(uf);if(!(c<e.near||c>e.far))return{distance:c,point:ph.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var mh=new k,xh=new k,ya=class extends Xo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)mh.fromBufferAttribute(t,i),xh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mh.distanceTo(xh);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _i=class extends ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gh=new ut,yf=new fs,Po=new sr,Io=new k,ms=class extends Ft{constructor(e=new yt,t=new _i){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=s,e.ray.intersectsSphere(Po)===!1)return;gh.copy(i).invert(),yf.copy(e.ray).applyMatrix4(gh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=h,g=u;p<g;p++){let x=c.getX(p);Io.fromBufferAttribute(d,x),vh(Io,x,l,i,e,t,this)}}else{let h=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=h,g=u;p<g;p++)Io.fromBufferAttribute(d,p),vh(Io,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function vh(r,e,t,n,i,s,a){let o=yf.distanceSqToPoint(r);if(o<t){let l=new k;yf.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var lr=class extends ln{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ma=class extends ln{constructor(e,t,n=Qr,i,s,a,o=pn,l=pn,c,f=as,d=1){if(f!==as&&f!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,s,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sa=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var cn=class r extends yt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let f=[],d=[],h=[],u=[],p=0,g=[],x=n/2,m=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function v(){let _=new k,T=new k,y=0,E=(t-e)/n;for(let I=0;I<=s;I++){let w=[],S=I/s,L=S*(t-e)+e;for(let N=0;N<=i;N++){let U=N/i,A=U*l+o,D=Math.sin(A),P=Math.cos(A);T.x=L*D,T.y=-S*n+x,T.z=L*P,d.push(T.x,T.y,T.z),_.set(D,E,P).normalize(),h.push(_.x,_.y,_.z),u.push(U,1-S),w.push(p++)}g.push(w)}for(let I=0;I<i;I++)for(let w=0;w<s;w++){let S=g[w][I],L=g[w+1][I],N=g[w+1][I+1],U=g[w][I+1];(e>0||w!==0)&&(f.push(S,L,U),y+=3),(t>0||w!==s-1)&&(f.push(L,N,U),y+=3)}c.addGroup(m,y,0),m+=y}function M(_){let T=p,y=new xe,E=new k,I=0,w=_===!0?e:t,S=_===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,x*S,0),h.push(0,S,0),u.push(.5,.5),p++;let L=p;for(let N=0;N<=i;N++){let A=N/i*l+o,D=Math.cos(A),P=Math.sin(A);E.x=w*P,E.y=x*S,E.z=w*D,d.push(E.x,E.y,E.z),h.push(0,S,0),y.x=D*.5+.5,y.y=P*.5*S+.5,u.push(y.x,y.y),p++}for(let N=0;N<i;N++){let U=T+N,A=L+N;_===!0?f.push(A,A+1,U):f.push(A+1,A,U),I+=3}c.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ba=class r extends cn{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wa=class r extends yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),c(n),f(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new k,_=new k,T=new k;for(let y=0;y<t.length;y+=3)u(t[y+0],M),u(t[y+1],_),u(t[y+2],T),l(M,_,T,v)}function l(v,M,_,T){let y=T+1,E=[];for(let I=0;I<=y;I++){E[I]=[];let w=v.clone().lerp(_,I/y),S=M.clone().lerp(_,I/y),L=y-I;for(let N=0;N<=L;N++)N===0&&I===y?E[I][N]=w:E[I][N]=w.clone().lerp(S,N/L)}for(let I=0;I<y;I++)for(let w=0;w<2*(y-I)-1;w++){let S=Math.floor(w/2);w%2===0?(h(E[I][S+1]),h(E[I+1][S]),h(E[I][S])):(h(E[I][S+1]),h(E[I+1][S+1]),h(E[I+1][S]))}}function c(v){let M=new k;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(v),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function f(){let v=new k;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];let _=x(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(_,1-T)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],T=a[v+4],y=Math.max(M,_,T),E=Math.min(M,_,T);y>.9&&E<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function u(v,M){let _=v*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){let v=new k,M=new k,_=new k,T=new k,y=new xe,E=new xe,I=new xe;for(let w=0,S=0;w<s.length;w+=9,S+=6){v.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),y.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),T.copy(v).add(M).add(_).divideScalar(3);let L=x(T);g(y,S+0,v,L),g(E,S+2,M,L),g(I,S+4,_,L)}}function g(v,M,_,T){T<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var yi=class r extends wa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Ta=class r extends wa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Wt=class r extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,f=l+1,d=e/o,h=t/l,u=[],p=[],g=[],x=[];for(let m=0;m<f;m++){let v=m*h-a;for(let M=0;M<c;M++){let _=M*d-s;p.push(_,-v,0),g.push(0,0,1),x.push(M/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+c*m,_=v+c*(m+1),T=v+1+c*(m+1),y=v+1+c*m;u.push(M,_,y),u.push(_,T,y)}this.setIndex(u),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Aa=class r extends yt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],f=[],d=e,h=(t-e)/i,u=new k,p=new xe;for(let g=0;g<=i;g++){for(let x=0;x<=n;x++){let m=s+x/n*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,f.push(p.x,p.y)}d+=h}for(let g=0;g<i;g++){let x=g*(n+1);for(let m=0;m<n;m++){let v=m+x,M=v,_=v+n+1,T=v+n+2,y=v+1;o.push(M,_,y),o.push(_,T,y)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Mi=class r extends yt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new k,h=new k,u=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let v=[],M=m/n,_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let y=T/t;d.x=-e*Math.cos(i+y*s)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(i+y*s)*Math.sin(a+M*o),p.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),x.push(y+_,1-M),v.push(c++)}f.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let M=f[m][v+1],_=f[m][v],T=f[m+1][v],y=f[m+1][v+1];(m!==0||a>0)&&u.push(M,_,y),(m!==n-1||l<Math.PI)&&u.push(_,T,y)}this.setIndex(u),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cr=class r extends yt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],f=new k,d=new k,h=new k;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){let g=p/i*s,x=u/n*Math.PI*2;d.x=(e+t*Math.cos(x))*Math.cos(g),d.y=(e+t*Math.cos(x))*Math.sin(g),d.z=t*Math.sin(x),o.push(d.x,d.y,d.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),h.subVectors(d,f).normalize(),l.push(h.x,h.y,h.z),c.push(p/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){let g=(i+1)*u+p-1,x=(i+1)*(u-1)+p-1,m=(i+1)*(u-1)+p,v=(i+1)*u+p;a.push(g,x,v),a.push(x,m,v)}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ca=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xs=class extends Xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yo=class extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function xm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{r:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jo=class extends Si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mf,endingEnd:mf}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case xf:s=e,o=2*t-n;break;case gf:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xf:a=e,l=2*n-t;break;case gf:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(n-t)/(i-t),g=p*p,x=g*p,m=-h*x+2*h*g-h*p,v=(1+h)*x+(-1.5-2*h)*g+(-.5+h)*p+1,M=(-1-u)*x+(1.5+u)*g+.5*p,_=u*x-u*g;for(let T=0;T!==o;++T)s[T]=m*a[f+T]+v*a[c+T]+M*a[l+T]+_*a[d+T];return s}},Ko=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(i-t),d=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*f;return s}},$o=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&xm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,h=d-n,u=d+n;for(let p=0;p!==n;++p){let g=t[d+p];if(g!==t[h+p]||g!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)t[h+u]=t[d+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ko;var $r=class extends En{constructor(e,t,n){super(e,t,n)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=la;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};jo.prototype.ValueTypeName="color";var Qo=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Qo.prototype.ValueTypeName="number";var el=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let f=c+o;c!==f;c+=4)Tr.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ea=class extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends En{constructor(e,t,n){super(e,t,n)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=la;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};tl.prototype.ValueTypeName="vector";var nl=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sp=new nl,rl=class{constructor(e){this.manager=e!==void 0?e:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bi=class extends gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},df=new ut,_h=new k,yh=new k,il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_h.setFromMatrixPosition(e.matrixWorld),t.position.copy(_h),yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yh),t.updateMatrixWorld(),df.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(df,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mh=new ut,sa=new k,hf=new k,Mf=class extends il{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(sa),hf.copy(n.position),hf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hf),n.updateMatrixWorld(),i.makeTranslation(-sa.x,-sa.y,-sa.z),Mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh,n.coordinateSystem,n.reversedDepth)}},mn=class extends gs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wi=class extends xa{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sf=class extends il{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Sf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ra=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Hf="\\[\\]\\.:\\/",gm=new RegExp("["+Hf+"]","g"),Gf="[^"+Hf+"]",vm="[^"+Hf.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",Gf),ym=/(WCOD+)?/.source.replace("WCOD",vm),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gf),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gf),bm=new RegExp("^"+_m+ym+Mm+Sm+"$"),wm=["material","materials","bones","map"],bf=class{constructor(e,t,n){let i=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(e){let t=bm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);wm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=bf;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var Sh=new k,Lo=new k,ts=new k,ns=new k,pf=new k,Tm=new k,Am=new k,Pa=class{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Sh.subVectors(e,this.start),Lo.subVectors(this.end,this.start);let n=Lo.dot(Lo),s=Lo.dot(Sh)/n;return t&&(s=Ze(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Tm,n=Am){let i=10000000000000001e-32,s,a,o=this.start,l=e.start,c=this.end,f=e.end;ts.subVectors(c,o),ns.subVectors(f,l),pf.subVectors(o,l);let d=ts.dot(ts),h=ns.dot(ns),u=ns.dot(pf);if(d<=i&&h<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(d<=i)s=0,a=u/h,a=Ze(a,0,1);else{let p=ts.dot(pf);if(h<=i)a=0,s=Ze(-p/d,0,1);else{let g=ts.dot(ns),x=d*h-g*g;x!==0?s=Ze((g*u-p*h)/x,0,1):s=0,a=(g*s+u)/h,a<0?(a=0,s=Ze(-p/d,0,1)):a>1&&(a=1,s=Ze((g-p)/d,0,1))}}return t.copy(o).add(ts.multiplyScalar(s)),n.copy(l).add(ns.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Wf(r,e,t,n){let i=Cm(n);switch(t){case Lf:return r*e;case Al:return r*e/i.components*i.byteLength;case Cl:return r*e/i.components*i.byteLength;case Ff:return r*e*2/i.components*i.byteLength;case El:return r*e*2/i.components*i.byteLength;case Uf:return r*e*3/i.components*i.byteLength;case zn:return r*e*4/i.components*i.byteLength;case Rl:return r*e*4/i.components*i.byteLength;case Ua:case Fa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ba:case Na:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Il:case Ll:return Math.max(r,16)*Math.max(e,8)/4;case Pl:case Dl:return Math.max(r,8)*Math.max(e,8)/2;case Ul:case Fl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Bl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case $l:case jl:case Ql:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case nc:case rc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cm(r){switch(r){case $n:case Rf:return{byteLength:1,components:1};case _s:case Pf:case xn:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case Qr:case bl:case jn:return{byteLength:4,components:1};case If:case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Um(r){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,f);else{d.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<d.length;u++){let p=d[h],g=d[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,d[h]=g)}d.length=h+1;for(let u=0,p=d.length;u<p;u++){let g=d[u];r.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ix=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,sx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ax=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Cx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Lx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ux=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,_g=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,t1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n1=`#define PHONG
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
}`,r1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,i1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,a1=`#define TOON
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
}`,o1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,u1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,d1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Fm,alphahash_pars_fragment:Bm,alphamap_fragment:Nm,alphamap_pars_fragment:km,alphatest_fragment:Om,alphatest_pars_fragment:zm,aomap_fragment:Vm,aomap_pars_fragment:Hm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:qm,beginnormal_vertex:Xm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:ex,color_pars_fragment:tx,color_pars_vertex:nx,color_vertex:rx,common:ix,cube_uv_reflection_fragment:sx,defaultnormal_vertex:ax,displacementmap_pars_vertex:ox,displacementmap_vertex:lx,emissivemap_fragment:cx,emissivemap_pars_fragment:fx,colorspace_fragment:ux,colorspace_pars_fragment:dx,envmap_fragment:hx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Cx,envmap_vertex:gx,fog_vertex:vx,fog_pars_vertex:_x,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:bx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:Tx,lights_pars_begin:Ax,lights_toon_fragment:Ex,lights_toon_pars_fragment:Rx,lights_phong_fragment:Px,lights_phong_pars_fragment:Ix,lights_physical_fragment:Dx,lights_physical_pars_fragment:Lx,lights_fragment_begin:Ux,lights_fragment_maps:Fx,lights_fragment_end:Bx,logdepthbuf_fragment:Nx,logdepthbuf_pars_fragment:kx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:zx,map_fragment:Vx,map_pars_fragment:Hx,map_particle_fragment:Gx,map_particle_pars_fragment:Wx,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:Yx,morphcolor_vertex:Zx,morphnormal_vertex:Jx,morphtarget_pars_vertex:Kx,morphtarget_vertex:$x,normal_fragment_begin:jx,normal_fragment_maps:Qx,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:fg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:hg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:gg,shadowmap_vertex:vg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Cg,transmission_fragment:Eg,transmission_pars_fragment:Rg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Dg,worldpos_vertex:Lg,background_vert:Ug,background_frag:Fg,backgroundCube_vert:Bg,backgroundCube_frag:Ng,cube_vert:kg,cube_frag:Og,depth_vert:zg,depth_frag:Vg,distanceRGBA_vert:Hg,distanceRGBA_frag:Gg,equirect_vert:Wg,equirect_frag:qg,linedashed_vert:Xg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:Kg,meshlambert_frag:$g,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:e1,meshnormal_frag:t1,meshphong_vert:n1,meshphong_frag:r1,meshphysical_vert:i1,meshphysical_frag:s1,meshtoon_vert:a1,meshtoon_frag:o1,points_vert:l1,points_frag:c1,shadow_vert:f1,shadow_frag:u1,sprite_vert:d1,sprite_frag:h1},ye={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ur={basic:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ee(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:en([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:en([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ee(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:en([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:en([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:en([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:en([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:en([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:en([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:en([ye.common,ye.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:en([ye.lights,ye.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ur.physical={uniforms:en([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var ic={r:0,b:0,g:0},Ei=new Jn,p1=new ut;function m1(r,e,t,n,i,s,a){let o=new Ee(0),l=s===!0?0:1,c,f,d=null,h=0,u=null;function p(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function g(M){let _=!1,T=p(M);T===null?m(o,l):T&&T.isColor&&(m(T,1),_=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(M,_){let T=p(_);T&&(T.isCubeTexture||T.mapping===Da)?(f===void 0&&(f=new et(new or(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Ci(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Ei.copy(_.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(Ei)),f.material.toneMapped=nt.getTransfer(T.colorSpace)!==at,(d!==T||h!==T.version||u!==r.toneMapping)&&(f.material.needsUpdate=!0,d=T,h=T.version,u=r.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new et(new Wt(2,2),new Mt({name:"BackgroundMaterial",uniforms:Ci(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(T.colorSpace)!==at,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,d=T,h=T.version,u=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(ic,Vf(r)),n.buffers.color.setClear(ic.r,ic.g,ic.b,_,a)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:g,addToRenderList:x,dispose:v}}function x1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,a=!1;function o(S,L,N,U,A){let D=!1,P=d(U,N,L);s!==P&&(s=P,c(s.object)),D=u(S,U,N,A),D&&p(S,U,N,A),A!==null&&e.update(A,r.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(S,L,N,U),A!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function f(S){return r.deleteVertexArray(S)}function d(S,L,N){let U=N.wireframe===!0,A=n[S.id];A===void 0&&(A={},n[S.id]=A);let D=A[L.id];D===void 0&&(D={},A[L.id]=D);let P=D[U];return P===void 0&&(P=h(l()),D[U]=P),P}function h(S){let L=[],N=[],U=[];for(let A=0;A<t;A++)L[A]=0,N[A]=0,U[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:U,object:S,attributes:{},index:null}}function u(S,L,N,U){let A=s.attributes,D=L.attributes,P=0,O=N.getAttributes();for(let B in O)if(O[B].location>=0){let X=A[B],Y=D[B];if(Y===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),X===void 0||X.attribute!==Y||Y&&X.data!==Y.data)return!0;P++}return s.attributesNum!==P||s.index!==U}function p(S,L,N,U){let A={},D=L.attributes,P=0,O=N.getAttributes();for(let B in O)if(O[B].location>=0){let X=D[B];X===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(X=S.instanceColor));let Y={};Y.attribute=X,X&&X.data&&(Y.data=X.data),A[B]=Y,P++}s.attributes=A,s.attributesNum=P,s.index=U}function g(){let S=s.newAttributes;for(let L=0,N=S.length;L<N;L++)S[L]=0}function x(S){m(S,0)}function m(S,L){let N=s.newAttributes,U=s.enabledAttributes,A=s.attributeDivisors;N[S]=1,U[S]===0&&(r.enableVertexAttribArray(S),U[S]=1),A[S]!==L&&(r.vertexAttribDivisor(S,L),A[S]=L)}function v(){let S=s.newAttributes,L=s.enabledAttributes;for(let N=0,U=L.length;N<U;N++)L[N]!==S[N]&&(r.disableVertexAttribArray(N),L[N]=0)}function M(S,L,N,U,A,D,P){P===!0?r.vertexAttribIPointer(S,L,N,A,D):r.vertexAttribPointer(S,L,N,U,A,D)}function _(S,L,N,U){g();let A=U.attributes,D=N.getAttributes(),P=L.defaultAttributeValues;for(let O in D){let B=D[O];if(B.location>=0){let G=A[O];if(G===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){let X=G.normalized,Y=G.itemSize,J=e.get(G);if(J===void 0)continue;let Ce=J.buffer,ce=J.type,le=J.bytesPerElement,K=ce===r.INT||ce===r.UNSIGNED_INT||G.gpuType===bl;if(G.isInterleavedBufferAttribute){let Z=G.data,fe=Z.stride,_e=G.offset;if(Z.isInstancedInterleavedBuffer){for(let ge=0;ge<B.locationSize;ge++)m(B.location+ge,Z.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ge=0;ge<B.locationSize;ge++)x(B.location+ge);r.bindBuffer(r.ARRAY_BUFFER,Ce);for(let ge=0;ge<B.locationSize;ge++)M(B.location+ge,Y/B.locationSize,ce,X,fe*le,(_e+Y/B.locationSize*ge)*le,K)}else{if(G.isInstancedBufferAttribute){for(let Z=0;Z<B.locationSize;Z++)m(B.location+Z,G.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Z=0;Z<B.locationSize;Z++)x(B.location+Z);r.bindBuffer(r.ARRAY_BUFFER,Ce);for(let Z=0;Z<B.locationSize;Z++)M(B.location+Z,Y/B.locationSize,ce,X,Y*le,Y/B.locationSize*Z*le,K)}}else if(P!==void 0){let X=P[O];if(X!==void 0)switch(X.length){case 2:r.vertexAttrib2fv(B.location,X);break;case 3:r.vertexAttrib3fv(B.location,X);break;case 4:r.vertexAttrib4fv(B.location,X);break;default:r.vertexAttrib1fv(B.location,X)}}}}v()}function T(){I();for(let S in n){let L=n[S];for(let N in L){let U=L[N];for(let A in U)f(U[A].object),delete U[A];delete L[N]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let N in L){let U=L[N];for(let A in U)f(U[A].object),delete U[A];delete L[N]}delete n[S.id]}function E(S){for(let L in n){let N=n[L];if(N[S.id]===void 0)continue;let U=N[S.id];for(let A in U)f(U[A].object),delete U[A];delete N[S.id]}}function I(){w(),a=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function g1(r,e,t){let n;function i(c){n=c}function s(c,f){r.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,d){d!==0&&(r.drawArraysInstanced(n,c,f,d),t.update(f,n,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let u=0;for(let p=0;p<d;p++)u+=f[p];t.update(u,n,1)}function l(c,f,d,h){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)a(c[p],f[p],h[p]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g]*h[g];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function v1(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==zn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==$n&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==jn&&!I)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,y=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:y}}function _1(r){let e=this,t=null,n=0,i=!1,s=!1,a=new rr,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||i;return i=h,n=d.length,u},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,u){let p=d.clippingPlanes,g=d.clipIntersection,x=d.clipShadows,m=r.get(d);if(!i||p===null||p.length===0||s&&!x)s?f(null):c();else{let v=s?0:n,M=v*4,_=m.clippingState||null;l.value=_,_=f(p,h,M,u);for(let T=0;T!==M;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,u,p){let g=d!==null?d.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=u+g*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let M=0,_=u;M!==g;++M,_+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function y1(r){let e=new WeakMap;function t(a,o){return o===yl?a.mapping=Ti:o===Ml&&(a.mapping=Ai),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yl||o===Ml)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Go(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ts=4,ap=[.125,.215,.35,.446,.526,.582],Ii=20,qf=new wi,op=new Ee,Xf=null,Yf=0,Zf=0,Jf=!1,Pi=(1+Math.sqrt(5))/2,ws=1/Pi,lp=[new k(-Pi,ws,0),new k(Pi,ws,0),new k(-ws,0,Pi),new k(ws,0,Pi),new k(0,Pi,-ws),new k(0,Pi,ws),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],M1=new k,Cs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=M1}=s;Xf=this._renderer.getRenderTarget(),Yf=this._renderer.getActiveCubeFace(),Zf=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xf,Yf,Zf),this._renderer.xr.enabled=Jf,e.scissorTest=!1,sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ti||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xf=this._renderer.getRenderTarget(),Yf=this._renderer.getActiveCubeFace(),Zf=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:xn,format:zn,colorSpace:vi,depthBuffer:!1},i=cp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S1(s)),this._blurMaterial=b1(s,e,t)}return i}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,qf)}_sceneToCubeUV(e,t,n,i,s){let l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(op),d.toneMapping=Rr,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let g=new Cn({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),x=new et(new or,g),m=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,m=!0):(g.color.copy(op),m=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[M],s.y,s.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[M]));let T=this._cubeSize;sc(i,_*T,M>2?T:0,T,T),d.setRenderTarget(i),m&&d.render(x,l),d.render(e,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ti||e.mapping===Ai;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fp());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;sc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,qf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lp[(i-s-1)%lp.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new et(this._lodPlanes[i],c),h=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Ii-1),g=s/p,x=isFinite(s)?1+Math.floor(f*g):Ii;x>Ii&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ii}`);let m=[],v=0;for(let E=0;E<Ii;++E){let I=E/g,w=Math.exp(-I*I/2);m.push(w),E===0?v+=w:E<x&&(v+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;h.envMap.value=e.texture,h.samples.value=x,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:M}=this;h.dTheta.value=p,h.mipInt.value=M-n;let _=this._sizeLods[i],T=3*_*(i>M-Ts?i-M+Ts:0),y=4*(this._cubeSize-_);sc(t,T,y,3*_,2*_),l.setRenderTarget(t),l.render(d,qf)}};function S1(r){let e=[],t=[],n=[],i=r,s=r-Ts+1+ap.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>r-Ts?l=ap[a-r+Ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,p=6,g=3,x=2,m=1,v=new Float32Array(g*p*u),M=new Float32Array(x*p*u),_=new Float32Array(m*p*u);for(let y=0;y<u;y++){let E=y%3*2/3-1,I=y>2?0:-1,w=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];v.set(w,g*p*y),M.set(h,x*p*y);let S=[y,y,y,y,y,y];_.set(S,m*p*y)}let T=new yt;T.setAttribute("position",new xt(v,g)),T.setAttribute("uv",new xt(M,x)),T.setAttribute("faceIndex",new xt(_,m)),e.push(T),i>Ts&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cp(r,e,t){let n=new Gt(r,e,t);return n.texture.mapping=Da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function b1(r,e,t){let n=new Float32Array(Ii),i=new k(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function fp(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function up(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function w1(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===yl||l===Ml,f=l===Ti||l===Ai;if(c||f){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Cs(r)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return c&&u&&u.height>0||f&&u&&i(u)?(t===null&&(t=new Cs(r)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function T1(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function A1(r,e,t,n){let i={},s=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete i[h.id];let u=s.get(h);u&&(e.remove(u),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let u in h)e.update(h[u],r.ARRAY_BUFFER)}function c(d){let h=[],u=d.index,p=d.attributes.position,g=0;if(u!==null){let v=u.array;g=u.version;for(let M=0,_=v.length;M<_;M+=3){let T=v[M+0],y=v[M+1],E=v[M+2];h.push(T,y,y,E,E,T)}}else if(p!==void 0){let v=p.array;g=p.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let T=M+0,y=M+1,E=M+2;h.push(T,y,y,E,E,T)}}else return;let x=new(zf(h)?ma:pa)(h,1);x.version=g;let m=s.get(d);m&&e.remove(m),s.set(d,x)}function f(d){let h=s.get(d);if(h){let u=d.index;u!==null&&h.version<u.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function C1(r,e,t){let n;function i(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,u){r.drawElements(n,u,s,h*a),t.update(u,n,1)}function c(h,u,p){p!==0&&(r.drawElementsInstanced(n,u,s,h*a,p),t.update(u,n,p))}function f(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,h,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];t.update(x,n,1)}function d(h,u,p,g){if(p===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<h.length;m++)c(h[m]/a,u[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,u,0,s,h,0,g,0,p);let m=0;for(let v=0;v<p;v++)m+=u[v]*g[v];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function E1(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function R1(r,e,t){let n=new WeakMap,i=new ft;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let _=o.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*T*4*d),E=new da(y,_,T,d);E.type=jn,E.needsUpdate=!0;let I=M*4;for(let S=0;S<d;S++){let L=x[S],N=m[S],U=v[S],A=_*T*4*S;for(let D=0;D<L.count;D++){let P=D*I;u===!0&&(i.fromBufferAttribute(L,D),y[A+P+0]=i.x,y[A+P+1]=i.y,y[A+P+2]=i.z,y[A+P+3]=0),p===!0&&(i.fromBufferAttribute(N,D),y[A+P+4]=i.x,y[A+P+5]=i.y,y[A+P+6]=i.z,y[A+P+7]=0),g===!0&&(i.fromBufferAttribute(U,D),y[A+P+8]=i.x,y[A+P+9]=i.y,y[A+P+10]=i.z,y[A+P+11]=U.itemSize===4?i.w:1)}}h={count:d,texture:E,size:new xe(_,T)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function P1(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,f=l.geometry,d=e.get(l,f);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Pp=new ln,dp=new Ma(1,1),Ip=new da,Dp=new Vo,Lp=new ga,hp=[],pp=[],mp=new Float32Array(16),xp=new Float32Array(9),gp=new Float32Array(4);function Es(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=hp[i];if(s===void 0&&(s=new Float32Array(i),hp[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Ot(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function zt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function lc(r,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function I1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function D1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;r.uniform2fv(this.addr,e),zt(t,e)}}function L1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;r.uniform3fv(this.addr,e),zt(t,e)}}function U1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;r.uniform4fv(this.addr,e),zt(t,e)}}function F1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;gp.set(n),r.uniformMatrix2fv(this.addr,!1,gp),zt(t,n)}}function B1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;xp.set(n),r.uniformMatrix3fv(this.addr,!1,xp),zt(t,n)}}function N1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;mp.set(n),r.uniformMatrix4fv(this.addr,!1,mp),zt(t,n)}}function k1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function O1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;r.uniform2iv(this.addr,e),zt(t,e)}}function z1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;r.uniform3iv(this.addr,e),zt(t,e)}}function V1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;r.uniform4iv(this.addr,e),zt(t,e)}}function H1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function G1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;r.uniform2uiv(this.addr,e),zt(t,e)}}function W1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;r.uniform3uiv(this.addr,e),zt(t,e)}}function q1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;r.uniform4uiv(this.addr,e),zt(t,e)}}function X1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(dp.compareFunction=Nf,s=dp):s=Pp,t.setTexture2D(e||s,i)}function Y1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Dp,i)}function Z1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Lp,i)}function J1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ip,i)}function K1(r){switch(r){case 5126:return I1;case 35664:return D1;case 35665:return L1;case 35666:return U1;case 35674:return F1;case 35675:return B1;case 35676:return N1;case 5124:case 35670:return k1;case 35667:case 35671:return O1;case 35668:case 35672:return z1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return G1;case 36295:return W1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}function $1(r,e){r.uniform1fv(this.addr,e)}function j1(r,e){let t=Es(e,this.size,2);r.uniform2fv(this.addr,t)}function Q1(r,e){let t=Es(e,this.size,3);r.uniform3fv(this.addr,t)}function ev(r,e){let t=Es(e,this.size,4);r.uniform4fv(this.addr,t)}function tv(r,e){let t=Es(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function nv(r,e){let t=Es(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function rv(r,e){let t=Es(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function iv(r,e){r.uniform1iv(this.addr,e)}function sv(r,e){r.uniform2iv(this.addr,e)}function av(r,e){r.uniform3iv(this.addr,e)}function ov(r,e){r.uniform4iv(this.addr,e)}function lv(r,e){r.uniform1uiv(this.addr,e)}function cv(r,e){r.uniform2uiv(this.addr,e)}function fv(r,e){r.uniform3uiv(this.addr,e)}function uv(r,e){r.uniform4uiv(this.addr,e)}function dv(r,e,t){let n=this.cache,i=e.length,s=lc(t,i);Ot(n,s)||(r.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Pp,s[a])}function hv(r,e,t){let n=this.cache,i=e.length,s=lc(t,i);Ot(n,s)||(r.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Dp,s[a])}function pv(r,e,t){let n=this.cache,i=e.length,s=lc(t,i);Ot(n,s)||(r.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Lp,s[a])}function mv(r,e,t){let n=this.cache,i=e.length,s=lc(t,i);Ot(n,s)||(r.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ip,s[a])}function xv(r){switch(r){case 5126:return $1;case 35664:return j1;case 35665:return Q1;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return rv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return fv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var $f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}},jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xv(t.type)}},Qf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Kf=/(\w+)(\])?(\[|\.)?/g;function vp(r,e){r.seq.push(e),r.map[e.id]=e}function gv(r,e,t){let n=r.name,i=n.length;for(Kf.lastIndex=0;;){let s=Kf.exec(n),a=Kf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){vp(t,c===void 0?new $f(o,r,e):new jf(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new Qf(o),vp(t,d)),t=d}}}var As=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);gv(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function _p(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var vv=37297,_v=0;function yv(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yp=new Je;function Mv(r){nt._getMatrix(yp,nt.workingColorSpace,r);let e=`mat3( ${yp.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(r)){case ca:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Mp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+yv(r.getShaderSource(e),o)}else return s}function Sv(r,e){let t=Mv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bv(r,e){let t;switch(e){case pl:t="Linear";break;case ml:t="Reinhard";break;case xl:t="Cineon";break;case vs:t="ACESFilmic";break;case vl:t="AgX";break;case _l:t="Neutral";break;case gl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new k;function wv(){nt.getLuminanceCoefficients(ac);let r=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Av(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ka(r){return r!==""}function Sp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(r){return r.replace(Ev,Pv)}var Rv=new Map;function Pv(r,e){let t=$e[e];if(t===void 0){let n=Rv.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return eu(t)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(r){return r.replace(Iv,Dv)}function Dv(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Tp(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lv(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ia?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===al?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===cr&&(e="SHADOWMAP_TYPE_VSM"),e}function Uv(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ti:case Ai:e="ENVMAP_TYPE_CUBE";break;case Da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fv(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Ai&&(e="ENVMAP_MODE_REFRACTION"),e}function Bv(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Cf:e="ENVMAP_BLENDING_MULTIPLY";break;case Gh:e="ENVMAP_BLENDING_MIX";break;case Wh:e="ENVMAP_BLENDING_ADD";break}return e}function Nv(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kv(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Lv(t),c=Uv(t),f=Fv(t),d=Bv(t),h=Nv(t),u=Tv(t),p=Av(s),g=i.createProgram(),x,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ka).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(x=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rr?"#define TONE_MAPPING":"",t.toneMapping!==Rr?$e.tonemapping_pars_fragment:"",t.toneMapping!==Rr?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Sv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),a=eu(a),a=Sp(a,t),a=bp(a,t),o=eu(o),o=Sp(o,t),o=bp(o,t),a=wp(a),o=wp(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=v+x+a,_=v+m+o,T=_p(i,i.VERTEX_SHADER,M),y=_p(i,i.FRAGMENT_SHADER,_);i.attachShader(g,T),i.attachShader(g,y),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(L){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(g)||"",U=i.getShaderInfoLog(T)||"",A=i.getShaderInfoLog(y)||"",D=N.trim(),P=U.trim(),O=A.trim(),B=!0,G=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,T,y);else{let X=Mp(i,T,"vertex"),Y=Mp(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+X+`
`+Y)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(P===""||O==="")&&(G=!1);G&&(L.diagnostics={runnable:B,programLog:D,vertexShader:{log:P,prefix:x},fragmentShader:{log:O,prefix:m}})}i.deleteShader(T),i.deleteShader(y),I=new As(i,g),w=Cv(i,g)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,vv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=y,this}var Ov=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=Ov++,this.code=e,this.usedTimes=0}};function zv(r,e,t,n,i,s,a){let o=new ha,l=new tu,c=new Set,f=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,S,L,N,U){let A=N.fog,D=U.geometry,P=w.isMeshStandardMaterial?N.environment:null,O=(w.isMeshStandardMaterial?t:e).get(w.envMap||P),B=O&&O.mapping===Da?O.image.height:null,G=p[w.type];w.precision!==null&&(u=i.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=X!==void 0?X.length:0,J=0;D.morphAttributes.position!==void 0&&(J=1),D.morphAttributes.normal!==void 0&&(J=2),D.morphAttributes.color!==void 0&&(J=3);let Ce,ce,le,K;if(G){let ot=ur[G];Ce=ot.vertexShader,ce=ot.fragmentShader}else Ce=w.vertexShader,ce=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);let Z=r.getRenderTarget(),fe=r.state.buffers.depth.getReversed(),_e=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,Me=!!w.map,ze=!!w.matcap,F=!!O,Re=!!w.aoMap,Fe=!!w.lightMap,Pe=!!w.bumpMap,ie=!!w.normalMap,re=!!w.displacementMap,$=!!w.emissiveMap,H=!!w.metalnessMap,ae=!!w.roughnessMap,ee=w.anisotropy>0,C=w.clearcoat>0,b=w.dispersion>0,z=w.iridescence>0,j=w.sheen>0,se=w.transmission>0,te=ee&&!!w.anisotropyMap,De=C&&!!w.clearcoatMap,pe=C&&!!w.clearcoatNormalMap,Ae=C&&!!w.clearcoatRoughnessMap,Ue=z&&!!w.iridescenceMap,de=z&&!!w.iridescenceThicknessMap,Se=j&&!!w.sheenColorMap,He=j&&!!w.sheenRoughnessMap,ke=!!w.specularMap,be=!!w.specularColorMap,Ke=!!w.specularIntensityMap,V=se&&!!w.transmissionMap,me=se&&!!w.thicknessMap,ve=!!w.gradientMap,Le=!!w.alphaMap,ue=w.alphaTest>0,oe=!!w.alphaHash,Ne=!!w.extensions,Ye=Rr;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ye=r.toneMapping);let mt={shaderID:G,shaderType:w.type,shaderName:w.name,vertexShader:Ce,fragmentShader:ce,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:_e,instancingColor:_e&&U.instanceColor!==null,instancingMorph:_e&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:vi,alphaToCoverage:!!w.alphaToCoverage,map:Me,matcap:ze,envMap:F,envMapMode:F&&O.mapping,envMapCubeUVHeight:B,aoMap:Re,lightMap:Fe,bumpMap:Pe,normalMap:ie,displacementMap:h&&re,emissiveMap:$,normalMapObjectSpace:ie&&w.normalMapType===Zh,normalMapTangentSpace:ie&&w.normalMapType===Bf,metalnessMap:H,roughnessMap:ae,anisotropy:ee,anisotropyMap:te,clearcoat:C,clearcoatMap:De,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ae,dispersion:b,iridescence:z,iridescenceMap:Ue,iridescenceThicknessMap:de,sheen:j,sheenColorMap:Se,sheenRoughnessMap:He,specularMap:ke,specularColorMap:be,specularIntensityMap:Ke,transmission:se,transmissionMap:V,thicknessMap:me,gradientMap:ve,opaque:w.transparent===!1&&w.blending===xi&&w.alphaToCoverage===!1,alphaMap:Le,alphaTest:ue,alphaHash:oe,combine:w.combine,mapUv:Me&&g(w.map.channel),aoMapUv:Re&&g(w.aoMap.channel),lightMapUv:Fe&&g(w.lightMap.channel),bumpMapUv:Pe&&g(w.bumpMap.channel),normalMapUv:ie&&g(w.normalMap.channel),displacementMapUv:re&&g(w.displacementMap.channel),emissiveMapUv:$&&g(w.emissiveMap.channel),metalnessMapUv:H&&g(w.metalnessMap.channel),roughnessMapUv:ae&&g(w.roughnessMap.channel),anisotropyMapUv:te&&g(w.anisotropyMap.channel),clearcoatMapUv:De&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:He&&g(w.sheenRoughnessMap.channel),specularMapUv:ke&&g(w.specularMap.channel),specularColorMapUv:be&&g(w.specularColorMap.channel),specularIntensityMapUv:Ke&&g(w.specularIntensityMap.channel),transmissionMapUv:V&&g(w.transmissionMap.channel),thicknessMapUv:me&&g(w.thicknessMap.channel),alphaMapUv:Le&&g(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ie||ee),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Me||Le),fog:!!A,useFog:w.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:U.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Me&&w.map.isVideoTexture===!0&&nt.getTransfer(w.map.colorSpace)===at,decodeVideoTextureEmissive:$&&w.emissiveMap.isVideoTexture===!0&&nt.getTransfer(w.emissiveMap.colorSpace)===at,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===kt,flipSided:w.side===Nt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ne&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&w.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function m(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(v(S,w),M(S,w),S.push(r.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let S=p[w.type],L;if(S){let N=ur[S];L=Ir.clone(N.uniforms)}else L=w.uniforms;return L}function T(w,S){let L;for(let N=0,U=f.length;N<U;N++){let A=f[N];if(A.cacheKey===S){L=A,++L.usedTimes;break}}return L===void 0&&(L=new kv(r,S,w,s),f.push(L)),L}function y(w){if(--w.usedTimes===0){let S=f.indexOf(w);f[S]=f[f.length-1],f.pop(),w.destroy()}}function E(w){l.remove(w)}function I(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:f,dispose:I}}function Vv(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Hv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ap(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Cp(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d,h,u,p,g,x){let m=r[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:u,groupOrder:p,renderOrder:d.renderOrder,z:g,group:x},r[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=u,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=g,m.group=x),e++,m}function o(d,h,u,p,g,x){let m=a(d,h,u,p,g,x);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):t.push(m)}function l(d,h,u,p,g,x){let m=a(d,h,u,p,g,x);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):t.unshift(m)}function c(d,h){t.length>1&&t.sort(d||Hv),n.length>1&&n.sort(h||Ap),i.length>1&&i.sort(h||Ap)}function f(){for(let d=e,h=r.length;d<h;d++){let u=r[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:c}}function Gv(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Cp,r.set(n,[a])):i>=s.length?(a=new Cp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Wv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ee};break;case"SpotLight":t={position:new k,direction:new k,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function qv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Xv=0;function Yv(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Zv(r){let e=new Wv,t=qv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,s=new ut,a=new ut;function o(c){let f=0,d=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,p=0,g=0,x=0,m=0,v=0,M=0,_=0,T=0,y=0,E=0;c.sort(Yv);for(let w=0,S=c.length;w<S;w++){let L=c[w],N=L.color,U=L.intensity,A=L.distance,D=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=N.r*U,d+=N.g*U,h+=N.b*U;else if(L.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(L.sh.coefficients[P],U);E++}else if(L.isDirectionalLight){let P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,B=t.get(L);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=D,n.directionalShadowMatrix[u]=L.shadow.matrix,v++}n.directional[u]=P,u++}else if(L.isSpotLight){let P=e.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(N).multiplyScalar(U),P.distance=A,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,n.spot[g]=P;let O=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,O.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[g]=O.matrix,L.castShadow){let B=t.get(L);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=D,_++}g++}else if(L.isRectAreaLight){let P=e.get(L);P.color.copy(N).multiplyScalar(U),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=P,x++}else if(L.isPointLight){let P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),P.distance=L.distance,P.decay=L.decay,L.castShadow){let O=L.shadow,B=t.get(L);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=L.shadow.matrix,M++}n.point[p]=P,p++}else if(L.isHemisphereLight){let P=e.get(L);P.skyColor.copy(L.color).multiplyScalar(U),P.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[m]=P,m++}}x>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.directionalLength!==u||I.pointLength!==p||I.spotLength!==g||I.rectAreaLength!==x||I.hemiLength!==m||I.numDirectionalShadows!==v||I.numPointShadows!==M||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-y,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,I.directionalLength=u,I.pointLength=p,I.spotLength=g,I.rectAreaLength=x,I.hemiLength=m,I.numDirectionalShadows=v,I.numPointShadows=M,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=E,n.version=Xv++)}function l(c,f){let d=0,h=0,u=0,p=0,g=0,x=f.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let M=c[m];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(x),d++}else if(M.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(x),u++}else if(M.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),a.identity(),s.copy(M.matrixWorld),s.premultiply(x),a.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),h++}else if(M.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Ep(r){let e=new Zv(r),t=[],n=[];function i(f){c.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Jv(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Ep(r),e.set(i,[o])):s>=a.length?(o=new Ep(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function jv(r,e,t){let n=new hs,i=new xe,s=new xe,a=new ft,o=new Yo({depthPacking:Yh}),l=new Zo,c={},f=t.maxTextureSize,d={[br]:Nt,[Nt]:br,[kt]:kt},h=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Kv,fragmentShader:$v}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new et(p,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let m=this.type;this.render=function(y,E,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;let w=r.getRenderTarget(),S=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Kn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=m!==cr&&this.type===cr,A=m===cr&&this.type!==cr;for(let D=0,P=y.length;D<P;D++){let O=y[D],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let G=B.getFrameExtents();if(i.multiply(G),s.copy(B.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/G.x),i.x=s.x*G.x,B.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/G.y),i.y=s.y*G.y,B.mapSize.y=s.y)),B.map===null||U===!0||A===!0){let Y=this.type!==cr?{minFilter:pn,magFilter:pn}:{};B.map!==null&&B.map.dispose(),B.map=new Gt(i.x,i.y,Y),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();let X=B.getViewportCount();for(let Y=0;Y<X;Y++){let J=B.getViewport(Y);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),N.viewport(a),B.updateMatrices(O,Y),n=B.getFrustum(),_(E,I,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===cr&&v(B,I),B.needsUpdate=!1}m=this.type,x.needsUpdate=!1,r.setRenderTarget(w,S,L)};function v(y,E){let I=e.update(g);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Gt(i.x,i.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,r.setRenderTarget(y.mapPass),r.clear(),r.renderBufferDirect(E,null,I,h,g,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,r.setRenderTarget(y.map),r.clear(),r.renderBufferDirect(E,null,I,u,g,null)}function M(y,E,I,w){let S=null,L=I.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=S.uuid,U=E.uuid,A=c[N];A===void 0&&(A={},c[N]=A);let D=A[U];D===void 0&&(D=S.clone(),A[U]=D,E.addEventListener("dispose",T)),S=D}if(S.visible=E.visible,S.wireframe=E.wireframe,w===cr?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:d[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=r.properties.get(S);N.light=I}return S}function _(y,E,I,w,S){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===cr)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);let U=e.update(y),A=y.material;if(Array.isArray(A)){let D=U.groups;for(let P=0,O=D.length;P<O;P++){let B=D[P],G=A[B.materialIndex];if(G&&G.visible){let X=M(y,G,w,S);y.onBeforeShadow(r,y,E,I,U,X,B),r.renderBufferDirect(I,null,U,X,y,B),y.onAfterShadow(r,y,E,I,U,X,B)}}}else if(A.visible){let D=M(y,A,w,S);y.onBeforeShadow(r,y,E,I,U,D,null),r.renderBufferDirect(I,null,U,D,y,null),y.onAfterShadow(r,y,E,I,U,D,null)}}let N=y.children;for(let U=0,A=N.length;U<A;U++)_(N[U],E,I,w,S)}function T(y){y.target.removeEventListener("dispose",T);for(let I in c){let w=c[I],S=y.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Qv={[ol]:ll,[cl]:dl,[fl]:hl,[gi]:ul,[ll]:ol,[dl]:cl,[hl]:fl,[ul]:gi};function e_(r,e){function t(){let V=!1,me=new ft,ve=null,Le=new ft(0,0,0,0);return{setMask:function(ue){ve!==ue&&!V&&(r.colorMask(ue,ue,ue,ue),ve=ue)},setLocked:function(ue){V=ue},setClear:function(ue,oe,Ne,Ye,mt){mt===!0&&(ue*=Ye,oe*=Ye,Ne*=Ye),me.set(ue,oe,Ne,Ye),Le.equals(me)===!1&&(r.clearColor(ue,oe,Ne,Ye),Le.copy(me))},reset:function(){V=!1,ve=null,Le.set(-1,0,0,0)}}}function n(){let V=!1,me=!1,ve=null,Le=null,ue=null;return{setReversed:function(oe){if(me!==oe){let Ne=e.get("EXT_clip_control");oe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),me=oe;let Ye=ue;ue=null,this.setClear(Ye)}},getReversed:function(){return me},setTest:function(oe){oe?Z(r.DEPTH_TEST):fe(r.DEPTH_TEST)},setMask:function(oe){ve!==oe&&!V&&(r.depthMask(oe),ve=oe)},setFunc:function(oe){if(me&&(oe=Qv[oe]),Le!==oe){switch(oe){case ol:r.depthFunc(r.NEVER);break;case ll:r.depthFunc(r.ALWAYS);break;case cl:r.depthFunc(r.LESS);break;case gi:r.depthFunc(r.LEQUAL);break;case fl:r.depthFunc(r.EQUAL);break;case ul:r.depthFunc(r.GEQUAL);break;case dl:r.depthFunc(r.GREATER);break;case hl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Le=oe}},setLocked:function(oe){V=oe},setClear:function(oe){ue!==oe&&(me&&(oe=1-oe),r.clearDepth(oe),ue=oe)},reset:function(){V=!1,ve=null,Le=null,ue=null,me=!1}}}function i(){let V=!1,me=null,ve=null,Le=null,ue=null,oe=null,Ne=null,Ye=null,mt=null;return{setTest:function(ot){V||(ot?Z(r.STENCIL_TEST):fe(r.STENCIL_TEST))},setMask:function(ot){me!==ot&&!V&&(r.stencilMask(ot),me=ot)},setFunc:function(ot,xr,nr){(ve!==ot||Le!==xr||ue!==nr)&&(r.stencilFunc(ot,xr,nr),ve=ot,Le=xr,ue=nr)},setOp:function(ot,xr,nr){(oe!==ot||Ne!==xr||Ye!==nr)&&(r.stencilOp(ot,xr,nr),oe=ot,Ne=xr,Ye=nr)},setLocked:function(ot){V=ot},setClear:function(ot){mt!==ot&&(r.clearStencil(ot),mt=ot)},reset:function(){V=!1,me=null,ve=null,Le=null,ue=null,oe=null,Ne=null,Ye=null,mt=null}}}let s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,u=[],p=null,g=!1,x=null,m=null,v=null,M=null,_=null,T=null,y=null,E=new Ee(0,0,0),I=0,w=!1,S=null,L=null,N=null,U=null,A=null,D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),P=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),P=O>=2);let G=null,X={},Y=r.getParameter(r.SCISSOR_BOX),J=r.getParameter(r.VIEWPORT),Ce=new ft().fromArray(Y),ce=new ft().fromArray(J);function le(V,me,ve,Le){let ue=new Uint8Array(4),oe=r.createTexture();r.bindTexture(V,oe),r.texParameteri(V,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(V,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ne=0;Ne<ve;Ne++)V===r.TEXTURE_3D||V===r.TEXTURE_2D_ARRAY?r.texImage3D(me,0,r.RGBA,1,1,Le,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(me+Ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return oe}let K={};K[r.TEXTURE_2D]=le(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=le(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=le(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=le(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(r.DEPTH_TEST),a.setFunc(gi),Pe(!1),ie(wf),Z(r.CULL_FACE),Re(Kn);function Z(V){f[V]!==!0&&(r.enable(V),f[V]=!0)}function fe(V){f[V]!==!1&&(r.disable(V),f[V]=!1)}function _e(V,me){return d[V]!==me?(r.bindFramebuffer(V,me),d[V]=me,V===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=me),V===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=me),!0):!1}function ge(V,me){let ve=u,Le=!1;if(V){ve=h.get(me),ve===void 0&&(ve=[],h.set(me,ve));let ue=V.textures;if(ve.length!==ue.length||ve[0]!==r.COLOR_ATTACHMENT0){for(let oe=0,Ne=ue.length;oe<Ne;oe++)ve[oe]=r.COLOR_ATTACHMENT0+oe;ve.length=ue.length,Le=!0}}else ve[0]!==r.BACK&&(ve[0]=r.BACK,Le=!0);Le&&r.drawBuffers(ve)}function Me(V){return p!==V?(r.useProgram(V),p=V,!0):!1}let ze={[Jr]:r.FUNC_ADD,[Ah]:r.FUNC_SUBTRACT,[Ch]:r.FUNC_REVERSE_SUBTRACT};ze[Eh]=r.MIN,ze[Rh]=r.MAX;let F={[Ph]:r.ZERO,[Ih]:r.ONE,[Dh]:r.SRC_COLOR,[Fo]:r.SRC_ALPHA,[kh]:r.SRC_ALPHA_SATURATE,[Bh]:r.DST_COLOR,[Uh]:r.DST_ALPHA,[Lh]:r.ONE_MINUS_SRC_COLOR,[Bo]:r.ONE_MINUS_SRC_ALPHA,[Nh]:r.ONE_MINUS_DST_COLOR,[Fh]:r.ONE_MINUS_DST_ALPHA,[Oh]:r.CONSTANT_COLOR,[zh]:r.ONE_MINUS_CONSTANT_COLOR,[Vh]:r.CONSTANT_ALPHA,[Hh]:r.ONE_MINUS_CONSTANT_ALPHA};function Re(V,me,ve,Le,ue,oe,Ne,Ye,mt,ot){if(V===Kn){g===!0&&(fe(r.BLEND),g=!1);return}if(g===!1&&(Z(r.BLEND),g=!0),V!==Th){if(V!==x||ot!==w){if((m!==Jr||_!==Jr)&&(r.blendEquation(r.FUNC_ADD),m=Jr,_=Jr),ot)switch(V){case xi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case On:r.blendFunc(r.ONE,r.ONE);break;case Tf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Af:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case xi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case On:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Tf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Af:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,M=null,T=null,y=null,E.set(0,0,0),I=0,x=V,w=ot}return}ue=ue||me,oe=oe||ve,Ne=Ne||Le,(me!==m||ue!==_)&&(r.blendEquationSeparate(ze[me],ze[ue]),m=me,_=ue),(ve!==v||Le!==M||oe!==T||Ne!==y)&&(r.blendFuncSeparate(F[ve],F[Le],F[oe],F[Ne]),v=ve,M=Le,T=oe,y=Ne),(Ye.equals(E)===!1||mt!==I)&&(r.blendColor(Ye.r,Ye.g,Ye.b,mt),E.copy(Ye),I=mt),x=V,w=!1}function Fe(V,me){V.side===kt?fe(r.CULL_FACE):Z(r.CULL_FACE);let ve=V.side===Nt;me&&(ve=!ve),Pe(ve),V.blending===xi&&V.transparent===!1?Re(Kn):Re(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let Le=V.stencilWrite;o.setTest(Le),Le&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Z(r.SAMPLE_ALPHA_TO_COVERAGE):fe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(V){S!==V&&(V?r.frontFace(r.CW):r.frontFace(r.CCW),S=V)}function ie(V){V!==bh?(Z(r.CULL_FACE),V!==L&&(V===wf?r.cullFace(r.BACK):V===wh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):fe(r.CULL_FACE),L=V}function re(V){V!==N&&(P&&r.lineWidth(V),N=V)}function $(V,me,ve){V?(Z(r.POLYGON_OFFSET_FILL),(U!==me||A!==ve)&&(r.polygonOffset(me,ve),U=me,A=ve)):fe(r.POLYGON_OFFSET_FILL)}function H(V){V?Z(r.SCISSOR_TEST):fe(r.SCISSOR_TEST)}function ae(V){V===void 0&&(V=r.TEXTURE0+D-1),G!==V&&(r.activeTexture(V),G=V)}function ee(V,me,ve){ve===void 0&&(G===null?ve=r.TEXTURE0+D-1:ve=G);let Le=X[ve];Le===void 0&&(Le={type:void 0,texture:void 0},X[ve]=Le),(Le.type!==V||Le.texture!==me)&&(G!==ve&&(r.activeTexture(ve),G=ve),r.bindTexture(V,me||K[V]),Le.type=V,Le.texture=me)}function C(){let V=X[G];V!==void 0&&V.type!==void 0&&(r.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function z(){try{r.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{r.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(){try{r.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{r.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{r.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{r.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{r.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{r.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{r.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(V){Ce.equals(V)===!1&&(r.scissor(V.x,V.y,V.z,V.w),Ce.copy(V))}function He(V){ce.equals(V)===!1&&(r.viewport(V.x,V.y,V.z,V.w),ce.copy(V))}function ke(V,me){let ve=c.get(me);ve===void 0&&(ve=new WeakMap,c.set(me,ve));let Le=ve.get(V);Le===void 0&&(Le=r.getUniformBlockIndex(me,V.name),ve.set(V,Le))}function be(V,me){let Le=c.get(me).get(V);l.get(me)!==Le&&(r.uniformBlockBinding(me,Le,V.__bindingPointIndex),l.set(me,Le))}function Ke(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},G=null,X={},d={},h=new WeakMap,u=[],p=null,g=!1,x=null,m=null,v=null,M=null,_=null,T=null,y=null,E=new Ee(0,0,0),I=0,w=!1,S=null,L=null,N=null,U=null,A=null,Ce.set(0,0,r.canvas.width,r.canvas.height),ce.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:fe,bindFramebuffer:_e,drawBuffers:ge,useProgram:Me,setBlending:Re,setMaterial:Fe,setFlipSided:Pe,setCullFace:ie,setLineWidth:re,setPolygonOffset:$,setScissorTest:H,activeTexture:ae,bindTexture:ee,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:Ue,texImage3D:de,updateUBOMapping:ke,uniformBlockBinding:be,texStorage2D:pe,texStorage3D:Ae,texSubImage2D:j,texSubImage3D:se,compressedTexSubImage2D:te,compressedTexSubImage3D:De,scissor:Se,viewport:He,reset:Ke}}function t_(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,f=new WeakMap,d,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return u?new OffscreenCanvas(C,b):ua("canvas")}function g(C,b,z){let j=1,se=ee(C);if((se.width>z||se.height>z)&&(j=z/Math.max(se.width,se.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let te=Math.floor(j*se.width),De=Math.floor(j*se.height);d===void 0&&(d=p(te,De));let pe=b?p(te,De):d;return pe.width=te,pe.height=De,pe.getContext("2d").drawImage(C,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+te+"x"+De+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function x(C){return C.generateMipmaps}function m(C){r.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(C,b,z,j,se=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=b;if(b===r.RED&&(z===r.FLOAT&&(te=r.R32F),z===r.HALF_FLOAT&&(te=r.R16F),z===r.UNSIGNED_BYTE&&(te=r.R8)),b===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(te=r.R8UI),z===r.UNSIGNED_SHORT&&(te=r.R16UI),z===r.UNSIGNED_INT&&(te=r.R32UI),z===r.BYTE&&(te=r.R8I),z===r.SHORT&&(te=r.R16I),z===r.INT&&(te=r.R32I)),b===r.RG&&(z===r.FLOAT&&(te=r.RG32F),z===r.HALF_FLOAT&&(te=r.RG16F),z===r.UNSIGNED_BYTE&&(te=r.RG8)),b===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(te=r.RG8UI),z===r.UNSIGNED_SHORT&&(te=r.RG16UI),z===r.UNSIGNED_INT&&(te=r.RG32UI),z===r.BYTE&&(te=r.RG8I),z===r.SHORT&&(te=r.RG16I),z===r.INT&&(te=r.RG32I)),b===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(te=r.RGB8UI),z===r.UNSIGNED_SHORT&&(te=r.RGB16UI),z===r.UNSIGNED_INT&&(te=r.RGB32UI),z===r.BYTE&&(te=r.RGB8I),z===r.SHORT&&(te=r.RGB16I),z===r.INT&&(te=r.RGB32I)),b===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(te=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(te=r.RGBA16UI),z===r.UNSIGNED_INT&&(te=r.RGBA32UI),z===r.BYTE&&(te=r.RGBA8I),z===r.SHORT&&(te=r.RGBA16I),z===r.INT&&(te=r.RGBA32I)),b===r.RGB&&(z===r.UNSIGNED_INT_5_9_9_9_REV&&(te=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&(te=r.R11F_G11F_B10F)),b===r.RGBA){let De=se?ca:nt.getTransfer(j);z===r.FLOAT&&(te=r.RGBA32F),z===r.HALF_FLOAT&&(te=r.RGBA16F),z===r.UNSIGNED_BYTE&&(te=De===at?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return(te===r.R16F||te===r.R32F||te===r.RG16F||te===r.RG32F||te===r.RGBA16F||te===r.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(C,b){let z;return C?b===null||b===Qr||b===ys?z=r.DEPTH24_STENCIL8:b===jn?z=r.DEPTH32F_STENCIL8:b===_s&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qr||b===ys?z=r.DEPTH_COMPONENT24:b===jn?z=r.DEPTH_COMPONENT32F:b===_s&&(z=r.DEPTH_COMPONENT16),z}function T(C,b){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function y(C){let b=C.target;b.removeEventListener("dispose",y),I(b),b.isVideoTexture&&f.delete(b)}function E(C){let b=C.target;b.removeEventListener("dispose",E),S(b)}function I(C){let b=n.get(C);if(b.__webglInit===void 0)return;let z=C.source,j=h.get(z);if(j){let se=j[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(C),Object.keys(j).length===0&&h.delete(z)}n.remove(C)}function w(C){let b=n.get(C);r.deleteTexture(b.__webglTexture);let z=C.source,j=h.get(z);delete j[b.__cacheKey],a.memory.textures--}function S(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let se=0;se<b.__webglFramebuffer[j].length;se++)r.deleteFramebuffer(b.__webglFramebuffer[j][se]);else r.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)r.deleteFramebuffer(b.__webglFramebuffer[j]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=C.textures;for(let j=0,se=z.length;j<se;j++){let te=n.get(z[j]);te.__webglTexture&&(r.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(z[j])}n.remove(C)}let L=0;function N(){L=0}function U(){let C=L;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),L+=1,C}function A(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function D(C,b){let z=n.get(C);if(C.isVideoTexture&&H(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,C,b);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+b)}function P(C,b){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){K(z,C,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+b)}function O(C,b){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){K(z,C,b);return}t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+b)}function B(C,b){let z=n.get(C);if(C.version>0&&z.__version!==C.version){Z(z,C,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+b)}let G={[ss]:r.REPEAT,[Zr]:r.CLAMP_TO_EDGE,[No]:r.MIRRORED_REPEAT},X={[pn]:r.NEAREST,[qh]:r.NEAREST_MIPMAP_NEAREST,[La]:r.NEAREST_MIPMAP_LINEAR,[An]:r.LINEAR,[Sl]:r.LINEAR_MIPMAP_NEAREST,[fr]:r.LINEAR_MIPMAP_LINEAR},Y={[Jh]:r.NEVER,[tp]:r.ALWAYS,[Kh]:r.LESS,[Nf]:r.LEQUAL,[$h]:r.EQUAL,[ep]:r.GEQUAL,[jh]:r.GREATER,[Qh]:r.NOTEQUAL};function J(C,b){if(b.type===jn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===An||b.magFilter===Sl||b.magFilter===La||b.magFilter===fr||b.minFilter===An||b.minFilter===Sl||b.minFilter===La||b.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,G[b.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,G[b.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,G[b.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,X[b.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,X[b.minFilter]),b.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Y[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==La&&b.minFilter!==fr||b.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ce(C,b){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",y));let j=b.source,se=h.get(j);se===void 0&&(se={},h.set(j,se));let te=A(b);if(te!==C.__cacheKey){se[te]===void 0&&(se[te]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),se[te].usedTimes++;let De=se[C.__cacheKey];De!==void 0&&(se[C.__cacheKey].usedTimes--,De.usedTimes===0&&w(b)),C.__cacheKey=te,C.__webglTexture=se[te].texture}return z}function ce(C,b,z){return Math.floor(Math.floor(C/z)/b)}function le(C,b,z,j){let te=C.updateRanges;if(te.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,z,j,b.data);else{te.sort((de,Se)=>de.start-Se.start);let De=0;for(let de=1;de<te.length;de++){let Se=te[De],He=te[de],ke=Se.start+Se.count,be=ce(He.start,b.width,4),Ke=ce(Se.start,b.width,4);He.start<=ke+1&&be===Ke&&ce(He.start+He.count-1,b.width,4)===be?Se.count=Math.max(Se.count,He.start+He.count-Se.start):(++De,te[De]=He)}te.length=De+1;let pe=r.getParameter(r.UNPACK_ROW_LENGTH),Ae=r.getParameter(r.UNPACK_SKIP_PIXELS),Ue=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let de=0,Se=te.length;de<Se;de++){let He=te[de],ke=Math.floor(He.start/4),be=Math.ceil(He.count/4),Ke=ke%b.width,V=Math.floor(ke/b.width),me=be,ve=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ke),r.pixelStorei(r.UNPACK_SKIP_ROWS,V),t.texSubImage2D(r.TEXTURE_2D,0,Ke,V,me,ve,z,j,b.data)}C.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,pe),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ae),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ue)}}function K(C,b,z){let j=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=r.TEXTURE_3D);let se=Ce(C,b),te=b.source;t.bindTexture(j,C.__webglTexture,r.TEXTURE0+z);let De=n.get(te);if(te.version!==De.__version||se===!0){t.activeTexture(r.TEXTURE0+z);let pe=nt.getPrimaries(nt.workingColorSpace),Ae=b.colorSpace===Pr?null:nt.getPrimaries(b.colorSpace),Ue=b.colorSpace===Pr||pe===Ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let de=g(b.image,!1,i.maxTextureSize);de=ae(b,de);let Se=s.convert(b.format,b.colorSpace),He=s.convert(b.type),ke=M(b.internalFormat,Se,He,b.colorSpace,b.isVideoTexture);J(j,b);let be,Ke=b.mipmaps,V=b.isVideoTexture!==!0,me=De.__version===void 0||se===!0,ve=te.dataReady,Le=T(b,de);if(b.isDepthTexture)ke=_(b.format===Ms,b.type),me&&(V?t.texStorage2D(r.TEXTURE_2D,1,ke,de.width,de.height):t.texImage2D(r.TEXTURE_2D,0,ke,de.width,de.height,0,Se,He,null));else if(b.isDataTexture)if(Ke.length>0){V&&me&&t.texStorage2D(r.TEXTURE_2D,Le,ke,Ke[0].width,Ke[0].height);for(let ue=0,oe=Ke.length;ue<oe;ue++)be=Ke[ue],V?ve&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,be.width,be.height,Se,He,be.data):t.texImage2D(r.TEXTURE_2D,ue,ke,be.width,be.height,0,Se,He,be.data);b.generateMipmaps=!1}else V?(me&&t.texStorage2D(r.TEXTURE_2D,Le,ke,de.width,de.height),ve&&le(b,de,Se,He)):t.texImage2D(r.TEXTURE_2D,0,ke,de.width,de.height,0,Se,He,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){V&&me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,ke,Ke[0].width,Ke[0].height,de.depth);for(let ue=0,oe=Ke.length;ue<oe;ue++)if(be=Ke[ue],b.format!==zn)if(Se!==null)if(V){if(ve)if(b.layerUpdates.size>0){let Ne=Wf(be.width,be.height,b.format,b.type);for(let Ye of b.layerUpdates){let mt=be.data.subarray(Ye*Ne/be.data.BYTES_PER_ELEMENT,(Ye+1)*Ne/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,Ye,be.width,be.height,1,Se,mt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,be.width,be.height,de.depth,Se,be.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,ke,be.width,be.height,de.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ve&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,be.width,be.height,de.depth,Se,He,be.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,ke,be.width,be.height,de.depth,0,Se,He,be.data)}else{V&&me&&t.texStorage2D(r.TEXTURE_2D,Le,ke,Ke[0].width,Ke[0].height);for(let ue=0,oe=Ke.length;ue<oe;ue++)be=Ke[ue],b.format!==zn?Se!==null?V?ve&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,be.width,be.height,Se,be.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ve&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,be.width,be.height,Se,He,be.data):t.texImage2D(r.TEXTURE_2D,ue,ke,be.width,be.height,0,Se,He,be.data)}else if(b.isDataArrayTexture)if(V){if(me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,ke,de.width,de.height,de.depth),ve)if(b.layerUpdates.size>0){let ue=Wf(de.width,de.height,b.format,b.type);for(let oe of b.layerUpdates){let Ne=de.data.subarray(oe*ue/de.data.BYTES_PER_ELEMENT,(oe+1)*ue/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,oe,de.width,de.height,1,Se,He,Ne)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,He,de.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ke,de.width,de.height,de.depth,0,Se,He,de.data);else if(b.isData3DTexture)V?(me&&t.texStorage3D(r.TEXTURE_3D,Le,ke,de.width,de.height,de.depth),ve&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,He,de.data)):t.texImage3D(r.TEXTURE_3D,0,ke,de.width,de.height,de.depth,0,Se,He,de.data);else if(b.isFramebufferTexture){if(me)if(V)t.texStorage2D(r.TEXTURE_2D,Le,ke,de.width,de.height);else{let ue=de.width,oe=de.height;for(let Ne=0;Ne<Le;Ne++)t.texImage2D(r.TEXTURE_2D,Ne,ke,ue,oe,0,Se,He,null),ue>>=1,oe>>=1}}else if(Ke.length>0){if(V&&me){let ue=ee(Ke[0]);t.texStorage2D(r.TEXTURE_2D,Le,ke,ue.width,ue.height)}for(let ue=0,oe=Ke.length;ue<oe;ue++)be=Ke[ue],V?ve&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Se,He,be):t.texImage2D(r.TEXTURE_2D,ue,ke,Se,He,be);b.generateMipmaps=!1}else if(V){if(me){let ue=ee(de);t.texStorage2D(r.TEXTURE_2D,Le,ke,ue.width,ue.height)}ve&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Se,He,de)}else t.texImage2D(r.TEXTURE_2D,0,ke,Se,He,de);x(b)&&m(j),De.__version=te.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Z(C,b,z){if(b.image.length!==6)return;let j=Ce(C,b),se=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+z);let te=n.get(se);if(se.version!==te.__version||j===!0){t.activeTexture(r.TEXTURE0+z);let De=nt.getPrimaries(nt.workingColorSpace),pe=b.colorSpace===Pr?null:nt.getPrimaries(b.colorSpace),Ae=b.colorSpace===Pr||De===pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ue=b.isCompressedTexture||b.image[0].isCompressedTexture,de=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let oe=0;oe<6;oe++)!Ue&&!de?Se[oe]=g(b.image[oe],!0,i.maxCubemapSize):Se[oe]=de?b.image[oe].image:b.image[oe],Se[oe]=ae(b,Se[oe]);let He=Se[0],ke=s.convert(b.format,b.colorSpace),be=s.convert(b.type),Ke=M(b.internalFormat,ke,be,b.colorSpace),V=b.isVideoTexture!==!0,me=te.__version===void 0||j===!0,ve=se.dataReady,Le=T(b,He);J(r.TEXTURE_CUBE_MAP,b);let ue;if(Ue){V&&me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Le,Ke,He.width,He.height);for(let oe=0;oe<6;oe++){ue=Se[oe].mipmaps;for(let Ne=0;Ne<ue.length;Ne++){let Ye=ue[Ne];b.format!==zn?ke!==null?V?ve&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,Ye.width,Ye.height,ke,Ye.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,Ke,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,Ye.width,Ye.height,ke,be,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,Ke,Ye.width,Ye.height,0,ke,be,Ye.data)}}}else{if(ue=b.mipmaps,V&&me){ue.length>0&&Le++;let oe=ee(Se[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Le,Ke,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(de){V?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Se[oe].width,Se[oe].height,ke,be,Se[oe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ke,Se[oe].width,Se[oe].height,0,ke,be,Se[oe].data);for(let Ne=0;Ne<ue.length;Ne++){let mt=ue[Ne].image[oe].image;V?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,mt.width,mt.height,ke,be,mt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,Ke,mt.width,mt.height,0,ke,be,mt.data)}}else{V?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ke,be,Se[oe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ke,ke,be,Se[oe]);for(let Ne=0;Ne<ue.length;Ne++){let Ye=ue[Ne];V?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,ke,be,Ye.image[oe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,Ke,ke,be,Ye.image[oe])}}}x(b)&&m(r.TEXTURE_CUBE_MAP),te.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function fe(C,b,z,j,se,te){let De=s.convert(z.format,z.colorSpace),pe=s.convert(z.type),Ae=M(z.internalFormat,De,pe,z.colorSpace),Ue=n.get(b),de=n.get(z);if(de.__renderTarget=b,!Ue.__hasExternalTextures){let Se=Math.max(1,b.width>>te),He=Math.max(1,b.height>>te);se===r.TEXTURE_3D||se===r.TEXTURE_2D_ARRAY?t.texImage3D(se,te,Ae,Se,He,b.depth,0,De,pe,null):t.texImage2D(se,te,Ae,Se,He,0,De,pe,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),$(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,se,de.__webglTexture,0,re(b)):(se===r.TEXTURE_2D||se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,se,de.__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function _e(C,b,z){if(r.bindRenderbuffer(r.RENDERBUFFER,C),b.depthBuffer){let j=b.depthTexture,se=j&&j.isDepthTexture?j.type:null,te=_(b.stencilBuffer,se),De=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=re(b);$(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe,te,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,te,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,te,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,De,r.RENDERBUFFER,C)}else{let j=b.textures;for(let se=0;se<j.length;se++){let te=j[se],De=s.convert(te.format,te.colorSpace),pe=s.convert(te.type),Ae=M(te.internalFormat,De,pe,te.colorSpace),Ue=re(b);z&&$(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ue,Ae,b.width,b.height):$(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ue,Ae,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Ae,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),D(b.depthTexture,0);let se=j.__webglTexture,te=re(b);if(b.depthTexture.format===as)$(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0);else if(b.depthTexture.format===Ms)$(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Me(C){let b=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",se)};j.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?ge(b.__webglFramebuffer[0],C):ge(b.__webglFramebuffer,C)}else if(z){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=r.createRenderbuffer(),_e(b.__webglDepthbuffer[j],C,!1);else{let se=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,te),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,te)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),_e(b.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,te),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,te)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ze(C,b,z){let j=n.get(C);b!==void 0&&fe(j.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Me(C)}function F(C){let b=C.texture,z=n.get(C),j=n.get(b);C.addEventListener("dispose",E);let se=C.textures,te=C.isWebGLCubeRenderTarget===!0,De=se.length>1;if(De||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=b.version,a.memory.textures++),te){z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[pe]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)z.__webglFramebuffer[pe][Ae]=r.createFramebuffer()}else z.__webglFramebuffer[pe]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)z.__webglFramebuffer[pe]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(De)for(let pe=0,Ae=se.length;pe<Ae;pe++){let Ue=n.get(se[pe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&$(C)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pe=0;pe<se.length;pe++){let Ae=se[pe];z.__webglColorRenderbuffer[pe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[pe]);let Ue=s.convert(Ae.format,Ae.colorSpace),de=s.convert(Ae.type),Se=M(Ae.internalFormat,Ue,de,Ae.colorSpace,C.isXRRenderTarget===!0),He=re(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,He,Se,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,z.__webglColorRenderbuffer[pe])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),_e(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(te){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),J(r.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)fe(z.__webglFramebuffer[pe][Ae],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ae);else fe(z.__webglFramebuffer[pe],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);x(b)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let pe=0,Ae=se.length;pe<Ae;pe++){let Ue=se[pe],de=n.get(Ue),Se=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Se,de.__webglTexture),J(Se,Ue),fe(z.__webglFramebuffer,C,Ue,r.COLOR_ATTACHMENT0+pe,Se,0),x(Ue)&&m(Se)}t.unbindTexture()}else{let pe=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),J(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)fe(z.__webglFramebuffer[Ae],C,b,r.COLOR_ATTACHMENT0,pe,Ae);else fe(z.__webglFramebuffer,C,b,r.COLOR_ATTACHMENT0,pe,0);x(b)&&m(pe),t.unbindTexture()}C.depthBuffer&&Me(C)}function Re(C){let b=C.textures;for(let z=0,j=b.length;z<j;z++){let se=b[z];if(x(se)){let te=v(C),De=n.get(se).__webglTexture;t.bindTexture(te,De),m(te),t.unbindTexture()}}}let Fe=[],Pe=[];function ie(C){if(C.samples>0){if($(C)===!1){let b=C.textures,z=C.width,j=C.height,se=r.COLOR_BUFFER_BIT,te=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=n.get(C),pe=b.length>1;if(pe)for(let Ue=0;Ue<b.length;Ue++)t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ae=C.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ue=0;Ue<b.length;Ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=r.STENCIL_BUFFER_BIT)),pe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);let de=n.get(b[Ue]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,de,0)}r.blitFramebuffer(0,0,z,j,0,0,z,j,se,r.NEAREST),l===!0&&(Fe.length=0,Pe.length=0,Fe.push(r.COLOR_ATTACHMENT0+Ue),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Fe.push(te),Pe.push(te),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Pe)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pe)for(let Ue=0;Ue<b.length;Ue++){t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);let de=n.get(b[Ue]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,de,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function re(C){return Math.min(i.maxSamples,C.samples)}function $(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function H(C){let b=a.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function ae(C,b){let z=C.colorSpace,j=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==vi&&z!==Pr&&(nt.getTransfer(z)===at?(j!==zn||se!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=D,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=B,this.rebindTextures=ze,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=$}function n_(r,e){function t(n,i=Pr){let s,a=nt.getTransfer(i);if(n===$n)return r.UNSIGNED_BYTE;if(n===wl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===If)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rf)return r.BYTE;if(n===Pf)return r.SHORT;if(n===_s)return r.UNSIGNED_SHORT;if(n===bl)return r.INT;if(n===Qr)return r.UNSIGNED_INT;if(n===jn)return r.FLOAT;if(n===xn)return r.HALF_FLOAT;if(n===Lf)return r.ALPHA;if(n===Uf)return r.RGB;if(n===zn)return r.RGBA;if(n===as)return r.DEPTH_COMPONENT;if(n===Ms)return r.DEPTH_STENCIL;if(n===Al)return r.RED;if(n===Cl)return r.RED_INTEGER;if(n===Ff)return r.RG;if(n===El)return r.RG_INTEGER;if(n===Rl)return r.RGBA_INTEGER;if(n===Ua||n===Fa||n===Ba||n===Na)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Dl||n===Ll)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ul||n===Fl)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nl||n===kl||n===Ol||n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===Jl||n===Kl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Nl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===jl||n===Ql)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===$l)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===nc||n===rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:r_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends wr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,p=null,g=typeof XRWebGLBinding<"u",x=new ru,m={},v=t.getContextAttributes(),M=null,_=null,T=[],y=[],E=new xe,I=null,w=new Bt;w.viewport=new ft;let S=new Bt;S.viewport=new ft;let L=[w,S],N=new sl,U=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Z=T[K];return Z===void 0&&(Z=new us,T[K]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(K){let Z=T[K];return Z===void 0&&(Z=new us,T[K]=Z),Z.getGripSpace()},this.getHand=function(K){let Z=T[K];return Z===void 0&&(Z=new us,T[K]=Z),Z.getHandSpace()};function D(K){let Z=y.indexOf(K.inputSource);if(Z===-1)return;let fe=T[Z];fe!==void 0&&(fe.update(K.inputSource,K.frame,c||a),fe.dispatchEvent({type:K.type,data:K.inputSource}))}function P(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",O);for(let K=0;K<T.length;K++){let Z=y[K];Z!==null&&(y[K]=null,T[K].disconnect(Z))}U=null,A=null,x.reset();for(let K in m)delete m[K];e.setRenderTarget(M),u=null,h=null,d=null,i=null,_=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",P),i.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,_e=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?Ms:as,_e=v.stencil?ys:Qr);let Me={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Me),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Gt(h.textureWidth,h.textureHeight,{format:zn,type:$n,depthTexture:new Ma(h.textureWidth,h.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Gt(u.framebufferWidth,u.framebufferHeight,{format:zn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(K){for(let Z=0;Z<K.removed.length;Z++){let fe=K.removed[Z],_e=y.indexOf(fe);_e>=0&&(y[_e]=null,T[_e].disconnect(fe))}for(let Z=0;Z<K.added.length;Z++){let fe=K.added[Z],_e=y.indexOf(fe);if(_e===-1){for(let Me=0;Me<T.length;Me++)if(Me>=y.length){y.push(fe),_e=Me;break}else if(y[Me]===null){y[Me]=fe,_e=Me;break}if(_e===-1)break}let ge=T[_e];ge&&ge.connect(fe)}}let B=new k,G=new k;function X(K,Z,fe){B.setFromMatrixPosition(Z.matrixWorld),G.setFromMatrixPosition(fe.matrixWorld);let _e=B.distanceTo(G),ge=Z.projectionMatrix.elements,Me=fe.projectionMatrix.elements,ze=ge[14]/(ge[10]-1),F=ge[14]/(ge[10]+1),Re=(ge[9]+1)/ge[5],Fe=(ge[9]-1)/ge[5],Pe=(ge[8]-1)/ge[0],ie=(Me[8]+1)/Me[0],re=ze*Pe,$=ze*ie,H=_e/(-Pe+ie),ae=H*-Pe;if(Z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ae),K.translateZ(H),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ge[10]===-1)K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let ee=ze+H,C=F+H,b=re-ae,z=$+(_e-ae),j=Re*F/C*ee,se=Fe*F/C*ee;K.projectionMatrix.makePerspective(b,z,j,se,ee,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Y(K,Z){Z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Z=K.near,fe=K.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),N.near=S.near=w.near=Z,N.far=S.far=w.far=fe,(U!==N.near||A!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,A=N.far),N.layers.mask=K.layers.mask|6,w.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let _e=K.parent,ge=N.cameras;Y(N,_e);for(let Me=0;Me<ge.length;Me++)Y(ge[Me],_e);ge.length===2?X(N,w,S):N.projectionMatrix.copy(w.projectionMatrix),J(K,N,_e)};function J(K,Z,fe){fe===null?K.matrix.copy(Z.matrixWorld):(K.matrix.copy(fe.matrixWorld),K.matrix.invert(),K.matrix.multiply(Z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=os*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let Ce=null;function ce(K,Z){if(f=Z.getViewerPose(c||a),p=Z,f!==null){let fe=f.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let _e=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let F=0;F<fe.length;F++){let Re=fe[F],Fe=null;if(u!==null)Fe=u.getViewport(Re);else{let ie=d.getViewSubImage(h,Re);Fe=ie.viewport,F===0&&(e.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(_))}let Pe=L[F];Pe===void 0&&(Pe=new Bt,Pe.layers.enable(F),Pe.viewport=new ft,L[F]=Pe),Pe.matrix.fromArray(Re.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Re.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),F===0&&(N.matrix.copy(Pe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(Pe)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let F=d.getDepthInformation(fe[0]);F&&F.isValid&&F.texture&&x.init(F,i.renderState)}if(ge&&ge.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let F=0;F<fe.length;F++){let Re=fe[F].camera;if(Re){let Fe=m[Re];Fe||(Fe=new Sa,m[Re]=Fe);let Pe=d.getCameraImage(Re);Fe.sourceTexture=Pe}}}}for(let fe=0;fe<T.length;fe++){let _e=y[fe],ge=T[fe];_e!==null&&ge!==void 0&&ge.update(_e,Z,c||a)}Ce&&Ce(K,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let le=new Rp;le.setAnimationLoop(ce),this.setAnimationLoop=function(K){Ce=K},this.dispose=function(){}}},Ri=new Jn,s_=new ut;function a_(r,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Vf(r)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function i(x,m,v,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(x,m):m.isMeshToonMaterial?(s(x,m),d(x,m)):m.isMeshPhongMaterial?(s(x,m),f(x,m)):m.isMeshStandardMaterial?(s(x,m),h(x,m),m.isMeshPhysicalMaterial&&u(x,m,_)):m.isMeshMatcapMaterial?(s(x,m),p(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),g(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,v,M):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Nt&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Nt&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let v=e.get(m),M=v.envMap,_=v.envMapRotation;M&&(x.envMap.value=M,Ri.copy(_),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),x.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(Ri)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,v,M){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=M*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function h(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function u(x,m,v){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nt&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let v=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o_(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let _=M.program;n.uniformBlockBinding(v,_)}function c(v,M){let _=i[v.id];_===void 0&&(p(v),_=f(v),i[v.id]=_,v.addEventListener("dispose",x));let T=M.program;n.updateUBOMapping(v,T);let y=e.render.frame;s[v.id]!==y&&(h(v),s[v.id]=y)}function f(v){let M=d();v.__bindingPointIndex=M;let _=r.createBuffer(),T=v.__size,y=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,T,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let M=i[v.id],_=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let y=0,E=_.length;y<E;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let w=0,S=I.length;w<S;w++){let L=I[w];if(u(L,y,w,T)===!0){let N=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],A=0;for(let D=0;D<U.length;D++){let P=U[D],O=g(P);typeof P=="number"||typeof P=="boolean"?(L.__data[0]=P,r.bufferSubData(r.UNIFORM_BUFFER,N+A,L.__data)):P.isMatrix3?(L.__data[0]=P.elements[0],L.__data[1]=P.elements[1],L.__data[2]=P.elements[2],L.__data[3]=0,L.__data[4]=P.elements[3],L.__data[5]=P.elements[4],L.__data[6]=P.elements[5],L.__data[7]=0,L.__data[8]=P.elements[6],L.__data[9]=P.elements[7],L.__data[10]=P.elements[8],L.__data[11]=0):(P.toArray(L.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,M,_,T){let y=v.value,E=M+"_"+_;if(T[E]===void 0)return typeof y=="number"||typeof y=="boolean"?T[E]=y:T[E]=y.clone(),!0;{let I=T[E];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return T[E]=y,!0}else if(I.equals(y)===!1)return I.copy(y),!0}return!1}function p(v){let M=v.uniforms,_=0,T=16;for(let E=0,I=M.length;E<I;E++){let w=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,L=w.length;S<L;S++){let N=w[S],U=Array.isArray(N.value)?N.value:[N.value];for(let A=0,D=U.length;A<D;A++){let P=U[A],O=g(P),B=_%T,G=B%O.boundary,X=B+G;_+=G,X!==0&&T-X<O.storage&&(_+=T-X),N.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=O.storage}}}let y=_%T;return y>0&&(_+=T-y),v.__size=_,v.__cache={},this}function g(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function x(v){let M=v.target;M.removeEventListener("dispose",x);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function m(){for(let v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:m}}var oc=class{constructor(e={}){let{canvas:t=np(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Ct;let y=0,E=0,I=null,w=-1,S=null,L=new ft,N=new ft,U=null,A=new Ee(0),D=0,P=t.width,O=t.height,B=1,G=null,X=null,Y=new ft(0,0,P,O),J=new ft(0,0,P,O),Ce=!1,ce=new hs,le=!1,K=!1,Z=new ut,fe=new k,_e=new ft,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ze(){return I===null?B:1}let F=n;function Re(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ue,!1),F===null){let W="webgl2";if(F=Re(W,R),F===null)throw Re(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Fe,Pe,ie,re,$,H,ae,ee,C,b,z,j,se,te,De,pe,Ae,Ue,de,Se,He,ke,be,Ke;function V(){Fe=new T1(F),Fe.init(),ke=new n_(F,Fe),Pe=new v1(F,Fe,e,ke),ie=new e_(F,Fe),Pe.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),re=new E1(F),$=new Vv,H=new t_(F,Fe,ie,$,Pe,ke,re),ae=new y1(_),ee=new w1(_),C=new Um(F),be=new x1(F,C),b=new A1(F,C,re,be),z=new P1(F,b,C,re),de=new R1(F,Pe,H),pe=new _1($),j=new zv(_,ae,ee,Fe,Pe,be,pe),se=new a_(_,$),te=new Gv,De=new Jv(Fe),Ue=new m1(_,ae,ee,ie,z,u,l),Ae=new jv(_,z,Pe),Ke=new o_(F,re,Pe,ie),Se=new g1(F,Fe,re),He=new C1(F,Fe,re),re.programs=j.programs,_.capabilities=Pe,_.extensions=Fe,_.properties=$,_.renderLists=te,_.shadowMap=Ae,_.state=ie,_.info=re}V();let me=new iu(_,F);this.xr=me,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=Fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(P,O,!1))},this.getSize=function(R){return R.set(P,O)},this.setSize=function(R,W,Q=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=R,O=W,t.width=Math.floor(R*B),t.height=Math.floor(W*B),Q===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(P*B,O*B).floor()},this.setDrawingBufferSize=function(R,W,Q){P=R,O=W,B=Q,t.width=Math.floor(R*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Y)},this.setViewport=function(R,W,Q,ne){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,W,Q,ne),ie.viewport(L.copy(Y).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,W,Q,ne){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,W,Q,ne),ie.scissor(N.copy(J).multiplyScalar(B).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){ie.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){X=R},this.getClearColor=function(R){return R.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,Q=!0){let ne=0;if(R){let q=!1;if(I!==null){let he=I.texture.format;q=he===Rl||he===El||he===Cl}if(q){let he=I.texture.type,we=he===$n||he===Qr||he===_s||he===ys||he===wl||he===Tl,Be=Ue.getClearColor(),Ie=Ue.getClearAlpha(),Ge=Be.r,We=Be.g,Oe=Be.b;we?(p[0]=Ge,p[1]=We,p[2]=Oe,p[3]=Ie,F.clearBufferuiv(F.COLOR,0,p)):(g[0]=Ge,g[1]=We,g[2]=Oe,g[3]=Ie,F.clearBufferiv(F.COLOR,0,g))}else ne|=F.COLOR_BUFFER_BIT}W&&(ne|=F.DEPTH_BUFFER_BIT),Q&&(ne|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ue.dispose(),te.dispose(),De.dispose(),$.dispose(),ae.dispose(),ee.dispose(),z.dispose(),be.dispose(),Ke.dispose(),j.dispose(),me.dispose(),me.removeEventListener("sessionstart",nr),me.removeEventListener("sessionend",Vd),ci.stop()};function ve(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=re.autoReset,W=Ae.enabled,Q=Ae.autoUpdate,ne=Ae.needsUpdate,q=Ae.type;V(),re.autoReset=R,Ae.enabled=W,Ae.autoUpdate=Q,Ae.needsUpdate=ne,Ae.type=q}function ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let W=R.target;W.removeEventListener("dispose",oe),Ne(W)}function Ne(R){Ye(R),$.remove(R)}function Ye(R){let W=$.get(R).programs;W!==void 0&&(W.forEach(function(Q){j.releaseProgram(Q)}),R.isShaderMaterial&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,Q,ne,q,he){W===null&&(W=ge);let we=q.isMesh&&q.matrixWorld.determinant()<0,Be=A0(R,W,Q,ne,q);ie.setMaterial(ne,we);let Ie=Q.index,Ge=1;if(ne.wireframe===!0){if(Ie=b.getWireframeAttribute(Q),Ie===void 0)return;Ge=2}let We=Q.drawRange,Oe=Q.attributes.position,tt=We.start*Ge,dt=(We.start+We.count)*Ge;he!==null&&(tt=Math.max(tt,he.start*Ge),dt=Math.min(dt,(he.start+he.count)*Ge)),Ie!==null?(tt=Math.max(tt,0),dt=Math.min(dt,Ie.count)):Oe!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Oe.count));let At=dt-tt;if(At<0||At===1/0)return;be.setup(q,ne,Be,Q,Ie);let vt,ht=Se;if(Ie!==null&&(vt=C.get(Ie),ht=He,ht.setIndex(vt)),q.isMesh)ne.wireframe===!0?(ie.setLineWidth(ne.wireframeLinewidth*ze()),ht.setMode(F.LINES)):ht.setMode(F.TRIANGLES);else if(q.isLine){let Ve=ne.linewidth;Ve===void 0&&(Ve=1),ie.setLineWidth(Ve*ze()),q.isLineSegments?ht.setMode(F.LINES):q.isLineLoop?ht.setMode(F.LINE_LOOP):ht.setMode(F.LINE_STRIP)}else q.isPoints?ht.setMode(F.POINTS):q.isSprite&&ht.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ve=q._multiDrawStarts,bt=q._multiDrawCounts,st=q._multiDrawCount,Mn=Ie?C.get(Ie).bytesPerElement:1,Vi=$.get(ne).currentProgram.getUniforms();for(let Sn=0;Sn<st;Sn++)Vi.setValue(F,"_gl_DrawID",Sn),ht.render(Ve[Sn]/Mn,bt[Sn])}else if(q.isInstancedMesh)ht.renderInstances(tt,At,q.count);else if(Q.isInstancedBufferGeometry){let Ve=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,bt=Math.min(Q.instanceCount,Ve);ht.renderInstances(tt,At,bt)}else ht.render(tt,At)};function mt(R,W,Q){R.transparent===!0&&R.side===kt&&R.forceSinglePass===!1?(R.side=Nt,R.needsUpdate=!0,lo(R,W,Q),R.side=br,R.needsUpdate=!0,lo(R,W,Q),R.side=kt):lo(R,W,Q)}this.compile=function(R,W,Q=null){Q===null&&(Q=R),m=De.get(Q),m.init(W),M.push(m),Q.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),R!==Q&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let ne=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let he=q.material;if(he)if(Array.isArray(he))for(let we=0;we<he.length;we++){let Be=he[we];mt(Be,Q,q),ne.add(Be)}else mt(he,Q,q),ne.add(he)}),m=M.pop(),ne},this.compileAsync=function(R,W,Q=null){let ne=this.compile(R,W,Q);return new Promise(q=>{function he(){if(ne.forEach(function(we){$.get(we).currentProgram.isReady()&&ne.delete(we)}),ne.size===0){q(R);return}setTimeout(he,10)}Fe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ot=null;function xr(R){ot&&ot(R)}function nr(){ci.stop()}function Vd(){ci.start()}let ci=new Rp;ci.setAnimationLoop(xr),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(R){ot=R,me.setAnimationLoop(R),R===null?ci.stop():ci.start()},me.addEventListener("sessionstart",nr),me.addEventListener("sessionend",Vd),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(W),W=me.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,W,I),m=De.get(R,M.length),m.init(W),M.push(m),Z.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ce.setFromProjectionMatrix(Z,Zn,W.reversedDepth),K=this.localClippingEnabled,le=pe.init(this.clippingPlanes,K),x=te.get(R,v.length),x.init(),v.push(x),me.enabled===!0&&me.isPresenting===!0){let he=_.xr.getDepthSensingMesh();he!==null&&Vc(he,W,-1/0,_.sortObjects)}Vc(R,W,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(G,X),Me=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Me&&Ue.addToRenderList(x,R),this.info.render.frame++,le===!0&&pe.beginShadows();let Q=m.state.shadowsArray;Ae.render(Q,R,W),le===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=x.opaque,q=x.transmissive;if(m.setupLights(),W.isArrayCamera){let he=W.cameras;if(q.length>0)for(let we=0,Be=he.length;we<Be;we++){let Ie=he[we];Gd(ne,q,R,Ie)}Me&&Ue.render(R);for(let we=0,Be=he.length;we<Be;we++){let Ie=he[we];Hd(x,R,Ie,Ie.viewport)}}else q.length>0&&Gd(ne,q,R,W),Me&&Ue.render(R),Hd(x,R,W);I!==null&&E===0&&(H.updateMultisampleRenderTarget(I),H.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(_,R,W),be.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],le===!0&&pe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Vc(R,W,Q,ne){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ce.intersectsSprite(R)){ne&&_e.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);let we=z.update(R),Be=R.material;Be.visible&&x.push(R,we,Be,Q,_e.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ce.intersectsObject(R))){let we=z.update(R),Be=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_e.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),_e.copy(we.boundingSphere.center)),_e.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(Be)){let Ie=we.groups;for(let Ge=0,We=Ie.length;Ge<We;Ge++){let Oe=Ie[Ge],tt=Be[Oe.materialIndex];tt&&tt.visible&&x.push(R,we,tt,Q,_e.z,Oe)}}else Be.visible&&x.push(R,we,Be,Q,_e.z,null)}}let he=R.children;for(let we=0,Be=he.length;we<Be;we++)Vc(he[we],W,Q,ne)}function Hd(R,W,Q,ne){let q=R.opaque,he=R.transmissive,we=R.transparent;m.setupLightsView(Q),le===!0&&pe.setGlobalState(_.clippingPlanes,Q),ne&&ie.viewport(L.copy(ne)),q.length>0&&oo(q,W,Q),he.length>0&&oo(he,W,Q),we.length>0&&oo(we,W,Q),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Gd(R,W,Q,ne){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new Gt(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?xn:$n,minFilter:fr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let he=m.state.transmissionRenderTarget[ne.id],we=ne.viewport||L;he.setSize(we.z*_.transmissionResolutionScale,we.w*_.transmissionResolutionScale);let Be=_.getRenderTarget(),Ie=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(he),_.getClearColor(A),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),Me&&Ue.render(Q);let We=_.toneMapping;_.toneMapping=Rr;let Oe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),le===!0&&pe.setGlobalState(_.clippingPlanes,ne),oo(R,Q,ne),H.updateMultisampleRenderTarget(he),H.updateRenderTargetMipmap(he),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let dt=0,At=W.length;dt<At;dt++){let vt=W[dt],ht=vt.object,Ve=vt.geometry,bt=vt.material,st=vt.group;if(bt.side===kt&&ht.layers.test(ne.layers)){let Mn=bt.side;bt.side=Nt,bt.needsUpdate=!0,Wd(ht,Q,ne,Ve,bt,st),bt.side=Mn,bt.needsUpdate=!0,tt=!0}}tt===!0&&(H.updateMultisampleRenderTarget(he),H.updateRenderTargetMipmap(he))}_.setRenderTarget(Be,Ie,Ge),_.setClearColor(A,D),Oe!==void 0&&(ne.viewport=Oe),_.toneMapping=We}function oo(R,W,Q){let ne=W.isScene===!0?W.overrideMaterial:null;for(let q=0,he=R.length;q<he;q++){let we=R[q],Be=we.object,Ie=we.geometry,Ge=we.group,We=we.material;We.allowOverride===!0&&ne!==null&&(We=ne),Be.layers.test(Q.layers)&&Wd(Be,W,Q,Ie,We,Ge)}}function Wd(R,W,Q,ne,q,he){R.onBeforeRender(_,W,Q,ne,q,he),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(_,W,Q,ne,R,he),q.transparent===!0&&q.side===kt&&q.forceSinglePass===!1?(q.side=Nt,q.needsUpdate=!0,_.renderBufferDirect(Q,W,ne,q,R,he),q.side=br,q.needsUpdate=!0,_.renderBufferDirect(Q,W,ne,q,R,he),q.side=kt):_.renderBufferDirect(Q,W,ne,q,R,he),R.onAfterRender(_,W,Q,ne,q,he)}function lo(R,W,Q){W.isScene!==!0&&(W=ge);let ne=$.get(R),q=m.state.lights,he=m.state.shadowsArray,we=q.state.version,Be=j.getParameters(R,q.state,he,W,Q),Ie=j.getProgramCacheKey(Be),Ge=ne.programs;ne.environment=R.isMeshStandardMaterial?W.environment:null,ne.fog=W.fog,ne.envMap=(R.isMeshStandardMaterial?ee:ae).get(R.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",oe),Ge=new Map,ne.programs=Ge);let We=Ge.get(Ie);if(We!==void 0){if(ne.currentProgram===We&&ne.lightsStateVersion===we)return Xd(R,Be),We}else Be.uniforms=j.getUniforms(R),R.onBeforeCompile(Be,_),We=j.acquireProgram(Be,Ie),Ge.set(Ie,We),ne.uniforms=Be.uniforms;let Oe=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=pe.uniform),Xd(R,Be),ne.needsLights=E0(R),ne.lightsStateVersion=we,ne.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.lightProbe.value=q.state.probe,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.directionalShadowMap.value=q.state.directionalShadowMap,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotShadowMap.value=q.state.spotShadowMap,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMap.value=q.state.pointShadowMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=We,ne.uniformsList=null,We}function qd(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=As.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Xd(R,W){let Q=$.get(R);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function A0(R,W,Q,ne,q){W.isScene!==!0&&(W=ge),H.resetTextureUnits();let he=W.fog,we=ne.isMeshStandardMaterial?W.environment:null,Be=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:vi,Ie=(ne.isMeshStandardMaterial?ee:ae).get(ne.envMap||we),Ge=ne.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,We=!!Q.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Oe=!!Q.morphAttributes.position,tt=!!Q.morphAttributes.normal,dt=!!Q.morphAttributes.color,At=Rr;ne.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(At=_.toneMapping);let vt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ht=vt!==void 0?vt.length:0,Ve=$.get(ne),bt=m.state.lights;if(le===!0&&(K===!0||R!==S)){let an=R===S&&ne.id===w;pe.setState(ne,R,an)}let st=!1;ne.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==bt.state.version||Ve.outputColorSpace!==Be||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Ie||ne.fog===!0&&Ve.fog!==he||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==pe.numPlanes||Ve.numIntersection!==pe.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==We||Ve.morphTargets!==Oe||Ve.morphNormals!==tt||Ve.morphColors!==dt||Ve.toneMapping!==At||Ve.morphTargetsCount!==ht)&&(st=!0):(st=!0,Ve.__version=ne.version);let Mn=Ve.currentProgram;st===!0&&(Mn=lo(ne,W,q));let Vi=!1,Sn=!1,$s=!1,wt=Mn.getUniforms(),Bn=Ve.uniforms;if(ie.useProgram(Mn.program)&&(Vi=!0,Sn=!0,$s=!0),ne.id!==w&&(w=ne.id,Sn=!0),Vi||S!==R){ie.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(F,"projectionMatrix",R.projectionMatrix),wt.setValue(F,"viewMatrix",R.matrixWorldInverse);let hn=wt.map.cameraPosition;hn!==void 0&&hn.setValue(F,fe.setFromMatrixPosition(R.matrixWorld)),Pe.logarithmicDepthBuffer&&wt.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&wt.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Sn=!0,$s=!0)}if(q.isSkinnedMesh){wt.setOptional(F,q,"bindMatrix"),wt.setOptional(F,q,"bindMatrixInverse");let an=q.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),wt.setValue(F,"boneTexture",an.boneTexture,H))}q.isBatchedMesh&&(wt.setOptional(F,q,"batchingTexture"),wt.setValue(F,"batchingTexture",q._matricesTexture,H),wt.setOptional(F,q,"batchingIdTexture"),wt.setValue(F,"batchingIdTexture",q._indirectTexture,H),wt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&wt.setValue(F,"batchingColorTexture",q._colorsTexture,H));let Nn=Q.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&de.update(q,Q,Mn),(Sn||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,wt.setValue(F,"receiveShadow",q.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Bn.envMap.value=Ie,Bn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&W.environment!==null&&(Bn.envMapIntensity.value=W.environmentIntensity),Sn&&(wt.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&C0(Bn,$s),he&&ne.fog===!0&&se.refreshFogUniforms(Bn,he),se.refreshMaterialUniforms(Bn,ne,B,O,m.state.transmissionRenderTarget[R.id]),As.upload(F,qd(Ve),Bn,H)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(As.upload(F,qd(Ve),Bn,H),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&wt.setValue(F,"center",q.center),wt.setValue(F,"modelViewMatrix",q.modelViewMatrix),wt.setValue(F,"normalMatrix",q.normalMatrix),wt.setValue(F,"modelMatrix",q.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let an=ne.uniformsGroups;for(let hn=0,Hc=an.length;hn<Hc;hn++){let fi=an[hn];Ke.update(fi,Mn),Ke.bind(fi,Mn)}}return Mn}function C0(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function E0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,W,Q){let ne=$.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),$.get(R.texture).__webglTexture=W,$.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:Q,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let Q=$.get(R);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};let R0=F.createFramebuffer();this.setRenderTarget=function(R,W=0,Q=0){I=R,y=W,E=Q;let ne=!0,q=null,he=!1,we=!1;if(R){let Ie=$.get(R);if(Ie.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(F.FRAMEBUFFER,null),ne=!1;else if(Ie.__webglFramebuffer===void 0)H.setupRenderTarget(R);else if(Ie.__hasExternalTextures)H.rebindTextures(R,$.get(R.texture).__webglTexture,$.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Oe=R.depthTexture;if(Ie.__boundDepthTexture!==Oe){if(Oe!==null&&$.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(R)}}let Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(we=!0);let We=$.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[W])?q=We[W][Q]:q=We[W],he=!0):R.samples>0&&H.useMultisampledRTT(R)===!1?q=$.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[Q]:q=We,L.copy(R.viewport),N.copy(R.scissor),U=R.scissorTest}else L.copy(Y).multiplyScalar(B).floor(),N.copy(J).multiplyScalar(B).floor(),U=Ce;if(Q!==0&&(q=R0),ie.bindFramebuffer(F.FRAMEBUFFER,q)&&ne&&ie.drawBuffers(R,q),ie.viewport(L),ie.scissor(N),ie.setScissorTest(U),he){let Ie=$.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,Q)}else if(we){let Ie=W;for(let Ge=0;Ge<R.textures.length;Ge++){let We=$.get(R.textures[Ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ge,We.__webglTexture,Q,Ie)}}else if(R!==null&&Q!==0){let Ie=$.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ie.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(R,W,Q,ne,q,he,we,Be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie){ie.bindFramebuffer(F.FRAMEBUFFER,Ie);try{let Ge=R.textures[Be],We=Ge.format,Oe=Ge.type;if(!Pe.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-ne&&Q>=0&&Q<=R.height-q&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Be),F.readPixels(W,Q,ne,q,ke.convert(We),ke.convert(Oe),he))}finally{let Ge=I!==null?$.get(I).__webglFramebuffer:null;ie.bindFramebuffer(F.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,W,Q,ne,q,he,we,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie)if(W>=0&&W<=R.width-ne&&Q>=0&&Q<=R.height-q){ie.bindFramebuffer(F.FRAMEBUFFER,Ie);let Ge=R.textures[Be],We=Ge.format,Oe=Ge.type;if(!Pe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Be),F.readPixels(W,Q,ne,q,ke.convert(We),ke.convert(Oe),0);let dt=I!==null?$.get(I).__webglFramebuffer:null;ie.bindFramebuffer(F.FRAMEBUFFER,dt);let At=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rp(F,At,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.deleteBuffer(tt),F.deleteSync(At),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,Q=0){let ne=Math.pow(2,-Q),q=Math.floor(R.image.width*ne),he=Math.floor(R.image.height*ne),we=W!==null?W.x:0,Be=W!==null?W.y:0;H.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,we,Be,q,he),ie.unbindTexture()};let P0=F.createFramebuffer(),I0=F.createFramebuffer();this.copyTextureToTexture=function(R,W,Q=null,ne=null,q=0,he=null){he===null&&(q!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=q,q=0):he=0);let we,Be,Ie,Ge,We,Oe,tt,dt,At,vt=R.isCompressedTexture?R.mipmaps[he]:R.image;if(Q!==null)we=Q.max.x-Q.min.x,Be=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,We=Q.min.y,Oe=Q.isBox3?Q.min.z:0;else{let Nn=Math.pow(2,-q);we=Math.floor(vt.width*Nn),Be=Math.floor(vt.height*Nn),R.isDataArrayTexture?Ie=vt.depth:R.isData3DTexture?Ie=Math.floor(vt.depth*Nn):Ie=1,Ge=0,We=0,Oe=0}ne!==null?(tt=ne.x,dt=ne.y,At=ne.z):(tt=0,dt=0,At=0);let ht=ke.convert(W.format),Ve=ke.convert(W.type),bt;W.isData3DTexture?(H.setTexture3D(W,0),bt=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(H.setTexture2DArray(W,0),bt=F.TEXTURE_2D_ARRAY):(H.setTexture2D(W,0),bt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let st=F.getParameter(F.UNPACK_ROW_LENGTH),Mn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=F.getParameter(F.UNPACK_SKIP_PIXELS),Sn=F.getParameter(F.UNPACK_SKIP_ROWS),$s=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),F.pixelStorei(F.UNPACK_SKIP_ROWS,We),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe);let wt=R.isDataArrayTexture||R.isData3DTexture,Bn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Nn=$.get(R),an=$.get(W),hn=$.get(Nn.__renderTarget),Hc=$.get(an.__renderTarget);ie.bindFramebuffer(F.READ_FRAMEBUFFER,hn.__webglFramebuffer),ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,Hc.__webglFramebuffer);for(let fi=0;fi<Ie;fi++)wt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$.get(R).__webglTexture,q,Oe+fi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$.get(W).__webglTexture,he,At+fi)),F.blitFramebuffer(Ge,We,we,Be,tt,dt,we,Be,F.DEPTH_BUFFER_BIT,F.NEAREST);ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||$.has(R)){let Nn=$.get(R),an=$.get(W);ie.bindFramebuffer(F.READ_FRAMEBUFFER,P0),ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,I0);for(let hn=0;hn<Ie;hn++)wt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nn.__webglTexture,q,Oe+hn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nn.__webglTexture,q),Bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,an.__webglTexture,he,At+hn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,an.__webglTexture,he),q!==0?F.blitFramebuffer(Ge,We,we,Be,tt,dt,we,Be,F.COLOR_BUFFER_BIT,F.NEAREST):Bn?F.copyTexSubImage3D(bt,he,tt,dt,At+hn,Ge,We,we,Be):F.copyTexSubImage2D(bt,he,tt,dt,Ge,We,we,Be);ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Bn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(bt,he,tt,dt,At,we,Be,Ie,ht,Ve,vt.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(bt,he,tt,dt,At,we,Be,Ie,ht,vt.data):F.texSubImage3D(bt,he,tt,dt,At,we,Be,Ie,ht,Ve,vt):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,tt,dt,we,Be,ht,Ve,vt.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,tt,dt,vt.width,vt.height,ht,vt.data):F.texSubImage2D(F.TEXTURE_2D,he,tt,dt,we,Be,ht,Ve,vt);F.pixelStorei(F.UNPACK_ROW_LENGTH,st),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),F.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$s),he===0&&W.generateMipmaps&&F.generateMipmap(bt),ie.unbindTexture()},this.initRenderTarget=function(R){$.get(R).__webglFramebuffer===void 0&&H.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?H.setTextureCube(R,0):R.isData3DTexture?H.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?H.setTexture2DArray(R,0):H.setTexture2D(R,0),ie.unbindTexture()},this.resetState=function(){y=0,E=0,I=null,ie.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function ei(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new yt,c=0;for(let f=0;f<r.length;++f){let d=r[f],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(d.attributes[u]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u])}if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,f),c+=u}}if(t){let f=0,d=[];for(let h=0;h<r.length;++h){let u=r[h].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+f);f+=r[h].attributes.position.count}l.setIndex(d)}for(let f in s){let d=Up(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<d;++h){let u=[];for(let g=0;g<a[f].length;++g)u.push(a[f][g][h]);let p=Up(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}return l}function Up(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let f=r[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let a=new e(s),o=new xt(a,t,n),l=0;for(let c=0;c<r.length;++c){let f=r[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let h=0,u=f.count;h<u;h++)for(let p=0;p<t;p++){let g=f.getComponent(h,p);o.setComponent(h+d,p,g)}}else a.set(f.array,l);l+=f.count*t}return i!==void 0&&(o.gpuType=i),o}var{sin:Ur,cos:cc,floor:Yt,min:Lr,max:Fp,sqrt:Bp,abs:Rs,PI:vn}=Math,je=(r,e=0,t=1)=>Fp(e,Lr(t,r)),tn=r=>r*r*(3-2*r),it=(r,e,t)=>r+(e-r)*t;function Rn(r,e,t=0){let n=Math.imul(r,374761393)^Math.imul(e,668265263)^Math.imul(t,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Np(r,e,t,n=0){let i=r*t,s=e*t,a=Yt(i),o=Yt(s),l=tn(i-a),c=tn(s-o),f=(a%t+t)%t,d=(o%t+t)%t,h=(f+1)%t,u=(d+1)%t,p=Rn(f,d,n),g=Rn(h,d,n),x=Rn(f,u,n),m=Rn(h,u,n);return it(it(p,g,l),it(x,m,l),c)}function St(r,e,t,n,i=0){let s=0,a=.5,o=0,l=t;for(let c=0;c<n;c++)s+=a*Np(r,e,l,i+c*31),o+=a,a*=.5,l*=2;return s/o}function Oa(r,e,t,n,i=0){let s=0,a=.5,o=0,l=t;for(let c=0;c<n;c++){let f=1-Rs(Np(r,e,l,i+c*47)*2-1);s+=a*f*f,o+=a,a*=.5,l*=2}return s/o}function fc(r,e,t=!1,n=!0){let i=new Kr(r,e,e);return n&&(i.wrapS=i.wrapT=ss),i.generateMipmaps=!0,i.minFilter=fr,i.magFilter=An,i.anisotropy=4,t&&(i.colorSpace=Ct),i.needsUpdate=!0,i}function l_(r,e,t=1.6){let n=new Uint8Array(e*e*4),i=(s,a)=>r[(a+e)%e*e+(s+e)%e];for(let s=0;s<e;s++)for(let a=0;a<e;a++){let o=i(a-1,s-1),l=i(a,s-1),c=i(a+1,s-1),f=i(a-1,s),d=i(a+1,s),h=i(a-1,s+1),u=i(a,s+1),p=i(a+1,s+1),g=(c+2*d+p-(o+2*f+h))*t,x=(h+2*u+p-(o+2*l+c))*t,m=1/Bp(g*g+x*x+1),v=(s*e+a)*4;n[v]=je((-g*m*.5+.5)*255,0,255)|0,n[v+1]=je((-x*m*.5+.5)*255,0,255)|0,n[v+2]=je((m*.5+.5)*255,0,255)|0,n[v+3]=255}return fc(n,e,!1,!0)}function gn(r,e,t=1.6){let n=new Uint8Array(r*r*4),i=new Uint8Array(r*r*4),s=new Float32Array(r*r),a={r:0,g:0,b:0,h:.5,rough:.85};for(let o=0;o<r;o++){let l=o/r;for(let c=0;c<r;c++){let f=c/r;e(f,l,c,o,a);let d=o*r+c,h=d*4;n[h]=je(a.r*255,0,255)|0,n[h+1]=je(a.g*255,0,255)|0,n[h+2]=je(a.b*255,0,255)|0,n[h+3]=255;let u=je(a.rough*255,0,255)|0;i[h]=i[h+1]=i[h+2]=u,i[h+3]=255,s[d]=a.h}}return{map:fc(n,r,!0,!0),normalMap:l_(s,r,t),roughnessMap:fc(i,r,!1,!0)}}var au=new Map;function kp(r,e){return au.has(r)||au.set(r,e()),au.get(r)}function ti(){return kp("pbr",()=>{let r=gn(128,(p,g,x,m,v)=>{let M=St(p,g,4,3,11),_=St(p*2,g*2,12,3,29),T=Rn(x,m,71),y=tn(je((M-.35)*2)),E=tn(je((_-.58)*2.4)),I=M*.45+_*.42+T*.13;v.r=it(it(.2,.27,y),.42,E*.5)*(.85+I*.3),v.g=it(it(.25,.33,y),.38,E*.5)*(.85+I*.3),v.b=it(it(.12,.15,y),.2,E*.5)*(.85+I*.3),v.h=I,v.rough=je(.88+(1-_)*.1,.72,.98)},1.35),e=gn(128,(p,g,x,m,v)=>{let M=St(p,g,5,3,103),_=Oa(p,g,12,2,137),T=Rn(x,m,173),y=tn(je((_-.68)*4.5)),E=M*.55+y*.3+T*.15;v.r=it(.36,.45,y)*(.8+M*.36),v.g=it(.29,.4,y)*(.8+M*.36),v.b=it(.21,.33,y)*(.8+M*.36),v.h=E,v.rough=je(.9-y*.14,.66,.98)},1.45),t=gn(128,(p,g,x,m,v)=>{let M=St(p,g,4,2,211)*.1,_=Oa(p+M,g*1.4+M,6,3,241),T=Oa(p,g,10,3,277),y=tn(je((St(p,g,4,2,331)-.64)*4)),E=_*.55+T*.35+Rn(x,m,307)*.1,I=.65+E*.52;v.r=it(.33,.25,y)*I,v.g=it(.33,.31,y)*I,v.b=it(.31,.2,y)*I,v.h=E,v.rough=je(.78+(1-T)*.18+y*.06,.58,.96)},2.9),n=gn(128,(p,g,x,m,v)=>{let M=St(p,g,4,2,401)*.05,_=Oa(p*2.2+M,g*.5,8,3,433),T=tn(je((St(p,g,4,2,487)-.66)*4.5)),y=_*.82+Rn(x,m,461)*.18,E=.58+y*.62;v.r=it(.3,.21,T)*E,v.g=it(.22,.28,T)*E,v.b=it(.15,.14,T)*E,v.h=y,v.rough=je(.88+(1-y)*.1,.74,.98)},2.8),i=gn(128,(p,g,x,m,v)=>{let _=g*6,T=Yt(_),y=_-T,E=tn(je(Lr(y,1-y)*16)),I=T*.37%1,w=(p+I)*2,S=w-Yt(w),L=tn(je(Lr(S,1-S)*24)),N=Lr(E,L),U=St(p+I,g*.4+T*.19,5,2,521),A=.5+.5*Ur((g*42+U*12)*vn),D=.84+Rn(T,Yt(w),557)*.28,P=(.38+A*.44+U*.18)*(.25+.75*N),O=D*(.76+A*.24)*(.42+.58*N);v.r=O,v.g=O*.95,v.b=O*.88,v.h=P,v.rough=je(.78+(1-A)*.12+(1-N)*.14,.64,.97)},2.1),s=gn(128,(p,g,x,m,v)=>{let _=g*6,T=Yt(_),y=_-T,E=T%2*.5+Rn(T,1,613)*.14,I=4,w=(p+E)*I,S=Yt(w),L=w-S,N=(St(p,g,10,2,641)-.5)*.08,U=tn(je(Lr((Lr(L,1-L)+N)*1.15,(Lr(y,1-y)+N)*1.45)*13)),A=.78+Rn(S,T,673)*.34,D=St(p,g,10,3,701),P=tn(je((1-U)*.65+(St(p,g,5,2,733)-.66)*3.5)),O=U*(.64+D*.36)+(1-U)*.14,B=it(.34,A*(.8+D*.28),U);v.r=it(B,B*.72,P*.45),v.g=it(B*.98,B*.94,P*.45),v.b=it(B*.93,B*.62,P*.45),v.h=O,v.rough=je(.82+(1-U)*.14,.66,.98)},2.7),a=gn(128,(p,g,x,m,v)=>{let T=g*10,y=Yt(T),E=T-y,I=(p+y%2*.5)*8,w=Yt(I),S=I-w,L=tn(je(Lr(S,1-S)*16)),N=tn(je(E*6)),U=.74+Rn(w,y,769)*.38,A=St(p*2,g*.8,12,2,797),D=tn(je((St(p,g,4,2,823)-.58)*3.2)),P=(.26+N*.64+A*.1)*(.38+.62*L),O=U*(.62+N*.38)*(.78+A*.3)*(.65+.35*L);v.r=it(O,O*.62,D*.55),v.g=it(O*.92,O*.88,D*.55),v.b=it(O*.84,O*.52,D*.55),v.h=P,v.rough=je(.86+D*.1,.7,.98)},2.4),o=gn(128,(p,g,x,m,v)=>{let M=Rs(p*2%1-.5),_=Rs(g*4%1-.5),T=tn(je(Lr(.5-M,.5-_)*16)),y=Rs(p-.5)<.032||Rs(g*2%1-.5)<.025?.3:1,E=Oa(p,g,8,3,863),I=tn(je((St(p,g,4,2,911)-.62)*3.8)),w=(.4+E*.48+Rn(x,m,887)*.12)*(.4+.6*T)*y,S=(.66+E*.34)*(.6+.4*T)*(.7+.3*y);v.r=it(S*.86,S*.56,I*.6),v.g=it(S*.9,S*.84,I*.6),v.b=it(S*.92,S*.54,I*.6),v.h=w,v.rough=je(.74+(1-E)*.18+I*.1,.52,.96)},2.5),l=gn(128,(p,g,x,m,v)=>{let M=Ur(p*96*vn),_=Ur(g*96*vn),T=.5+.22*(M*_),y=St(p,g,8,2,941),E=T*.5+y*.5,I=.9+E*.16;v.r=I,v.g=I,v.b=I,v.h=E,v.rough=je(.88+(1-T)*.08,.8,.98)},.65),c=gn(128,(p,g,x,m,v)=>{let M=St(p,g,18,2,977),_=St(p,g,5,2,1009),T=M*.55+_*.45,y=.86+T*.22;v.r=y,v.g=y*.99,v.b=y*.97,v.h=T,v.rough=je(.68+(1-M)*.18,.56,.9)},.72),f=gn(128,(p,g,x,m,v)=>{let M=St(p,g,10,2,1039),_=St(p*3,g*.6,12,2,1063),T=M*.55+_*.45,y=.88+T*.2;v.r=y,v.g=y,v.b=y,v.h=T,v.rough=je(.3+(1-_)*.22,.2,.62)},.95),d=gn(128,(p,g,x,m,v)=>{let M=St(p,g,5,2,1093)*.06,_=St(p*4+M,g*.9,14,2,1117),T=St(p,g,7,2,1151),y=_*.68+T*.32,E=.76+y*.42;v.r=E,v.g=E,v.b=E,v.h=y,v.rough=je(.9+(1-_)*.08,.82,.99)},1.15),h=gn(128,(p,g,x,m,v)=>{let M=St(p*5,g*.5,14,2,1187),_=Ur(p*80*vn+M*5)*.5+.5,T=M*.6+_*.4,y=.84+T*.28;v.r=y,v.g=y,v.b=y,v.h=T,v.rough=je(.54+(1-_)*.18,.44,.78)},.65),u=gn(64,(p,g,x,m,v)=>{let M=St(p,g,8,2,1223);v.r=.97+M*.05,v.g=.96+M*.05,v.b=.95+M*.05,v.h=M,v.rough=je(.62+(1-M)*.1,.56,.76)},.25);return{grass:r,dirt:e,rock:t,bark:n,plank:i,masonry:s,roof:a,ruinStone:o,cloth:l,leather:c,metal:f,fur:d,hair:h,skin:u}})}function c_(){let r=new Uint8Array([140,150,120,255]);return fc(r,1,!0,!1)}function za(r){let e=r>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function Ps(){return kp("foliage",()=>{if(typeof document>"u"){let a=c_();return{pineBough:a,oakCanopy:a,fern:a,grass:a,reed:a,particle:a}}let r=(()=>{let a=document.createElement("canvas");a.width=512,a.height=512;let o=a.getContext("2d"),l=za(4111);o.clearRect(0,0,512,512);let c=(d,h,u,p,g)=>{let x=d+cc(u)*p,m=h+Ur(u)*p;o.strokeStyle=g===0?"#3a291c":"#4a3625",o.lineWidth=g===0?6:3,o.lineCap="round",o.beginPath(),o.moveTo(d,h),o.lineTo(x,m),o.stroke();let v=Yt(p*.52);for(let M=3;M<v;M++){let _=M/v,T=it(d,x,_),y=it(h,m,_);for(let E of[-1,1]){let I=u+E*(.45+l()*.42),w=(14+l()*20)*(1.05-_*.45)*(g===0?1.1:.8),S=54+Yt(_*48+l()*34),L=Yt(S*.56),N=Yt(S*.94+14),U=Yt(S*.48);o.strokeStyle=`rgb(${L},${N},${U})`,o.lineWidth=1.9+l()*1.2,o.beginPath(),o.moveTo(T,y),o.lineTo(T+cc(I)*w,y+Ur(I)*w),o.stroke()}}if(g<1)for(let M=1;M<=6;M++){let _=M/7.2,T=it(d,x,_),y=it(h,m,_);for(let E of[-1,1])c(T,y,u+E*(.5+l()*.24),p*(.44-_*.26),g+1)}};c(256,36,vn*.5,420,0),c(256,56,vn*.5-.4,340,0),c(256,56,vn*.5+.4,340,0),c(256,78,vn*.5-.74,235,1),c(256,78,vn*.5+.74,235,1);let f=new lr(a);return f.colorSpace=Ct,f.anisotropy=4,f})(),e=(()=>{let a=document.createElement("canvas");a.width=512,a.height=512;let o=a.getContext("2d"),l=za(5197);o.clearRect(0,0,512,512),o.strokeStyle="#382a1e",o.lineWidth=5;for(let f=0;f<6;f++){let d=-vn*.5+(l()-.5)*1.5;o.beginPath(),o.moveTo(256,420),o.lineTo(256+cc(d)*240,260+Ur(d)*180),o.stroke()}for(let f=0;f<290;f++){let d=Bp(l())*195,h=l()*vn*2,u=256+cc(h)*d*1.05,p=256+Ur(h)*d*.92,g=l()*vn*2,x=14+l()*16,m=26+l()*24,v=.46+(1-d/210)*.3+(256-p)/600+l()*.22,M=l()<.18?1:0,_=je((M?136:80)*v,20,215)|0,T=je(116*v,28,215)|0,y=je((M?48:56)*v,14,150)|0;o.save(),o.translate(u,p),o.rotate(g),o.fillStyle=`rgb(${_},${T},${y})`,o.beginPath(),o.ellipse(0,0,x*.5,m*.5,0,0,vn*2),o.fill(),o.strokeStyle="rgba(22,34,18,0.42)",o.lineWidth=1.2,o.beginPath(),o.moveTo(0,-m*.42),o.lineTo(0,m*.42),o.stroke(),o.restore()}let c=new lr(a);return c.colorSpace=Ct,c.anisotropy=4,c})(),t=(()=>{let a=document.createElement("canvas");a.width=256,a.height=512;let o=a.getContext("2d"),l=za(6217);o.clearRect(0,0,256,512),o.strokeStyle="#334d22",o.lineWidth=5,o.beginPath(),o.moveTo(128,504),o.quadraticCurveTo(132,260,128,18),o.stroke();for(let f=0;f<24;f++){let d=f/23,h=it(475,28,d),u=Ur(d*vn*.92+.14)*108*(1-d*.25);for(let p of[-1,1]){let g=128+p*u,x=h-16-l()*8,m=Yt(96+d*54+l()*24);o.fillStyle=`rgb(${Yt(m*.62)},${m},${Yt(m*.34)})`,o.beginPath(),o.moveTo(128,h+6),o.quadraticCurveTo(128+p*u*.55,h-14,g,x),o.quadraticCurveTo(128+p*u*.55,h+4,128,h-3),o.closePath(),o.fill()}}let c=new lr(a);return c.colorSpace=Ct,c.anisotropy=4,c})(),n=(()=>{let a=document.createElement("canvas");a.width=512,a.height=256;let o=a.getContext("2d"),l=za(7331);o.clearRect(0,0,512,256);for(let f=0;f<185;f++){let d=18+l()*476,h=1-Rs(d/512-.5)*1.25,u=(76+l()*165)*Fp(.38,h),p=(l()-.5)*118,g=2.8+l()*2.8,x=l()<.34,m=o.createLinearGradient(d,256,d+p,256-u);x?(m.addColorStop(0,"rgb(74,70,38)"),m.addColorStop(.55,"rgb(156,140,74)"),m.addColorStop(1,"rgb(212,188,112)")):(m.addColorStop(0,"rgb(52,66,34)"),m.addColorStop(.55,"rgb(112,130,64)"),m.addColorStop(1,"rgb(172,180,96)")),o.fillStyle=m,o.beginPath(),o.moveTo(d-g*.5,256),o.quadraticCurveTo(d+p*.35-g*.25,256-u*.55,d+p,256-u),o.quadraticCurveTo(d+p*.35+g*.25,256-u*.55,d+g*.5,256),o.closePath(),o.fill()}let c=new lr(a);return c.colorSpace=Ct,c.anisotropy=4,c})(),i=(()=>{let a=document.createElement("canvas");a.width=256,a.height=512;let o=a.getContext("2d"),l=za(8423);o.clearRect(0,0,256,512);for(let f=0;f<28;f++){let d=36+l()*184,h=220+l()*250,u=(l()-.5)*65,p=o.createLinearGradient(d,512,d+u,512-h);if(p.addColorStop(0,"#3a4626"),p.addColorStop(.6,"#6d7b42"),p.addColorStop(1,"#a99e62"),o.strokeStyle=p,o.lineWidth=3.2+l()*2.2,o.beginPath(),o.moveTo(d,512),o.quadraticCurveTo(d+u*.35,512-h*.55,d+u,512-h),o.stroke(),f%5===0){o.strokeStyle="#4c3221",o.lineWidth=10,o.lineCap="round";let g=d+u*.85,x=512-h*.85;o.beginPath(),o.moveTo(g,x+28),o.lineTo(g+u*.08,x-14),o.stroke()}}let c=new lr(a);return c.colorSpace=Ct,c.anisotropy=4,c})(),s=(()=>{let a=document.createElement("canvas");a.width=64,a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,1,32,32,31);return l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.28,"rgba(255,255,255,0.65)"),l.addColorStop(.65,"rgba(255,255,255,0.14)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,64,64),new lr(a)})();return{pineBough:r,oakCanopy:e,fern:t,grass:n,reed:i,particle:s}})}function uc(r){let e=new Cs(r);e.compileEquirectangularShader();let t=new Ar,n=new Mi(20,24,16),i=new Mt({side:Nt,vertexShader:`
      varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      varying vec3 vDir;
      void main() {
        float y = vDir.y;
        vec3 zenith = vec3(0.11, 0.17, 0.27);
        vec3 horizon = vec3(0.62, 0.52, 0.40);
        vec3 ground = vec3(0.09, 0.08, 0.07);
        vec3 col = y >= 0.0 ? mix(horizon, zenith, pow(y, 0.52)) : mix(horizon * 0.45, ground, pow(-y, 0.45));
        vec3 sunDir = normalize(vec3(0.55, 0.38, -0.74));
        float sun = max(dot(vDir, sunDir), 0.0);
        col += vec3(2.8, 2.0, 1.1) * pow(sun, 32.0) + vec3(0.42, 0.32, 0.20) * pow(sun, 4.0);
        vec3 rimDir = normalize(vec3(-0.65, 0.35, 0.65));
        col += vec3(0.22, 0.34, 0.48) * pow(max(dot(vDir, rimDir), 0.0), 3.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),s=new et(n,i);t.add(s);let a=e.fromScene(t,.04);return n.dispose(),i.dispose(),e.dispose(),a.texture}var f_=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * vDir, 1.0)).xyww;
  }
`,Op=`
  float hash21(vec2 p) {
    vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  float fbm5(vec2 p) {
    float v = 0.0, a = 0.52;
    mat2 rot = mat2(1.62, -1.18, 1.18, 1.62);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = rot * p + vec2(1.73, 0.91);
      a *= 0.49;
    }
    return v;
  }
`,u_=`
  uniform vec3 lightDir, moonDir, horizon, zenith, sunColor;
  uniform float day, warm, storm, elapsed, lightning;
  varying vec3 vDir;
  ${Op}

  void main() {
    vec3 ray = normalize(vDir);
    float elev = clamp(ray.y, 0.0, 1.0);
    float sunDot = max(dot(ray, lightDir), 0.0);
    float moonDot = max(dot(ray, moonDir), 0.0);

    // Base atmospheric gradient with warm horizon band
    vec3 skyCol = mix(horizon, zenith, pow(elev, 0.46));

    // Mie forward-scattering golden sunset/sunrise glow near sun
    vec3 scatterHue = mix(vec3(1.0, 0.84, 0.62), vec3(1.0, 0.56, 0.25), warm);
    float horizonFactor = pow(1.0 - elev, 2.2);
    skyCol += (1.0 - storm * 0.72) * day * scatterHue * (
      0.28 * pow(sunDot, 3.0) * (0.4 + 0.6 * horizonFactor) +
      0.85 * pow(sunDot, 28.0) +
      4.5 * pow(sunDot, 1600.0)
    );

    // Subtle crepuscular radial sun rays breaking through cloud deck
    float rayAngle = atan(ray.x - lightDir.x, max(0.05, ray.y - lightDir.y + 0.35));
    float shafts = 0.5 + 0.5 * sin(rayAngle * 14.0 + elapsed * 0.12) * sin(rayAngle * 7.0 - 0.8);
    skyCol += scatterHue * shafts * pow(sunDot, 5.0) * (0.14 + 0.16 * warm) * day * (1.0 - storm * 0.65);

    // Night sky: sharp stars + moon + subtle northern aurora shimmer
    float night = 1.0 - day;
    if (night > 0.02) {
      vec2 starUv = ray.xz / (elev + 0.16);
      float s1 = step(0.9965, hash21(floor(starUv * 240.0)));
      float twinkle = 0.65 + 0.35 * sin(elapsed * 2.4 + hash21(floor(starUv * 240.0) + 7.1) * 40.0);
      skyCol += vec3(0.84, 0.92, 1.0) * s1 * twinkle * night * smoothstep(0.05, 0.35, elev) * (1.0 - storm * 0.85);
      // Moon disc & silvery halo
      skyCol += vec3(0.75, 0.86, 1.0) * night * (1.0 - storm * 0.75) * (
        0.16 * pow(moonDot, 10.0) + 0.55 * pow(moonDot, 120.0) + 3.2 * pow(moonDot, 2400.0)
      );
      // Faint Northern-Highlands aurora veil to the north (-Z)
      float northMask = smoothstep(-0.15, -0.78, ray.z) * smoothstep(0.08, 0.32, elev) * smoothstep(0.75, 0.30, elev);
      float ribbon = vnoise(vec2(ray.x * 5.0 + elapsed * 0.03, elev * 3.5)) * vnoise(vec2(ray.x * 11.0 - elapsed * 0.04, 1.3));
      vec3 auroraCol = mix(vec3(0.09, 0.58, 0.52), vec3(0.18, 0.42, 0.68), elev * 1.4);
      skyCol += auroraCol * smoothstep(0.18, 0.58, ribbon) * northMask * night * (1.0 - storm) * 0.32;
    }

    // Dramatic dark-fantasy brooding clouds (two-layer density + self-shadow + golden silver lining!)
    vec2 proj = ray.xz / (elev + 0.18);
    vec2 drift1 = proj * 0.92 + vec2(elapsed * 0.0085, elapsed * 0.0032);
    vec2 drift2 = proj * 1.65 - vec2(elapsed * 0.0045, elapsed * 0.0062);
    float cBase = fbm5(drift1);
    float cDetail = fbm5(drift2 + cBase * 0.45);
    float density = mix(cBase, cDetail, 0.38) + storm * 0.28;

    // Sample offset toward sun for self-shadowing / dramatic cloud depth
    vec2 sunStep = lightDir.xz * 0.16;
    float cLit = fbm5(drift1 + sunStep);
    float thick = smoothstep(0.32 - storm * 0.14, 0.78, density);
    float horizonFade = smoothstep(0.0, 0.22, elev);
    float cover = thick * horizonFade;

    // Brooding charcoal-slate cloud undersides vs sunlit warm silver-lining rims
    vec3 cloudDark = mix(vec3(0.018, 0.026, 0.045), mix(vec3(0.17, 0.20, 0.24), vec3(0.09, 0.11, 0.14), storm), day);
    vec3 cloudBright = mix(vec3(0.08, 0.12, 0.20), mix(vec3(0.95, 0.89, 0.78), vec3(1.0, 0.68, 0.38), warm * 0.85), day);
    cloudBright *= (1.0 - storm * 0.58);

    float lightThru = clamp(1.0 - (cLit - cBase) * 3.8 - thick * 0.58, 0.0, 1.0);
    vec3 cloudCol = mix(cloudDark, cloudBright, lightThru);
    // Silver lining around the sun edge of dark clouds (Heartlands concept art look!)
    float silver = pow(sunDot, 6.0) * smoothstep(0.85, 0.25, thick) * (1.0 - storm * 0.5) * day;
    cloudCol += mix(vec3(1.0, 0.84, 0.58), vec3(1.0, 0.58, 0.24), warm) * silver * 1.45;
    // Lightning flash illumination inside storm clouds
    cloudCol += vec3(0.68, 0.78, 1.0) * lightning * (0.4 + 0.6 * thick);

    skyCol = mix(skyCol, cloudCol, cover * (0.86 + storm * 0.11));

    // Soft atmospheric ground-horizon haze blend below horizon
    skyCol = mix(horizon * (0.65 + 0.35 * day), skyCol, smoothstep(-0.08, 0.06, ray.y));

    gl_FragColor = vec4(skyCol, 1.0);
  }
`;function d_(r,e){let t=new Wt(66,54,48,48).rotateX(-Math.PI*.5),n=new Mt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
      uniform float elapsed, storm;
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Gentle physical wave undulation
        float amp = 0.028 + storm * 0.032;
        wp.y += sin(wp.x * 0.55 + elapsed * 1.35) * amp
              + cos(wp.z * 0.68 - elapsed * 1.05) * amp * 0.7;
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      uniform vec3 lightDir, moonDir, horizon, zenith, sunColor, fogColor;
      uniform float day, warm, storm, elapsed, fogDensity;
      ${Op}

      float lakeDist(vec2 p) {
        return length(vec2(p.x - 35.0, (p.y - 45.0) * 1.32)) - 22.0 + 2.2 * sin(p.x * 0.31) * cos(p.y * 0.24);
      }

      float waterH(vec2 p) {
        float w = 0.0;
        w += vnoise(p * 0.95 + vec2(elapsed * 0.42, elapsed * 0.28)) * 0.50;
        w += vnoise(p * 2.35 + vec2(-elapsed * 0.34, elapsed * 0.48)) * 0.28;
        w += vnoise(p * 5.80 + vec2(elapsed * 0.62, -elapsed * 0.51)) * 0.14;
        w += vnoise(p * 12.5 - vec2(elapsed * 0.9, elapsed * 0.7)) * 0.08;
        // Raindrop expanding ripple rings when raining
        if (storm > 0.45) {
          vec2 cell = floor(p * 1.45);
          vec2 f = fract(p * 1.45) - 0.5;
          float phase = fract(elapsed * 1.35 + hash21(cell) * 7.3);
          float r = length(f);
          float ring = sin((r - phase * 0.48) * 52.0) * exp(-abs(r - phase * 0.48) * 18.0) * (1.0 - phase);
          w += ring * 0.22 * storm;
        }
        return w;
      }

      void main() {
        vec2 p = vWorld.xz;
        float ld = lakeDist(p);
        // Smooth water depth estimation from shoreline inward
        float depth = clamp(-ld * 0.18, 0.0, 1.0);

        // Analytical gradient normal for crisp wave lighting
        float eps = 0.08;
        float h0 = waterH(p);
        float hx = waterH(p + vec2(eps, 0.0));
        float hz = waterH(p + vec2(0.0, eps));
        float strength = 0.36 + storm * 0.22;
        vec3 N = normalize(vec3((h0 - hx) * strength / eps, 1.0, (h0 - hz) * strength / eps));

        vec3 V = normalize(cameraPosition - vWorld);
        float NoV = clamp(dot(V, N), 0.0, 1.0);
        float fresnel = 0.04 + 0.96 * pow(1.0 - NoV, 4.2);

        // Reflected sky & brooding cloud tint
        vec3 R = reflect(-V, N);
        float rElev = clamp(R.y, 0.0, 1.0);
        vec3 skyRefl = mix(horizon, zenith, pow(rElev, 0.55));
        float reflCloud = vnoise(R.xz / (rElev + 0.22) * 1.1 + vec2(elapsed * 0.01, 0.0));
        skyRefl = mix(skyRefl, skyRefl * 0.52, smoothstep(0.45, 0.75, reflCloud + storm * 0.25) * 0.55);
        // Approximate dark pine/mountain reflection silhouette near horizon
        float shoreSil = smoothstep(0.22, 0.02, rElev);
        skyRefl = mix(skyRefl, vec3(0.035, 0.055, 0.05) * (0.25 + 0.75 * day), shoreSil * 0.58);

        // Depth-based water body absorption (shallow translucent emerald-amber -> deep alpine teal)
        vec3 shallowBed = vec3(0.16, 0.15, 0.10) * (0.22 + 0.78 * day);
        vec3 shallowWater = vec3(0.05, 0.16, 0.15) * (0.22 + 0.82 * day);
        vec3 deepWater = vec3(0.012, 0.048, 0.068) * (0.25 + 0.75 * day);
        vec3 body = mix(shallowBed, shallowWater, smoothstep(0.0, 0.32, depth));
        body = mix(body, deepWater, smoothstep(0.18, 0.88, depth));

        // Subtle underwater caustic shimmer in shallow water
        float caustic = pow(vnoise(p * 3.2 + vec2(elapsed * 0.5, -elapsed * 0.35)), 3.0);
        body += vec3(0.14, 0.22, 0.18) * caustic * (1.0 - depth) * day * (1.0 - storm * 0.7);

        vec3 col = mix(body, skyRefl, clamp(fresnel * 0.92 + 0.06, 0.0, 0.96));

        // Sun & Moon crisp glittering specular path
        vec3 Hsun = normalize(lightDir + V);
        float sunSpec = pow(max(dot(N, Hsun), 0.0), 260.0) * 2.8 + pow(max(dot(N, Hsun), 0.0), 32.0) * 0.22;
        col += sunColor * sunSpec * day * (1.0 - storm * 0.78);

        vec3 Hmoon = normalize(moonDir + V);
        float moonSpec = pow(max(dot(N, Hmoon), 0.0), 160.0) * 1.1;
        col += vec3(0.68, 0.84, 1.0) * moonSpec * (1.0 - day) * (1.0 - storm * 0.75);

        // Gentle animated shoreline lap foam
        float foamWave = sin(ld * 5.2 - elapsed * 2.4 + h0 * 4.5) * 0.5 + 0.5;
        float shoreBand = smoothstep(0.24, 0.01, depth) * smoothstep(-0.18, 0.02, depth);
        float foam = shoreBand * smoothstep(0.38, 0.82, foamWave + (1.0 - depth) * 0.35);
        col = mix(col, mix(vec3(0.76, 0.80, 0.78), horizon, 0.35) * (0.28 + 0.72 * day), foam * 0.55);

        // Exponential distance fog matching scene fog
        float camDist = length(cameraPosition - vWorld);
        float fogAmt = 1.0 - exp(-pow(camDist * fogDensity, 2.0));
        col = mix(col, fogColor, clamp(fogAmt, 0.0, 1.0));

        float alpha = clamp(smoothstep(-0.08, 0.16, depth) * (0.64 + depth * 0.28 + fresnel * 0.25 + foam * 0.2), 0.0, 0.98);
        gl_FragColor = vec4(col, alpha);
      }
    `}),i=new et(t,n);return i.position.set(35,0,45),i.renderOrder=2,r.add(i),i}function h_(r,e,t){let n=Ps().particle,i=260,s=new Float32Array(i*3),a=new Float32Array(i*3),o=new Float32Array(i*3);for(let M=0;M<i;M++)o[M*3]=(e()-.5)*34,o[M*3+1]=.4+e()*6.5,o[M*3+2]=(e()-.5)*34,a[M*3]=1,a[M*3+1]=.88,a[M*3+2]=.56;let l=new yt;l.setAttribute("position",new xt(s,3)),l.setAttribute("color",new xt(a,3));let c=new _i({map:n,size:.14,transparent:!0,opacity:.45,vertexColors:!0,blending:On,depthWrite:!1,toneMapped:!1}),f=new ms(l,c);f.frustumCulled=!1,r.add(f);let d=[[16-1.62,-49+1.6],[40+1.62,-48-1.6],[22-1.6,-60-1.62],[33-1.6,-60-1.62],[41+.1,-37+2.2]],h=14,u=d.length*h,p=new Float32Array(u*3),g=[];for(let M=0;M<d.length;M++){let[_,T]=d[M],y=(t?t(_,T):5.4)+6.35;for(let E=0;E<h;E++)g.push({cx:_,cy:y,cz:T,phase:E/h+e()*.12,drift:e()*6.28})}let x=new yt;x.setAttribute("position",new xt(p,3));let m=new _i({map:n,color:12764868,size:2.35,transparent:!0,opacity:.2,depthWrite:!1}),v=new ms(x,m);return v.frustumCulled=!1,r.add(v),{motes:f,smoke:v,update(M,_,T,y,E){let I=Math.hypot(_.x+35,_.z+90),w=Math.max(0,Math.min(1,(26-I)/14)),S=1-T;c.opacity=(.28+S*.44+w*.3)*(1-y*.65),c.size=.11+S*.08+w*.06;for(let N=0;N<i;N++){let U=o[N*3],A=o[N*3+1],D=o[N*3+2],P=Math.hypot(U,D),O=P<3.6?3.6/(P||.1):1,B=_.x+U*O+Math.sin(E*.35+N)*1.2,G=_.z+D*O+Math.cos(E*.31+N*1.3)*1.2,Y=(t?t(B,G):_.y)+.35+(A+E*(.22+w*.35))%5.5;s[N*3]=B,s[N*3+1]=Y,s[N*3+2]=G;let J=.65+.35*Math.sin(E*3.1+N*2.7),Ce=(w>.1?(1-w)*1+w*.18:1)*J,ce=(w>.1?(1-w)*.85+w*.96:.86+S*.08)*J,le=(w>.1?(1-w)*.45+w*.92:.52-S*.22)*J;a[N*3]=Ce,a[N*3+1]=ce,a[N*3+2]=le}l.attributes.position.needsUpdate=!0,l.attributes.color.needsUpdate=!0;let L=Math.hypot(_.x-28,_.z+48);if(v.visible=L<120,v.visible){m.opacity=(.14+(1-T)*.08)*(1-y*.3);for(let N=0;N<u;N++){let U=g[N],A=(U.phase+E*.085)%1;p[N*3]=U.cx+A*3.2+Math.sin(E*.9+U.drift+A*5)*(.35+A*.9),p[N*3+1]=U.cy+A*8.5,p[N*3+2]=U.cz-A*1.8+Math.cos(E*.7+U.drift+A*4)*(.3+A*.7)}x.attributes.position.needsUpdate=!0}}}}function zp(r,e,t,n){let i=new Er(16770232,3.6);i.castShadow=!0,Object.assign(i.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:2,far:185}),i.shadow.camera.updateProjectionMatrix(),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-25e-5,i.shadow.normalBias=.042,i.shadow.radius=2.6;let s=new Er(8168399,.55);s.position.set(-40,35,50);let a=new bi(14280436,3879720,1.15);r.add(i,i.target,s,a);let o=new mn(16751426,0,26,1.45);o.position.set(28,(n?n(28,-48):5.4)+3.6,-48);let l=new mn(16751166,0,18,1.5);l.position.set(28,(n?n(28,-37):5.4)+3.4,-37);let c=new mn(3076316,8.5,34,1.35);c.position.set(-35,(n?n(-35,-90):7)+4.2,-90);let f=new mn(4573380,6,22,1.4);f.position.set(-90,(n?n(-90,40):5)+2.5,40),r.add(o,l,c,f),r.fog=new va(10399414,.0052);let d={lightDir:{value:new k(.5,.5,-.6).normalize()},moonDir:{value:new k(-.5,.5,.6).normalize()},horizon:{value:new Ee(13153691)},zenith:{value:new Ee(2176333)},sunColor:{value:new Ee(16768936)},fogColor:{value:r.fog.color},fogDensity:{value:.0052},day:{value:1},warm:{value:.4},storm:{value:0},elapsed:{value:0},lightning:{value:0}},h=new et(new Mi(1,44,28),new Mt({uniforms:d,vertexShader:f_,fragmentShader:u_,side:Nt,depthWrite:!1}));h.frustumCulled=!1,h.renderOrder=-10,r.add(h),d_(r,d);let u=h_(r,e,n),p=1600,g=new yt,x=new Float32Array(p*6);for(let Me=0;Me<x.length;Me+=6)x[Me]=e()*38-19,x[Me+1]=e()*22-4,x[Me+2]=e()*38-19,x[Me+3]=x[Me]+.14,x[Me+4]=x[Me+1]+.82,x[Me+5]=x[Me+2]+.05;let m=new xt(x,3);g.setAttribute("position",m);let v=new ps({color:13162720,opacity:.34,transparent:!0,depthWrite:!1}),M=new ya(g,v);M.frustumCulled=!1,r.add(M);let _=Me=>new Ee(Me),T=_(14261867),y=_(10466239),E=_(5596268),I=_(1121323),w=_(2047068),S=_(1845040),L=_(330260),N=_(10399928),U=_(12754558),A=_(5135460),D=_(8161935),P=_(725792),O=_(16773332),B=_(16754260),G=_(8366299),X=_(13229296),Y=_(7176074),J=_(2637926),Ce=_(4865325),ce=_(1119517),le=Me=>Math.min(1,Math.max(0,Me)),K={day:1,storm:0,wetness:0,sunDir:d.lightDir.value,fogColor:r.fog.color,setDetail(Me){let ze=Me==="Niedrig",Re=ze?512:Me==="Mittel"?1024:2048;i.shadow.mapSize.x!==Re&&(i.shadow.mapSize.set(Re,Re),i.shadow.map&&(i.shadow.map.dispose(),i.shadow.map=null)),u.motes.visible=!ze}},Z=0,fe=0,_e=9;function ge(Me,ze,F,Re,Fe){let Pe=(F-6)*Math.PI/12,ie=Math.sin(Pe),re=le((ie+.16)*3.1),$=le((.76-ie)*1.45)*re,ae=Re==="rain"?1:Re==="fog"?.62:0;Z+=((Re==="rain"?1:Re==="fog"?.35:0)-Z)*Math.min(1,Me*.45+(Me===0?1:0)),Re==="rain"&&(_e-=Me,_e<=0&&(fe=.85,_e=8+e()*14)),fe=Math.max(0,fe-Me*3.8);let C=d.lightDir.value;C.set(Math.cos(Pe)*.82,Math.max(.14,ie),-.58).normalize(),d.moonDir.value.set(-Math.cos(Pe)*.65,Math.max(.24,-ie+.25),-.52).normalize();let b=re>.12?C:d.moonDir.value;d.elapsed.value=Fe,d.storm.value=ae,d.day.value=re,d.warm.value=$,d.lightning.value=fe,d.zenith.value.copy(w).lerp(S,ae).lerp(L,1-re),d.horizon.value.copy(y).lerp(T,$).lerp(E,ae).lerp(I,1-re),r.fog.color.copy(N).lerp(U,$*.85),Re==="rain"?r.fog.color.lerp(A,.82):Re==="fog"&&r.fog.color.lerp(D,.85),r.fog.color.lerp(P,1-re);let z=Re==="fog"?.024:Re==="rain"?.0125:.0052+(1-re)*.0032;r.fog.density=z,d.fogDensity.value=z;let j=72/2048,se=Math.round(ze.x/j)*j,te=Math.round(ze.z/j)*j;i.target.position.set(se,ze.y,te),i.position.copy(i.target.position).addScaledVector(b,84),i.color.copy(O).lerp(B,$*.88).lerp(G,1-re),d.sunColor.value.copy(i.color),i.intensity=(.65+re*3.15)*(1-ae*.62)+fe*2.2,a.color.copy(X).lerp(Y,ae*.7).lerp(J,1-re),a.groundColor.copy(Ce).lerp(ce,1-re),a.intensity=.58+re*(.72+ae*.2)+fe*.5,s.color.copy(X).lerp(G,1-re),s.intensity=(.35+re*.42)*(1-ae*.4);let De=le(1.15-re*1.15+ae*.35),pe=.92+.08*Math.sin(Fe*8.5)+.05*Math.cos(Fe*14.2);if(o.intensity=De*16*pe,l.intensity=De*12*(.94+.06*Math.sin(Fe*7.1+1.3)),c.intensity=(7.5+(1-re)*14)*(.86+.14*Math.sin(Fe*2.2)),t&&(t.uWetness.value=Z,t.uDay.value=re,t.uStorm.value=ae,t.uElapsed.value=Fe,t.uFogColor.value.copy(r.fog.color),t.uSunDir.value.copy(C)),K.day=re,K.storm=ae,K.wetness=Z,M.visible=Re==="rain",M.visible){M.position.copy(ze);for(let Ae=1;Ae<x.length;Ae+=6)x[Ae]-=Me*22,x[Ae]<-4&&(x[Ae]+=22),x[Ae+3]=x[Ae]+.82;m.needsUpdate=!0}u.update(Me,ze,re,ae,Fe)}return ge.state=K,ge}function Vp({add:r,mats:e,geos:t,rand:n,height:i,obstacles:s}){let{sin:a,cos:o,PI:l}=Math,c=2*l,{timber:f,plank:d,masonry:h,roof:u,ruin:p,metal:g,cloth:x,rockMat:m,windowGlow:v,runeGlow:M,vineMat:_,fireGlow:T}=e,{box:y,log:E,rock:I,gem:w,cylinder:S,torus:L}=t,N=5059876,U=3876892,A=9070664,D=8157294,P=6052178,O=4864044,B=4736818,G=4935244,X=6448479,Y=10189384,J=3685182,Ce=3076316,ce=16756293,le=3558697,K=(re,$,H,ae=5)=>s.push({x:re,z:$,r:H,high:ae});function Z(re,$,H=0,ae=i(re,$)){let ee=o(H),C=a(H);function b(z,j,se,te,De,pe,Ae,Ue=0,de=0,Se=y,He=d){r(Se,He,re+z*ee+se*C,ae+j,$-z*C+se*ee,te,De,pe,Ae,H,Ue,de)}return b.block=(z,j,se,te)=>K(re+z*ee+j*C,$-z*C+j*ee,se,te),b}function fe(re,$,H,ae,ee){re($,H,ae,.09,4.1,.09,U,0,0,S,f),re($,H+1.88,ae,1.48,.09,.09,U,0,0,y,f);for(let C of[-1,1])re($+C*.74,H+1.88,ae,.14,.14,.14,Y,0,0,w,g);re($,H+.92,ae,1.18,1.82,.05,ee,0,0,y,x),re($,H+.04,ae+.03,1.18,.08,.02,13083746,0,0,y,x),re($,H+.95,ae+.04,.5,.5,.03,13939310,0,.785,y,x),re($,H+.95,ae+.06,.27,.27,.03,ee,0,.785,y,x)}function _e(re,$,H,ae){re($,H+.34,ae,.05,.42,.05,J,0,0,y,g),re($,H+.16,ae,.3,.06,.3,J,0,0,y,g),re($,H-.18,ae,.26,.06,.26,J,0,0,y,g),re($,H-.01,ae,.19,.28,.19,ce,0,0,y,v);for(let ee of[-1,1])for(let C of[-1,1])re($+ee*.11,H-.01,ae+C*.11,.025,.3,.025,J,0,0,y,g)}function ge(re,$,H,ae){re($,H+.42,ae,.56,.84,.56,7294258,0,0,S,f);for(let ee of[.22,.62])re($,H+ee,ae,.59,.06,.59,J,0,0,S,g)}function Me(re,$,H,ae){let ee=Z(re,$,H);for(let C of[-1,1])for(let b of[-1,1])ee.block(C*1.35,b*1.4,1.72);ee(0,.18,0,5.88,1.05,6.24,D,0,0,y,h);for(let C of[-1,1])for(let b of[-1,1])ee(C*2.86,.32,b*3.04,.46,.92,.46,P,0,0,y,h);ee(0,1.85,0,5.52,2.52,5.94,ae,0,0,y,d);for(let C of[-1,1]){for(let b=0;b<8;b++)ee(0,.78+b*.31,3.01*C,5.62,.27,.11,b%2?ae:8150594,0,0,y,d),ee(2.77*C,.78+b*.31,0,.11,.27,5.98,b%2?ae:8150594,0,0,y,d);for(let b of[-1,1])ee(2.74*b,1.86,3*C,.28,3.1,.28,U,0,0,y,f),ee(2.74*b,1.86,1.05*C,.2,2.65,.2,U,0,0,y,f),ee(1.72*b,1.94,3.1*C,1.12,1.44,.16,N,0,0,y,f),ee(1.72*b,1.24,3.18*C,1.26,.11,.24,D,0,0,y,h),ee(1.72*b,1.94,3.17*C,.78,1.08,.04,ce,0,0,y,v),ee(1.72*b,1.94,3.21*C,.07,1.1,.05,J,0,0,y,g),ee(1.72*b,1.94,3.21*C,.8,.07,.05,J,0,0,y,g),ee(1.72*b,2.24,3.21*C,.8,.04,.04,J,0,0,y,g),ee((1.72+.66*b)*b,1.94,3.16*C,.34,1.12,.06,N,0,0,y,d);for(let b=0;b<9;b++)ee(0,3.16+b*.3,2.98*C,5.56-b*.59,.31,.18,A,0,0,y,d);ee(0,3.08,C*3.12,5.96,.27,.26,U,0,0,y,f),ee(0,4.38,C*3.16,.23,2.78,.2,U,0,0,y,f);for(let b of[-1,1])ee(b*1.15,3.68,C*3.17,1.66,.16,.16,U,0,-b*.7,y,f),ee(b*.68,2.62,C*3.22,1.48,.18,.18,U,0,-b*.3,y,f),ee(b*2.74,3.06,C*3.28,.22,.22,.52,U,0,0,y,f);ee(0,4.42,C*3.23,.88,.88,.14,U,0,l/4,y,f),ee(0,4.42,C*3.3,.52,.52,.15,D,0,l/4,y,h),ee(1.66*C,4.18,0,4.74,.28,7.64,O,0,-C*.753,y,u);for(let b=0;b<15;b++){let z=b%4===0?B:b%2?O:5586735;ee(1.68*C,4.34,-3.55+b*.507,4.82,.16,.48,z,0,-C*.753,y,u)}for(let b of[-1,1])ee(1.66*C,4.36,3.78*b,5.12,.3,.18,U,0,-C*.753,y,f),ee(.28*C,6.18,3.84*b,.92,.14,.12,U,0,-C*.75,y,f)}ee(0,5.96,0,.34,.34,8.55,U,0,0,y,f),ee(0,1.28,3.12,1.44,2.44,.28,U,0,0,y,f),ee(0,1.22,3.25,1.08,2.26,.08,A,0,0,y,d),ee(0,.12,3.44,1.84,.28,.62,D,0,0,y,h),ee(.35,1.24,3.34,.08,.08,.08,Y,0,0,w,g);for(let C of[.52,1.86])ee(0,C,3.31,1.12,.11,.06,J,0,0,y,g);ee(0,2.66,3.48,1.72,.12,.78,O,.28,0,y,u),_e(ee,.94,2.15,3.42);for(let C=0;C<4;C++)ee(-1.6,4.65+C*.48,-1.62,.98-C*.03,.5,.88-C*.03,C%2?D:P,0,0,y,h);ee(-1.6,6.38,-1.62,1.12,.22,1.02,P,0,0,y,h),ge(ee,-2.1,.05,3.34)}Me(16,-49,l/2,9267527),Me(40,-48,-l/2,9400659),Me(22,-60,0,9728080),Me(33,-60,0,10387806),Me(41,-37,-2.27,9005132);let ze=[[19,-37,0],[37,-37,0],[16,-56,l/2],[40,-56,l/2]];for(let[re,$,H]of ze){let ae=Z(re,$,H);for(let ee of[-1.8,0,1.8])ae(ee,.55,0,.14,1.18,.14,U,0,0,y,f);for(let ee of[.42,.86])ae(0,ee,0,3.85,.1,.08,N,0,0,y,f)}let F=[8287847,7959656,6907228,8945518,7367778];function Re(re,$,H,ae){for(let ee=0;ee<H;ee++){let C=.42+ee*.82,b=Math.round(c*C/.84);for(let z=0;z<b;z++){let j=c*(z+.5*(ee%2))/b,se=(ee*41+z*97+ee*z*79)%173;if(se>(ae?164:107)&&ee>2)continue;let te=Z(re+a(j)*C,$+o(j)*C,j);te(0,-.072+se%5*.006,0,c*(C-.26)/b,.2,.77,ae?se%2?G:X:F[se%5],0,0,y,ae?p:h),ae&&[2,5,9].includes(ee)&&(te(0,.036,0,c*C/b,.024,.11,Y,0,0,y,g),z%3||te(0,.052,0,.24,.028,.24,Ce,0,.785,y,M))}}}Re(28,-48,8,!1),Re(-35,-90,12,!0);for(let re of[-1,1]){let $=Z(28+re*7.5,-37);$.block(0,0,1.13);for(let H=0;H<11;H++)$(0,H*.45,0,2.08-(H===0?-.22:0),.44,2.08-(H===0?-.22:0),H%2?D:P,0,0,y,h);$(0,4.9,0,2.38,.32,2.38,U,0,0,y,f);for(let H=0;H<5;H++)$(-1+H*.5,5.18,0,.48,.3,2.1,A,0,0,y,d);for(let H of[-1,1])$(H*.8,5.96,0,2.24,.22,3.16,O,0,-H*.7,y,u);$(0,6.72,0,.22,.22,3.36,U,0,0,y,f),fe($,0,2,1.08,2767698),$(-re*1.22,3.55,0,.56,.08,.08,J,0,0,y,g),_e($,-re*1.42,3.22,0)}for(let re of[-1,1]){let $=Z(28+9.35*re,-42.5,-re*l/2);for(let H of[-1,1])for(let ae of[-1,1])$(H*1.71,1.27,ae*.96,.13,2.62,.13,U,0,0,y,f);for(let H=0;H<8;H++)$(-1.77+H*.5,2.6,0,.5,.09,2.66,H%2?11836532:8271654,.17,0,y,x);$(0,.99,.47,3.68,.21,1.02,A,0,0,y,d);for(let H=-1;H<=1;H++){$.block(H*1.21,.43,.64,1.3),$(H*1.21,.41,.42,1.05,.91,.93,N,0,0,y,f),$(H*1.21,1.19,.47,.86,.27,.74,A,0,0,y,d);for(let ae=0;ae<8;ae++)$(H*1.21+n(-.34,.34),1.37,n(.24,.74),.13,.14,.12,re===1?9148582:H?10040352:11704392,.13,.32,I,re===1?g:m)}}for(let[re,$,H]of[[58,22,1.91],[69,27,-2.82],[72,16,-1.15],[61,12,.46]]){let ae=Z(re,$,H);for(let ee of[-1,1])ae(ee*.82,1.12,0,3.06,.08,4.38,7296320,0,-ee*.95,y,x),ae(0,1.24,ee*2,.16,2.76,.16,U,0,0,S,f),ae.block(0,ee*.97,1.52,2.7);ae(0,2.36,0,.14,.14,4.92,U,0,0,y,f),ae(0,1,-1.9,1.84,1.63,.14,5782573,0,0,y,x),fe(ae,2,1.85,1.6,8005147),ge(ae,-1.65,0,1.45)}{let re=Z(65,20,0);for(let $=0;$<9;$++){let H=$*c/9;re(a(H)*.72,.12,o(H)*.72,.24,.2,.24,P,n(0,1),n(0,1),I,m)}re(0,.24,0,.34,.42,.34,16742440,0,0,w,T)}function Fe(re,$,H,ae,ee,C,b){let z=Math.max(4,Math.floor(ee*1.4));for(let j=0;j<z;j++){let se=j/z,te=b+se*3.8,De=$+a(te)*C,pe=ae+o(te)*C,Ae=H+se*ee,Ue=.16-se*.08;re(De,Ae,pe,Ue,.72,Ue,j%2?le:4338982,.35*o(te),.35*a(te),E,_)}}for(let re=0;re<18;re++){let $=re*c/18,H=-35+11.5*a($),ae=-90+11.5*o($),ee=Z(H,ae,$),C=re%5===0?2:re%3===0?5:7;ee.block(0,0,1.16,9),ee(0,.28,0,2.52,.68,2.52,G,0,0,y,p),ee(0,.68,0,2.1,.22,2.1,Y,0,0,y,g);for(let b=0;b<C;b++){let z=1.05+b*.84;if(ee(0,z,0,1.66,.835,1.66,b%2?G:X,0,0,y,p),(b===2||b===5)&&(ee(0,z,0,1.88,.22,1.88,Y,0,0,y,g),ee(0,z,0,1.91,.055,1.91,Ce,0,0,y,M)),b===3){ee(0,z,-.84,.9,.9,.12,G,0,l/4,y,p),ee(0,z,-.91,.74,.74,.1,Y,0,l/4,y,g),ee(0,z,-.98,.5,.5,.1,G,0,l/4,y,p),ee(0,z,-1.06,.3,.46,.16,Ce,0,0,w,M);for(let j of[-1,1])ee(j*.64,z-.38,-.85,.1,3.85,.14,Y,0,0,y,g),ee(j*.64,z-.38,-.91,.035,3.65,.05,Ce,0,0,y,M)}}C===7&&(ee(0,6.72,0,2.24,.54,2.24,G,0,0,y,p),(re+1)%5&&(re+1)%3&&(ee(1.9,7.36,-.32,4.38,.82,1.92,X,0,0,y,p),ee(1.9,7.12,-1.24,4.1,.08,.08,Ce,0,0,y,M))),re%2===0&&Fe(ee,0,.4,0,C*.82,.92,re*1.7)}function Pe(re,$,H){let ae=Z(re,$);for(let ee of[-1,1]){ae.block(ee*H,0,.78*H/3,10);for(let C=0;C<5;C++)ae(ee*H,(C+.47)*H*.3,0,H*.39,H*.302,H*.52,C%2?X:G,0,0,y,p);for(let C of[-1,1])ae(ee*H+C*H*.14,H*.76,H*.26,.13,H*1.42,.15,Y,0,0,y,g),ae(ee*H+C*H*.14,H*.76,H*.31,.045,H*1.36,.05,Ce,0,0,y,M);ae(ee*H,H*.74,H*.27,.62,.62,.16,G,0,l/4,y,p),ae(ee*H,H*.74,H*.29,.42,.42,.17,Y,0,l/4,y,g),ae(ee*H,H*.74,H*.32,.2,.32,.16,Ce,0,0,w,M),ae(ee*H,.28,0,H*.55,.86,H*.68,G,0,0,y,p),ae(ee*H,1.5*H,0,H*.6,.56,H*.66,G,0,0,y,p),ae(ee*H,1.5*H,0,H*.62,.12,H*.68,Y,0,0,y,g),Fe(ae,ee*H,.3,0,H*1.55,H*.28,ee*2.1+H)}for(let ee=0;ee<15;ee++){let C=(ee+.5)*l/15,b=H*o(C),z=H*(1.5+a(C));if(ae(b,z,0,H*.42,H*.215,H*.5,ee%2?G:X,0,C,y,p),ae(b*.96,z-H*.03,H*.26,.22,.22,.12,Y,0,C+.785,y,g),ae(b*.96,z-H*.03,H*.28,.15,.15,.11,Ce,0,C+.785,y,M),ee>=3&&ee<=11&&ee%2===1){let j=.75+ee%3*.55;ae(b*.92,z-j*.55,(ee%4===1?1:-1)*H*.18,.07,j,.07,le,.08,.06,E,_)}}ae(0,H*2.54,0,H*.34,H*.34,H*.16,Y,0,0,L,g),ae(0,H*2.54,0,H*.24,H*.38,H*.34,Ce,0,0,w,M)}Pe(-35,-99,7),Pe(-.7,-23,3.4);let ie=Z(-90,40);for(let re=0;re<28;re++){let $=.78+re*(c-1.56)/27,H=8*a($),ae=9*o($);ie.block(H,ae,2.18,7),ie(H,2,ae,n(3.2,3.9),n(5.4,6.8),3.3,4539454,n(0,1),.25,I,m),ie(H*1.12,4.4,ae*1.12,n(3.6,4.4),n(4.2,5.4),3.6,3881525,n(0,1),-.2,I,m)}ie(0,7.6,-.5,13.8,4.2,14.2,3684404,0,0,I,m),ie(0,9.2,-.5,14.5,2.4,14.8,3289904,0,0,y,m);for(let re=0;re<24;re++)ie(n(-7.2,7.2),n(7.8,10.2),n(-7.2,4.2),n(3.4,5.4),n(2.4,5.6),n(3.4,5.4),5131589,n(0,1),n(-.4,.4),I,m);for(let re=0;re<16;re++)ie(n(-5.2,5.2),n(5.2,6.4),n(-5,2.5),n(.18,.42),n(1.1,2.4),n(.18,.42),5197384,l,n(0,.2),E,m);for(let re of[-1,1])for(let $=0;$<11;$++)ie(re*5.65,n(.18,.65),n(-4.6,3),.22,n(.48,1.22),.24,5104346,.4,re*.42,w,M)}var Ls=[["start","Wanderpfad",0,0],["village","Grenzwacht",28,-48],["forest","D\xFCsterhain",-55,-25],["camp","Kr\xE4henlager",65,20],["ruins","Tor der Alten",-35,-90],["cave","Erzkluft",-90,40],["lake","Spiegelsee",35,45],["meadow","Sonnenwiese",-20,20]].map(([r,e,t,n])=>({id:r,name:e,x:t,z:n})),{sin:Hn,cos:Di,hypot:lt,abs:Vn,max:dr,min:Hp,floor:Ga,PI:dc}=Math,Zt=2*dc,Et=r=>dr(0,Hp(1,r)),Is=r=>r*r*(3-2*r),Ha=(r,e,t)=>r+(e-r)*t;function Va(r,e){let t=Math.imul(r,1234567)^Math.imul(e,87654321);return t=Math.imul(t^t>>>9,2146121005),((t^t>>>16)>>>0)/4294967296}function Pn(r,e,t=0){let n=Ga(r),i=Ga(e),s=Is(r-n),a=Is(e-i),o=t?(n+1)%t:n+1,l=t?(i+1)%t:i+1;return Ha(Ha(Va(n,i),Va(o,i),s),Ha(Va(n,l),Va(o,l),s),a)}function ni(r,e){return lt(r-35,(e-45)*1.32)-22+2.2*Hn(r*.31)*Di(e*.24)}function gt(r,e){let t=ni(r,e);if(t<-4)return-.72;let n=dr(Vn(r),Vn(e)),i=Is(Et((n-112)/102)),a=2.2+5.8*Is(Et(1-lt(r,e)/27))+Pn(r/43,e/43)*7+Pn(r/18,e/18)*1.6+Pn(r/5,e/5)*.28,o=dr(Et((23-lt(r-28,e+48))/6),Et((21-lt(r+20,e-20))/6),Et((19-lt(r+35,e+90))/5),Et((15-lt(r-65,e-20))/5),Et((17-lt(r+90,e-40))/5)),l=Ha(a,e<-70?7:r>10?5.4:5,Is(o)),c=i*(6+55*Pn(r/42+37,e/42)+15*Pn(r/13,e/13)+7*Pn(r/4,e/4));return Ha(-.72,l,Is(Et((t+4)/17)))+c}var p_=[[0,0,3,-14],[3,-14,22,-33],[22,-33,28,-48],[3,-14,-13,-22],[-13,-22,-55,-25],[-13,-22,-31,-54],[-31,-54,-35,-90],[-55,-25,-73,28],[-73,28,-90,40],[28,-48,42,-12],[42,-12,65,20],[0,0,-20,20],[0,0,18,31],[18,31,-20,20]],m_=[[5,-11],[-27,-9],[-46,-28],[-52,-13],[16,29],[-81,0],[53,-76],[-42,-32],[-73,32],[-29,52],[72,-66],[0,78],[-88,72],[56,12],[94,-31],[-59,-24]];function Ds(r,e){let t=1e5;r+=Hn(.37*e)*.55,e+=Hn(.4*r)*.45;for(let[n,i,s,a]of p_){let o=s-n,l=a-i,c=r-n,f=e-i,d=Et((o*c+l*f)/(o*o+l*l));t=Hp(t,(c-o*d)**2+(f-l*d)**2)}return Math.sqrt(t)}function x_(r,e,t){let n=new Wt(1,1,428,428).rotateX(-dc/2),i=n.attributes.position,s=n.attributes.uv,a=new Float32Array(i.count*4),o=new Float32Array(i.count),l=h=>h+Math.sign(h)*dr(0,Vn(h)-142)*2.1;for(let h=0;h<i.count;h++){let u=l(i.getX(h)*428),p=l(i.getZ(h)*428),g=gt(u,p);i.setXYZ(h,u,g,p),s.setXY(h,u/5.5,p/5.5);let x=ni(u,p),m=Va(u*11|0,p*11|0),v=Pn(u/24,p/24),M=Et(Pn(u/10,p/10)*.78+Pn(u/2.6,p/2.6)*.26+m*.16-.25),_=lt(u-28,p+48),T=lt(u-65,p-20),y=Et((38-lt(u+55,p+25))/24),E=0,I=0,w=0;if(g<16.5){E=dr(Et(2.35-Ds(u,p)*1.32+m*.7-.45),Et(2.8-x),Et((12.5-_)*.24),Et((8-T)*.28)),I=Et((g-9.2)/6.8+m*.2);let L=Et((10.5-lt(u+90,p-40))*.34);I=dr(I,L)}else I=1,w=Et((g-36+Pn(u/14,p/14)*14+m*6)/15);a[h*4]=E,a[h*4+1]=M*M*(1-y*.55),a[h*4+2]=I,a[h*4+3]=w;let S=1-.62*Et((10-lt(u+90,p-40))*.3);o[h]=Et((.76+v*.34)*(1-y*.24)*S,.22,1.15)}n.setAttribute("aSplat",new xt(a,4)),n.setAttribute("aAo",new xt(o,1)),n.computeVertexNormals();let c=new Xe({map:e.grass.map,normalMap:e.grass.normalMap,normalScale:new xe(.72,.72),roughness:.92,metalness:.02});c.onBeforeCompile=h=>{h.uniforms.tDirt={value:e.dirt.map},h.uniforms.tDirtN={value:e.dirt.normalMap},h.uniforms.tRock={value:e.rock.map},h.uniforms.tRockN={value:e.rock.normalMap},h.uniforms.uWetness=t.uWetness,h.uniforms.uFogColor=t.uFogColor,h.uniforms.uDay=t.uDay,h.vertexShader=`
      attribute vec4 aSplat;
      attribute float aAo;
      varying vec4 vSplat;
      varying float vAo;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
    `+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vSplat = aSplat;
       vAo = aAo;
       vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
       vWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`),h.fragmentShader=`
      uniform sampler2D tDirt, tDirtN, tRock, tRockN;
      uniform float uWetness, uDay;
      uniform vec3 uFogColor;
      varying vec4 vSplat;
      varying float vAo;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
    `+h.fragmentShader.replace("#include <map_fragment>",`
       vec2 uvNear = vWorldPos.xz * 0.19;
       vec2 uvFar  = vWorldPos.xz * 0.043 + vec2(0.37, 0.71);

       // Dual-frequency grass blend eliminates repeating tile seams!
       vec3 grassA = texture2D(map, uvNear).rgb;
       vec3 grassB = texture2D(map, uvFar).rgb;
       vec3 grassCol = mix(grassA, grassB, 0.42) * vec3(0.95, 1.02, 0.88);

       // Golden-olive highland heather / dry meadow tint
       vec3 dryTint = vec3(0.54, 0.45, 0.24) * (0.65 + 0.6 * grassA.g);
       vec3 baseCol = mix(grassCol, dryTint, vSplat.y * 0.82);

       // Compacted earth & pebbles along paths, village square & shoreline
       vec3 dirtA = texture2D(tDirt, uvNear * 1.15).rgb;
       vec3 dirtB = texture2D(tDirt, uvFar * 1.1).rgb;
       vec3 dirtCol = mix(dirtA, dirtB, 0.40);
       baseCol = mix(baseCol, dirtCol, clamp(vSplat.x, 0.0, 1.0));

       // Automatic steep-slope granite cliff strata + highland rock
       float slopeRock = smoothstep(0.18, 0.44, 1.0 - clamp(vWorldNorm.y, 0.0, 1.0));
       float rockMask = clamp(max(vSplat.z, slopeRock), 0.0, 1.0);
       vec2 rockUv = (abs(vWorldNorm.x) > abs(vWorldNorm.z) ? vWorldPos.zy : vWorldPos.xy) * 0.14;
       vec3 rockA = texture2D(tRock, mix(uvNear * 0.85, rockUv, slopeRock)).rgb;
       vec3 rockB = texture2D(tRock, uvFar * 0.75).rgb;
       vec3 rockCol = mix(rockA, rockB, 0.45);
       baseCol = mix(baseCol, rockCol, rockMask);

       // Distant alpine snow on mountain summits (clings to flatter ledges, dark rock pokes through sheer faces!)
       float snowSlope = smoothstep(0.45, 0.80, vWorldNorm.y);
       float snowMask = clamp(vSplat.w * (0.35 + 0.65 * snowSlope), 0.0, 1.0);
       baseCol = mix(baseCol, vec3(0.84, 0.88, 0.93), snowMask);

       // Damp darkened shoreline pebbles right beside Spiegelsee
       float shoreWet = smoothstep(0.85, -0.15, vWorldPos.y);
       float wetTotal = clamp(max(uWetness * 0.78, shoreWet), 0.0, 1.0);
       baseCol *= mix(1.0, 0.66, wetTotal * (0.45 + 0.55 * max(vSplat.x, rockMask)));

       // Macro height & AO richness
       diffuseColor.rgb *= baseCol * vAo * 1.55;
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
       float rShore = smoothstep(0.85, -0.15, vWorldPos.y);
       float rSlope = smoothstep(0.20, 0.46, 1.0 - clamp(vWorldNorm.y, 0.0, 1.0));
       float puddle = smoothstep(0.42, 0.72, sin(vWorldPos.x * 0.45) * cos(vWorldPos.z * 0.42) * 0.5 + 0.5);
       float wetR = clamp(max(uWetness * (0.55 + 0.45 * puddle * max(vSplat.x, rSlope)), rShore), 0.0, 1.0);
       roughnessFactor = mix(mix(0.92, 0.78, max(vSplat.z, rSlope)), 0.19, wetR);
      `).replace("#include <normal_fragment_maps>",`
       vec2 nUv = vWorldPos.xz * 0.19;
       vec3 nGrass = texture2D(normalMap, nUv).xyz * 2.0 - 1.0;
       vec3 nDirt  = texture2D(tDirtN, nUv * 1.15).xyz * 2.0 - 1.0;
       vec3 nRock  = texture2D(tRockN, nUv * 0.85).xyz * 2.0 - 1.0;
       float nSlope = smoothstep(0.18, 0.44, 1.0 - clamp(vWorldNorm.y, 0.0, 1.0));
       vec3 mapN = mix(mix(nGrass, nDirt, clamp(vSplat.x, 0.0, 1.0)), nRock, clamp(max(vSplat.z, nSlope), 0.0, 1.0));
       mapN.xy *= normalScale;
       normal = normalize(tbn * mapN);
      `).replace("#include <fog_fragment>",`#include <fog_fragment>
       // Soft low-lying valley mist clinging to lake & forest hollows
       float camD = length(vWorldPos - cameraPosition);
       float valley = exp(-max(0.0, vWorldPos.y - 1.8) * 0.24) * smoothstep(14.0, 78.0, camD);
       gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogColor, clamp(valley * (0.28 + uWetness * 0.22), 0.0, 0.48));
      `)};let f=new et(n,c);f.receiveShadow=!0,r.add(f);let d=n.attributes.aAo;return(h,u,p,g)=>{for(let x=Ga(u-p);x<=u+p;x++)for(let m=Ga(h-p);m<=h+p;m++){if(m<-214||m>214||x<-214||x>214)continue;let v=(x+214)*429+(m+214),M=1-g*.65*Et(1-lt(m-h,x-u)/p)**1.45;o[v]*=M}d.needsUpdate=!0}}function g_(r){let e=new Map,t=new Ft,n=new ut().makeScale(0,0,0),i=(l,c,f,d,h,u,p,g,x,m=0,v=0,M=0,_)=>{let T=e.get(l);T||e.set(l,T=new Map);let y=T.get(c);y||T.set(c,y={mat:c,geo:l,entries:[]}),t.position.set(f,d,h),t.scale.set(u,p,g),t.rotation.set(v,m,M,"YXZ"),t.updateMatrix();let E={matrix:t.matrix.clone(),color:new Ee(x)};_&&_.instances.push([y,y.entries.length,E]),y.entries.push(E)},s=[];return{add:i,bake:()=>{for(let l of e.values())for(let c of l.values()){let{geo:f,mat:d,entries:h}=c,u=new _a(f,d,h.length);h.forEach(({matrix:p,color:g},x)=>{u.setMatrixAt(x,p),u.setColorAt(x,g)}),u.receiveShadow=!d.userData.noReceiveShadow,u.castShadow=!d.userData.noShadow,u.userData.fullCount=h.length,u.userData.scalable=!!d.userData.scalable,c.mesh=u,s.push(u),r.add(u),c.entries=null}},handle:(l,c,f)=>({position:new k(l,c,f),instances:[],shown:!0,get visible(){return this.shown},set visible(d){if(this.shown!==d){this.shown=d;for(let[{mesh:h},u,p]of this.instances)h.setMatrixAt(u,d?p.matrix:n),h.instanceMatrix.needsUpdate=!0}}}),bakedMeshes:s}}function v_(){let r=[],e=[{y:.34,r:.39,h:.24,fronds:7,twist:0},{y:.46,r:.35,h:.23,fronds:6,twist:.48},{y:.58,r:.29,h:.22,fronds:6,twist:.22},{y:.7,r:.23,h:.2,fronds:5,twist:.74},{y:.81,r:.16,h:.18,fronds:5,twist:.36},{y:.91,r:.1,h:.15,fronds:4,twist:.92}];for(let n of e)for(let i=0;i<n.fronds;i++){let s=n.twist+i*Zt/n.fronds,a=new Wt(n.r*1.15,n.r*1.38,1,2),o=a.attributes.position;for(let l=0;l<o.count;l++){let f=o.getY(l)<0?-.1*n.r:0;o.setZ(l,o.getZ(l)+f)}a.translate(0,-n.r*.62,0),a.rotateX(-1.02),a.rotateY(s),a.translate(0,n.y,0),r.push(a)}for(let n=0;n<2;n++){let i=new Wt(.18,.24);i.rotateY(n*dc*.5),i.translate(0,.94,0),r.push(i)}let t=ei(r,!1);return r.forEach(n=>n.dispose()),t}function __(){let r=[],e=[[0,.78,0,.58],[.24,.66,.16,.44],[-.25,.68,.14,.44],[.14,.65,-.24,.42],[-.18,.72,-.2,.42],[0,.9,0,.4]];for(let[n,i,s,a]of e)for(let o=0;o<3;o++){let l=new Wt(a*1.25,a*1.15);l.rotateX((o-1)*.52),l.rotateY(o*1.05+n*4),l.translate(n,i,s),r.push(l)}let t=ei(r,!1);return r.forEach(n=>n.dispose()),t}function y_(){let r=[];for(let t=0;t<5;t++){let n=t*Zt/5+.2,i=new Wt(.55,1,1,2),s=i.attributes.position;for(let a=0;a<s.count;a++){let o=s.getY(a);s.setZ(a,-(o+.5)*(o+.5)*.24)}i.translate(0,.48,0),i.rotateX(.92+t%2*.18),i.rotateY(n),r.push(i)}let e=ei(r,!1);return r.forEach(t=>t.dispose()),e}function M_(){let r=[];for(let t=0;t<3;t++){let n=t*dc/3,i=new Wt(1,1,1,2),s=i.attributes.position;for(let a=0;a<s.count;a++)s.getY(a)>.2&&s.setZ(a,.14);i.translate(0,.48,0),i.rotateY(n),r.push(i)}let e=ei(r,!1);return r.forEach(t=>t.dispose()),e}function S_(){let r=new cn(.11,.52,1,8,4),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t),i=e.getX(t),s=e.getZ(t);if(n<-.35){let a=Math.atan2(s,i),o=1+.34*Math.pow(Math.max(0,(-.35-n)/.15),1.4)*(.75+.25*Hn(a*4));e.setX(t,i*o),e.setZ(t,s*o)}}return r.computeVertexNormals(),r}function b_(){let r=new yi(1,2),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),s=e.getZ(t),a=.8+.14*Hn(n*3.7+i*2.3)+.11*Di(s*4.1-n*2.9)+.07*Hn(i*6.3+s*5.1);e.setXYZ(t,n*a,i*a*(i<0?.72:.96),s*a)}return r.computeVertexNormals(),r}function w_(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296)}function Gp(r){let e=w_(7715),t=(A,D)=>A+(D-A)*e(),n=[],i=[],s=ti(),a=Ps(),o={uWetness:{value:0},uDay:{value:1},uStorm:{value:0},uElapsed:{value:0},uFogColor:{value:new Ee(10399928)},uSunDir:{value:new k(.5,.5,-.6).normalize()},wind:{value:0}},l=x_(r,s,o),{add:c,bake:f,handle:d,bakedMeshes:h}=g_(r),u={bark:new Xe({map:s.bark.map,normalMap:s.bark.normalMap,normalScale:new xe(1.4,1.4),roughnessMap:s.bark.roughnessMap,roughness:.94,metalness:.02}),timber:new Xe({map:s.plank.map,normalMap:s.plank.normalMap,normalScale:new xe(1.1,1.1),roughnessMap:s.plank.roughnessMap,roughness:.88,metalness:.02}),plank:new Xe({map:s.plank.map,normalMap:s.plank.normalMap,normalScale:new xe(1,1),roughnessMap:s.plank.roughnessMap,roughness:.84,metalness:.02}),masonry:new Xe({map:s.masonry.map,normalMap:s.masonry.normalMap,normalScale:new xe(1.5,1.5),roughnessMap:s.masonry.roughnessMap,roughness:.88,metalness:.04}),roof:new Xe({map:s.roof.map,normalMap:s.roof.normalMap,normalScale:new xe(1.4,1.4),roughnessMap:s.roof.roughnessMap,roughness:.9,metalness:.02}),ruin:new Xe({map:s.ruinStone.map,normalMap:s.ruinStone.normalMap,normalScale:new xe(1.6,1.6),roughnessMap:s.ruinStone.roughnessMap,roughness:.82,metalness:.08}),rockMat:new Xe({map:s.rock.map,normalMap:s.rock.normalMap,normalScale:new xe(1.65,1.65),roughnessMap:s.rock.roughnessMap,roughness:.86,metalness:.05}),metal:new Xe({map:s.metal.map,normalMap:s.metal.normalMap,normalScale:new xe(.85,.85),roughnessMap:s.metal.roughnessMap,roughness:.36,metalness:.82}),cloth:new Xe({map:s.cloth.map,normalMap:s.cloth.normalMap,normalScale:new xe(.9,.9),roughnessMap:s.cloth.roughnessMap,roughness:.92,metalness:0}),vineMat:new Xe({map:s.bark.map,normalMap:s.bark.normalMap,normalScale:new xe(1.2,1.2),roughness:.92,metalness:0}),windowGlow:new Xe({color:16761192,emissive:16751410,emissiveIntensity:1.9,roughness:.25,metalness:.1}),runeGlow:new Xe({color:10288372,emissive:2288600,emissiveIntensity:2.3,roughness:.18,metalness:.2}),fireGlow:new Xe({color:16765048,emissive:16739612,emissiveIntensity:2.4,roughness:.3})};u.windowGlow.userData.noShadow=!0,u.runeGlow.userData.noShadow=!0,u.fireGlow.userData.noShadow=!0;let p=(A,D=.055,P=1,O=!1)=>(A.onBeforeCompile=B=>{B.uniforms.wind=o.wind,B.uniforms.uStorm=o.uStorm,B.vertexShader=`uniform float wind, uStorm;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
         float wAmp = ${D.toFixed(4)} * (1.0 + uStorm * 1.45);
         float wPhase = wind * ${P.toFixed(2)} + instanceMatrix[3].x * 0.62 + instanceMatrix[3].z * 0.47;
         float bend = ${O?"clamp(position.y, 0.0, 1.0)":"clamp(position.y * 0.65, 0.0, 1.0)"};
         transformed.x += wAmp * bend * sin(wPhase);
         transformed.z += wAmp * 0.55 * bend * cos(wPhase * 0.83);`),O&&(B.vertexShader=B.vertexShader.replace("#include <normal_vertex>",`transformedNormal = normalize(mat3(viewMatrix) * vec3(0.0, 1.0, 0.0));
           #include <normal_vertex>`))},A),g=p(new Xe({map:a.pineBough,side:kt,alphaTest:.36,roughness:.86,metalness:0}),.038,.85,!1),x=p(new Xe({map:a.oakCanopy,side:kt,alphaTest:.42,roughness:.84,metalness:0}),.048,.95,!1),m=p(new Xe({map:a.fern,side:kt,alphaTest:.34,roughness:.78,metalness:0}),.052,1.15,!0);m.userData.noShadow=!0,m.userData.scalable=!0;let v=p(new Xe({map:a.grass,side:kt,alphaTest:.28,roughness:.86,metalness:0}),.085,1.35,!0);v.userData.noShadow=!0,v.userData.scalable=!0;let M=p(new Xe({map:a.reed,side:kt,alphaTest:.32,roughness:.8,metalness:0}),.095,1.15,!0);M.userData.noShadow=!0;let _=new Xe({color:16777215,roughness:.25,metalness:.05}),T={box:new or,log:S_(),cylinder:new cn(.5,.5,1,10),rock:b_(),gem:new Ta(1,0),torus:new Cr(.75,.12,8,20),coniferCrown:v_(),oakCrown:__(),fern:y_(),grass:M_(),reed:new Wt(.95,1.15)};T.reed.translate(0,.52,0),Vp({add:c,mats:u,geos:T,rand:t,height:gt,obstacles:i});function y(A,D,P,O=Ga(t(32,99))){let B=d(D,gt(D,P),P);return n.push({x:D,z:P,type:A,quality:O,mesh:B}),B}function E(A,D,P,O){let B=gt(A,D),G=O?y("wood",A,D):null,X=.13+P*.013,Y=t(0,Zt),J=e()<.33?6453842:e()<.66?5400903:6978640;G&&(G.tree=!0),dr(Vn(A),Vn(D))<139&&i.push({x:A,z:D,r:X,mesh:G,high:P}),c(T.log,u.bark,A,B+P*.44-.15,D,X*2.1,P*.9+.4,X*2.1,9074018,Y,0,0,G);let Ce=P*t(.36,.45);c(T.coniferCrown,g,A,B+P*.06,D,Ce,P*.96,Ce,J,Y,0,0,G)}function I(A,D,P,O){let B=gt(A,D),G=O?y("wood",A,D):null,X=.18+P*.015,Y=t(0,Zt),J=e()<.35?8819800:e()<.7?7110732:10258770;G&&(G.tree=!0),dr(Vn(A),Vn(D))<139&&i.push({x:A,z:D,r:X,mesh:G,high:P}),c(T.log,u.bark,A,B+P*.28-.15,D,X*2.2,P*.62,X*2.2,8022102,Y,t(-.06,.06),t(-.06,.06),G),c(T.oakCrown,x,A,B+P*.04,D,P*.78,P*.94,P*.78,J,Y,0,0,G)}function w(A,D,P,O){let B=gt(D,P),G=y(A,D,P,O),X=A==="stone"?t(.45,.7):t(.66,.92);i.push({x:D,z:P,r:X*.77,mesh:G}),c(T.rock,u.rockMat,D,B+X*.26,P,X,X*.76,X*.9,A==="stone"?9143931:4935250,t(0,Zt),.18,.25,G);for(let Y=0;Y<6;Y++){let J=t(0,Zt),Ce=t(.24,.76)*X,ce=t(.24,.46)*X,le=A!=="stone";c(le?T.gem:T.rock,le?u.metal:u.rockMat,D+Ce*Hn(J),B+X*(le?.62:.18),P+Ce*Di(J),ce*.72,ce*(le?.92:.75),ce*.68,A==="stone"?10196360:A==="copper"?13925691:10004664,J,.45,.48,G)}}function S(A,D,P){let O=y(A,D,P),B=gt(D,P);if(A==="berries"){c(T.oakCrown,x,D,B-.12,P,1.05,.95,1.05,4679730,t(0,Zt),0,0,O);for(let G=0;G<10;G++){let X=G*Zt/10+t(-.2,.2),Y=t(.18,.44);c(T.rock,_,D+Hn(X)*Y,B+t(.32,.66),P+Di(X)*Y,.055,.055,.055,13183008,X,0,0,O)}}else if(A==="herb"){c(T.fern,m,D,B-.02,P,.85,.62,.85,6065228,t(0,Zt),0,0,O);for(let G=0;G<6;G++){let X=G*Zt/6,Y=t(.12,.3);c(T.gem,u.runeGlow,D+Hn(X)*Y,B+t(.26,.44),P+Di(X)*Y,.045,.07,.045,12820192,X,.2,.2,O)}}else for(let G=0;G<2;G++)c(T.grass,v,D,B-.02,P,.92,.82,.92,13942384,G*1.1+t(0,.4),0,0,O)}E(-2.1,-3.3,9,!0),E(6.6,-7.3,11,!0),E(-5,-9,12,!0),E(-3.3,4.7,8,!0),E(5,1.5,9.3,!0),w("stone",1.8,-1.7,66),w("stone",-1.6,-6.9,54),w("stone",4.4,-5.7,81),S("fiber",-1.5,-1.5),S("fiber",2.4,-4.3),S("berries",-2,-4.8),S("herb",4.9,-8.5),S("berries",-4.3,2.1),w("copper",-8,-10,76),w("iron",-8,-12,81);for(let A=0;A<5;A++)w(A%2?"iron":"copper",-87-A*1.6,36+Vn(A-2)*.38,91+A*2);for(let A=0;A<38;A++){let D=A*Zt/38;y("water",35+20*Di(D),45+15*Hn(D))}y("water",35,45);function L(A,D){return ni(A,D)>4&&Ds(A,D)>2.4&&lt(A,D)>13&&lt(A+20,D-20)>14&&lt(A-28,D+48)>18&&lt(A+35,D+90)>16&&lt(A+90,D-40)>14&&lt(A-65,D-20)>11&&lt(A+55,D+25)>5.5}function N(A,D,P=1.6){return i.some(O=>(O.x-A)**2+(O.z-D)**2<(O.r+P)**2)||m_.some(([O,B])=>(A-O)**2+(D-B)**2<(P+.6)**2)}for(let A=0;A<2350;A++){let D=t(-173,173),P=t(-173,173),O=lt(D+55,P+25)<36;if(!(P<-12&&P>-105&&D>P*.18&&D<-P*.86)&&L(D,P)&&!N(D,P)&&(O||Pn(D/27,P/27)>.46||e()<.1)){let G=dr(Vn(D),Vn(P))<134;!O&&e()<.15&&dr(Vn(D),Vn(P))<120?I(D,P,t(6.2,10.8),G):E(D,P,t(6,15.8),G)}}for(let A=0;A<110;A++){let D=t(-84,-29),P=t(-51,0);L(D,P)&&!N(D,P)&&E(D,P,t(9,19.5),!0)}for(let A=0;A<360;A++){let D=t(-125,125),P=t(-125,125);!L(D,P)||N(D,P)||(A%2===0?w(A%4?"stone":A%8?"iron":"copper",D,P):S(["berries","fiber","herb"][A%3],D,P))}for(let A=0;A<150;A++){let D=t(-140,140),P=t(-140,140),O=t(1,3.8);!L(D,P)||N(D,P,O)||(c(T.rock,u.rockMat,D,gt(D,P)-.3,P,O,O*.8,O*.94,e()<.5?7302756:6119509,t(0,Zt),.32,.22),i.push({x:D,z:P,r:O*.88,high:O}))}for(let{x:A,z:D,r:P,high:O}of i)l(A,D,1.3+P*1.45,.78),O>6&&l(A,D,5.2,.38);for(let A of n)A.type!=="water"&&l(A.x,A.z,1,.42);for(let A=0;A<380;A++){let D=t(0,Zt),P=t(19.5,24.5),O=35+P*Hn(D),B=45+P*.756*Di(D),G=gt(O,B),X=lt(O-17,B-34)<5.5;if(A%3===0&&!X&&G>-.35&&G<.42){let Y=t(.65,1.15),J=t(0,Zt);c(T.reed,M,O,G-.05,B,Y*.9,Y,1,10134380,J),c(T.reed,M,O,G-.05,B,Y*.9,Y,1,9411172,J+1.57)}else{let Y=t(.1,.44);c(T.rock,u.rockMat,O,G-.03,B,Y*1.15,Y*.58,Y,8156260,D)}}for(let A=0;A<1900;A++){let D=t(-126,126),P=t(-126,126),O=gt(D,P);if(O<.5||Ds(D,P)<1.9||lt(D-28,P+48)<17||lt(D+90,P-40)<10)continue;let B=lt(D+55,P+25)<42,G=lt(D+35,P+90)<26&&lt(D+35,P+90)>10.5;if(B||G||Pn(D/12,P/12)>.62&&e()<.25){let X=t(.58,1.25);c(T.fern,m,D,O-.04,P,X,X*t(.65,.95),X,e()<.5?6455360:5402680,t(0,Zt))}}for(let A=0;A<56e3;A++){let D=t(-136,136),P=t(-136,136),O=gt(D,P);if(O<.35||lt(D-28,P+48)<15.5||lt(D+90,P-40)<9.5||lt(D+35,P+90)<11.2)continue;let B=Ds(D,P);if(A%22===0){let G=t(.05,.17);c(T.rock,u.rockMat,D,O-.02,P,G,G*.5,G*.82,9274742,t(0,Zt))}else if(B>t(.95,2.35)&&e()<.66+Pn(D/5,P/5)*.54){let G=t(.28,.68),X=e()<.34?14271870:e()<.68?10135646:8558158;c(T.grass,v,D,O-.03,P,G*2.15,G,G*2.15,X,t(0,Zt))}}f();let U=zp(r,e,o,gt);return{nodes:n,obstacles:i,skyState:U.state,setDetail(A){let D=A==="Niedrig"?.32:A==="Mittel"?.65:1;for(let P of h)P.userData.scalable&&(P.count=Math.floor(P.userData.fullCount*D));U.state.setDetail(A)},update(A,D,P,O,B){o.wind.value=B*1.75,u.runeGlow.emissiveIntensity=1.9+.55*Hn(B*2.3);let G=Et(1.15-U.state.day*1.15);u.windowGlow.emissiveIntensity=.7+G*1.85,U(A,D,P,O,B)}}}var Rt=5387298,Fr=10186311,ri=7292974,Br=7893864,qt=3882304,Li=12095056;function T_(r){let e=[[],[],[],[]],t=1987,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function i(u,p,g,x,m,v=0,M=0,_=0,T=0){u.index&&(u=u.toNonIndexed());let y=new Ee(m).multiplyScalar(.82+n()*.36),{position:E,uv:I}=u.attributes,w=new Float32Array(E.count*3),S=n();u.computeBoundingBox();let L=u.boundingBox.getSize(new k);for(let N=0;N<E.count;N++){let U=E.getX(N),A=E.getY(N),D=E.getZ(N),P=L.y>L.x&&L.y>L.z?A:L.z>L.x?D:U;I.setXY(N,P*.45,S+(U+A+D-P)*.72);let O=1+.11*A/(L.y||1)+n()*.06;w[N*3]=y.r*O,w[N*3+1]=y.g*O,w[N*3+2]=y.b*O}u.setAttribute("color",new xt(w,3)),u.rotateZ(v).rotateX(M).rotateY(_).translate(p,g,x),e[T].push(u)}let s=u=>u===Br||u===2695969||u===3744028||u===1381396?1:u===qt||u===Li?2:u===12954755||u===7943985||u===14923900||u===14993817||u===12823672?3:0,a=(u,p,g,x,m,v,M,_=0,T=0,y=0)=>i(new or(x,m,v),u,p,g,M,_,T,y,s(M)),o=(u,p,g,x,m,v,M=x,_=0,T=0)=>i(new cn(M,x,m,10),u,p,g,v,T,_,0,s(v)),l=(u,p,g,x,m,v,M)=>i(new yi(1,1).scale(x,m,v),u,p,g,M,n(),n()*.2,0,s(M)),c=[-1,1];if(r==="foundation"){a(0,-.8,0,3.8,1.35,3.8,Br);for(let u of c){for(let p=0;p<4;p++)for(let g=0;g<6;g++){let x=1.6-g*.64;a(x,-.315-p*.355,u*1.82,.629,.34,.33,Br,n()*.025),a(u*1.82,-.315-p*.355,x*.86,.33,.34,.54,Br,n()*.025)}a(0,-.13,u*1.92,4,.21,.16,Rt),a(1.92*u,-.13,0,.16,.21,3.84,Rt)}for(let u=0;u<16;u++){let p=u*.25-1.875;a(0,-.065,p,3.99,.13,.245,u%2?Fr:9067835);for(let g of c)o(g*1.82,.002,p,.017,.007,qt)}}if(["wall","window","frame"].includes(r)){let u=r==="frame",p=r==="window";for(let g of c){let x=g*1.89;a(x,1.4,0,.22,2.8,.26,Rt);for(let m of[.23,2.5])a(x,m,0,.235,.12,.28,qt);(u||p)&&a(g*.82,1.35,0,.16,2.7,.22,Rt);for(let m of c){a(g*1.32,1.98,m*.107,1.46,.13,.074,Rt,g*.89);for(let v of[.23,2.5])o(x,v,m*.15,.029,.03,Li,.029,Math.PI/2)}}for(let g=0;g<13;g++){let x=.1+g*.2;if(u&&g<11||p&&g>=5&&g<10)for(let m of c)a(m*1.325,x,0,.93,.191,.15,g%2?ri:Fr);else a(0,x,0,3.62,.191,.15,g%2?ri:Fr)}if(a(0,2.685,0,4,.21,.29,Rt),u&&a(0,2.24,0,1.7,.16,.245,Rt),p){for(let g of[.99,2.03])a(0,g,0,1.96,.122,.29,Rt);for(let g=-1;g<=1;g++)o(g*.37,1.48,0,.024,1,qt)}}if(r==="door"){for(let u=0;u<7;u++)a(.104+u*.208,1.07,0,.2,2.11,.12,Fr);for(let u of c){for(let p of[.3,1.83]){a(.73,p,u*.075,1.45,.115,.04,qt);for(let g=0;g<5;g++)o(.1+g*.31,p,u*.101,.023,.02,Li,.023,Math.PI/2)}a(.73,1.065,u*.075,1.94,.124,.038,Rt,-.84),a(1.27,1.1,u*.075,.14,.29,.042,qt),i(new Cr(.079,.014,6,14),1.27,1.07,u*.123,Li,0,0,0,2)}}if(r==="roof"){for(let u of c){a(0,3.38,u*1.08,4.27,.14,2.55,Rt,0,u*.532);for(let p=0;p<10;p++)for(let g=0;g<10;g++)a(g*.435-1.957,4.077-p*.129+n()*.008,u*(.17+p*.22+n()*.036),.43,.094,.36,p%2?5390386:6441011,0,u*.46);for(let p=0;p<8;p++){let g=2-p*.245;a(1.926*u,2.76+p*.15,0,.13,.14,g*2,ri)}a(u*1.96,3.375,0,.18,1.3,.19,Rt);for(let p of c)a(2.127*u,3.403,p*1.105,.18,.19,2.82,Rt,0,p*.532),a(1.861*u,1.415,p*1.861,.177,2.83,.177,Rt),a(2.056*u,3.336,p*.289,.139,.109,.811,Rt,0,p*.783),o(2.156*u,3.334,p*.289,.031,.072,Li,.031,0,Math.PI/2)}o(0,4.09,0,.156,4.65,Rt,.156,0,Math.PI/2);for(let u of c)o(2.195*u,4.09,0,.166,.13,qt,.166,0,Math.PI/2)}if(r==="stairs"){for(let u=0;u<6;u++){let p=.14+u*.28,g=-.119-u*.165;a(0,g,p,1.82,.126,.31,Fr);for(let x of c)a(x*.742,(g-1.46)/2,p,.17,1.46+g,.246,Rt)}for(let u of c)a(u*.835,-.535,.84,.105,.17,1.94,ri,0,.531)}if(r==="bench"){for(let u of c)for(let p of c)a(.704*u,.419,p*.297,.115,.99,.117,Rt);for(let u=-1;u<=1;u++)a(0,.957,u*.307,1.88,.113,.295,Fr);a(0,.303,0,1.5,.072,.75,ri);for(let u=0;u<4;u++)o(.132*u-.555,.419,-.097,.071,.51,Fr,.071,Math.PI/2);for(let u of c)a(.705*u,1.21,-.347,.09,.63,.1,Rt),a(.705*u,.94,0,.096,.217,.974,qt);a(0,1.44,-.347,1.705,.16,.097,ri);for(let u=-1;u<=1;u++)a(u*.19,1.32,-.25,.04,.32,.053,Fr,u*.094),a(u*.19,1.481,-.25,.15,.071,.06,qt);a(.26,1.038,.108,.54,.04,.419,12823672,0,0,-.139),a(-.413,1.098,.113,.21,.17,.276,qt),o(-.421,1.23,.113,.064,.272,qt,.064,Math.PI/2)}if(r==="chest"){a(0,.357,0,1.245,.72,.76,Rt);for(let u=0;u<4;u++)a(0,.132+u*.177,0,1.268,.163,.801,Fr);a(0,.79,0,1.28,.157,.82,ri);for(let u of c){a(u*.46,.427,0,.096,.905,.846,qt),a(0,.697,u*.417,1.29,.076,.025,qt);for(let p of c){a(0,.678,p*.441,.157,.26,.034,Li),o(0,.654,p*.459,.027,.039,qt,.025,Math.PI/2);for(let g=0;g<4;g++)o(.46*u,.118+g*.21,p*.437,.019,.035,Li,.019,Math.PI/2)}}}if(r==="bed"){a(0,.19,0,1.09,.228,2.126,ri);for(let u of c){a(u*.492,.25,0,.12,.329,2.18,Rt);for(let p of c)a(.47*u,.214,p*1.046,.155,.535,.129,Rt)}a(0,.387,0,.926,.211,2.02,12954755),a(0,.509,.351,1.02,.105,1.34,7943985);for(let u of[-.26,-.193,.855])a(0,.566,u,1.031,.02,.036,14923900);l(0,.55,-.713,.485,.127,.266,14993817)}if(r==="fire"){o(0,.002,0,.579,.117,3747109);for(let u=0;u<11;u++){let p=u/11*Math.PI*2;l(Math.sin(p)*.568,.105,Math.cos(p)*.568,.209,.191,.191,Br)}for(let u=0;u<7;u++){let p=u/7*Math.PI*2;i(new cn(.062,.072,.795,8),Math.sin(p)*.207,.342,Math.cos(p)*.207,Rt,0,-.539,p,0)}}if(r==="forge"){o(0,.33,0,.811,.784,Br,.779),o(0,.187,0,.835,.112,qt,.835),o(0,.72,0,.821,.095,qt,.821),o(0,.79,0,.616,.059,2695969);for(let u=0;u<4;u++)for(let p=0;p<10;p++){let g=1.333+p*.406;a(Math.sin(g)*.626,.853+.216*u,Math.cos(g)*.626,.253,.205,.251,Br,0,0,g)}o(0,1.775,0,.81,.439,Br,.37),o(0,2.119,0,.377,.383,Br,.323),o(0,2.32,0,.416,.106,qt),o(0,2.374,0,.313,.006,1381396);for(let u=0;u<8;u++){let p=u/8*Math.PI*2;l(Math.sin(p)*.37,.81,Math.cos(p)*.37,.125,.095,.123,3744028)}a(.25,.866,.713,.62,.129,.215,qt)}let f=[],d=[];for(let u=0;u<e.length;u++)e[u].length&&(f.push(ei(e[u],!1)),d.push(u));let h=ei(f,!0);return h.groups.forEach((u,p)=>{u.materialIndex=d[p]}),f.forEach(u=>u.dispose()),h}function Wp(){let r=ti(),e=[new Xe({map:r.plank.map,normalMap:r.plank.normalMap,normalScale:new xe(1.1,1.1),roughnessMap:r.plank.roughnessMap,roughness:.85,metalness:.02,vertexColors:!0}),new Xe({map:r.masonry.map,normalMap:r.masonry.normalMap,normalScale:new xe(1.5,1.5),roughnessMap:r.masonry.roughnessMap,roughness:.88,metalness:.04,vertexColors:!0}),new Xe({map:r.metal.map,normalMap:r.metal.normalMap,normalScale:new xe(.8,.8),roughnessMap:r.metal.roughnessMap,roughness:.35,metalness:.82,vertexColors:!0}),new Xe({map:r.cloth.map,normalMap:r.cloth.normalMap,normalScale:new xe(.9,.9),roughnessMap:r.cloth.roughnessMap,roughness:.92,metalness:0,vertexColors:!0})],t=e.map(l=>{let c=l.clone();return Object.assign(c,{transparent:!0,opacity:.12,depthWrite:!1}),c}),n=[14244158,7528384].map(l=>new Cn({color:l,transparent:!0,opacity:.45,depthWrite:!1})),i=new Map,s=new ba(1,2,7),a=[16738840,16763458].map(l=>new Xe({color:l,emissive:l,emissiveIntensity:2.6,transparent:!0,opacity:.72,blending:On,depthWrite:!1}));function o(l,c=!1){i.has(l)||i.set(l,T_(l));let f=new et(i.get(l),c?n[1]:e);if(f.castShadow=f.receiveShadow=!c,!c&&(l==="fire"||l==="forge"))for(let d=0;d<11;d++){let h=new et(s,a[d%2]),u=d===10?0:.18;h.position.set(Math.sin(2.513*d)*u,l==="fire"?.316:1.027,Math.cos(2.513*d)*u),h.scale.set(.159,.3,.147),f.add(h)}return f}return{material:e,faded:t,ghost:n,make:o}}var nn={foundation:{name:"Fundament",cost:{wood:4,stone:3}},wall:{name:"Holzwand",cost:{wood:3}},frame:{name:"T\xFCrrahmen",cost:{wood:3}},door:{name:"Holzt\xFCr",cost:{wood:2,fiber:1}},window:{name:"Fensterwand",cost:{wood:3}},roof:{name:"Giebeldach",cost:{wood:4,fiber:3}},stairs:{name:"Treppe",cost:{wood:2}},fire:{name:"Lagerfeuer",cost:{wood:2,stone:2}},bench:{name:"Werkbank",cost:{wood:4,stone:1}},forge:{name:"Schmiede",cost:{stone:6,wood:3}},chest:{name:"Lagertruhe",cost:{wood:3,fiber:1}},bed:{name:"Schlafplatz",cost:{wood:2,fiber:3}}},{abs:Pt,max:Nr,min:ou,hypot:Xp}=Math,Ui=[[0,1],[1,0],[0,-1],[-1,0]],lu=Math.PI/2,uu=r=>r==="wall"||r==="frame"||r==="window",cu=r=>uu(r)||r==="stairs",qa={fire:[.72,.72],bench:[.94,.5],forge:[.84,.85],chest:[.65,.43],bed:[.55,1.12]},A_={...qa,foundation:[2,2],roof:[2,2],stairs:[.91,.84],frame:[2,.13],wall:[2,.13],window:[2,.13],door:[.74,.06]},In=(r,e)=>Xp(r.x-e.x,r.z-e.z),qp=r=>Math.sign(r)*Math.floor(Pt(r)*4+.5)/4;function Jt(r){let[e,t]=Ui[r.rot],n=r.type==="stairs"?.84:0,[i,s]=A_[r.type];return{x:r.x+e*n,z:r.z+t*n,w:e?s:i,d:e?i:s}}function Us(r,e,t=0){return Pt(r.x-e.x)<r.w+e.w+t&&Pt(r.z-e.z)<r.d+e.d+t}function Wa(r,e){return Xp(Nr(0,Pt(r.x-e.x)-r.w),Nr(0,Pt(r.z-e.z)-r.d))}var C_=(r,e)=>Pt(r.x-e.x)+Pt(r.z-e.z)===2&&(r.x===e.x||r.z===e.z),hc=(r,e)=>Pt(r.x-e.x)<=2&&Pt(r.z-e.z)<=2,E_=(r,e,t=2)=>({x:r.x+t*Ui[e][0],z:r.z+t*Ui[e][1],y:r.y,rot:e}),fu=(r,e)=>r.reduce((t,n)=>!t||In(n,e)<In(t,e)?n:t,null);function Yp(r,e,t=[]){let n=Wp(),i=[],s=new Map,a=new Tn;a.name="Grenzland \xB7 Lager",r.add(a);let o=null,l=0,c=null,f=0,d=new mn(16749123,0,6);a.add(d);let h={preview:m,rotate:v,place:M,cancel:_,near:T,remove:E,toggle:y,blocked:w,floor:I,save:L,load:N,update:S,covers:u,list:i,reason:""};function u(U){return i.some(A=>Pt(U.x-A.x)<2.65&&Pt(U.z-A.z)<2.65&&Wa(Jt(A),U)<.47)}function p(U,A){A.position.set(U.x,U.y,U.z),A.rotation.y=U.rot*lu,U.type==="door"&&(A.translateX(-.732),U.open&&(A.rotation.y-=lu)),U.type==="stairs"&&(A.scale.y=U.scale??1)}function g(U){let A=n.make(U.type);return p(U,A),a.add(A),i.push(U),s.set(U,A),U}function x(U){a.remove(s.get(U)),s.delete(U),i.splice(i.indexOf(U),1)}function m(U,A,D,P=""){o?.name!==U&&(o&&a.remove(o),o=n.make(U,!0),o.name=U,a.add(o));let O=U==="foundation"?3.25:qa[U]?1.97:2.68,B={x:qp(A.x+D.x*O),z:qp(A.z+D.z*O)},G=i.filter(ce=>ce.type==="foundation"),X=fu(G,B),Y={...B,type:U,rot:l,y:e(B.x,B.z)};function J(ce=P){return p(Y,o),o.material=n.ghost[ce?0:1],c=ce?null:Y,{valid:!ce,reason:ce}}if(U==="foundation"){if(X&&In(X,B)<6.65){let le=Math.round((B.x-X.x)/4),K=Math.round((B.z-X.z)/4);if(!le&&!K)return J("Fundament bereits belegt");Y.x=X.x+4*le,Y.z=X.z+4*K,Y.y=X.y}let ce=[];for(let le of[-2,0,2])for(let K of[-2,0,2])ce.push(e(Y.x+le,Y.z+K));if((!X||In(X,B)>=6.65)&&(Y.y=Nr(...ce)+.52),Nr(...ce)>Y.y-.01||Y.y-ou(...ce)>1.4)return J("Der Hang ist zu steil");if(G.some(le=>Us(Jt(Y),Jt(le))))return J("Fundament bereits belegt");if(i.some(le=>(le.type==="stairs"||qa[le.type])&&Us(Jt(Y),Jt(le))))return J("Bauplatz belegt")}else if(U==="door"){let ce=fu(i.filter(le=>le.type==="frame"),B);if(!ce||In(A,ce)>5.5)return J("Zuerst einen T\xFCrrahmen bauen");if(Object.assign(Y,{x:ce.x,z:ce.z,y:ce.y,rot:(ce.rot+l%2*2)%4,open:!1}),i.some(le=>le.type==="door"&&In(le,Y)<.1))return J("T\xFCrrahmen belegt")}else if(cu(U)||U==="roof"){if(!X||In(X,B)>4.4)return J("Ein Fundament anvisieren");if(U==="roof"){if(Object.assign(Y,{x:X.x,z:X.z,y:X.y}),i.some(ce=>ce.type==="roof"&&In(ce,Y)<.1))return J("Dach bereits vorhanden")}else{let ce=Ui.map((fe,_e)=>E_(X,_e)),le=fe=>i.some(_e=>In(fe,_e)<.1&&(U==="stairs"?_e.type==="stairs":uu(_e.type))),K=ce.filter(fe=>!le(fe)),Z=fu(K.length?K:ce,B);if(Object.assign(Y,ce[(Z.rot+l)%4]),le(Y))return J("Kante belegt");if(U==="stairs"&&G.some(fe=>Us(Jt(Y),Jt(fe),-.001)))return J("Au\xDFenkante w\xE4hlen");if(U==="stairs"){let[fe,_e]=Ui[Y.rot],ge=Y.y-e(Y.x+fe*1.68,Y.z+_e*1.68);if(ge<.13||ge>1.55)return J("Andere Au\xDFenkante w\xE4hlen");Y.scale=ge}if(i.some(fe=>(fe.type==="stairs"||qa[fe.type])&&Us(Jt(Y),Jt(fe),-.14)))return J("Zu wenig Platz an der Kante")}}else{if(X&&hc(B,X)){let ce=Jt(Y);if(Pt(B.x-X.x)+ce.w>1.91||Pt(B.z-X.z)+ce.d>1.91)return J("Ganz auf das Fundament stellen");Y.y=X.y}else{let ce=Jt(Y),le=[Y.y];for(let K of[-ce.w,ce.w])for(let Z of[-ce.d,ce.d])le.push(e(B.x+K,B.z+Z));if(Nr(...le)-ou(...le)>.44)return J("Ebenere Stelle w\xE4hlen");if(Y.y=(Nr(...le)+ou(...le))*.5,G.some(K=>Us(ce,Jt(K))))return J("Fundament im Weg")}if(i.some(ce=>ce.type!=="foundation"&&ce.type!=="roof"&&Us(Jt(Y),Jt(ce),.025)))return J("Bauplatz belegt");U==="chest"&&(Y.storage=[])}if(Pt(Y.x)>132||Pt(Y.z)>132||Y.y<0)return J("Au\xDFerhalb des Baugebiets");if(In(Y,A)>6.2)return J("N\xE4her an den Bauplatz gehen");let Ce=Jt(Y);if(U!=="roof"&&U!=="stairs"&&Wa(Ce,A)<.32)return J("Einen Schritt zur\xFCckgehen");for(let ce of t)if(ce.mesh?.visible!==!1&&Wa(Ce,ce)<ce.r+.02)return J("Ein Hindernis ist im Weg");return J()}function v(){l=(l+1)%4,c=null}function M(){if(!c)return null;let U=g(c);return _(),U}function _(){o&&a.remove(o),o=null,l=0,c=null}function T(U,A,D){let P=null,O=1/0;for(let B of i){if(D&&B.type!==D)continue;let G=In(B,U);if(G>3.1)continue;let X=A?((B.x-U.x)*A.x+(B.z-U.z)*A.z)/(G||1):0,Y=G-X*.86+(B.type==="foundation"?9:B.type==="roof"?6:cu(B.type)?4:0);Y<O&&(P=B,O=Y)}return P}function y(U){return U.type!=="door"||!s.has(U)?!1:(U.open=!U.open,!0)}function E(U){return s.has(U)?U.storage?.length?(h.reason="Truhe zuerst leeren",!1):U.type==="frame"&&i.some(A=>A.type==="door"&&In(A,U)<.1)?(h.reason="Zuerst die T\xFCr entfernen",!1):U.type==="foundation"&&i.some(A=>A!==U&&(cu(A.type)?C_(A,U):hc(A,U)))?(h.reason="Aufbauten zuerst entfernen",!1):(x(U),h.reason="",!0):!1}function I(U,A){let D=e(U,A);for(let P of i){let O=U-P.x,B=A-P.z;if(!(Pt(O)>2||Pt(B)>2)){if(P.type==="foundation"&&(D=Nr(D,P.y)),P.type==="stairs"){let[G,X]=Ui[P.rot],Y=O*G+B*X;Y>=0&&Y<1.68&&Pt(O*X-B*G)<.91&&(D=Nr(D,P.y-(P.scale??1)*(.056+.165*Math.floor(Y/.28))))}P.type==="bed"&&Wa(Jt(P),{x:U,z:A})===0&&(D=Nr(D,P.y+.49))}}return D}function w(U,A,D){for(let P of i)if(!(Pt(P.x-U)>2.35||Pt(P.z-A)>2.35||D>P.y+2.81)){if(uu(P.type)||P.type==="door"){let[O,B]=Ui[P.rot],G=U-P.x,X=A-P.z,Y=Pt(G*B-X*O);if(Pt(G*O+X*B)>.365||Y>2.2||P.type==="frame"&&Y<.505||P.type==="door"&&(P.open||Y>1))continue;return!0}if(qa[P.type]&&P.type!=="bed"&&P.type!=="fire"&&D<P.y+(P.type==="forge"?2.3:P.type==="bench"?1.1:.88)&&Wa(Jt(P),{x:U,z:A})<.235)return!0}return!1}function S(U,A,D){f+=U;let P=null,O=32;for(let[B,G]of s){if(B.type==="door"&&(G.rotation.y=bs.damp(G.rotation.y,(B.rot-(B.open?1:0))*lu,15,U)),B.type==="fire"||B.type==="forge"){for(let Y=0;Y<G.children.length;Y++){let J=G.children[Y],Ce=Math.sin(f*8+Y*11)+Math.sin(f*13+Y);J.scale.y=.269+Ce*.086,J.rotation.z=Ce*.155}let X=A?In(B,A):0;X<O&&(O=X,P=B)}if(B.type==="roof"&&A&&D){let X=(hc(A,B)||hc(D.position,B))&&A.y<B.y+2.8;G.material=X?n.faded:n.material}}d.intensity=P?7+.6*Math.sin(f*9)+.5*Math.cos(f*12):0,P&&d.position.set(P.x,P.y+(P.type==="fire"?.72:1.26),P.z+.19)}function L(){return structuredClone(i)}function N(U=[]){_();for(let A of[...i])x(A);for(let A of structuredClone(U))!Object.hasOwn(nn,A.type)||!Number.isInteger(A.rot)||A.rot<0||A.rot>3||![A.x,A.y,A.z].every(Number.isFinite)||(A.type==="stairs"&&!(Number.isFinite(A.scale)&&A.scale>=.13&&A.scale<=1.55)&&(A.scale=1),g(A))}return h}var{sin:It,cos:Gn,PI:hr,pow:Zp,max:ii,min:Xa,abs:Bs}=Math,Jp=new Map,du=new Map,pc=null;function R_(){if(pc)return pc;let r=ti();return pc={skin:new Xe({map:r.skin.map,normalMap:r.skin.normalMap,normalScale:new xe(.18,.18),roughnessMap:r.skin.roughnessMap,roughness:.64,metalness:0,vertexColors:!0}),hair:new Xe({map:r.hair.map,normalMap:r.hair.normalMap,normalScale:new xe(.32,.32),roughnessMap:r.hair.roughnessMap,roughness:.58,metalness:.04,vertexColors:!0}),cloth:new xs({map:r.cloth.map,normalMap:r.cloth.normalMap,normalScale:new xe(.28,.28),roughnessMap:r.cloth.roughnessMap,roughness:.9,metalness:0,sheen:.48,sheenRoughness:.78,sheenColor:new Ee(13813426),vertexColors:!0}),leather:new Xe({map:r.leather.map,normalMap:r.leather.normalMap,normalScale:new xe(.3,.3),roughnessMap:r.leather.roughnessMap,roughness:.68,metalness:.03,vertexColors:!0}),fur:new Xe({map:r.fur.map,normalMap:r.fur.normalMap,normalScale:new xe(.55,.55),roughnessMap:r.fur.roughnessMap,roughness:.94,metalness:0,vertexColors:!0}),metal:new Xe({map:r.metal.map,normalMap:r.metal.normalMap,normalScale:new xe(.45,.45),roughnessMap:r.metal.roughnessMap,roughness:.3,metalness:.85,vertexColors:!0}),eye:new xs({roughness:.05,metalness:.04,clearcoat:1,clearcoatRoughness:.05,vertexColors:!0}),stone:new Xe({map:r.ruinStone.map,normalMap:r.ruinStone.normalMap,normalScale:new xe(1.25,1.25),roughnessMap:r.ruinStone.roughnessMap,roughness:.82,metalness:.08,vertexColors:!0}),glow:new Xe({color:16777215,emissive:16777215,emissiveIntensity:2.3,roughness:.2,vertexColors:!0})},pc}var Ns=1775381,Dn=4139294,Fs=6438184,mc=10253896,_n=12753496,kr=14069860,si=10791600,ai=4541005,pt=(r,e,t=0,n=0,i=0)=>{let s=new Tn;return s.name=e,s.position.set(t,n,i),r?.add(s),s};function rn(r,e){return new Ee(r).multiplyScalar(e)}function Tt(r){let e=R_(),t=new Map;function n(f){return t.has(f)||t.set(f,{pos:[],rgb:[],idx:[],uv:[],seed:123}),t.get(f)}function i(f,d,h,u,p,g,x=.04){let m=g;x>0&&(f.seed=Math.imul(f.seed,16807)>>>0,m*=1-x*.5+x*f.seed/4294967296),f.uv.push(d*3.8+.35*u,h*3.8-.35*u),f.pos.push(d,h,u),f.rgb.push(p.r*m,p.g*m,p.b*m)}function s(f,d,h,u=16,p=1,g=.035){let x=n(f),m=new Ee(d),v=x.pos.length/3;for(let _=0;_<h.length;_++){let[T,y,E=y,I=0,w=0,S=1]=h[_];for(let L=0;L<u;L++){let N=2*hr*L/u,U=It(N),A=Gn(N),D=w+y*Math.sign(U)*Zp(Bs(U),p),P=I+E*Math.sign(A)*Zp(Bs(A),p);if(i(x,D,T,P,m,S,g),_){let O=v+_*u+L,B=v+_*u+(L+1)%u;x.idx.push(O-u,B-u,O,O,B-u,B)}}}let M=v+(h.length-1)*u;for(let _=2;_<u;_++)x.idx.push(v,v+_,v+_-1,M,M+_-1,M+_)}function a(f,d,h,u,p,g,x=g,m=g,v=12,M=.025){s(f,d,[[-1,.06],[-.82,.56],[-.45,.89],[0,1],[.45,.89],[.82,.56],[1,.06]].map(([_,T])=>[u+_*x,T*g,T*m,p,h,.9+_*.14]),v,1,M)}function o(f,d,h,u,p,g=p,x=10,m=.03){let v=n(f),M=new Ee(d),_=new k(...h),T=new k(...u),y=T.clone().sub(_);if(y.lengthSq()<1e-8)return;y.normalize();let E=new k(0,0,1);Bs(y.z)>.94&&E.set(1,0,0),E.cross(y).normalize();let I=y.clone().cross(E),w=v.pos.length/3;for(let[S,L,N]of[[_,p,.96],[T,g,1.03]])for(let U=0;U<x;U++){let A=2*hr*U/x,D=S.clone().addScaledVector(E,L*Gn(A)).addScaledVector(I,L*It(A));i(v,D.x,D.y,D.z,M,N,m)}for(let S=0;S<x;S++){let L=w+S,N=w+(S+1)%x;v.idx.push(L,N,L+x,L+x,N,N+x),S>=2&&v.idx.push(w,L,L-1,w+x,L+x-1,L+x)}}function l(f,d,h,u,p=8,g=.02){let x=n(f),m=new Ee(d),v=x.pos.length/3,M=h.map(T=>new k(...T));for(let T=0;T<M.length;T++){let y=M[ii(0,T-1)],I=M[Xa(M.length-1,T+1)].clone().sub(y).normalize(),S=(Bs(I.z)>.9?new k(1,0,0):new k(0,0,1)).clone().cross(I).normalize(),L=I.clone().cross(S),N=Array.isArray(u[T])?u[T]:[u[T],u[T]],U=.88+T/ii(1,M.length-1)*.16;for(let A=0;A<p;A++){let D=2*hr*A/p,P=M[T].clone().addScaledVector(S,N[0]*Gn(D)).addScaledVector(L,N[1]*It(D));if(i(x,P.x,P.y,P.z,m,U,g),T){let O=v+T*p+A,B=v+T*p+(A+1)%p;x.idx.push(O-p,B-p,O,O,B-p,B)}}}let _=v+(M.length-1)*p;for(let T=2;T<p;T++)x.idx.push(v,v+T,v+T-1,_,_+T-1,_+T)}function c(){for(let[f,d]of t){if(!d.pos.length)continue;let h=new yt;h.setAttribute("position",new rt(d.pos,3)),h.setAttribute("color",new rt(d.rgb,3)),h.setAttribute("uv",new rt(d.uv,2)),h.setIndex(d.idx),h.computeVertexNormals();let u=e[f],p=new et(h,u);p.castShadow=f!=="glow"&&f!=="eye",p.receiveShadow=f!=="glow",r.add(p)}}return{loft:s,ball:a,rod:o,curve:l,finish:c}}var P_={player:["m",3493202,3876379,12882026,"knot","nordic"],trader:["f",8270893,2497046,11039054,"braids","desert"],hunter:["f",3952440,12094296,14198917,"knot","nordic"],smith:["m",6045228,3286044,10185549,"bald","nordic"],guard:["m",2768984,3023642,12619116,"short","frontier"],traveler:["m",9071165,8287851,10251080,"wrap","desert"],bandit:["m",6367008,3154458,9528138,"short","frontier"]};function I_(r,{skin:e,hair:t,style:n,cloth:i,female:s,type:a,culture:o}){let l=Tt(r),f=new Ee(e).clone().lerp(new Ee(13200216),.14),d=rn(e,.72),h=s?.058:.07,u=s?.032:.044,p=s?.083:.089,g=s?.085:.091;l.loft("skin",e,[[-.128,u*.72,.036,-.032,0,.84],[-.11,u,.052,-.034,0,.96],[-.086,h,.07,-.02,0,.98],[-.05,h*1.12,.082,-.01,0,1],[-.012,p,.088,-.005,0,1.03],[.022,g,.093,-.004,0,1.01],[.062,g*1.02,.099,.006,0,1],[.098,g*.88,.091,.012,0,.97],[.126,.052,.058,.014,0,.94],[.138,.016,.018,.014,0,.92]],22,.94,0);let x=o==="nordic"?4553620:o==="desert"?7030048:5663048;for(let v of[-1,1])l.ball("skin",e,.085*v,-.008,.01,.015,.032,.018,10,0),l.ball("skin",d,.09*v,-.008,.005,.007,.02,.008,8,0),l.ball("skin",d,v*.033,.006,-.091,.021,.012,.007,10,0),l.ball("skin",e,v*.033,.013,-.094,.019,.005,.007,8,0),l.ball("hair",Ns,v*.033,.009,-.094,.018,.004,.005,8,0),l.ball("eye",15920354,v*.033,.005,-.094,.0155,.0082,.0065,10,0),l.ball("eye",x,v*.033,.005,-.099,.0082,.0072,.004,10,0),l.ball("eye",Ns,v*.033,.005,-.1015,.0042,.0042,.0025,8,0),l.ball("eye",16777215,v*.033+.003,.007,-.103,.002,.002,.0015,6,0),l.curve("hair",rn(t,.65),[[v*.012,s?.024:.02,-.102],[v*.035,s?.03:.024,-.097],[v*.059,s?.023:.019,-.083]],[s?.0038:.0058,s?.0042:.0062,.0024],6,.01),(s||o==="desert")&&l.ball("metal",o==="desert"?kr:_n,.09*v,-.044,.006,.0065,.013,.0065,8,0);l.loft("skin",e,[[-.044,.015,.011,-.099,0,.88],[-.034,.014,.017,-.111,0,1.03],[-.01,.009,.013,-.105,0,1.02],[.018,.009,.008,-.098,0,.98]],10,1,0);let m=s?f.clone().lerp(new Ee(10373957),.42):f.clone().lerp(new Ee(9196100),.3);if(l.ball("skin",rn(m,.88),0,-.066,-.094,s?.022:.024,.0055,.008,10,0),l.ball("skin",m,0,-.074,-.093,s?.02:.022,.0062,.008,10,0),!s&&a!=="guard"){let v=o==="nordic"||a==="smith",M=a==="smith"?-.172:v?-.152:-.13;for(let _ of[-1,1])l.curve("hair",t,[[_*.008,-.055,-.099],[_*.032,-.065,-.091],[_*.048,-.086,-.077]],[.007,.008,.008],7,.02),l.curve("hair",rn(t,.92),[[_*.075,-.024,-.022],[_*.065,-.076,-.046],[_*.034,-.116,-.068],[_*.012,M,-.062]],[.012,.02,.023,v?.015:.007],8,.03);l.loft("hair",t,[[M-.01,.02,.018,-.065,0,.86],[-.125,.044,.036,-.066,0,.95],[-.088,.052,.036,-.07,0,.98]],12,1,.03),v&&l.ball("metal",_n,0,M+.008,-.068,.011,.01,.011,8,0)}if(a==="guard"){l.loft("metal",ai,[[-.045,.108,.104,.024],[.032,.112,.116,.004],[.098,.1,.108,.006],[.148,.048,.052,.008],[.174,.01,.01,.008]],18,1,.03),l.loft("metal",si,[[.026,.116,.12,.004],[.048,.116,.121,.004],[.055,.11,.114,.004]],18,1,.02),l.rod("metal",si,[0,-.046,-.122],[0,.048,-.112],.011,.015,8),l.rod("metal",_n,[0,.05,-.114],[0,.158,-.035],.01,.009,8);for(let v of[-1,1])l.rod("metal",ai,[v*.09,.022,-.038],[v*.076,-.088,-.068],.03,.022,8)}else if(a==="bandit")l.loft("cloth",rn(i,.45),[[-.142,.124,.11,.032],[.042,.118,.124,.008],[.122,.102,.114,.022],[.158,.044,.056,.034]],16,.92,.04),l.loft("cloth",i,[[-.148,.078,.096],[-.06,.098,.108,-.004],[-.024,.1,.11,-.004]],16,1,.04);else if(n==="wrap"){let v=rn(i,1.12),M=rn(i,.72);l.loft("cloth",v,[[-.035,.094,.092,.032],[.036,.108,.114,.008],[.082,.118,.124,.006],[.124,.106,.112,.008],[.152,.064,.068,.01],[.162,.02,.022,.01]],20,.94,.03),l.loft("cloth",M,[[.048,.115,.122,.006],[.072,.122,.128,.006],[.088,.119,.125,.006]],20,.95,.03),l.loft("metal",kr,[[.056,.117,.124,.005],[.064,.118,.125,.005]],20,1,.01),l.loft("cloth",v,[[-.24,.118,.055,.072],[-.14,.112,.078,.056],[-.03,.098,.086,.036]],16,.85,.03);for(let _ of[-1,1])l.curve("hair",t,[[_*.078,.042,-.044],[_*.084,-.015,-.038],[_*.074,-.068,-.036]],[.014,.012,.006],7,.03)}else if(n!=="bald"){l.loft("hair",t,[[-.062,.078,.07,.046],[.024,.097,.096,.018],[.076,.102,.11,.008],[.12,.082,.094,.01],[.145,.042,.048,.014],[.152,.012,.014,.014]],20,.95,.035);for(let v=0;v<18;v++){let M=v/18*hr*2,_=It(M),T=Gn(M),y=rn(t,.86+.24*It(v*7.3)**2),E=T<-.45?.064:T<.05?.025:-.042,I=[_*.086,E,T*.095+.005],w=[_*.094,.092,T*.102+.01],S=[_*.042,.138,T*.054+.016];if(l.curve("hair",y,[I,w,S],[.013,.02,.015],7,.03),n==="long"&&T>-.35){let L=It(v*2.1)*.016;l.curve("hair",y,[[_*.092,.055,T*.098+.012],[_*.105,-.045,T*.104+.034],[_*.114+L,-.175,T*.106+.068],[_*.11-L,-.305+Bs(_)*.06,T*.094+.096]],[.022,.024,.021,.008],7,.03)}}if(n==="knot"&&(l.ball("hair",t,0,.082,.122,.056,.052,.056,14,.04),l.loft("metal",_n,[[.068,.042,.042,.105],[.082,.044,.044,.108]],12,1,.02),l.curve("hair",rn(t,.94),[[0,.072,.136],[0,-.025,.158],[0,-.145,.168],[0,-.245,.162]],[.03,.034,.026,.009],10,.03)),n==="braids"){l.loft("hair",rn(t,.9),[[.076,.106,.112,.008],[.094,.105,.111,.008]],18,1,.04);for(let v of[-1,1])for(let M=0;M<8;M++){let _=M/7,T=v*(.096+_*.042),y=.025-_*.34,E=.015-_*.065+It(M*1.4)*.008,I=.024-_*.01;l.ball("hair",rn(t,M%2?.92:1.06),T,y,E,I,I*1.25,I,8,.02),M===6&&l.ball("metal",_n,T,y-.012,E,I*1.15,.01,I*1.15,8,0)}for(let v=0;v<7;v++){let M=v/6;l.ball("hair",rn(t,v%2?.9:1.04),0,.02-M*.31,.108+M*.035,.028-M*.012,.032,.025-M*.01,8,.02)}}}l.finish()}function D_(r,e,t){let[n,i,s,a,o,l]=P_[e],c=(t.body??n)==="f",f=t.cloth??i,d=t.hair??s,h=t.skin??a,u=t.style??o,p=t.culture??l??"nordic",g=rn(f,.68),x=rn(f,1.18),m=p==="desert"?kr:_n,v=e==="bandit"?3878950:p==="nordic"?8022616:6048828,M=e==="smith"?5977892:p==="desert"?5847590:4533537,_=c?.91:.96,T=pt(r,"hips",0,_),y=pt(T,"body");c&&r.scale.set(.94,.95,.94),e==="smith"&&r.scale.set(1.1,1.03,1.05);let E=Tt(y);E.loft("skin",h,[[.5,c?.068:.078,c?.064:.074,-.004,0,.92],[.57,c?.056:.066,c?.056:.066,-.008,0,.98],[.645,c?.053:.063,c?.054:.064,-.014,0,1]],16,1,0);let I=c?.195:.184,w=c?.132:.156,S=c?.168:.206,L=c?.138:.136;E.loft("cloth",f,[[-.18,I*1.18,.148,.004,0,.8],[-.14,I*1.15,.145,.004,0,.94],[-.04,I*1.04,.136,.002,0,.98],[.05,w*1.12,.118,0,0,1]],20,.86,.03),E.loft("cloth",p==="desert"?kr:mc,[[-.175,I*1.19,.15,.004],[-.158,I*1.18,.149,.004]],20,.86,.02),E.loft("cloth",f,[[.045,w*1.05,.108],[.14,w,.104],[.24,c?.148:.172,c?.118:.122],[.34,S,L,c?-.012:-.004],[.44,c?.176:.214,.128],[.505,c?.154:.184,.108],[.545,c?.088:.102,.086]],20,.92,.03),E.loft("leather",M,[[.125,w*1.06,.112],[.22,c?.154:.178,c?.126:.128,-.004],[.34,S*1.04,L*1.08,c?-.016:-.008],[.445,c?.178:.216,.132,-.004],[.502,c?.158:.188,.112]],20,.9,.035),p==="desert"&&(E.loft("cloth",x,[[.032,w*1.24,.128],[.085,w*1.26,.132],[.138,w*1.18,.125]],20,.9,.03),E.loft("metal",kr,[[.042,w*1.26,.13],[.052,w*1.27,.131]],20,.92,.01),E.curve("cloth",x,[[.13,.08,-.1],[.17,-.06,-.09],[.19,-.22,-.07],[.18,-.35,-.05]],[[.045,.016],[.052,.014],[.055,.012],[.042,.008]],8,.03)),E.loft("leather",Dn,[[.048,w*1.18,.124],[.078,w*1.21,.127],[.118,w*1.14,.122]],20,.92,.03),E.ball("metal",m,0,.082,-.13,.038,.028,.01,10,.01),E.ball("leather",Dn,0,.082,-.136,.024,.016,.006,8,.01);let N=c?.156:.148;for(let J of[-1,1]){for(let ce of[-1,1]){let le=ce>0?Dn:Fs;E.curve("leather",le,[[ce*.12,.11,J*.105],[ce*.01,.28,J*N],[-ce*.06,.39,J*(N-.012)],[-ce*.135,.49,J*.095]],[.018,.019,.019,.017],8,.03)}E.ball("metal",m,0,.285,(N+.016)*J,.024,.028,.009,10,.01);let Ce=(c?.135:.148)*J;E.loft("leather",Fs,[[-.01,.034,.038,-.082,Ce],[.018,.044,.044,-.082,Ce],[.082,.042,.044,-.082,Ce]],10,.65,.03),E.ball("metal",m,Ce,.05,-.13,.008,.008,.006,8,0)}if(e==="smith"&&E.loft("leather",Dn,[[-.32,.2,.075,-.104],[.02,.18,.055,-.102],[.38,.145,.052,-.114]],12,.68,.04),e==="trader"&&E.loft("cloth",f,[[-.48,.24,.19],[-.42,.245,.195],[-.02,.195,.15]],18,.9,.03),p==="nordic"){E.loft("cloth",g,[[.43,S*1.02,.144],[.51,S*1.12,.152],[.57,.135,.116]],18,.9,.03),E.loft("fur",v,[[.42,S*1.24,.172,.008,0,.85],[.48,S*1.28,.176,.008,0,1.02],[.54,S*1.1,.154,.006,0,1.06],[.58,.128,.118,.004,0,.96]],22,.92,.08);for(let J=0;J<36;J++){let Ce=2*hr*J/36,ce=S*1.16*It(Ce),le=.152*Gn(Ce)+.006,K=rn(v,.65+.45*Gn(J*19)**2);E.rod("fur",K,[ce*.84,.545+.015*It(J*5),le*.88],[ce*1.18,.435+.02*Gn(J*3),le*1.22],.03,.005,6,.06)}for(let J of[-1,1])E.ball("metal",_n,J*.125,.445,-.142,.03,.03,.012,10,.01),E.ball("cloth",2774614,J*.125,.445,-.152,.016,.016,.008,8,0)}else p==="desert"?(E.loft("cloth",x,[[.41,S*1.22,.165,.005],[.47,S*1.25,.168,.005],[.54,S*1.04,.148,.002],[.59,.112,.106,-.002]],22,.92,.03),E.loft("metal",kr,[[.415,S*1.23,.167,.005],[.43,S*1.24,.168,.005]],22,.92,.01),E.curve("cloth",x,[[-.16,.49,.06],[-.14,.48,-.11],[-.02,.36,-.155],[.12,.18,-.135]],[[.065,.024],[.072,.024],[.065,.02],[.048,.015]],10,.02),E.ball("metal",kr,-.13,.46,-.135,.028,.028,.012,10,.01),E.ball("cloth",2386792,-.13,.46,-.146,.015,.015,.008,8,0)):(E.loft("cloth",g,[[.42,S*1.05,.15],[.49,S*1.18,.158],[.56,.145,.124],[.595,.106,.098]],18,.92,.03),E.loft("fur",v,[[.495,S*1.18,.16],[.545,S*1.08,.146]],18,.92,.06),E.ball("metal",_n,.125,.452,-.138,.028,.028,.012,10,.01));E.finish();let U=pt(y,"cloak",0,.49,.112),A=Tt(U),D=e==="guard"?-.94:p==="desert"?-.84:-.78,P=[[D,.265,.026,.118],[D+.025,.262,.026,.115],[-.5,.222,.032,.082],[-.22,.2,.038,.068],[-.04,.21,.042,.026],[.045,.168,.032,.004]];A.loft("cloth",rn(f,.84),P,18,.72,.03);for(let J of[-1,1])A.curve("cloth",p==="desert"?kr:mc,P.map(([Ce,ce,le,K])=>[J*ce*.93,Ce,K+le*.65]),P.map(()=>.006),6,.01),A.rod("cloth",p==="desert"?kr:mc,[0,D+.035,.145],[J*.238,D+.035,.132],.006,.006,6),A.rod("metal",m,[0,-.15,.105],[J*.062,-.23,.114],.007,.007,6),A.rod("metal",m,[0,-.32,.112],[J*.062,-.23,.114],.007,.007,6);if(e==="traveler"||e==="hunter"){A.loft("leather",Dn,[[-.36,.125,.082,.142],[-.32,.138,.086,.142],[-.09,.128,.084,.136],[-.07,.118,.08,.13]],14,.62,.03),A.rod("cloth",9141091,[-.175,-.044,.155],[.175,-.044,.155],.068,.068,10);for(let J of[-.09,.09])A.rod("leather",Dn,[J,-.032,.155],[J,-.056,.155],.074,.074,10)}A.finish();let O=Tt(pt(y,"plate"));O.loft("metal",ai,[[.13,w*1.12,.124],[.22,c?.164:.188,.138,-.006],[.35,S*1.09,L*1.18,-.014],[.45,c?.184:.22,.144,-.006],[.5,c?.164:.194,.122]],18,.9,.025);for(let J=0;J<3;J++)O.loft("metal",si,[[.155+.048*J,w+.018+.008*J,.136+.01*J,-.005],[.185+.048*J,w+.012+.007*J,.131+.01*J,-.005]],18,.92,.02);for(let J of[-1,1])O.rod("metal",_n,[0,.285,-.172],[J*.142,.42,-.136],.011,.011,8);O.finish(),I_(pt(y,"head",0,.695,-.02),{skin:h,hair:d,cloth:f,style:u,female:c,type:e,culture:p});let B=c?.098:.108,G=c?.186:.22,X=_*.48,Y=_*.52;for(let J of[-1,1]){let Ce=pt(T,"leg"+J,B*J,0,0),ce=Tt(Ce),le=c?.086:.094;ce.loft("cloth",p==="desert"?4536624:3353382,[[-X-.01,le*.66,le*.68],[-X*.72,le*.84,le*.86],[-X*.36,le*.98,le*1.02],[-X*.08,le*1.02,le*1.08],[.02,le*.82,le*.86]],16,.95,.03),ce.loft("leather",Dn,[[-X*.68,le*.88,le*.9],[-X*.6,le*.91,le*.93]],14,.95,.02),ce.finish();let K=Tt(pt(Ce,"shin"+J,0,-X,0)),Z=c?.062:.072,fe=-.04,_e=-Y+.1,ge=-Y;if(K.ball("leather",Fs,0,-.008,-.046,Z*.86,.052,.032,10,.03),K.loft("leather",Dn,[[_e,Z*.64,Z*.72,-.004],[_e+.09,Z*.78,Z*.84,.004],[-Y*.36,Z*.96,Z*1.02,.006],[fe-.05,Z*.98,Z*1,.002],[fe,Z*1.02,Z*1.02,.002]],16,.95,.03),p==="nordic")K.loft("fur",v,[[fe-.06,Z*1.12,Z*1.14],[fe,Z*1.16,Z*1.18],[fe+.02,Z*1.04,Z*1.06]],16,.95,.07);else if(p==="desert")for(let re=0;re<4;re++){let $=_e+.06+re*.072;K.loft("cloth",x,[[$,Z*.95,Z*.98],[$+.036,Z*.98,Z*1.01]],14,.95,.03)}else for(let re of[_e+.04,fe-.06])K.loft("leather",mc,[[re,Z*1,Z*1.02],[re+.022,Z*1.02,Z*1.04]],14,.95,.02);K.loft("leather",Ns,[[ge,Z*.76,.112,-.044],[ge+.024,Z*.8,.116,-.044]],14,.78,.02),K.loft("leather",Fs,[[ge+.022,Z*.8,.115,-.044],[ge+.056,Z*.74,.106,-.04],[ge+.082,Z*.68,.088,-.026],[_e+.01,Z*.64,Z*.72,-.004]],14,.82,.03),K.finish();let Me=pt(y,"arm"+J,G*J,.455,0),ze=Tt(Me),F=c?.05:.062;ze.loft("cloth",f,[[-.29,F*.82,F*.84],[-.17,F*.94,F*.96],[-.06,F*1.04,F*1.06],[.015,F*.98,F*1.04],[.065,F*.56,F*.68]],14,.95,.03),ze.loft("leather",M,[[-.105,F*1.14,F*1.2],[-.015,F*1.2,F*1.24],[.052,F*.98,F*1.06],[.072,F*.42,F*.64]],14,.92,.03),ze.loft("metal",m,[[-.112,F*1.16,F*1.22],[-.098,F*1.17,F*1.23]],14,.92,.01),ze.ball("metal",m,J*F*1.24,-.048,0,.01,.016,.016,8,0),ze.finish();let Re=Tt(pt(Me,"mail"+J));for(let re=0;re<3;re++){let $=-.155+re*.052,H=F*1.32+re*.005;Re.loft("metal",re===2?si:ai,[[$,H,H*1.12],[$+.014,H+.004,H*1.12],[$+.062,H*.94,H*1.04],[$+.112,H*.52,H*.68]],14,.88,.02),Re.loft("metal",_n,[[$,H+.002,H*1.14],[$+.01,H+.004,H*1.15]],14,.88,.01)}Re.finish();let Fe=pt(Me,"fore"+J,0,-.295,0),Pe=Tt(Fe),ie=c?.042:.05;Pe.loft("skin",h,[[-.255,ie*.66,ie*.68],[-.1,ie*.92,ie*.96],[-.03,ie*.98,ie*1],[.02,ie*.94,ie*.96]],14,.95,0),Pe.loft("leather",Dn,[[-.242,ie*.8,ie*.84],[-.175,ie*.9,ie*.94],[-.065,ie*1.06,ie*1.1]],14,.95,.03);for(let[re,$]of[[-.236,.86],[-.145,.98],[-.082,1.09]])Pe.loft("metal",m,[[re,ie*$,ie*($+.04)],[re+.016,ie*($+.01),ie*($+.05)]],14,.95,.01);Pe.loft("leather",Fs,[[-.328,ie*.56,ie*.62,-.006],[-.3,ie*.78,ie*.86,-.004],[-.258,ie*.76,ie*.8,0]],12,.78,.02),Pe.ball("leather",Fs,-J*ie*.62,-.285,-ie*.72,ie*.36,ie*.68,ie*.4,8,.02),Pe.finish(),pt(Fe,J===1?"grip":"pull",0,-.305,-.028)}}function L_(r){if(du.has(r))return du.get(r).clone();let e=pt(null,r),t=Tt(e);if(r==="bow"){for(let n of[-1,1])t.curve("leather",7030571,[[0,0,0],[0,n*.28,.035],[0,n*.56,.165],[0,n*.65,.185]],[.021,.019,.013,.008],10,.03),t.rod("metal",_n,[0,n*.59,.175],[0,n*.655,.185],.012,.006,8);t.rod("leather",Dn,[0,-.08,0],[0,.08,0],.024,.024,10);for(let n of[-1,1]){let i=Tt(pt(e,"cord"+n,0,n*.625,.182));i.rod("cloth",15127472,[0,0,0],[0,1,0],.003,.003,6),i.finish()}}else if(r==="sword"){t.ball("metal",_n,0,-.17,0,.032,.044,.032,10),t.rod("leather",Dn,[0,-.155,0],[0,.145,0],.021,.021,10);for(let n of[-1,1])t.rod("metal",_n,[0,.132,0],[0,.098,n*.148],.025,.011,8);t.loft("metal",si,[[.142,.013,.042],[.22,.012,.045],[.92,.008,.028],[1.05,.001,.001]],4,1,.01),t.rod("metal",ai,[0,.16,0],[0,.86,0],.015,.008,6)}else if(r==="spear")t.rod("leather",7293742,[0,-.76,0],[0,1.2,0],.022,.017,10),t.loft("metal",si,[[1.12,.02,.022],[1.24,.016,.064],[1.52,.002,.001]],4,1,.01),t.rod("metal",_n,[0,1.08,0],[0,1.15,0],.025,.025,10);else if(r==="torch"){t.rod("leather",6045222,[0,-.15,0],[0,.48,0],.019,.035,10),t.loft("metal",ai,[[.38,.036],[.48,.068],[.52,.064]],10);let n=Tt(pt(e,"flame",0,.495,0));n.loft("glow",16745764,[[0,.042],[.06,.066],[.23,.003,.005,.03]],8,1,0),n.ball("glow",16773284,0,.065,0,.046,.064,.046,8,0),n.finish()}else{if(t.rod("leather",7096878,[0,-.24,0],[0,.56,0],.024,.022,10),r==="pick")for(let n of[-1,1])t.rod("metal",ai,[0,.48,0],[0,.45,n*.14],.042,.03,8),t.rod("metal",si,[0,.45,n*.14],[0,.385,n*.245],.031,.004,8);else t.rod("metal",ai,[0,.468,.082],[0,.47,-.112],.04,.056,8),t.loft("metal",si,[[.335,.008,.025,-.178],[.398,.032,.066,-.114],[.522,.034,.072,-.116],[.56,.008,.024,-.172]],10,.65,.02);t.rod("leather",Dn,[0,-.13,0],[0,.135,0],.028,.028,10)}return t.finish(),du.set(r,e),e.clone()}function U_(r,e){let t=e==="deer",n=e==="alpha",i=t?9327666:n?3881016:6052691,s=t?6764832:n?1974050:3816251,a=t?13345143:10852998,o=t?.9:.65,l=pt(r,"hips",0,o),c=Tt(l);n&&r.scale.setScalar(1.43),c.loft("fur",i,[[-.22,.08,.26,-.14,0,.65],[-.14,.16,.47,-.06,0,.82],[-.01,.19,.55],[.12,.175,.53],[.21,.11,.44],[.235,.05,.36]],16,1,.05),c.loft("fur",s,[[.11,.138,.46],[.18,.152,.48],[.24,.072,.4]],14,1,.06),c.ball("fur",a,0,-.092,-.365,.124,.148,.132,10,.05);let f=t?.43:.165,d=t?-.635:-.705;if(c.rod("fur",i,[0,.015,-.35],[0,f,d],.205,t?.104:.146,12,.05),c.rod("fur",a,[0,-.085,-.42],[0,f-.045,d-.032],.132,.088,10,.04),!t)for(let p=0;p<6;p++){let g=p*.048;c.rod("fur",s,[0,.15,-.38-g],[0,.32,-.25-g],.098,.006,7,.06);for(let x of[-1,1])c.rod("fur",s,[x*.125,.12,-.37-g],[x*.235,-.09,-.18-g],.075,.006,7,.06)}c.finish();let h=Tt(pt(l,"tail",0,.127,.478));t?h.rod("fur",a,[0,0,0],[0,-.14,.1],.05,.018,8):h.curve("fur",s,[[0,0,0],[0,-.19,.29],[0,-.44,.47],[0,-.54,.56]],[.046,.082,.044,.01],10,.05),h.finish();let u=Tt(pt(l,"head",0,f,d));u.ball("fur",i,0,.018,-.056,.126,.136,.164,14,.04),u.rod("fur",i,[0,.01,-.114],[0,-.044,-.298],.1,.056,12,.04),u.rod("fur",a,[0,-.084,-.11],[0,-.118,-.264],.072,.038,10,.04),u.ball("leather",Ns,0,-.038,-.308,.052,.04,.036,10,.01);for(let p of[-1,1])if(u.ball("eye",Ns,.084*p,.032,-.156,.03,.022,.022,10,0),u.ball(n?"glow":"eye",t?6964006:n?16743208:16035380,.094*p,.035,-.17,.014,.014,.014,8,0),u.rod("fur",s,[.048*p,.062,-.164],[.116*p,.066,-.117],.024,.018,8),u.rod("fur",i,[p*.088,.098,-.018],[p*(t?.238:.126),t?.19:.246,.016],.052,.008,8),t){u.curve("leather",11044443,[[p*.062,.122,-.046],[p*.142,.268,-.055],[p*.26,.428,.11],[p*.215,.542,.195]],[.028,.022,.017,.004],8,.03);for(let x=0;x<3;x++)u.rod("leather",11044443,[p*(.14+.052*x),.264+.07*x,-.056+.074*x],[p*(.12+.099*x),.401+.094*x,-.154+.084*x],.016,.003,6)}else{for(let g=0;g<3;g++)u.rod("eye",15394006,[p*(.064-g*.011),-.076,-.182-g*.039],[p*(.059-g*.009),-.146,-.184-g*.039],.011,.002,6);u.rod("fur",s,[p*.072,-.011,-.032],[p*.166,-.163,.086],.082,.008,8)}u.finish();for(let p=0;p<4;p++){let g=p>=2,x=p%2?1:-1,m=g?.307:-.338,v=o*.5,M=pt(l,"leg"+p,x*.113,0,m),_=Tt(M);_.ball("fur",i,0,-.038,0,.094,.218,g?.144:.12,10,.05);let T=g?-.059:.046;_.rod("fur",i,[0,-.084,0],[0,-v,T],.088,.04,10,.04),_.finish();let y=Tt(pt(M,"shin"+p,0,-v,T)),E=g?.132:-.019;y.rod("fur",i,[0,0,0],[0,-v*.395,E],.048,.032,8),y.rod("fur",t?Dn:a,[0,-v*.395,E],[0,-v+.048,-T],.034,.028,8),y.ball(t?"leather":"fur",t?Ns:a,0,-v+.044,-T-.026,t?.038:.054,.045,t?.066:.078,8),y.finish()}}function F_(r){let s=pt(r,"hips",0,.94),a=pt(s,"body");r.scale.set(2.42,1.96,2.1);let o=Tt(a);o.loft("stone",3093814,[[-.128,.175,.132],[.007,.22,.166],[.26,.163,.132],[.43,.31,.173],[.58,.266,.165]],10,.78);for(let f=0;f<3;f++){let d=.025+f*.093,h=.205+f*.011;o.loft("stone",5396565,[[d,h,.156],[d+.062,h+.028,.179],[d+.076,h+.027,.176]],10,.68),o.loft("metal",11898194,[[d+.068,h+.03,.182],[d+.08,h+.026,.179]],10,.68)}o.loft("stone",5396565,[[.27,.232,.181],[.426,.365,.249],[.548,.317,.196],[.609,.206,.149]],10,.75),o.rod("metal",11898194,[0,.41,-.184],[0,.41,-.259],.142,.106,12),o.rod("stone",3093814,[0,.41,-.26],[0,.41,-.274],.092,.092,12),o.ball("glow",4126948,0,.41,-.282,.064,.076,.038,12,0);for(let f of[-1,1]){o.rod("metal",11898194,[f*.112,.39,-.236],[f*.291,.546,-.117],.022,.022,8),o.rod("glow",4126948,[f*.08,.413,-.247],[f*.262,.55,-.149],.01,.01,6,0);let d=Tt(pt(s,"leg"+f,.171*f));d.loft("stone",3093814,[[-.49,.112,.104],[-.391,.109,.121],[-.183,.148,.153],[-.02,.128,.127]],10,.68),d.loft("stone",5396565,[[-.336,.138,.141],[-.093,.165,.172],[-.047,.138,.155]],10,.75),d.finish();let h=Tt(pt(s.getObjectByName("leg"+f),"shin"+f,0,-.446));h.loft("stone",3093814,[[-.492,.14,.212,-.056],[-.413,.141,.201,-.047],[-.34,.104,.11],[.01,.106,.111]],10,.66),h.loft("stone",5396565,[[-.371,.114,.132],[-.108,.158,.172],[-.084,.142,.156]],10,.7),h.loft("metal",11898194,[[-.162,.151,.171],[-.139,.159,.175]],10,.7),h.ball("stone",3093814,0,-.022,-.102,.122,.11,.103,10),h.finish();let u=pt(a,"arm"+f,f*.371,.451),p=Tt(u);p.rod("stone",3093814,[0,.067,0],[0,-.343,0],.112,.105,10),p.loft("stone",5396565,[[-.119,.163,.181],[.02,.211,.211],[.139,.179,.172],[.223,.101,.106]],10,.68),p.loft("metal",11898194,[[-.054,.191,.209],[-.031,.202,.216]],10,.68),p.rod("stone",3093814,[f*.05,.15,0],[f*.169,.341,.011],.094,.019,6),p.finish();let g=Tt(pt(u,"fore"+f,0,-.343));g.loft("stone",3093814,[[-.374,.116,.141],[-.178,.157,.186],[-.084,.171,.194],[.042,.091,.103]],10,.65),g.loft("stone",5396565,[[-.298,.15,.166],[-.092,.18,.209],[-.03,.153,.174]],10,.65),g.loft("metal",11898194,[[-.328,.141,.162],[-.289,.155,.171]],10,.65),g.rod("glow",4126948,[f*.08,-.1,-.17],[f*.06,-.28,-.15],.012,.012,6,0);for(let x=-1;x<=1;x++)g.rod("stone",5396565,[f*.036,-.338,x*.094],[f*.008,-.511,x*.084],.068,.056,6);g.finish()}o.finish();let l=pt(a,"head",0,.689,-.114),c=Tt(l);c.loft("stone",3093814,[[-.164,.082,.118,-.031],[-.034,.147,.16],[.09,.138,.157],[.171,.048,.051]],10,.78);for(let f of[-1,1])c.rod("stone",5396565,[f*.119,.059,-.058],[f*.164,.245,.023],.066,.015,8),c.rod("metal",11898194,[f*.019,.012,-.168],[f*.134,.073,-.091],.016,.026,8),c.rod("glow",4126948,[f*.022,-.016,-.165],[f*.101,.011,-.138],.013,.017,6,0),c.rod("stone",5396565,[f*.103,-.026,-.109],[f*.041,-.162,-.134],.042,.034,8);c.rod("metal",11898194,[0,.166,-.065],[0,.026,-.161],.024,.034,8),c.rod("stone",5396565,[0,.024,-.16],[0,-.128,-.178],.032,.01,8),c.finish()}function B_(r,e){let t={};r.traverse(I=>{I.name&&(t[I.name]=I)});let{hips:n,head:i,tail:s,body:a,cloak:o,grip:l}=t,c=e==="guardian",f=[-1,1].map(I=>({d:I,leg:t["leg"+I],shin:t["shin"+I],arm:t["arm"+I],fore:t["fore"+I]})),d=s&&[0,1,2,3].map(I=>({leg:t["leg"+I],shin:t["shin"+I],diagonal:I===0||I===3?1:-1})),h=n.position.y,u,p,g,x,m=0,v=0,M=0,_=0,T=new k(0,1,0),y=new k,E=new k;return r.userData.equip=(I,w)=>{if(l){for(let S of["plate","mail-1","mail1"])t[S]&&(t[S].visible=!!w);if(I!==u&&(u=I,l.clear(),I&&l.add(L_(I)),p=l.getObjectByName("flame"),I==="bow")){x=[l.getObjectByName("cord1"),l.getObjectByName("cord-1")];for(let S of x)S.scale.y=-S.position.y}}},r.userData.pose=(I,w=0,S=0,L=!1,N=0)=>{let U=ii(0,Xa(.1,I-(g??I)));g=I;let A=U>0?1-Math.exp(-11*U):1;v+=(w-v)*A,m+=U*(c?3.5:5.4+v*7.6);let D=It(I*2.3),P=It(I*.95)*(1-Xa(1,v*2)),O=It(m),B=Gn(m*2),G=e==="player"?.38:.63,X=S>0?It(hr*.5*(S<G?S/G:(1-S)/(1-G))):0;if(s){n.position.y=h+.006*D+v*(.032*B+.02)+.12*X,n.rotation.x=.052*O*v-.24*X,i.rotation.x=-.042+.062*D+.055*v*B+.22*X,i.rotation.y=.19*It(I*1.15)*(1-v),s.rotation.y=.28*It(I*3.8),s.rotation.x=-.18*v+.09*D;for(let{leg:Re,shin:Fe,diagonal:Pe}of d){let ie=ii(0,Gn(m)*Pe);Re.rotation.x=v*(Pe*.69*O+.38*ie),Fe.rotation.x=-v*(ie*.94+.05)}return}let Y=It(hr*N),J=u==="bow",Ce=u==="torch",ce=u==="spear",le=!J&&S>0&&S<G?It(hr*S/G):0,K=!J&&S>G?It(hr*(S-G)/(1-G)):0,Z=!J&&L?1:0,fe=J?ii(L?1:0,X):0;M+=(Z-M)*A,_+=(fe-_)*A;let _e=M,ge=_,Me=1-ii(X,ge,_e),ze=v*(1-Y),F=ze*O;if(n.position.y=h+.006*D+ze*(.046*B-.042)-.3*Y-.028*le,n.position.x=.01*P+.016*O*ze,n.rotation.x=-2*hr*N,n.rotation.y=-.105*F+.28*(K-le)+.03*P,n.rotation.z=-.022*O*ze-.015*P,a.rotation.x=-.125*ze-.025-.38*Y-(J?0:.24)*X+.19*le+.02*D,a.rotation.y=.255*F+.62*(K-le)+.44*ge-.03*P,a.rotation.z=.032*O*ze+.018*P,i.rotation.x=.068*ze+.018*D+.19*Y-.07*X,i.rotation.y=-.14*F+.095*It(I*1.05)*(1-ze*.6)-.39*(K-le)-.42*ge,i.rotation.z=.022*It(I*.72)*(1-ze),o){let Re=It(I*2.4)*.045+Gn(I*3.9)*.025;o.rotation.x=-.065-.025*D-.34*ze-.075*B*ze-.11*X-Bs(Re),o.rotation.z=Re*.65-.04*O*ze}p&&(p.scale.y=1+.2*It(I*18)+.11*Gn(I*61));for(let{d:Re,leg:Fe,shin:Pe,arm:ie,fore:re}of f){let $=ii(0,Gn(m)*Re),H=(1-Xa(1,ze*2))*(Re===1?.045:-.035);Fe.rotation.x=.045+H+ze*(.72*O*Re+.6*$)+.96*Y+.24*le*Re,Pe.rotation.x=-.085-ii(0,H*1.4)-ze*(.17+.98*$)-1.1*Y,Fe.rotation.z=Re*(c?.1:.032);let ae=Re===1,ee=ae&&(Ce||ce),C=ae&&!J&&!Ce;if(ie.rotation.x=(ee?.34:-.11)-F*Re*(ee?.1:.56)*Me+.94*Y,ie.rotation.z=Re*((c?.28:.115)+.022*D+.105*ze+.19*_e),re.rotation.x=(ee?.8:.28)+.5*ze*Me+.028*D+.36*Y,ie.rotation.y=0,C?(ie.rotation.x+=.72*_e+(ce?-.62:1.38)*le+(ce?1.3:1.72)*X-.28*K,ie.rotation.z+=(ce?.18:.58)*le,ie.rotation.y=.29*K,re.rotation.x+=.46*_e+.76*le-(ce?.72:.16)*X):J||(ie.rotation.x+=.86*_e+.34*le-.25*X,re.rotation.x+=.58*_e),ge&&(ie.rotation.x+=(ae?1.83:.78)*ge,re.rotation.x+=(ae?-.34:1.91)*ge,ie.rotation.y=ae?-.29*ge:-1.19*ge),ae&&l){let b=ie.rotation.x+re.rotation.x;l.rotation.x=J?-b:(Ce?-.3:ce?-.77:_e?-.6:-1.64)-b+(ce?-.49:.07)*X+.59*le,l.rotation.z=_e?.91:J?.08:-.06}}if(J&&x){if(y.set(0,0,.182),ge>.02){t.pull.getWorldPosition(E),l.worldToLocal(E);let Re=S>G?Xa(1,(S-G)*10):0;y.lerp(E,ge*(1-Re))}for(let Re of x)E.copy(y).sub(Re.position),Re.scale.y=E.length(),Re.quaternion.setFromUnitVectors(T,E.normalize())}},r.userData.equip({guard:"spear",hunter:"bow",bandit:"sword"}[e]??null,e==="guard"),r.userData.pose(0),r}function ks(r,e={}){let t=r==="player"?JSON.stringify(e):r,n=Jp.get(r);if(n?.key!==t){let i=pt(null,r);r==="guardian"?F_(i):["deer","wolf","alpha"].includes(r)?U_(i,r):D_(i,r,e),n={key:t,model:i},Jp.set(r,n)}return B_(n.model.clone(),r)}var xc=["Kampf","Holzf\xE4llerei","Bergbau","Jagen","Sammeln","Handwerk","Baukunst","Erkundung"],oi={Entspannt:.55,Ausgewogen:1,Herausfordernd:1.55},qe={};function fn(r,e,t,n,i,s={}){qe[r]={name:e,icon:t,desc:n,price:i,...s}}fn("wood","Holz","Logs","F\xFCr Griffe, Feuer und den Hausbau.",2);fn("stone","Stein","Mountain","Ein harter, scharfkantiger Brocken.",2);fn("fiber","Pflanzenfasern","Wheat","L\xE4sst sich zu festen Schn\xFCren drehen.",2);fn("herb","Heilkraut","Leaf","Frisch zerkaut lindert es Schmerzen.",5,{heal:22});fn("iron","Eisenerz","Anvil","Dunkle Adern im Fels. Mit Spitzhacke ernten.",7);fn("copper","Kupfererz","Gem","Weiches Metall f\xFCr Beschl\xE4ge. Ben\xF6tigt Spitzhacke.",6);fn("leather","Leder","Proportions","Tierhaut f\xFCr geschmeidige R\xFCstung.",8);fn("meat","Rohes Fleisch","Beef","Am Feuer zu einem Braten garen.",4);fn("berries","Waldbeeren","Cherry","Saftige Fr\xFCchte gegen Hunger und Durst.",3,{food:16,drink:6});fn("water","Quellwasser","Droplet","Ein k\xFChler Schluck aus dem Grenzland.",2,{drink:46});fn("roast","Braten","Drumstick","S\xE4ttigt und gibt neue Kraft.",12,{food:54,heal:24,cost:{meat:1},station:"fire"});fn("relic","Herzsplitter","Diamond","Aus dem Kern des W\xE4chters. Verst\xE4rkt Ausr\xFCstung.",70);function Os(r,e,t,n,i,s,a,o,l,c){fn(r,e,t,n,i,{slot:"hand",damage:s,reach:a,dur:o,cost:l,station:c})}Os("axe","Steinbeil","Axe","Doppelter Holzertrag. Auch im Kampf n\xFCtzlich.",12,16,2.6,55,{wood:2,stone:2,fiber:1});Os("pick","Spitzhacke","Pickaxe","F\xFCr Erzadern und doppelten Steinertrag.",15,14,2.6,60,{wood:2,stone:3,fiber:1});Os("spear","Speer","MoveUpRight","Gro\xDFe Reichweite, leicht herzustellen.",17,23,3.8,60,{wood:3,stone:2,fiber:2});Os("bow","Bogen","BowArrow","Verbraucht einen Pfeil pro Schuss. Rechts zielen.",30,31,43,80,{wood:4,fiber:4},"bench");fn("arrow","Pfeil","ArrowUpRight","Munition f\xFCr den Bogen.",1,{cost:{wood:1,stone:1,fiber:1},count:8});Os("sword","Eisenschwert","Sword","Eine ausgewogene Klinge aus Grenzstahl.",48,36,3,100,{iron:4,wood:1,copper:1},"forge");fn("armor","Lederr\xFCstung","Shield","Verringert erlittenen Schaden.",42,{slot:"body",dur:85,cost:{leather:3,fiber:4},station:"bench"});Os("torch","Fackel","Flame","Erhellt die Nacht und spendet W\xE4rme.",7,10,2.4,40,{wood:1,fiber:1});var Kp=Object.keys(qe).filter(r=>qe[r].cost),Ln=r=>1+Math.floor(r/50);function $p(r,e,t){let n=Ln(r.xp[e]);if(r.xp[e]+=t,Ln(r.xp[e])>n)return xc[e]+" \xB7 Stufe "+Ln(r.xp[e])}var zs=r=>.65+r*.007,Ya=r=>r?Math.round(qe[r.id].damage*zs(r.q)):9,Za=r=>r?Math.round(30*zs(r.q)):0,Or=(r,e)=>r.find(t=>t.id===e)?.n||0,Vs=(r,e)=>Object.entries(e).every(([t,n])=>Or(r,t)>=n);function un(r,e,t=1,n=50,i){let s=qe[e],a=!s.dur&&r.find(o=>o.id===e);return a?(a.q=Math.round((a.q*a.n+n*t)/(a.n+t)),a.n+=t):(a={id:e,n:t,q:n},s.dur&&(a.max=Math.round(s.dur*zs(n)),a.dur=i??a.max),r.push(a)),a}function Hs(r,e,t=1){return!e||e.n<t||!r.includes(e)?!1:((e.n-=t)===0&&r.splice(r.indexOf(e),1),!0)}function Fi(r,e){if(!Vs(r,e))return!1;for(let[t,n]of Object.entries(e))Hs(r,r.find(i=>i.id===t),n);return!0}function hu(r,e){let t=0,n=0;for(let[i,s]of Object.entries(e))t+=s*(r.bag.find(a=>a.id===i)?.q||0),n+=s;return Math.min(100,Math.round(t/n)+2*(Ln(r.xp[5])-1))}function jp(r,e){let t=qe[e],n=hu(r,t.cost);if(Fi(r.bag,t.cost))return un(r.bag,e,t.count||1,n)}function Qp(r,e){let t=qe[e.id];if(t.slot){if(!e.dur)return"Zuerst reparieren.";let n=r[t.slot];r[t.slot]=r[t.slot]===e?null:e,n&&n!==e&&(n.equipped=!1),e.equipped=!!r[t.slot]}else if(t.food||t.drink||t.heal){Hs(r.bag,e);for(let[n,i]of[["hp",t.heal],["food",t.food],["water",t.drink]])i&&(r[n]=Math.min(100,r[n]+i*zs(e.q)));r.bless=30}else return t.desc}function e0(r,e="hand",t=1){let n=r[e];if(n&&(n.dur=Math.max(0,n.dur-t))===0)return n.equipped=!1,r[e]=null,n}function t0(r,e,t){let n=[];for(let[i,s]of Object.entries({berries:4,water:3,herb:2,wood:2,fiber:2,stone:1}))un(n,i,s);return{version:1,name:r,look:e,profile:t,bag:n,coins:20,hand:null,body:null,hp:100,stamina:100,food:86,water:85,bless:0,xp:xc.map(()=>0),slots:["axe","pick","spear","bow","torch","herb","berries","water"],time:0,hour:8,weather:"clear",nextWeather:105,found:[],depleted:{},quests:{},events:[],entities:[],bed:null,x:0,z:0,yaw:0,pitch:.115,buildings:[],pin:null}}var Kt={trader:{name:"Mara",role:"H\xE4ndlerin",line:"Die Furt im S\xFCden f\xFChrt zum See. F\xFCr den n\xE4chsten Treck fehlen mir noch Beeren.",want:"berries",amount:4,goods:["berries","water","herb","roast","fiber","leather","torch","arrow"]},smith:{name:"Torven",role:"Schmied",line:"Das beste Eisen liegt im Westen, tief im Stein. Am Amboss hier kannst du deine Funde verarbeiten.",want:"iron",amount:3,goods:["axe","pick","spear","sword","armor","iron","copper"]},hunter:{name:"Edda",role:"J\xE4gerin",line:"Im Wald westlich von hier ziehen die Hirsche. Bringst du mir H\xE4ute f\xFCr die Winterm\xE4ntel?",want:"leather",amount:2,goods:["bow","arrow","spear","meat","leather"]},guard:{name:"Brand",role:"Wache",line:"Die R\xE4uber im S\xFCdosten werden mutiger. F\xFCr unsere Barrikaden brauchen wir gutes Holz.",want:"wood",amount:6},traveler:{name:"Iven",role:"Reisender",line:"Im Nordwesten h\xF6rte ich ein Singen aus den alten Steinen. Ich gehe erst weiter, wenn meine Wunden heilen.",want:"herb",amount:3}},Qn={deer:{name:"Hirsch",hp:40,speed:3.7,dmg:0,range:0},wolf:{name:"Grauwolf",hp:58,speed:3,dmg:12,range:2},alpha:{name:"Der Aschengraue",hp:150,speed:3.6,dmg:22,range:2.6},bandit:{name:"Wegelagerer",hp:80,speed:2.6,dmg:15,range:2.4},guardian:{name:"H\xFCter der Schwelle",hp:220,speed:2.1,dmg:30,range:3.2}},pr=[{name:"\xDCberfall am Dorf",place:"village",goal:"Vertreibe die beiden Angreifer",reward:"45 Silber und 4 Eisen",type:"bandit",n:2,first:48},{name:"Gefahr in der Wildnis",place:"forest",goal:"Erlege den Aschengrauen",reward:"30 Silber und 5 Leder",type:"alpha",n:1,first:160},{name:"Erwachen der Alten",place:"ruins",goal:"Besiege den H\xFCter \xB7 Der Steinkreis schw\xE4cht ihn",reward:"Herzsplitter und 6 Kupfer",type:"guardian",n:1,first:280}],N_=[["trader",-3,1],["smith",4,-3],["hunter",-4,-4],["guard",1,5],["traveler",5,3],["deer",5,-11],["deer",-27,-9],["deer",-46,-28],["deer",-52,-13],["deer",16,29],["deer",-81,0],["deer",53,-76],["wolf",-42,-32],["wolf",-73,32],["wolf",-29,52],["wolf",72,-66],["wolf",0,78],["wolf",-88,72],["bandit",63,21],["bandit",69,18],["bandit",56,12],["bandit",94,-31],["guardian",-35,-90]];function n0(r,e,t,n=-1){return{type:r,x:e,z:t,hx:e,hz:t,event:n,hp:Qn[r]?.hp??100,angle:0,dead:0}}function r0(r){let e=r.s;if(!e.entities.length){let t=r.place("village");for(let[n,i,s]of N_)Kt[n]&&(i+=t.x,s+=t.z),e.entities.push(n0(n,i,s));e.events=pr.map(n=>({active:!1,next:n.first,wins:0}))}r.actors=[];for(let t of e.entities)i0(r,t)}function i0(r,e){let t=ks(e.type);r.scene.add(t),t.visible=!e.dead,t.position.set(e.x,r.ground(e.x,e.z),e.z);let n={e,mesh:t,cool:0,swing:0,hit:0,aggro:0};return r.actors.push(n),n}var Gs=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z);function k_(r){let e=r.s;e.events.forEach((t,n)=>{let i=pr[n],s=r.place(i.place);if(!t.active&&e.time>=t.next){t.active=!0,t.end=e.time+210,n===2&&(t.studied=!1);for(let o=0;o<i.n;o++){let l=n0(i.type,s.x+(o?4:-4),s.z+(n===0?13:1),n);e.entities.push(l),i0(r,l)}r.note(i.name+" \xB7 "+s.name+"  [M]",6),r.sound("event")}if(!t.active)return;let a=!e.entities.some(o=>o.event===n&&!o.dead);if(n===2&&!a&&!t.studied&&Gs(r.p,s)<=6&&(t.studied=!0,r.xp(7,25),r.note("Die Runen im Kreis entziehen dem H\xFCter Kraft. Seine Treffer sind nun schw\xE4cher.",6),r.sound("event")),a||t.end<=e.time){t.active=!1,t.next=e.time+240;for(let o of r.actors.filter(l=>l.e.event===n))r.scene.remove(o.mesh);r.actors=r.actors.filter(o=>o.e.event!==n),e.entities=e.entities.filter(o=>o.event!==n),a?(t.wins++,e.coins+=[45,30,0][n],un(e.bag,["iron","leather","copper"][n],[4,5,6][n],92),n===2&&un(e.bag,"relic",1,100),r.note("Erfolg \xB7 "+i.reward,6),r.sound("event")):r.note("Ereignis verstrichen \xB7 "+i.name)}})}function pu(r,e,t){let n=e.e,i=Qn[n.type],s=r.s;if(!(!i||n.dead)&&(n.hp=Math.max(0,n.hp-t),e.hit=.24,e.aggro=10,r.float(e.mesh.position,"\u2212"+t),r.sound("hit"),r.xp(0,4),n.hp===0)){e.mesh.visible=!1,n.dead=s.time+110;let a=40+Math.floor(Math.random()*60);if(n.type==="bandit")s.coins+=12,un(s.bag,"iron",2,a),r.note("+12 Silber \xB7 +2 Eisenerz");else if(n.type==="guardian"&&n.event===-1)un(s.bag,"relic",1,100),r.note("Herzsplitter geborgen \xB7 Ausr\xFCstung veredeln");else if(n.type!=="guardian"){let o=2+Math.floor((Ln(s.xp[3])-1)/2);un(s.bag,"leather",o,a),un(s.bag,"meat",o,a),r.xp(3,25),r.note("+"+o+" Leder \xB7 +"+o+" Fleisch")}r.xp(0,18)}}function s0(r,e){k_(r);let t=r.s,n=t.events[0].active,i=n?r.actors.filter(l=>Kt[l.e.type]):[],s=n?r.actors.filter(l=>l.e.event===0&&!l.e.dead):[],a=(l,c)=>c.reduce((f,d)=>!f||Gs(l.e,d.e)<Gs(l.e,f.e)?d:f,null);r.target=null;let o=1/0;for(let l of r.actors){let{mesh:c,e:f}=l,d=Qn[f.type];if(f.type==="guardian"&&f.event===-1&&t.events[2].active){f.dead=t.time+110,c.visible=!1;continue}if(f.dead){if(t.time<f.dead||f.event>=0)continue;f.dead=0,f.hp=d?.hp??100,f.x=f.hx,f.z=f.hz,l.swing=0,l.aggro=0}let h=r.p.x-f.x,u=r.p.z-f.z,p=Math.hypot(h,u);if(c.visible=p<100,!c.visible&&f.event!==0&&!(n&&!d))continue;let g=f.hx,x=f.hz,m=0;l.cool-=e,l.hit-=e,l.aggro-=e;let v=f.hx*4+f.hz,M=f.type==="deer"&&(p<4||l.aggro>0)&&p<16,_=Math.hypot(f.x-f.hx,f.z-f.hz);_>(f.type==="guardian"?18:32)&&(l.returning=!0,l.aggro=0),_<7&&(l.returning=!1);let T=d?.dmg&&!l.returning&&(p<(l.aggro>0?24:12)||p<18&&f.event>=0)&&r.clearPath?.(c.position,r.p)!==!1;d&&p<o&&(p<8||T||l.aggro>0)&&(r.target=l,o=p);let y=f.type==="guard",E=T?null:y?a(l,s):f.event===0&&!l.returning?a(l,i):null;if(l.returning&&d)m=d.speed*.8;else if(M)g=f.x-h,x=f.z-u,m=d.speed;else if(T||E){let w=E?.e||r.p;g=w.x,x=w.z,T&&(l.aggro=Math.max(l.aggro,2)),Gs(f,w)>(y?2.3:d.range*.82)?m=y?2.4:d.speed:l.cool<=0&&!l.swing&&(l.swing=.001,l.cool=f.type==="guardian"?2.9:1.9,l.aim=Math.atan2(g-f.x,f.z-x),l.opponent=E)}else if(!d&&n)g=f.hx,x=r.place("village").z-6,m=1.6;else if(d){let w=f.type==="guardian"?2:5;g+=w*Math.cos(v+t.time*.15),x+=w*Math.sin(v+t.time*.15),m=.86}else{f.hp=Math.min(100,f.hp+e*2);let w=t.hour<6||t.hour>=20;g+=Math.sin(v+t.hour*.8)*(w?1:3),x+=Math.cos(v+t.hour*.8)*(w?1:3)+(w?-2:0),m=p>2.7?.9:0,m||(g=r.p.x,x=r.p.z)}if(l.swing){m=0;let w=l.swing;l.swing+=e/(f.type==="guardian"?1.5:1);let S=w<.63&&l.swing>=.63;if(S&&l.opponent&&n){let L=l.opponent;!L.e.dead&&Gs(f,L.e)<2.8&&r.clearPath?.(c.position,L.mesh.position)!==!1&&(L.hit=.24,y?L.e.hp=Math.min(L.e.hp,Math.max(14,L.e.hp-5)):L.e.hp=Math.max(1,L.e.hp-3),p<15&&r.sound("block"))}else if(S&&!l.opponent&&d&&p<d.range+.4&&!r.roll&&Math.cos(l.aim-Math.atan2(h,-u))>0&&r.clearPath?.(c.position,r.p)!==!1){let L=d.dmg*(1-Za(t.body)/100)*(.7+.3*oi[t.profile]);f.event===2&&t.events[2].studied&&(L*=.65),r.block&&t.stamina>=10?(t.stamina-=10,L*=.16,r.sound("block")):t.body&&r.wear("body"),r.injure(Math.round(L))}l.swing>=1&&(l.swing=0)}let I=l.swing?l.aim:Math.atan2(g-f.x,f.z-x);if(Math.hypot(g-f.x,x-f.z)<.35&&(m=0),l.hit>0&&(m=0),f.angle=I,m)for(let w of[0,1.15,-1.15]){let S=f.x+Math.sin(I+w)*m*e,L=f.z-Math.cos(I+w)*m*e;if(!r.collides(S,L,r.ground(f.x,f.z))){f.x=S,f.z=L;break}}if(p<24||f.event===0)for(let w of r.actors){let S=w.e;if(S===f||S.dead||Math.abs(S.x-f.x)>1.2||Math.abs(S.z-f.z)>1.2)continue;let L=Gs(f,S);if(L>=1.2)continue;let N=Math.min(e*1.3,(1.2-L)*.5),U=f.x+(L?(f.x-S.x)/L:1)*N,A=f.z+(L?(f.z-S.z)/L:0)*N;r.collides(U,A,r.ground(f.x,f.z))||(f.x=U,f.z=A)}c.position.set(f.x,r.ground(f.x,f.z),f.z),c.rotation.y=-I,c.rotation.x=l.hit>0?.16:0,c.visible&&c.userData.pose(t.time+v,Math.min(1,m/3),l.swing,!1,0)}}var Ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},O_=new wi(-1,1,1,-1,0,1),mu=class extends yt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}},z_=new mu,li=class{constructor(e){this._mesh=new et(z_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,O_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var qs=class extends Un{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ir.clone(e.uniforms),this.material=new Mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new li(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ja=class extends Un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},gc=class extends Un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var vc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new Gt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qs(Ws),this.copyPass.material.blending=Kn,this.clock=new Ra}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ja!==void 0&&(a instanceof Ja?n=!0:a instanceof gc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _c=class extends Un{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ee}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var a0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Xs=class r extends Un{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gt(s,a,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Gt(s,a,{type:xn});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new Gt(s,a,{type:xn});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}let o=a0;this.highPassUniforms=Ir.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new xe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ir.clone(Ws.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:On,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new Cn,this._fsQuad=new li(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new xe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Mt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Xs.BlurDirectionX=new xe(1,0);Xs.BlurDirectionY=new xe(0,1);var Ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var yc=class extends Un{constructor(){super(),this.uniforms=Ir.clone(Ka.uniforms),this.material=new Ca({name:Ka.name,uniforms:this.uniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader}),this._fsQuad=new li(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var V_={uniforms:{tDiffuse:{value:null},uSunScreen:{value:new xe(.5,.7)},uSunVis:{value:0},uDay:{value:1},uStorm:{value:0},uDamage:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreen;
    uniform float uSunVis, uDay, uStorm, uDamage;
    varying vec2 vUv;

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = tex.rgb;

      // Subtle dark-fantasy split-toning (cool slate shadows, warm amber highlights)
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadowTint = mix(vec3(0.92, 0.97, 1.08), vec3(0.86, 0.94, 1.12), 1.0 - uDay);
      vec3 highTint = mix(vec3(1.06, 1.01, 0.93), vec3(0.96, 0.99, 1.04), uStorm * 0.7);
      col *= mix(shadowTint, highTint, smoothstep(0.08, 0.75, lum));

      // Gentle S-curve contrast enhancement & restrained dark-fantasy saturation
      float sat = mix(1.06, 0.88, uStorm * 0.75 + (1.0 - uDay) * 0.25);
      col = mix(vec3(lum), col, sat);
      col = max(col, vec3(0.0));

      // Subtle atmospheric sun-glare / crepuscular haze veil when facing the sun
      if (uSunVis > 0.001) {
        vec2 d = vUv - uSunScreen;
        d.x *= 1.6;
        float dist = length(d);
        float glow = exp(-dist * 2.9) * 0.14 + exp(-dist * 8.5) * 0.12;
        vec3 sunHue = mix(vec3(1.0, 0.72, 0.36), vec3(1.0, 0.88, 0.66), uDay);
        col += sunHue * glow * uSunVis * (1.0 - uStorm * 0.78);
      }

      // Soft cinematic vignette
      vec2 vig = vUv - 0.5;
      float v = 1.0 - dot(vig, vig) * (0.42 + uStorm * 0.22 + (1.0 - uDay) * 0.16);
      col *= clamp(v, 0.55, 1.0);

      // Subtle crimson pulse when damaged
      if (uDamage > 0.001) {
        float edge = smoothstep(0.22, 0.75, length(vig));
        col = mix(col, col * vec3(1.35, 0.48, 0.42), edge * uDamage * 0.65);
      }

      gl_FragColor = vec4(col, tex.a);
    }
  `},Mc=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.enabled=!0;let i=e.getSize(new xe),s=e.getPixelRatio(),a=Math.max(2,Math.floor(i.x*s)),o=Math.max(2,Math.floor(i.y*s)),l=new Gt(a,o,{type:xn,samples:4});this.composer=new vc(e,l),this.composer.setPixelRatio(s),this.composer.setSize(i.x,i.y),this.renderPass=new _c(t,n),this.bloomPass=new Xs(new xe(Math.max(2,a>>1),Math.max(2,o>>1)),.26,.52,.95),this.gradePass=new qs(V_),this.outputPass=new yc,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.gradePass),this.composer.addPass(this.outputPass),this._sunPos=new k}setDetail(e){this.enabled=e==="Hoch",this.resize()}resize(){let e=this.renderer.getSize(new xe),t=this.renderer.getPixelRatio();this.composer.setPixelRatio(t),this.composer.setSize(e.x,e.y),this.bloomPass.resolution.set(Math.max(2,Math.floor(e.x*t*.5)),Math.max(2,Math.floor(e.y*t*.5)))}update(e,t=0){if(!this.enabled||!e)return;let n=this.gradePass.uniforms;n.uDay.value=e.day,n.uStorm.value=e.storm,n.uDamage.value=Math.min(1,t*2.5),this._sunPos.copy(this.camera.position).addScaledVector(e.sunDir,260),this._sunPos.project(this.camera);let i=this._sunPos.z<1,s=Math.max(0,this.camera.getWorldDirection(new k).dot(e.sunDir));n.uSunScreen.value.set(this._sunPos.x*.5+.5,this._sunPos.y*.5+.5),n.uSunVis.value=i?Math.pow(s,2.2)*e.day:0,this.bloomPass.strength=.22+(1-e.day)*.16}render(){this.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}dispose(){this.composer.dispose()}};var dn=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z),bc=r=>String(Math.floor(r)).padStart(2,"0")+":"+String(Math.floor(r%1*60)).padStart(2,"0"),Fn=(r=0,e=0,t=0)=>new k(r,e,t);function $a(r){r.traverse(e=>{if(e.geometry?.dispose(),e.material)for(let t of[e.material].flat())t.dispose()})}var Sc=class{constructor(e,t){this.renderer=e,this.ui=t,this.scene=new Ar,this.scene.environment=uc(e),this.scene.environmentIntensity=.85,this.cam=new Bt(56,innerWidth/innerHeight,.055,680),this.world=Gp(this.scene),this.build=Yp(this.scene,gt,this.world.obstacles),this.postfx=new Mc(e,this.scene,this.cam),this.p=Fn(),this.forward=Fn(),this.keys=new Set,this.light=new mn(16749112,0,14,1.45),this.scene.add(this.light);let n=new Uint8Array(4096*4);for(let s=0;s<4096;s++){let a=Math.hypot((s%64-31.5)/32,((s>>6)-31.5)/32);n.set([12,10,8,Math.round(156*Math.max(0,1-a)**1.5)],s*4)}let i=new Kr(n,64,64);i.needsUpdate=!0,this.contact=new et(new Wt(1.36,.96).rotateX(-Math.PI/2),new Cn({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.scene.add(this.contact),this.fx=[],this._fxGeo=new Wt(.14,.14),this._fxTex=Ps().particle,this._slashMesh=new et(new Aa(.75,1.38,18,1,-.95,1.9).rotateX(-Math.PI*.5),new Cn({color:16770744,transparent:!0,opacity:0,side:kt,blending:On,depthWrite:!1})),this._slashMesh.visible=!1,this.scene.add(this._slashMesh),this.shake=0,this.blockers=[],this.spatial=new Map;for(let s of this.world.obstacles){let a=s.r+.4;for(let o=Math.floor((s.x-a)/8);o<=Math.floor((s.x+a)/8);o++)for(let l=Math.floor((s.z-a)/8);l<=Math.floor((s.z+a)/8);l++){let c=o*512+l;this.spatial.has(c)||this.spatial.set(c,[]),this.spatial.get(c).push(s)}}this.dispose=$a,this.bolts=[]}setDetail(e){this.world.setDetail?.(e),this.postfx.setDetail(e),this.scene.environmentIntensity=e==="Niedrig"?.55:.85}resize(){this.postfx.resize()}spawnBurst(e,t=16764792,n=10){let i=new Cn({map:this._fxTex,color:t,transparent:!0,opacity:.9,blending:On,depthWrite:!1,side:kt});for(let s=0;s<n;s++){let a=new et(this._fxGeo,i);a.position.copy(e),a.position.x+=(Math.random()-.5)*.35,a.position.y+=.25+Math.random()*.65,a.position.z+=(Math.random()-.5)*.35;let o=Math.random()*Math.PI*2,l=1.2+Math.random()*2.6,c=Fn(Math.cos(o)*l,1.4+Math.random()*2.2,Math.sin(o)*l);this.scene.add(a),this.fx.push({m:a,vel:c,life:.42+Math.random()*.22,max:.55,sharedMat:s>0?null:i})}}place(e){return Ls.find(t=>t.id===e)}sound(e){this.ui.audio.play(e)}note(e,t){this.ui.note(e,t)}float(e,t){this.ui.float(e,t)}xp(e,t){let n=$p(this.s,e,t);n&&this.note(n,4)}ground(e,t){return this.build.floor(e,t)}load(e){if(this.hero)for(let t of[this.hero,...this.actors.map(n=>n.mesh),...this.bolts.map(n=>n.mesh)])this.scene.remove(t),$a(t);this.bolts=[],this.cancel(),this.resetInput(),this.s=e;for(let t of["hand","body"])e[t]=e.bag.find(n=>n.equipped&&qe[n.id].slot===t)||null;this.hero=ks("player",e.look),this.scene.add(this.hero),this.equip(),this.build.load(e.buildings),this.p.set(e.x,this.ground(e.x,e.z),e.z),this.hero.position.copy(this.p),this.hero.rotation.y=-e.yaw,this.jump=this.roll=this.attack=this.delay=this.foot=this.impact=this.lastSave=this.lastPrompt=this.shake=0,this.rollDir=Fn(),this.exhausted=!1,this.distance=4.5,this.temp=17,this.target=null,this.focus=null;for(let t of Object.keys(e.depleted))this.world.nodes[t]||delete e.depleted[t];this.world.nodes.forEach((t,n)=>t.mesh.visible=!(e.depleted[n]&&(e.depleted[n]>e.time||dn(this.p,t)<1.3)||this.build.covers(t))),r0(this),this.camera(),this.world.update(0,this.p,e.hour,e.weather,e.time),this.interactions()}snapshot(){return{...this.s,x:this.p.x,z:this.p.z,hand:null,body:null,buildings:this.build.save()}}equip(){this.hero.userData.equip(this.s.hand?.id||null,!!this.s.body),this.light.intensity=this.s.hand?.id==="torch"?18:0}wear(e="hand",t=1){let n=e0(this.s,e,t);n&&(this.equip(),this.note(qe[n.id].name+" muss repariert werden."))}consume(e){if(!e)return;let t=Qp(this.s,e);t?this.note(t):(this.sound("click"),qe[e.id].slot?this.equip():this.note(qe[e.id].name+" verwendet"))}quick(e){let t=this.s,n=t.slots[e],i=t.bag.find(s=>s.id===n&&s.equipped)||t.bag.find(s=>s.id===n&&s.dur!==0);i?this.consume(i):this.note((qe[n]?.name||"Gegenstand")+" fehlt \xB7 I f\xFCr Inventar")}resetInput(){this.keys.clear(),this.left=this.right=this.block=this.aim=!1,this.held=0}nearby(e,t){return this.spatial.get(Math.floor(e/8)*512+Math.floor(t/8))||[]}clearPath(e,t,n=1.05){let i=Math.max(1,Math.ceil(e.distanceTo(t)/.24));for(let s=1;s<=i;s++){let a=s/i,o=e.x+(t.x-e.x)*a,l=e.z+(t.z-e.z)*a,c=e.y+(t.y-e.y)*a+n;if(this.build.blocked(o,l,c)||gt(o,l)>c)return!1;for(let f of this.nearby(o,l))if(f.mesh?.visible!==!1&&(o-f.x)**2+(l-f.z)**2<f.r**2&&gt(f.x,f.z)+(f.high??.85)>c)return!1}return!0}collides(e,t,n){if(Math.abs(e)>135||Math.abs(t)>135||this.build.blocked(e,t,n))return!0;for(let i of this.nearby(e,t))if(!(Math.abs(e-i.x)>i.r+.28||i.mesh?.visible===!1)&&(e-i.x)**2+(t-i.z)**2<(i.r+.28)**2)return!0;return!1}obscured(e,t,n){for(let i of this.blockers)if((e-i.x)**2+(t-i.z)**2<(i.r+.1)**2&&n<gt(i.x,i.z)+(i.high??1))return!0;return this.build.blocked(e,t,n-.1)}camera(){let{s:e,p:t,cam:n}=this;this.forward.set(Math.sin(e.yaw),0,-Math.cos(e.yaw));let i=this.forward,s=this.aim?.72:.36,a=Fn(t.x-s*i.z,t.y+1.48,t.z+s*i.x),o=Fn(-i.x*Math.cos(e.pitch),Math.sin(e.pitch),-i.z*Math.cos(e.pitch)),l=this.aim?2.15:this.distance;this.blockers.length=0;for(let h of this.world.obstacles)Math.abs(t.x-h.x)<l+h.r+1&&Math.abs(t.z-h.z)<l+h.r+1&&h.mesh?.visible!==!1&&this.blockers.push(h);for(let h=.28;h<l;h+=.22){let u=a.x+o.x*h,p=a.z+o.z*h,g=a.y+o.y*h;if(gt(u,p)>g-.2||this.obscured(u,p,g)){l=Math.max(.22,h-.24);break}}this.arm=l,n.position.copy(a).addScaledVector(o,l),this.shake>.001&&(n.position.x+=(Math.random()-.5)*this.shake,n.position.y+=(Math.random()-.5)*this.shake),n.lookAt(a),n.fov=this.aim?42:56,n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.hero.visible=l>1.1,this.contact.position.copy(t),this.contact.position.y+=.043,this.contact.visible=!this.jump&&t.y>0&&this.hero.visible;let c=gt(t.x+.2,t.z)-gt(t.x-.2,t.z),f=gt(t.x,t.z+.2)-gt(t.x,t.z-.2);if(this.contact.quaternion.setFromUnitVectors(Fn(0,1,0),Fn(-c,.4,-f).normalize()),e.hand?.id==="torch"){let h=1+.1*Math.sin(e.time*13.5)+.06*Math.cos(e.time*23.1);this.light.intensity=17.5*h,this.light.position.set(t.x+i.x*.42-i.z*.28,t.y+1.55,t.z+i.z*.42+i.x*.28)}else this.light.intensity=0}dodge(){this.s.stamina<22||this.roll||this.jump||this.attack||(this.rollDir.copy(this.direction()),this.rollDir.lengthSq()||this.rollDir.copy(this.forward),this.roll=.001,this.s.stamina-=22,this.sound("swing"))}leap(){this.s.stamina>=10&&!this.roll&&this.p.y<=this.ground(this.p.x,this.p.z)+.01&&(this.jump=6.2,this.s.stamina-=10)}direction(){let e=this.keys,t=this.forward,n=e.has("KeyW")-e.has("KeyS"),i=e.has("KeyD")-e.has("KeyA");return Fn(t.x*n-t.z*i,0,t.z*n+t.x*i).normalize()}move(e){let{p:t,s:n,keys:i}=this,s=this.roll?this.rollDir:this.direction();n.stamina<=2&&(this.exhausted=!0),n.stamina>25&&(this.exhausted=!1);let a=!this.exhausted&&(i.has("ShiftLeft")||i.has("ShiftRight"))&&n.stamina>2&&!this.block&&!this.aim,o=s.lengthSq()>0,l=this.roll?8:(this.block||this.aim?2:a?6.6:3.85)*(ni(t.x,t.z)<0?.54:1);o&&a&&!this.roll?n.stamina=Math.max(0,n.stamina-Math.max(9,14-(Ln(n.xp[7])-1))*e):!this.roll&&!this.attack&&!this.block&&(n.stamina=Math.min(100,n.stamina+e*(n.water<18?7:19)*(n.bless>0?1.4:1)));let c=t.x+s.x*l*e,f=t.z+s.z*l*e;!this.collides(c,t.z,t.y)&&this.ground(c,t.z)<t.y+.65&&(t.x=c),!this.collides(t.x,f,t.y)&&this.ground(t.x,f)<t.y+.65&&(t.z=f),this.jump-=17*e,t.y+=this.jump*e;let d=this.ground(t.x,t.z);if(t.y<=d&&(t.y=d,this.jump=0),o&&!this.jump&&(this.foot-=e)<=0&&(this.sound("step"),this.foot=a?.27:.4),this.hero.position.copy(t),this.attack||this.block||this.aim||this.buildType||this.left)this.hero.rotation.y=-n.yaw;else if(o){let h=-Math.atan2(s.x,-s.z),u=Math.atan2(Math.sin(h-this.hero.rotation.y),Math.cos(h-this.hero.rotation.y));this.hero.rotation.y+=u*Math.min(1,e*13)}this.roll&&(this.roll+=e/.5)>=1&&(this.roll=0),this.hero.userData.pose(n.time,o?Math.min(1,l/6):0,this.attack,this.block||this.aim,this.roll)}strike(e=!1){if(this.buildType){this.placePart();return}if(this.roll||this.delay>0||this.block||this.attack)return;let t=this.s,n=e?23:10;if(t.stamina<n)return this.note("Zu ersch\xF6pft");let i=t.hand,s=qe[i?.id],a=i?.id==="bow";if(a&&!Hs(t.bag,t.bag.find(o=>o.id==="arrow")))return this.note("Keine Pfeile \xB7 Tab f\xFCr Handwerk");this.power=Math.round(Ya(i)*(e?1.9:1)*(1+Math.min(.6,(Ln(t.xp[0])-1)*.045))),this.reach=s?.reach||2.15,this.bow=a,this.heavy=e,this.duration=e?.85:.48,this.delay=this.duration+.08,this.attack=.001,t.stamina-=n,this.sound("swing"),i&&this.wear("hand",e?2:1)}combat(e){if(this.delay-=e,this.shake=Math.max(0,this.shake-e*1.1),this.left&&(this.held+=e),this.attack>.25&&this.attack<.65&&!this.bow?(this._slashMesh.visible=!0,this._slashMesh.position.set(this.p.x+this.forward.x*.72,this.p.y+1.18,this.p.z+this.forward.z*.72),this._slashMesh.rotation.set(this.heavy?.28:.14,-this.s.yaw+(this.attack-.42)*1.8,.2),this._slashMesh.material.opacity=Math.sin((this.attack-.25)/.4*Math.PI)*(this.heavy?.55:.34)):this._slashMesh.visible=!1,this.attack){let t=this.attack;if(this.attack+=e/this.duration,t<.38&&this.attack>=.38)if(this.bow){let n=this.cam.getWorldDirection(Fn()),i=new et(new cn(.012,.016,.84,6).rotateX(Math.PI/2),new Xe({color:16047264,emissive:16762472,emissiveIntensity:.7,roughness:.4}));i.position.copy(this.cam.position).addScaledVector(n,this.arm+.12),i.lookAt(i.position.clone().add(n)),this.scene.add(i),this.bolts.push({mesh:i,dir:n,power:this.power,life:1.15})}else for(let n of this.actors){if(n.e.dead||!Qn[n.e.type])continue;let i=Fn().subVectors(n.mesh.position,this.p);i.length()<this.reach+.4&&this.clearPath(this.p,n.mesh.position)&&(i.normalize().dot(this.forward)>.25||dn(n.e,this.p)<1)&&(pu(this,n,this.power),this.spawnBurst(n.mesh.position,n.e.type==="guardian"?5109218:16760152,this.heavy?12:7),this.shake=this.heavy?.12:.05)}this.attack>=1&&(this.attack=0)}this.bolts=this.bolts.filter(t=>{let n=t.mesh.position,i=n.clone(),s=n.clone().addScaledVector(t.dir,38*e),a=new Pa(i,s),o=!this.clearPath(i,s,0);if(!o)for(let l of this.actors){if(l.e.dead||!Qn[l.e.type])continue;let c=l.mesh.position.clone();if(c.y+=l.e.type==="guardian"?1.5:.94,a.closestPointToPoint(c,!0,Fn()).distanceTo(c)<(l.e.type==="guardian"?1.55:.95)){pu(this,l,t.power),this.spawnBurst(c,l.e.type==="guardian"?5109218:16763494,9),o=!0;break}}return n.copy(s),o||(t.life-=e)<=0||n.y<gt(n.x,n.z)||this.build.blocked(n.x,n.z,n.y)?(this.scene.remove(t.mesh),$a(t.mesh),!1):!0}),this.fx.length&&(this.fx=this.fx.filter(t=>(t.life-=e,t.vel.y-=7.5*e,t.m.position.addScaledVector(t.vel,e),t.m.quaternion.copy(this.cam.quaternion),t.sharedMat&&(t.sharedMat.opacity=Math.max(0,t.life/t.max)),t.life<=0?(this.scene.remove(t.m),t.sharedMat&&t.sharedMat.dispose(),!1):!0)))}injure(e){this.s.hp=Math.max(0,this.s.hp-e),this.impact=.38,this.shake=.14,this.sound("hurt")}nearStation(e){return this.build.list.some(t=>t.type===e&&dn(t,this.p)<4.4)?!0:(e==="forge"||e==="bench")&&dn(this.p,this.place("village"))<10}survival(e){let t=this.s,n=oi[t.profile];t.time+=e,t.hour=(t.hour+e/45)%24,t.time>=t.nextWeather&&(t.weather=t.weather==="clear"?Math.random()<.54?"fog":"rain":"clear",t.nextWeather=t.time+80+Math.random()*65),this.temp=Math.round(13+9*Math.sin((t.hour-8)*Math.PI/12)-(t.weather==="rain"?7:0)-Math.max(0,this.p.y)*.25+(this.nearStation("fire")?13:0)+(t.hand?.id==="torch"?6:0)+(t.body?4:0)),t.bless=Math.max(0,t.bless-e),t.food=Math.max(0,t.food-n*e*(this.temp<5?.16:.092)),t.water=Math.max(0,t.water-n*e*.132),this.impact>0?this.impact-=e:t.hp>0&&t.food>15&&t.water>15&&this.temp>=4&&(t.hp=Math.min(100,t.hp+e*(t.bless>0?1.6:.31)));for(let[i,s]of Object.entries(t.depleted))if(t.time>=s){let a=this.world.nodes[i];dn(a,this.p)>1.3&&!this.build.covers(a)&&(a.mesh.visible=!0,delete t.depleted[i])}for(let i of Ls)!t.found.includes(i.id)&&dn(this.p,i)<11&&(t.found.push(i.id),this.xp(7,25),this.note("Entdeckt \xB7 "+i.name),this.sound("event"));t.pin&&dn(t.pin,this.p)<3&&(t.pin=null,this.note("Wegpunkt erreicht"))}interactions(){let{p:e,build:t}=this,n=1/0;this.focus=null;let i=(a,o)=>{o<n&&(n=o,this.focus=a)};for(let a of this.actors)Kt[a.e.type]&&dn(e,a.e)<3.6&&i({npc:a.e.type,label:Kt[a.e.type].name+" \xB7 Sprechen"},dn(e,a.e)*.5);let s=t.near(e,this.forward);if(s){let a={chest:"Truhe \xF6ffnen",bed:"Rasten bis zum Morgen",fire:"Kochen",forge:"Schmieden",bench:"Herstellen",door:"T\xFCr bewegen"};i({b:s,label:a[s.type]||nn[s.type].name,onlyRemove:!a[s.type]},a[s.type]?dn(e,s)*.54:4)}this.world.nodes.forEach((a,o)=>{if(!a.mesh.visible)return;let l=dn(a,e);if(l>3.1)return;let c=((a.x-e.x)*this.forward.x+(a.z-e.z)*this.forward.z)/(l||1);i({n:a,j:o,label:qe[a.type].name+" sammeln \xB7 Q "+a.quality},l-c*1.45)}),ni(e.x,e.z)<1.5&&i({n:{type:"water",quality:74},label:"Quellwasser sch\xF6pfen"},2.8)}gather(e,t){let n=this.s,i=e.type,s=n.hand?.id;if(["iron","copper"].includes(i)&&s!=="pick")return this.note("R\xFCste eine Spitzhacke aus \xB7 Tab");let a=i==="wood"?1:["stone","iron","copper"].includes(i)?2:4,o=a===1&&s==="axe"||a===2&&s==="pick",l=(i==="wood"?5:i==="stone"?4:i==="herb"?1:3)*(o?2:1)+Math.floor((Ln(n.xp[a])-1)/3);if(un(n.bag,i,l,Math.round(e.quality)),o&&this.wear(),i!=="water"){n.depleted[t]=n.time+85,e.mesh.visible=!1;let c=i==="wood"?12093010:i==="copper"?14716226:i==="iron"?11716828:i==="stone"?11907234:9356392;this.spawnBurst(e.mesh.position,c,8)}else this.spawnBurst(this.p,8050404,8);this.xp(a,i==="water"?2:12),this.sound("gather"),this.note("+"+l+" "+qe[i].name+" \xB7 Qualit\xE4t "+e.quality)}interact(){this.interactions();let e=this.focus;if(!e)return this.note("N\xE4her an einen Fundort oder eine Person gehen");if(e.n&&this.gather(e.n,e.j),e.npc&&(this.ui.npc=e.npc,this.ui.show("talk")),e.b){let t=e.b;if(t.type==="door"){if(t.open&&Math.abs(t.rot%2?this.p.x-t.x:this.p.z-t.z)<.39&&dn(t,this.p)<1.2)return this.note("Zum Schlie\xDFen einen Schritt zur\xFCcktreten");this.build.toggle(t)}t.type==="chest"&&(this.ui.chest=t,this.ui.show("chest")),["bench","fire","forge"].includes(t.type)&&this.ui.show("craft"),t.type==="bed"&&(this.s.bed={x:t.x,z:t.z},this.s.hour=7,this.s.hp=this.s.stamina=100,this.note("Ausgeruht \xB7 R\xFCckkehrpunkt gesetzt"))}this.interactions()}cancel(){this.buildType=null,this.build.cancel()}preview(){let e=this.buildType;e&&(this.plan=this.build.preview(e,this.p,this.forward,Vs(this.s.bag,nn[e].cost)?"":"Material fehlt"))}placePart(){if(this.preview(),!this.plan.valid)return this.note(this.plan.reason||"Hier ist kein Platz");let e=this.build.place();e&&(e.materials=Object.fromEntries(Object.keys(nn[e.type].cost).map(t=>[t,this.s.bag.find(n=>n.id===t).q])),this.world.nodes.forEach(t=>{t.mesh.visible&&this.build.covers(t)&&(t.mesh.visible=!1)}),Fi(this.s.bag,nn[this.buildType].cost),this.xp(6,15),this.sound("gather"),this.note(nn[this.buildType].name+" errichtet"),this.spawnBurst(Fn(e.x,e.y+.5,e.z),14201976,10))}dismantle(){let e=this.build.near(this.p,this.forward,this.buildType);if(!e)return this.note("Kein Bauteil in Reichweite");if(e.storage?.length)return this.note("Truhe zuerst leeren");if(this.build.remove(e)===!1||this.build.list.includes(e))return this.note(this.build.reason||"Zuerst verbundene Teile entfernen");e.type==="bed"&&this.s.bed&&dn(e,this.s.bed)<.1&&(this.s.bed=null),this.world.nodes.forEach((n,i)=>{!n.mesh.visible&&!this.s.depleted[i]&&!this.build.covers(n)&&(n.mesh.visible=!0)});let t=Math.min(.95,.6+.05*(Ln(this.s.xp[6])-1));for(let[n,i]of Object.entries(nn[e.type].cost)){let s=e.materials?.[n];un(this.s.bag,n,Math.max(1,Math.floor(i*t)),Number.isFinite(s)?Math.max(1,Math.min(100,s)):50)}this.note(nn[e.type].name+" abgebaut"),this.sound("gather")}respawn(){let e=this.s,t=e.bed||{x:0,z:0};if(this.p.set(t.x,this.ground(t.x,t.z),t.z),this.collides(this.p.x,this.p.z,this.p.y))e:for(let n=1;n<40;n++)for(let i=0;i<20;i++){let s=t.x+n*Math.sin(i*Math.PI/10),a=t.z+n*Math.cos(i*Math.PI/10),o=this.ground(s,a);if(!this.collides(s,a,o)){this.p.set(s,o,a);break e}}e.hp=e.stamina=100,e.food=e.water=65,this.jump=this.roll=this.attack=0,this.cancel(),this.camera()}update(e){this.aim=this.right&&this.s.hand?.id==="bow",this.block=this.right&&!this.aim&&!this.roll&&!this.attack&&this.s.stamina>3,this.survival(e),this.forward.set(Math.sin(this.s.yaw),0,-Math.cos(this.s.yaw)),this.move(e),this.camera(),this.combat(e),s0(this,e),this.world.update(e,this.p,this.s.hour,this.s.weather,this.s.time),this.build.update(e,this.p,this.cam),this.preview(),(this.lastPrompt-=e)<=0&&(this.interactions(),this.lastPrompt=.12),(this.lastSave+=e)>25&&(this.ui.save(!1),this.lastSave=0)}render(){this.postfx.update(this.world.skyState,this.impact),this.postfx.render()}};var wc=class{constructor(){this.volume=.48}start(){if(!this.ctx){let e=this.ctx=new AudioContext;this.bus=e.createGain(),this.bus.connect(e.destination),this.bus.gain.value=this.volume;let t=e.createBuffer(1,e.sampleRate*5,e.sampleRate),n=t.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.buf=t;let i=e.createBufferSource();i.buffer=t,i.loop=!0,this.filter=e.createBiquadFilter(),this.filter.frequency.value=350,this.filter.Q.value=.3,this.wind=e.createGain(),this.wind.gain.value=.18,i.connect(this.filter).connect(this.wind).connect(this.bus),i.start(),this.next=0}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}set(e){this.volume=e,this.bus&&(this.bus.gain.value=e)}tone(e,t,n,i,s=0,a="sine"){if(!this.ctx||!this.volume)return;let o=this.ctx,l=o.currentTime+s,c=o.createGain(),f;if(a==="noise"){f=o.createBufferSource(),f.buffer=this.buf;let d=o.createBiquadFilter();d.frequency.value=e,f.connect(d).connect(c)}else f=o.createOscillator(),f.type=a,f.frequency.value=e,f.frequency.exponentialRampToValueAtTime(t,l+n),f.connect(c);c.connect(this.bus),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(i,l+Math.min(n*.2,.04)),c.gain.exponentialRampToValueAtTime(1e-4,l+n),f.start(l),f.stop(l+n+.01)}ambient(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=e.weather==="rain";if(this.filter.frequency.value=(n?5900:370)+90*Math.sin(t*.5),this.wind.gain.value=n?.14:.24+Math.sin(t*.7)*.07,t>this.next)if(this.next=t+4+Math.random()*9,!n&&e.hour>5&&e.hour<20)for(let i=0;i<3;i++)this.tone(1840+i*100,3100,.18,.025,i*.25);else this.tone(146,138,3,.04)}play(e){e==="click"&&this.tone(530,250,.13,.09),e==="event"&&[196,294,392].forEach((t,n)=>this.tone(t,t,1.8,.11,.24*n)),e==="gather"&&(this.tone(232,122,.24,.21),this.tone(850,850,.24,.28,0,"noise")),e==="step"&&this.tone(460,460,.19,.27,0,"noise"),e==="swing"&&this.tone(1100,1100,.29,.26,0,"noise"),e==="block"&&this.tone(966,810,.46,.21,0,"triangle"),(e==="hit"||e==="hurt")&&(this.tone(157,40,.35,.32,0,"triangle"),this.tone(2200,80,.22,.33,0,"noise"))}};var Bi="frontier-saga-0.2",H_="frontier-saga-0.1";function Ni(r=Bi){try{let e=localStorage.getItem(r)??(r===Bi?localStorage.getItem(H_):null);return e?JSON.parse(e):null}catch{return null}}function Tc(r,e=Bi){try{return localStorage.setItem(e,JSON.stringify(r)),!0}catch{return!1}}function o0(r){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(r)],{type:"application/json"})),e.download="Frontier-"+r.name.replace(/[^a-zA-Z0-9äöüÄÖÜß-]/g,"_")+".json",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3)}function xu(r){let e=l=>{if(!l)throw Error("Ung\xFCltiger Spielstand oder falsche Version.")},t=(l,c=0,f=1e9)=>Number.isFinite(l)&&l>=c&&l<=f,n=l=>t(l?.x,-135,135)&&t(l.z,-135,135),i=(l,c)=>typeof c=="string"&&Object.hasOwn(l,c),s=l=>l===void 0||typeof l=="boolean",a=(l,c)=>Array.isArray(l)&&l.length<=c;e(r?.version===1&&typeof r.name=="string"&&r.name.length<=24&&i(oi,r.profile)),e(n(r)&&t(r.time)&&t(r.hour,0,24)&&t(r.nextWeather)&&t(r.bless)&&t(r.coins)&&t(r.yaw,-1e9)&&t(r.pitch,-1,1.5)),e(["hp","food","water","stamina"].every(l=>t(r[l],0,100))&&["clear","rain","fog"].includes(r.weather)),e(r.look&&["m","f"].includes(r.look.body)&&["short","long","knot","bald","braids","wrap"].includes(r.look.style)&&(r.look.culture===void 0||["nordic","desert","frontier"].includes(r.look.culture))&&["skin","hair","cloth"].every(l=>/^#[0-9a-f]{6}$/i.test(r.look[l]))),e(a(r.slots,8)&&r.slots.length===8&&r.slots.every(l=>i(qe,l))),e(a(r.xp,8)&&r.xp.length===8&&r.xp.every(l=>t(l))&&a(r.found,16)&&r.found.every(l=>typeof l=="string")),e((!r.pin||n(r.pin))&&(!r.bed||n(r.bed))),e(r.quests&&typeof r.quests=="object"&&Object.entries(r.quests).every(([l,c])=>Object.hasOwn(Kt,l)&&[1,2].includes(c))),e(r.depleted&&typeof r.depleted=="object"&&Object.entries(r.depleted).every(([l,c])=>/^\d+$/.test(l)&&t(c)));let o=l=>{let c=new Set;return a(l,5e3)&&l.every(f=>{if(!i(qe,f.id)||!Number.isInteger(f.n)||!t(f.n,1)||!t(f.q,0,100)||!s(f.equipped))return!1;let d=qe[f.id];if(!d.dur)return!f.equipped&&f.max===void 0&&f.dur===void 0;if(f.equipped){if(c.has(d.slot)||!f.dur||l!==r.bag)return!1;c.add(d.slot)}return f.n===1&&t(f.max,1,1e3)&&t(f.dur,0,f.max)})};return e(o(r.bag)&&a(r.buildings,4e3)&&r.buildings.every(l=>n(l)&&t(l.y,-10,150)&&Number.isInteger(l.rot)&&t(l.rot,0,3)&&i(nn,l.type)&&s(l.open)&&(l.scale===void 0||t(l.scale,.1,2))&&(l.type!=="chest"||o(l.storage)))),e(a(r.events,3)&&r.events.length===3&&r.events.every(l=>s(l.active)&&t(l.next)&&t(l.wins)&&(!l.active||t(l.end)))),e(a(r.entities,64)&&r.entities.length>0&&r.entities.every(l=>n(l)&&t(l.hx,-150,150)&&t(l.hz,-150,150)&&t(l.hp)&&t(l.dead)&&Number.isInteger(l.event)&&t(l.event,-1,2)&&(i(Kt,l.type)&&!l.dead&&l.event===-1||i(Qn,l.type)))),r}var gu=[["path",{d:"M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4"}],["path",{d:"M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z"}],["path",{d:"M9 12v5"}],["path",{d:"M15 12v5"}],["path",{d:"M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1"}]];var vu=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var _u=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var yu=[["path",{d:"m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9"}],["path",{d:"M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z"}]];var Mu=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];var Su=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];var bu=[["path",{d:"M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3"}],["path",{d:"m18.5 6 1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5"}],["circle",{cx:"12.5",cy:"8.5",r:"2.5"}]];var wu=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var Tu=[["path",{d:"M17 3h4v4"}],["path",{d:"M18.575 11.082a13 13 0 0 1 1.048 9.027 1.17 1.17 0 0 1-1.914.597L14 17"}],["path",{d:"M7 10 3.29 6.29a1.17 1.17 0 0 1 .6-1.91 13 13 0 0 1 9.03 1.05"}],["path",{d:"M7 14a1.7 1.7 0 0 0-1.207.5l-2.646 2.646A.5.5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5.5 0 0 0 .854.354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0-1-1z"}],["path",{d:"M9.707 14.293 21 3"}]];var Au=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Cu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 9v6"}],["path",{d:"M16 15v6"}],["path",{d:"M16 3v6"}],["path",{d:"M3 15h18"}],["path",{d:"M3 9h18"}],["path",{d:"M8 15v6"}],["path",{d:"M8 3v6"}]];var Eu=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];var Ac=[["path",{d:"M5 21v-6"}],["path",{d:"M12 21V3"}],["path",{d:"M19 21V9"}]];var Ru=[["path",{d:"M20 6 9 17l-5-5"}]];var Pu=[["path",{d:"M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3"}],["path",{d:"M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3"}],["path",{d:"M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12"}],["path",{d:"M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7"}]];var Iu=[["path",{d:"m15 18-6-6 6-6"}]];var Du=[["path",{d:"m9 18 6-6-6-6"}]];var Lu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];var Uu=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];var Fu=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var Bu=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]];var Nu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];var Cc=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];var ku=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];var Ou=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var zu=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"}]];var Vu=[["path",{d:"M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23"}],["path",{d:"m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"}]];var Hu=[["path",{d:"M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M6 8h4"}],["path",{d:"M6 18h4"}],["path",{d:"m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M14 8h4"}],["path",{d:"M14 18h4"}],["path",{d:"m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}]];var Gu=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var Wu=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];var qu=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var Xu=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var Yu=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];var Ec=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var Zu=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];var Ju=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var Rc=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var Ku=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var Pc=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var $u=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];var ju=[["path",{d:"M3 5h1"}],["path",{d:"M3 12h1"}],["path",{d:"M3 19h1"}],["path",{d:"M8 5h1"}],["path",{d:"M8 12h1"}],["path",{d:"M8 19h1"}],["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}]];var Qu=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var ed=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var td=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var nd=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var rd=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];var id=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var sd=[["path",{d:"M13 5h6v6"}],["path",{d:"M19 5 5 19"}]];var ad=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var od=[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999"}],["path",{d:"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024"}],["path",{d:"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069"}],["path",{d:"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z"}]];var ld=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var cd=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var fd=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M12 9v11"}],["path",{d:"M2 9h13a2 2 0 0 1 2 2v9"}]];var ud=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var dd=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];var hd=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var pd=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];var md=[["path",{d:"m12.5 17-.5-1-.5 1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];var xd=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var gd=[["path",{d:"m11 19-6-6"}],["path",{d:"m5 21-2-2"}],["path",{d:"m8 16-4 4"}],["path",{d:"M9.5 17.5 20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0-1.414.586L6.5 14.5"}]];var vd=[["path",{d:"m13 19 6-6"}],["path",{d:"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5"}],["path",{d:"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586"}],["path",{d:"m16 16 4 4"}],["path",{d:"m19 21 2-2"}],["path",{d:"m5 14 4 4"}],["path",{d:"m5 21-2-2"}],["path",{d:"M7.5 16.5 4 20"}]];var _d=[["path",{d:"M3.5 21 14 3"}],["path",{d:"M20.5 21 10 3"}],["path",{d:"M15.5 21 12 15l-3.5 6"}],["path",{d:"M2 21h20"}]];var yd=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0"}]];var Md=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"}],["path",{d:"M12 22v-3"}]];var Sd=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var bd=[["path",{d:"M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"}]];var wd=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var Td=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{cx:"12",cy:"7",r:"4"}]];var Ad=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var Cd=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];var Ic=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var Ed=[["path",{d:"M2 22 16 8"}],["path",{d:"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4"}],["path",{d:"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}],["path",{d:"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}],["path",{d:"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}]];var Rd=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Pd=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];var G_={Logs:ju,Mountain:rd,Wheat:Ed,Leaf:$u,Anvil:gu,Gem:Yu,Proportions:fd,Beef:bu,Cherry:Pu,Droplet:zu,Drumstick:Vu,Diamond:Cc,Axe:yu,Pickaxe:od,MoveUpRight:sd,BowArrow:Tu,ArrowUpRight:_u,Sword:gd,Shield:pd,Flame:Wu,Compass:Nu,Swords:vd,Settings:hd,BookOpen:wu,Volume2:Ad,VolumeX:Cd,Maximize:ed,Minimize:td,FolderOpen:qu,ScrollText:dd,Save:ud,Play:ld,ArrowLeft:vu,X:Rd,Map:Qu,Backpack:Mu,Hammer:Zu,House:Rc,User:Td,ChartNoAxesColumn:Ac,Footprints:Xu,Heart:Ju,Zap:Pd,Thermometer:yd,Clock:Lu,CloudRain:Fu,Sun:xd,Moon:nd,CloudFog:Uu,Coins:Bu,Plus:cd,ChevronRight:Du,ChevronLeft:Iu,Download:Ou,Upload:wd,Skull:md,Castle:Eu,Trees:Sd,Tent:_d,Landmark:Ku,Waves:Ic,Flag:Gu,Bed:Su,Box:Au,DoorOpen:ku,BrickWall:Cu,Fence:Hu,Grid2x2:Ec,Triangle:bd,Layers:Pc,TreePine:Md,Check:Ru,Navigation:ad,MousePointer2:id},Wn=r=>document.getElementById(r);function Lt(r,e=20){return'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(G_[r]||Cc).map(([t,n])=>"<"+t+" "+Object.entries(n).map(([i,s])=>i+'="'+s+'"').join(" ")+"/>").join("")+"</svg>"}var Ys=r=>String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Qe=(r,e,t="",n="",i=!1)=>'<button data-act="'+r+'" class="'+n+'" '+(i?"disabled":"")+">"+(t?Lt(t):"")+e+"</button>",Zs=(r,e,t)=>'<button class="round" title="'+e+'" aria-label="'+e+'" data-act="'+r+'">'+Lt(t)+"</button>",W_='<svg class="mark" viewBox="0 0 300 48" fill="none" stroke="currentColor"><path d="M0 29H112L135 8 150 24 165 8 188 29H300M90 33H116L137 14M210 33H184L163 14M112 29H126L150 2 174 29H188M131 23L150 44 169 23"/><path fill="currentColor" d="M150 11L157 24 150 37 143 24Z M93 29l4 -3 4 3 -4 3Z M199 29l4 -3 4 3 -4 3Z"/></svg>';function c0(r,e){return'<section id="title"><header>'+W_+"<h1>Frontier</h1><h2>Exiles &amp; Saga</h2><i>The old world has fallen. Your story begins.</i></header><nav>"+(r?Qe("load","Fortsetzen","Play","prime"):"")+Qe("new","Neues Spiel","Swords",r?"":"prime")+Qe("saves","Spiel laden","FolderOpen")+Qe("settings","Einstellungen","Settings")+Qe("help","Steuerung","BookOpen")+"</nav></section><footer><span>Visual Edition 0.2 \xB7 Einzelspieler-Demo (Koop noch nicht aktiv)</span><div>"+Zs("sound",e?"Ton ausschalten":"Ton einschalten",e?"Volume2":"VolumeX")+Zs("full","Vollbild",document.fullscreenElement?"Minimize":"Maximize")+"</div></footer>"}var q_=[["W A S D","Bewegen"],["Maus","Umsehen"],["Umschalt","Sprinten"],["Leertaste","Springen"],["Strg","Ausweichen"],["E","Sammeln / Interagieren"],["Linksklick","Angreifen / Platzieren"],["Links halten, l\xF6sen","Schwerer Angriff"],["Rechts halten","Blocken / Bogen zielen"],["1 \u2013 8","Schnellzugriff"],["I","Inventar"],["C","Charakter"],["K","Fertigkeiten"],["Tab","Handwerk"],["B","Bauen"],["R / X","Drehen / Abbauen"],["M","Karte und Ereignisse"],["Esc","Zur\xFCck / Pause"]],ja={bag:["Inventar","Backpack","I"],character:["Charakter","User","C"],skills:["Fertigkeiten","ChartNoAxesColumn","K"],craft:["Handwerk","Hammer","Tab"],build:["Bauen","House","B"],map:["Karte","Map","M"]};function f0(r){return'<div class="controls">'+q_.map(([e,t])=>"<div><kbd>"+e+"</kbd>"+t+"</div>").join("")+"</div><p>Holz, Stein und Fasern findest du direkt am Weg. Sammle mit E, fertige ein Beil mit Tab und setze auf der Karte ein Ziel. Mit dem Mausrad \xE4nderst du die Kameradistanz.</p>"+Qe("back",r?"Welt betreten":"Zur\xFCck",r?"Compass":"ArrowLeft","prime")}var X_=(r,e)=>Object.entries(e).map(([t,n])=>'<span class="'+(Or(r.bag,t)<n?"bad":"")+'">'+qe[t].name+" "+Or(r.bag,t)+"/"+n+"</span>").join(" \xB7 "),Y_={foundation:"Layers",wall:"BrickWall",frame:"Fence",door:"DoorOpen",window:"Grid2x2",roof:"Triangle",stairs:"ChartNoAxesColumn",fire:"Flame",bench:"Hammer",forge:"Anvil",chest:"Box",bed:"Bed"},Z_=["Mehr Schaden","Mehr Holz","Mehr Stein und Erz","Mehr Jagdbeute","Mehr Pflanzenertrag","H\xF6here Qualit\xE4t","Mehr Material beim Abbau","Geringere Sprintkosten"],Xt=(r,e)=>'<div class="stat"><span>'+r+"</span><strong>"+e+"</strong></div>",Uc=(r,e="")=>'<div class="meter '+e+'"><b style="width:'+Math.min(100,r)+'%"></b></div>',u0=r=>'<div class="cash">'+Lt("Coins")+r.coins+" Silber</div>",Dd=()=>({wood:1,stone:1});function d0(r){let e=r.g.s,t=e.bag[r.selection],n=qe[t?.id],i="<p>W\xE4hle einen Gegenstand.</p>";if(t){let s=n.slot?t.equipped?"Ablegen":"Ausr\xFCsten":n.food||n.heal||n.drink?"Verwenden":"";i='<div class="emblem">'+Lt(n.icon,46)+"</div><h3>"+n.name+"</h3><p>"+n.desc+"</p>"+Xt("Qualit\xE4t",t.q+" / 100")+Xt("Verkaufswert",Fc(t)+" Silber")+(n.damage?Xt("Schaden",Ya(t))+Xt("Reichweite",n.reach+" m"):"")+(n.slot==="body"?Xt("Schutz",Za(t)+" %"):"")+(n.dur?Xt("Haltbarkeit",t.dur+" / "+t.max):"")+(s?Qe("use",s,"Check","prime",t.dur===0):"")+(n.dur&&t.dur<t.max?Qe("repair","Reparieren \xB7 1 Holz, 1 Stein","Hammer","",!Vs(e.bag,Dd(t))):"")+(n.dur&&t.q<100?Qe("upgrade","Veredeln \xB7 1 Herzsplitter","Gem","",!Or(e.bag,"relic")):"")+(s?'<label>Schnellzugriff<select id="slot"><option value="">Platz w\xE4hlen</option>'+e.slots.map((a,o)=>'<option value="'+o+'" '+(t.id===a?"selected":"")+">"+(o+1)+" \xB7 "+qe[a].name+"</option>").join("")+"</select></label>":"")}return'<div class="split"><div>'+u0(e)+'<div class="grid">'+e.bag.map((s,a)=>'<button data-act="select:'+a+'" class="'+(t===s?"active ":"")+(s.equipped?"equipped":"")+'">'+Lt(qe[s.id].icon,28)+"<span>"+qe[s.id].name+"</span><small>"+s.n+" \xD7 &nbsp; Q "+s.q+"</small></button>").join("")+"</div></div><aside>"+i+"</aside></div>"}var J_={nordic:"Nordland",desert:"Sonnenlande",frontier:"Grenzland"};function h0(r){return'<div class="split"><div><h3>'+Ys(r.name)+"</h3><p>"+(J_[r.look?.culture]||"Grenzland")+" \xB7 "+r.profile+"</p>"+Xt("Gesundheit",Math.ceil(r.hp))+Xt("Ausdauer",Math.ceil(r.stamina))+Xt("S\xE4ttigung",Math.ceil(r.food))+Xt("Wasser",Math.ceil(r.water))+Xt("Orte entdeckt",r.found.length+" / "+Ls.length)+Xt("Ereignisse gemeistert",r.events.reduce((e,t)=>e+t.wins,0))+"</div><aside><h3>Ausr\xFCstung</h3>"+Xt("Hand",qe[r.hand?.id]?.name||"F\xE4uste")+Xt("K\xF6rper",r.body?"Lederr\xFCstung":"Gewandung")+Xt("Schaden",Ya(r.hand))+Xt("Schutz",Za(r.body)+" %")+Qe("bag","Inventar","Backpack")+"</aside></div><h3>Auftr\xE4ge</h3>"+Object.entries(r.quests).map(([e,t])=>Xt(Kt[e].name,t===2?"Erledigt":Kt[e].amount+" \xD7 "+qe[Kt[e].want].name)).join("")+(Object.keys(r.quests).length?"":"<p>Sprich mit den Menschen in Grenzwacht.</p>")}var p0=r=>'<p>Du lernst durch \xDCbung. Alle 50 Erfahrungspunkte steigst du eine Stufe auf.</p><div class="skillgrid">'+xc.map((e,t)=>"<div>"+Xt(e,"Stufe "+Ln(r.xp[t]))+Uc(r.xp[t]%50*2)+"<small>"+r.xp[t]%50+" / 50 EP \xB7 "+Z_[t]+"</small></div>").join("")+"</div>";function Ld(r,e){let t=r.s;return"<p>"+(e?"Fundament setzen, dann W\xE4nde, Rahmen, T\xFCr und Dach einrasten. R dreht oder wechselt die Kante. Linksklick baut, Esc beendet. X baut den gew\xE4hlten Typ ab. Ein Teil des Materials geht verloren.":"Die Qualit\xE4t der Zutaten und dein Handwerk bestimmen das Ergebnis. In Grenzwacht stehen Werkbank und Schmiede bereit.")+'</p><div class="cards">'+(e?Object.keys(nn):Kp).map(n=>{let i=e?nn[n]:qe[n],s=i.cost,a=Vs(t.bag,s),o=!i.station||r.nearStation(i.station);return"<article>"+Lt(e?Y_[n]:i.icon,28)+"<div><strong>"+(i.count?i.count+" \xD7 ":"")+i.name+"</strong><small>"+X_(t,s)+"</small>"+(e?"":"<small>"+i.desc+"</small>")+"</div>"+Qe((e?"part:":"make:")+n,e?a?"Bauen":"Vorschau":o?"Herstellen"+(a?" \xB7 Q "+hu(t,s):""):nn[i.station].name+" fehlt","","",!e&&(!a||!o))+"</article>"}).join("")+"</div>"+(e?"":Qe("build","Baupl\xE4ne und Stationen","House"))}var Fc=r=>Math.max(1,Math.floor(qe[r.id].price*(.35+.005*r.q)*(r.max?r.dur/r.max:1)));function m0(r){let e=r.g.s,t=r.npc,n=Kt[t],i=e.quests[t];return'<p class="quote">\u201E'+n.line+"\u201C</p><article>"+Lt("ScrollText")+"<div><strong>"+n.amount+" \xD7 "+qe[n.want].name+" \xB7 25 Silber</strong><small>Im Gep\xE4ck "+Or(e.bag,n.want)+"</small></div>"+Qe("quest",i===2?"Erledigt":i?"Abgeben":"Annehmen","","",i===2||i===1&&Or(e.bag,n.want)<n.amount)+"</article>"+u0(e)+(n.goods?'<div class="trade"><div><h3>Kaufen \xB7 Q 65</h3>'+n.goods.map(s=>Qe("buy:"+s,qe[s].name+"<b>"+qe[s].price+"</b>",qe[s].icon,"",e.coins<qe[s].price)).join("")+"</div><div><h3>Verkaufen</h3>"+e.bag.map((s,a)=>Qe("sell:"+a,s.n+" \xD7 "+qe[s.id].name+"<b>"+Fc(s)+"</b>",qe[s.id].icon,"",s.equipped)).join("")+"</div></div>":"")}function x0(r){return'<p>Ein Klick verschiebt den ganzen Stapel.</p><div class="trade">'+[r.g.s.bag,r.chest.storage].map((e,t)=>"<div><h3>"+(t?"Truhe":"Gep\xE4ck")+"</h3>"+e.map((n,i)=>Qe((t?"out:":"in:")+i,n.n+" \xD7 "+qe[n.id].name+"<b>Q "+n.q+"</b>",qe[n.id].icon,"",n.equipped)).join("")+"</div>").join("")+"</div>"}var K_={village:"Castle",start:"Compass",forest:"Trees",camp:"Tent",ruins:"Landmark",lake:"Waves",meadow:"Wheat",cave:"Mountain"},l0=r=>50+r/2.7+"%",Dc=r=>"left:"+l0(r.x)+";top:"+l0(r.z),Id=r=>Math.floor(r/60)+":"+String(Math.floor(r%60)).padStart(2,"0");function g0(r){let e=r.s;return'<div class="maprow"><div id="map"><canvas id="ground" width="420" height="420"></canvas>'+Ls.map(t=>'<button data-act="pin:'+t.id+'" style="'+Dc(t)+'" class="'+(e.found.includes(t.id)?"seen":"")+'">'+Lt(K_[t.id])+"<span>"+t.name+"</span></button>").join("")+'<b style="'+Dc(r.p)+";transform:translate(-50%,-50%) rotate("+(e.yaw-.785)+'rad)">'+Lt("Navigation",21)+"</b>"+(e.pin?'<i style="'+Dc(e.pin)+'">'+Lt("Flag")+"</i>":"")+(e.bed?'<i style="'+Dc(e.bed)+'">'+Lt("Bed")+"</i>":"")+"</div><aside><h3>Grenzland</h3><p>Norden liegt oben. Klicke auf die Karte, um ein Ziel f\xFCr den Kompass zu setzen.</p>"+(e.pin?Qe("unpin","Wegpunkt l\xF6schen","X"):"")+"<h3>Weltereignisse</h3>"+e.events.map((t,n)=>'<div class="incident"><strong>'+pr[n].name+"</strong><small>"+r.place(pr[n].place).name+" \xB7 "+(t.active?Id(t.end-e.time):"in "+Id(t.next-e.time))+"</small>"+(t.active?"<p>"+pr[n].goal+" \xB7 "+pr[n].reward+"</p>":"")+"</div>").join("")+"</aside></div>"}var Lc;function v0(r){let e=Wn("ground").getContext("2d");if(!Lc){Lc=e.createImageData(420,420);for(let n=0;n<420**2;n++){let i=(n%420-210)*270/420,s=(Math.floor(n/420)-210)*270/420,a=gt(i,s),o=ni(i,s),l=Math.hypot(i+55,s+25)<35+3*Math.sin(s*.34)+3*Math.sin(i*.45)+4*Math.cos(i*.07+s*.08),c=(gt(i-1,s-1)-a)*41+Math.random()*16+Math.floor(a*1.6)%2*6,f=o<0?[38,76,86]:Ds(i,s)<1.1?[184,155,102]:l?[48,66,44]:[96+a*3,92+a*3,60+a*2];Lc.data.set([...f.map(d=>d+c),255],n*4)}}e.putImageData(Lc,0,0);let t=420/270;e.save(),e.translate(210,210),e.scale(t,t);for(let n of r.world.nodes)n.type==="wood"&&n.mesh.visible&&(e.fillStyle="#18261677",e.beginPath(),e.moveTo(n.x,n.z-2.6),e.lineTo(n.x-1.6,n.z+1.3),e.lineTo(n.x+1.6,n.z+1.3),e.fill());e.fillStyle="#442a1d";for(let n of r.build.list)["foundation","fire","forge","bench"].includes(n.type)&&e.fillRect(n.x-2,n.z-2,4,4);e.restore()}function _0(r,e=""){let{s:t,p:n,focus:i,target:s}=r,a=[];function o(v,M,_=""){let T=Math.atan2(Math.sin(v-t.yaw),Math.cos(v-t.yaw));Math.abs(T)<1.48&&a.push('<b class="'+_+'" style="left:'+(50+T*33)+'%">'+M+"</b>")}["N","NO","O","SO","S","SW","W","NW"].forEach((v,M)=>o(M*Math.PI/4,v));let l=t.pin||r.place("village"),c=Math.atan2(l.x-n.x,n.z-l.z),f=Math.atan2(Math.sin(c-t.yaw),Math.cos(c-t.yaw)),d=f<-1.32,h=f>1.32;o(t.yaw+Math.max(-1.32,Math.min(1.32,f)),(d?"\u2039 ":"")+Lt(t.pin?"Flag":"Castle",17)+" "+Math.round(dn(n,l))+" m"+(h?" \u203A":""),"poi");let u=[["Drumstick",Math.ceil(t.food)+"%",t.food<18],["Droplet",Math.ceil(t.water)+"%",t.water<18],["Thermometer",r.temp+"\xB0",r.temp<4]],p='<div id="vitals"><strong>'+Ys(t.name)+"</strong><div>"+Lt("Heart",16)+Uc(t.hp,"red")+Math.ceil(t.hp)+"</div><div>"+Lt("Zap",16)+Uc(t.stamina,"green")+Math.ceil(t.stamina)+"</div><div>"+u.map(([v,M,_])=>'<span class="'+(_?"bad":"")+'">'+Lt(v,16)+M+"</span>").join("")+"</div></div>",g=(t.food<16||t.water<18||r.temp<4?"<div>Erholung eingeschr\xE4nkt<small>"+(t.food<16?"Iss etwas. ":"")+(t.water<18?"Trinke Wasser. ":"")+(r.temp<4?"Suche W\xE4rme.":"")+"</small></div>":"")+t.events.map((v,M)=>v.active?"<div>"+Lt("Diamond",14)+" "+pr[M].name+" \xB7 "+Id(v.end-t.time)+"<small>"+r.place(pr[M].place).name+" \xB7 "+pr[M].goal+"</small></div>":"").join(""),x=r.buildType?"<strong>"+nn[r.buildType].name+"</strong> \xB7 "+(r.plan?.valid?"Linksklick zum Bauen":'<span class="bad">'+Ys(r.plan?.reason||"Platz suchen")+"</span>")+"<small>R Drehen &nbsp; X Abbauen &nbsp; Esc Beenden</small>":i?(i.onlyRemove?"":"<kbd>E</kbd> ")+i.label+(i.b?" \xB7 X Abbauen":""):"",m=t.slots.map((v,M)=>'<div class="'+(t.hand?.id===v?"selected ":"")+(Or(t.bag,v)?"":"empty")+'"><small>'+(M+1)+"</small>"+Lt(qe[v].icon,24)+"<b>"+(qe[v].dur?"":Or(t.bag,v))+"</b></div>").join("");return p+'<div id="compass">'+a.join("")+'</div><div id="events">'+Lt(t.weather==="rain"?"CloudRain":t.weather==="fog"?"CloudFog":t.hour<6||t.hour>19?"Moon":"Sun",17)+" "+bc(t.hour)+" &nbsp; \xB7 &nbsp; M Karte"+(e?" &nbsp; \xB7 &nbsp; "+e:"")+g+"</div>"+(s&&!s.e.dead?'<div id="target">'+Qn[s.e.type].name+" \xB7 "+s.e.hp+Uc(s.e.hp/Qn[s.e.type].hp*100,"red")+"</div>":"")+'<div id="aim" class="'+(r.held>.4?"charged":"")+'"></div><div id="prompt">'+x+'</div><div id="hot">'+m+'</div><div id="hints">I Inventar &nbsp; Tab Handwerk &nbsp; B Bauen</div>'+(r.impact>0?'<div class="impact"></div>':"")}var zi=Wn("screen"),so=Wn("view"),Nc=Wn("file"),tr=new wc,M0={profile:"Ausgewogen",volume:.45,sensitivity:1,detail:"Hoch",showFps:!1},Vt={...M0,...Ni(Bi+"-settings")};tr.set(Vt.volume);var zr={body:"m",culture:"nordic",hair:"#39241d",style:"knot",skin:"#c48f68",cloth:"#394f52"},$_={nordM:{name:"Torvald",body:"m",culture:"nordic",style:"braids",hair:"#8b5a36",skin:"#e8c1a0",cloth:"#394f52"},nordF:{name:"Runa",body:"f",culture:"nordic",style:"braids",hair:"#c9a66b",skin:"#f0cbb0",cloth:"#455940"},desM:{name:"Tariq",body:"m",culture:"desert",style:"wrap",hair:"#201b18",skin:"#a66e49",cloth:"#7d5f3c"},desF:{name:"Soraia",body:"f",culture:"desert",style:"long",hair:"#201b18",skin:"#bd875f",cloth:"#713832"}},j_={hair:["#1f1a18","#39241d","#8b4930","#c3a16a","#bbb7a9","#5a3a22"],skin:["#f3c7a2","#db9d75","#bd875f","#a66e49","#87543a","#543324"],cloth:["#394f52","#71423b","#455940","#7d5f3c","#333b4d","#49423a"]},eo=(r,e,t,n)=>"<label>"+e+'<select id="'+r+'">'+t.map(([i,s])=>'<option value="'+i+'" '+(n===i?"selected":"")+">"+s+"</option>").join("")+"</select></label>",S0=()=>eo("profile","\xDCberleben",Object.keys(oi).map(r=>[r,r]),sn?Te.s.profile:Vt.profile),no=!1,ro=!1,to="Runa",yn,Te,ct="title",sn=!1,ao=!1,er,Qa=.25,io=.25,Od=!1,Fd=0,Bd=0,Nd=0,kc=!0,Oi=!1,Ud=0,Bc=0,y0="",Dt={audio:tr,show:$t,note:mr,save:Js,selection:0,float(r,e){let t=r.clone();if(t.y+=1.9,t.project(Te.cam),t.z>1)return;let n=document.createElement("span");n.textContent=e,n.style.left=50+50*t.x+"%",n.style.top=50-50*t.y+"%",Wn("floats").append(n),setTimeout(()=>n.remove(),850)}};function mr(r,e=3){let t=document.createElement("div");t.textContent=r,Wn("notes").append(t),Wn("notes").children.length>4&&Wn("notes").firstChild.remove(),setTimeout(()=>t.remove(),e*1e3)}function Js(r=!0){if(!sn)return;let e=Tc(Te.snapshot());(r||!e)&&mr(e?"Spiel lokal gespeichert":"Speicher nicht verf\xFCgbar \xB7 bitte exportieren")}function zc(){yn||(yn=new oc({canvas:so,alpha:!0,antialias:!0,powerPreference:"high-performance"}),yn.toneMapping=vs,yn.toneMappingExposure=1.08,yn.outputColorSpace=Ct);let r=Vt.detail==="Niedrig",e=Vt.detail==="Mittel";yn.shadowMap.enabled=!r,yn.shadowMap.type=r||e?Ia:al;let t=r?.75:Math.min(devicePixelRatio,e?1:1.25);yn.setPixelRatio(t),yn.setSize(innerWidth,innerHeight,!1),Te&&(Te.setDetail(Vt.detail),Te.resize()),kc=!0}function Oc(){if(!er){let r=new Ar,e=new Bt(31,1,.05,30);r.environment=uc(yn),r.environmentIntensity=.95,r.add(new bi(14280438,3878178,.95));let t=new Er(16768178,3.1);t.position.set(2.8,4.2,3.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-4e-4;let n=new Er(8171762,2.4);n.position.set(-3.2,3.2,-3.5);let i=new mn(16749124,2.2,7);i.position.set(1.6,.7,1.8),r.add(t,n,i);let s=new Tn,a=ti(),o=new Xe({map:a.ruinStone.map,normalMap:a.ruinStone.normalMap,normalScale:new xe(.8,.8),roughnessMap:a.ruinStone.roughnessMap,roughness:.88,metalness:.06,color:4540743}),l=new et(new cn(.46,.52,.1,28),o);l.position.y=-.05,l.receiveShadow=!0;let c=new et(new cn(.58,.64,.08,28),o);c.position.y=-.13,c.receiveShadow=!0;let f=new et(new Cr(.41,.008,8,48).rotateX(Math.PI/2),new Xe({color:7137500,emissive:2149560,emissiveIntensity:1.1,roughness:.25}));f.position.y=.004,s.add(l,c,f),r.add(s),er={scene:r,camera:e,pedestal:s}}er.model&&(er.scene.remove(er.model),$a(er.model)),er.model=ks("player",zr),er.scene.add(er.model)}function Q_(){let r=(e,t)=>'<div class="swatch"><span>'+t+"</span>"+j_[e].map((n,i)=>'<button data-act="color:'+e+":"+n+'" aria-label="'+t+" "+(i+1)+'" style="background:'+n+'" class="'+(zr[e]===n?"picked":"")+'"></button>').join("")+"</div>";return'<section class="panel creation"><h2>Deine Figur</h2><div class="presets">'+Qe("preset:nordM","Nord \xB7 M")+Qe("preset:nordF","Nord \xB7 W")+Qe("preset:desM","W\xFCste \xB7 M")+Qe("preset:desF","W\xFCste \xB7 W")+'</div><label>Name<input id="name" maxlength="24" autocomplete="off" value="'+Ys(to)+'"></label>'+eo("body","K\xF6rper",[["m","Kr\xE4ftig (M\xE4nnlich)"],["f","Schlank (Weiblich)"]],zr.body)+eo("culture","Erscheinung",[["nordic","Nordisch (Nordland)"],["desert","W\xFCstenkultur (Sonnenlande)"],["frontier","Grenzg\xE4nger (Klassisch)"]],zr.culture)+eo("style","Frisur",[["knot","Haarknoten"],["long","Lang"],["short","Kurz"],["braids","Nordische Z\xF6pfe"],["wrap","W\xFCsten-Wickeltuch"],["bald","Kahl"]],zr.style)+r("hair","Haarfarbe")+r("skin","Hautton")+r("cloth","Gewandung")+S0()+(Ni()?"<small>Ein neuer Anfang ersetzt deinen lokalen Spielstand.</small>":"")+Qe("begin","Reise beginnen","Compass","prime")+Qe("back","Zur\xFCck","ArrowLeft")+'</section><div class="rotate">'+Zs("left","Links drehen","ChevronLeft")+"<span>Ziehen zum Drehen</span>"+Zs("right","Rechts drehen","ChevronRight")+"</div>"}function ey(){let r=(e,t,n,i)=>"<label>"+t+'<input type="range" min="'+n+'" max="'+i+'" step=".05" id="'+e+'" value="'+Vt[e]+'"></label>';return S0()+eo("detail","Grafikprofil",[["Hoch","Hoch (Volles PBR & Effekte)"],["Mittel","Mittel (Ausgewogen)"],["Niedrig","Niedrig (Reduziert)"]],Vt.detail)+r("sensitivity","Mausempfindlichkeit",.2,2.4)+r("volume","Lautst\xE4rke",0,1)+'<label>FPS-Anzeige<input type="checkbox" id="showFps" '+(Vt.showFps?"checked":"")+"></label><p><b>Hoch</b> aktiviert PBR-Beleuchtung, weiche Schatten, Bloom und atmosph\xE4rische Farbabstimmung (optimiert f\xFCr 60+ FPS bei 2560\xD71440). <b>Mittel</b> und <b>Niedrig</b> reduzieren Schatten, Vegetation und Effekte f\xFCr leichtere Systeme.</p>"+Qe("back","Zur\xFCck","ArrowLeft","prime")}function ty(){let r=Ni();return(r?"<article>"+Lt("Save",26)+"<div><strong>"+Ys(r.name)+"</strong><small>"+bc(r.hour)+" \xB7 "+Math.floor(r.time/60)+" Minuten</small></div>"+Qe("load","Laden")+"</article>":"<p>Noch kein lokaler Spielstand. W\xE4hle eine exportierte JSON-Datei oder beginne ein neues Spiel.</p>")+(sn?Qe("save","Lokal speichern","Save"):"")+Qe("import","Spielstand importieren","Upload")+(r||sn?Qe("export",sn?"Aktuelles Spiel exportieren":"Spielstand exportieren","Download"):"")+Qe("back","Zur\xFCck","ArrowLeft")}function ki(r,e,t=!1){return'<section class="panel '+(t?"wide":"")+'"><header><h2>'+r+"</h2>"+Zs("back","Schlie\xDFen","X")+'</header><div class="inside">'+e+"</div></section>"}function ny(){let r=Te?.s;if(ja[ct]){let e;switch(ct){case"bag":e=d0(Dt);break;case"character":e=h0(r);break;case"skills":e=p0(r);break;case"craft":e=Ld(Te,!1);break;case"build":e=Ld(Te,!0);break;case"map":e=g0(Te);break}return ki("<nav>"+Object.entries(ja).map(([t,[n,i,s]])=>Qe(t,n+" <kbd>"+s+"</kbd>",i,t===ct?"active":"")).join("")+"</nav>",e,!0)}switch(ct){case"title":return c0(Ni(),Vt.volume);case"new":return Q_();case"loading":return'<div class="loading">'+Lt("Compass",44)+"<h2>Das Grenzland erwacht \u2026</h2></div>";case"settings":return ki("Einstellungen",ey());case"help":return ki("Steuerung",f0(ao),!0);case"saves":return ki("Spielst\xE4nde",ty());case"talk":return ki(Kt[Dt.npc].name+" \xB7 "+Kt[Dt.npc].role,m0(Dt),!0);case"chest":return ki("Lagertruhe",x0(Dt),!0);case"dead":return'<section class="panel"><h2>Gefallen</h2><p>Deine Ausr\xFCstung bleibt erhalten.</p>'+Qe("respawn",r.bed?"Am Schlafplatz erwachen":"Am Wanderpfad erwachen","Heart","prime")+"</section>";case"pause":return ki("Pause",Qe("resume","Weiterspielen","Play","prime")+Qe("save","Spiel speichern","Save")+Qe("saves","Spielst\xE4nde","FolderOpen")+Qe("help","Steuerung","BookOpen")+Qe("settings","Einstellungen","Settings")+Qe("quit","Speichern & Hauptmen\xFC","Compass"))}return""}function Ks(r=!0){let e=r?zi.querySelector(".inside")?.scrollTop:0;zi.innerHTML=ny(),e&&(zi.querySelector(".inside").scrollTop=e),ct==="map"&&v0(Te)}function $t(r){let e=ct;if(ct=r,r==="new")try{zc(),Qa=io=.22,Oc()}catch(t){console.error(t),ct=r="title",mr("WebGL 2 erforderlich. Bitte Hardwarebeschleunigung aktivieren.",8)}no=!1,r!=="play"?(e==="play"&&(Te.resetInput(),Te.cancel()),b0()):(ao=!1,Bd=performance.now(),Nd=1,zd()),document.body.dataset.page=r,document.body.classList.toggle("ingame",sn),Wn("hud").hidden=r!=="play",r==="bag"&&(Dt.selection=0),Ks(!1),kc=!0}function b0(){document.pointerLockElement&&!ro&&(ro=!0,document.exitPointerLock())}function zd(){if(!(document.pointerLockElement||Oi||ro)){Oi=!0;try{so.requestPointerLock()?.catch(()=>{Oi=!1})}catch{Oi=!1}setTimeout(()=>Oi=!1,600)}}async function kd(r,e=!1){$t("loading"),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t)));try{zc(),Te||(Te=Dt.g=new Sc(yn,Dt),Te.setDetail(Vt.detail)),Te.load(r),sn=!0,Te.render(),ao=e,e&&Js(!1),$t(r.hp<=0?"dead":e?"help":"pause")}catch(t){console.error(t),sn=!1,$t("title"),mr("Welt konnte nicht geladen werden \xB7 "+t.message,8)}}function w0(){if(!["loading","title","dead"].includes(ct)){if(ct==="play"&&Te.buildType){Te.cancel();return}if(!sn)return $t("title");if(ct==="play")return $t("pause");$t(!ao&&["settings","help","saves"].includes(ct)?"pause":"play")}}function ry(r){let[e,t,n]=r.split(":"),i=Te?.s,s=i?.bag,a=s?.[Dt.selection];if(ja[e]||["new","settings","help","saves"].includes(e))return $t(e);switch(e){case"back":return w0();case"sound":Vt.volume=Vt.volume?0:.45,tr.set(Vt.volume),Tc(Vt,Bi+"-settings"),tr.play("event");break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>mr("Vollbild ist hier nicht verf\xFCgbar."));return;case"left":io-=.58;return;case"right":io+=.58;return;case"preset":{let o=$_[t];if(!o)return;to=o.name,Object.assign(zr,{body:o.body,culture:o.culture,style:o.style,hair:o.hair,skin:o.skin,cloth:o.cloth}),Oc(),Ks(!1);return}case"color":zr[t]=n,zi.querySelectorAll('[data-act^="color:'+t+':"]').forEach(o=>o.classList.toggle("picked",o.dataset.act===r)),Oc();return;case"begin":{let o=Wn("name")?.value.trim()||to||"Runa";return to=o,kd(t0(o,{...zr},Vt.profile),!0)}case"resume":return $t("play");case"quit":Js(!1),sn=!1,$t("title");return;case"respawn":return Te.respawn(),$t("play");case"save":Js();break;case"load":try{return kd(xu(Ni()))}catch{mr("Spielstand ist nicht lesbar.");return}case"import":Nc.value="",Nc.click();return;case"export":o0(sn?Te.snapshot():Ni());return;case"select":Dt.selection=+t;break;case"use":Te.consume(a),Dt.selection=Math.min(Dt.selection,s.length-1);break;case"repair":Fi(s,Dd(a))&&(a.dur=a.max,Te.xp(5,6),Dt.selection=s.indexOf(a));break;case"upgrade":Fi(s,{relic:1})&&(a.q=Math.min(100,a.q+25),a.max=a.dur=Math.round(qe[a.id].dur*zs(a.q)),Te.xp(5,20),Dt.selection=s.indexOf(a));break;case"make":{let o=qe[t];if(o.station&&!Te.nearStation(o.station))return;jp(i,t)&&(Te.xp(5,15),mr(o.name+" hergestellt"),tr.play("gather"));break}case"part":return Te.cancel(),Te.buildType=t,$t("play");case"pin":{let{x:o,z:l}=Te.place(t);i.pin={x:o,z:l};break}case"unpin":i.pin=null;break;case"quest":{let o=Kt[Dt.npc];i.quests[Dt.npc]?i.quests[Dt.npc]===1&&Fi(s,{[o.want]:o.amount})&&(i.coins+=25,i.quests[Dt.npc]=2,mr("Auftrag erf\xFCllt \xB7 +25 Silber"),tr.play("event")):i.quests[Dt.npc]=1;break}case"buy":i.coins>=qe[t].price&&(i.coins-=qe[t].price,un(s,t,1,65));break;case"sell":{let o=s[t];!o.equipped&&Hs(s,o)&&(i.coins+=Fc(o));break}case"in":case"out":{let[o,l]=e==="in"?[s,Dt.chest.storage]:[Dt.chest.storage,s],c=o[t];if(c.equipped)return;un(l,c.id,c.n,c.q,c.dur),o.splice(+t,1);break}}Ks()}zi.onclick=r=>{let e=r.target.closest("button");if(e)tr.start(),tr.play("click"),ry(e.dataset.act);else if(r.target.id==="ground"){let t=r.target.getBoundingClientRect();Te.s.pin={x:270*(r.clientX-t.left)/t.width-135,z:270*(r.clientY-t.top)/t.height-135},Ks()}};zi.oninput=r=>{let{id:e,value:t,checked:n}=r.target;if(e==="name"&&(to=t),["body","style","culture"].includes(e)&&(zr[e]=t,Oc()),e==="slot"&&t!==""){let i=Te.s.slots,s=+t,a=Te.s.bag[Dt.selection].id,o=i.indexOf(a);o>=0&&(i[o]=i[s]),i[s]=a,Ks()}Object.hasOwn(M0,e)&&(Vt[e]=e==="showFps"?n:["volume","sensitivity"].includes(e)?+t:t,e==="profile"&&sn&&(Te.s.profile=t),e==="volume"&&tr.set(+t),e==="detail"&&yn&&zc(),Tc(Vt,Bi+"-settings"))};zi.onpointerdown=r=>{ct==="new"&&!r.target.closest(".panel, button")&&(Od=!0,Fd=r.clientX)};window.onpointermove=r=>{Od&&ct==="new"&&(io+=(r.clientX-Fd)*.011,Fd=r.clientX)};window.onpointerup=()=>{Od=!1};Nc.onchange=async()=>{let r=Nc.files[0];if(r)try{if(r.size>5e6)throw Error();let e=xu(JSON.parse(await r.text()));await kd(e),sn&&Js()}catch{mr("Import fehlgeschlagen \xB7 Passende Frontier-Datei w\xE4hlen.",5)}};document.onfullscreenchange=()=>{ct==="title"&&Ks()};document.onpointerlockchange=()=>{if(Oi=!1,document.pointerLockElement){ct!=="play"&&b0();return}if(ro){ro=!1,ct==="play"&&zd();return}if(ct==="play"){if(Te.buildType){Te.cancel(),Te.resetInput(),no=!0,mr("Bauen beendet \xB7 Klicken zum Steuern",8);return}$t("pause")}};document.onpointerlockerror=()=>Oi=!1;window.onresize=()=>{yn&&zc()};window.onblur=()=>{ct==="play"&&$t("pause")};window.onpagehide=()=>Js(!1);window.onkeydown=r=>{let e=r.code;if(e==="Escape"&&!r.repeat){w0();return}if(!sn||ao||["dead","loading"].includes(ct)||r.target.matches("input,select"))return;let t={Tab:"craft",KeyB:"build",KeyM:"map",KeyC:"character",KeyK:"skills",KeyI:"bag"}[e];if(t&&(ct==="play"||ja[ct])){r.preventDefault(),r.repeat||(Te.cancel(),$t(ct===t?"play":t));return}ct==="play"&&((r.ctrlKey||["Space","ControlLeft","ControlRight"].includes(e))&&r.preventDefault(),Te.keys.add(e),!r.repeat&&(e==="Space"&&Te.leap(),e.startsWith("Control")&&Te.dodge(),e==="KeyE"&&!Te.buildType&&Te.interact(),e==="KeyX"&&Te.dismantle(),e==="KeyR"&&Te.buildType&&Te.build.rotate(),/^Digit[1-8]$/.test(e)&&Te.quick(+e[5]-1)))};window.onkeyup=r=>Te?.keys.delete(r.code);so.oncontextmenu=r=>r.preventDefault();so.onmousedown=r=>{if(ct==="play"){if(tr.start(),zd(),no){no=!1;return}r.button===0&&(Te.left=!0,Te.held=0),r.button===2&&(Te.right=!0)}};window.onmouseup=r=>{ct==="play"&&(r.button===0&&Te.left&&(Te.left=!1,Te.strike(Te.held>.4),Te.held=0),r.button===2&&(Te.right=!1))};document.onmousemove=r=>{if(ct!=="play"||no)return;let e=.0024*Vt.sensitivity*(Te.aim?.58:1);Te.s.yaw+=r.movementX*e,Te.s.pitch=bs.clamp(Te.s.pitch+r.movementY*e,-.6,1.15)};so.onwheel=r=>{ct==="play"&&(Te.distance=bs.clamp(Te.distance+Math.sign(r.deltaY)*.45,1.7,7))};function T0(r){requestAnimationFrame(T0);let e=Math.max(0,Math.min(.1,(r-Bd)/1e3));if(Bd=r,ct==="new"&&er){let{scene:t,camera:n,model:i,pedestal:s}=er;Qa+=(io-Qa)*Math.min(1,e*10),n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),n.position.set(0,1.08,4.45),n.lookAt(0,.9,0);let a=innerWidth/innerHeight*.52;i.position.x=a,s.position.x=a,i.rotation.y=Math.PI+Qa,s.rotation.y=Qa*.5,i.userData.pose(r*.001,0,0,!1,0),yn.render(t,n)}else if(sn&&ct==="play"){let t=e;for(;t>0;){let n=Math.min(t,.03333);Te.update(n),t-=n}tr.ambient(Te.s),Te.render(),Ud++,Bc+=e,Bc>=.5&&(y0=Vt.showFps?Math.round(Ud/Bc)+" FPS":"",Ud=0,Bc=0),(Nd+=e)>.1&&(Wn("hud").innerHTML=_0(Te,y0),Nd=0),Te.s.hp<=0&&$t("dead")}else sn&&kc&&(Te.camera(),Te.render(),kc=!1)}$t("title");requestAnimationFrame(T0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/anvil.mjs:
lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/axe.mjs:
lucide/dist/esm/icons/backpack.mjs:
lucide/dist/esm/icons/bed.mjs:
lucide/dist/esm/icons/beef.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/bow-arrow.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/brick-wall.mjs:
lucide/dist/esm/icons/castle.mjs:
lucide/dist/esm/icons/chart-no-axes-column.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/cherry.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/clock.mjs:
lucide/dist/esm/icons/cloud-fog.mjs:
lucide/dist/esm/icons/cloud-rain.mjs:
lucide/dist/esm/icons/coins.mjs:
lucide/dist/esm/icons/compass.mjs:
lucide/dist/esm/icons/diamond.mjs:
lucide/dist/esm/icons/door-open.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/droplet.mjs:
lucide/dist/esm/icons/drumstick.mjs:
lucide/dist/esm/icons/fence.mjs:
lucide/dist/esm/icons/flag.mjs:
lucide/dist/esm/icons/flame.mjs:
lucide/dist/esm/icons/folder-open.mjs:
lucide/dist/esm/icons/footprints.mjs:
lucide/dist/esm/icons/gem.mjs:
lucide/dist/esm/icons/grid-2x2.mjs:
lucide/dist/esm/icons/hammer.mjs:
lucide/dist/esm/icons/heart.mjs:
lucide/dist/esm/icons/house.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/leaf.mjs:
lucide/dist/esm/icons/logs.mjs:
lucide/dist/esm/icons/map.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/minimize.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/mountain.mjs:
lucide/dist/esm/icons/mouse-pointer-2.mjs:
lucide/dist/esm/icons/move-up-right.mjs:
lucide/dist/esm/icons/navigation.mjs:
lucide/dist/esm/icons/pickaxe.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/proportions.mjs:
lucide/dist/esm/icons/save.mjs:
lucide/dist/esm/icons/scroll-text.mjs:
lucide/dist/esm/icons/settings.mjs:
lucide/dist/esm/icons/shield.mjs:
lucide/dist/esm/icons/skull.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/sword.mjs:
lucide/dist/esm/icons/swords.mjs:
lucide/dist/esm/icons/tent.mjs:
lucide/dist/esm/icons/thermometer.mjs:
lucide/dist/esm/icons/tree-pine.mjs:
lucide/dist/esm/icons/trees.mjs:
lucide/dist/esm/icons/triangle.mjs:
lucide/dist/esm/icons/upload.mjs:
lucide/dist/esm/icons/user.mjs:
lucide/dist/esm/icons/volume-2.mjs:
lucide/dist/esm/icons/volume-x.mjs:
lucide/dist/esm/icons/waves-horizontal.mjs:
lucide/dist/esm/icons/wheat.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/icons/zap.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.91.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
