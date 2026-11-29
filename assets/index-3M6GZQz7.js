(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Du="169",g_=0,nf=1,__=2,pm=1,v_=2,Xi=3,Ss=0,Sn=1,bi=2,gs=0,Ir=1,Si=2,sf=3,rf=4,x_=5,Ws=100,M_=101,S_=102,y_=103,E_=104,b_=200,A_=201,T_=202,w_=203,Mh=204,Sh=205,C_=206,R_=207,P_=208,L_=209,D_=210,I_=211,U_=212,N_=213,F_=214,yh=0,Eh=1,bh=2,Br=3,Ah=4,Th=5,wh=6,Ch=7,mm=0,O_=1,B_=2,_s=0,k_=1,z_=2,G_=3,H_=4,V_=5,W_=6,X_=7,gm=300,kr=301,zr=302,Rh=303,Ph=304,Dl=306,Lh=1e3,qs=1001,Dh=1002,xn=1003,q_=1004,ao=1005,In=1006,gc=1007,Ys=1008,Qi=1009,_m=1010,vm=1011,Oa=1012,Iu=1013,er=1014,Ti=1015,Va=1016,Uu=1017,Nu=1018,Gr=1020,xm=35902,Mm=1021,Sm=1022,li=1023,ym=1024,Em=1025,Ur=1026,Hr=1027,Fu=1028,Ou=1029,bm=1030,Bu=1031,ku=1033,Xo=33776,qo=33777,Yo=33778,jo=33779,Ih=35840,Uh=35841,Nh=35842,Fh=35843,Oh=36196,Bh=37492,kh=37496,zh=37808,Gh=37809,Hh=37810,Vh=37811,Wh=37812,Xh=37813,qh=37814,Yh=37815,jh=37816,$h=37817,Kh=37818,Zh=37819,Jh=37820,Qh=37821,$o=36492,tu=36494,eu=36495,Am=36283,nu=36284,iu=36285,su=36286,Y_=3200,j_=3201,$_=0,K_=1,ps="",Mi="srgb",ws="srgb-linear",zu="display-p3",Il="display-p3-linear",ul="linear",ve="srgb",dl="rec709",fl="p3",ur=7680,af=519,Z_=512,J_=513,Q_=514,Tm=515,t1=516,e1=517,n1=518,i1=519,of=35044,Yi=35048,lf="300 es",$i=2e3,pl=2001;class ea{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_c=Math.PI/180,ru=180/Math.PI;function Wa(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function vn(n,t,e){return Math.max(t,Math.min(e,n))}function s1(n,t){return(n%t+t)%t}function vc(n,t,e){return(1-e)*n+e*t}function pa(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ae{constructor(t=0,e=0){ae.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(vn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,i,s,r,a,o,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],g=i[8],_=s[0],p=s[3],f=s[6],E=s[1],y=s[4],A=s[7],L=s[2],C=s[5],T=s[8];return r[0]=a*_+o*E+l*L,r[3]=a*p+o*y+l*C,r[6]=a*f+o*A+l*T,r[1]=c*_+h*E+u*L,r[4]=c*p+h*y+u*C,r[7]=c*f+h*A+u*T,r[2]=d*_+m*E+g*L,r[5]=d*p+m*y+g*C,r[8]=d*f+m*A+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=e*u+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xc.makeScale(t,e)),this}rotate(t){return this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xc=new Nt;function wm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ml(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r1(){const n=ml("canvas");return n.style.display="block",n}const cf={};function Ko(n){n in cf||(cf[n]=!0,console.warn(n))}function a1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function o1(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function l1(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const hf=new Nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),uf=new Nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ma={[ws]:{transfer:ul,primaries:dl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Mi]:{transfer:ve,primaries:dl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Il]:{transfer:ul,primaries:fl,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(uf),fromReference:n=>n.applyMatrix3(hf)},[zu]:{transfer:ve,primaries:fl,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(uf),fromReference:n=>n.applyMatrix3(hf).convertLinearToSRGB()}},c1=new Set([ws,Il]),ee={enabled:!0,_workingColorSpace:ws,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!c1.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=ma[t].toReference,s=ma[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return ma[n].primaries},getTransfer:function(n){return n===ps?ul:ma[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(ma[t].luminanceCoefficients)}};function Nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let dr;class h1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{dr===void 0&&(dr=ml("canvas")),dr.width=t.width,dr.height=t.height;const i=dr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=dr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ml("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nr(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Nr(e[i]/255)*255):e[i]=Nr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let u1=0;class Cm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Wa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?h1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let d1=0;class Qe extends ea{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,i=qs,s=qs,r=In,a=Ys,o=li,l=Qi,c=Qe.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Wa(),this.name="",this.source=new Cm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lh:t.x=t.x-Math.floor(t.x);break;case qs:t.x=t.x<0?0:1;break;case Dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lh:t.y=t.y-Math.floor(t.y);break;case qs:t.y=t.y<0?0:1;break;case Dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=gm;Qe.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,i=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],_=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,A=(m+1)/2,L=(f+1)/2,C=(h+d)/4,T=(u+_)/4,I=(g+p)/4;return y>A&&y>L?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=T/i):A>L?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=C/s,r=I/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=T/r,s=I/r),this.set(i,s,r,e),this}let E=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class f1 extends ea{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends f1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Rm extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class p1 extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class na{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==m||h!==g){let p=1-o;const f=l*d+c*m+h*g+u*_,E=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const L=Math.sqrt(y),C=Math.atan2(L,f*E);p=Math.sin(p*C)/L,o=Math.sin(o*C)/L}const A=o*E;if(l=l*p+d*A,c=c*p+m*A,h=h*p+g*A,u=u*p+_*A,p===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>u){const m=2*Math.sqrt(1+i-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-i-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(vn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yc=new N,df=new na;class lr{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),lo.subVectors(this.max,ga),fr.subVectors(t.a,ga),pr.subVectors(t.b,ga),mr.subVectors(t.c,ga),ss.subVectors(pr,fr),rs.subVectors(mr,pr),Ds.subVectors(fr,mr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ds.z,Ds.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ds.z,0,-Ds.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ds.y,Ds.x,0];return!Ec(e,fr,pr,mr,lo)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,fr,pr,mr,lo))?!1:(co.crossVectors(ss,rs),e=[co.x,co.y,co.z],Ec(e,fr,pr,mr,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zi=[new N,new N,new N,new N,new N,new N,new N,new N],ei=new N,oo=new lr,fr=new N,pr=new N,mr=new N,ss=new N,rs=new N,Ds=new N,ga=new N,lo=new N,co=new N,Is=new N;function Ec(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Is.fromArray(n,r);const o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const m1=new lr,_a=new N,bc=new N;class cr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):m1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);const e=_a.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(bc)),this.expandByPoint(_a.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gi=new N,Ac=new N,ho=new N,as=new N,Tc=new N,uo=new N,wc=new N;class Gu{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ac.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),as.copy(this.origin).sub(Ac);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ho),o=as.dot(this.direction),l=-as.dot(ho),c=as.lengthSq(),h=Math.abs(1-a*a);let u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ac).addScaledVector(ho,d),m}intersectSphere(t,e){Gi.subVectors(t.center,this.origin);const i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,s,r){Tc.subVectors(e,t),uo.subVectors(i,t),wc.crossVectors(Tc,uo);let a=this.direction.dot(wc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;as.subVectors(this.origin,t);const l=o*this.direction.dot(uo.crossVectors(as,uo));if(l<0)return null;const c=o*this.direction.dot(Tc.cross(as));if(c<0||l+c>a)return null;const h=-o*as.dot(wc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,i,s,r,a,o,l,c,h,u,d,m,g,_,p){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,m,g,_,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,m,g,_,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,m=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,m=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,m=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,m=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g1,t,_1)}lookAt(t,e,i){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),os.crossVectors(i,Cn),os.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),os.crossVectors(i,Cn)),os.normalize(),fo.crossVectors(Cn,os),s[0]=os.x,s[4]=fo.x,s[8]=Cn.x,s[1]=os.y,s[5]=fo.y,s[9]=Cn.y,s[2]=os.z,s[6]=fo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],g=i[2],_=i[6],p=i[10],f=i[14],E=i[3],y=i[7],A=i[11],L=i[15],C=s[0],T=s[4],I=s[8],Z=s[12],v=s[1],S=s[5],H=s[9],B=s[13],V=s[2],j=s[6],k=s[10],$=s[14],z=s[3],ot=s[7],et=s[11],at=s[15];return r[0]=a*C+o*v+l*V+c*z,r[4]=a*T+o*S+l*j+c*ot,r[8]=a*I+o*H+l*k+c*et,r[12]=a*Z+o*B+l*$+c*at,r[1]=h*C+u*v+d*V+m*z,r[5]=h*T+u*S+d*j+m*ot,r[9]=h*I+u*H+d*k+m*et,r[13]=h*Z+u*B+d*$+m*at,r[2]=g*C+_*v+p*V+f*z,r[6]=g*T+_*S+p*j+f*ot,r[10]=g*I+_*H+p*k+f*et,r[14]=g*Z+_*B+p*$+f*at,r[3]=E*C+y*v+A*V+L*z,r[7]=E*T+y*S+A*j+L*ot,r[11]=E*I+y*H+A*k+L*et,r[15]=E*Z+y*B+A*$+L*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],_=t[7],p=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*m-i*l*m)+_*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+p*(+e*c*u-e*o*m-r*a*u+i*a*m+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],_=t[13],p=t[14],f=t[15],E=u*p*c-_*d*c+_*l*m-o*p*m-u*l*f+o*d*f,y=g*d*c-h*p*c-g*l*m+a*p*m+h*l*f-a*d*f,A=h*_*c-g*u*c+g*o*m-a*_*m-h*o*f+a*u*f,L=g*u*l-h*_*l-g*o*d+a*_*d+h*o*p-a*u*p,C=e*E+i*y+s*A+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return t[0]=E*T,t[1]=(_*d*r-u*p*r-_*s*m+i*p*m+u*s*f-i*d*f)*T,t[2]=(o*p*r-_*l*r+_*s*c-i*p*c-o*s*f+i*l*f)*T,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*m-i*l*m)*T,t[4]=y*T,t[5]=(h*p*r-g*d*r+g*s*m-e*p*m-h*s*f+e*d*f)*T,t[6]=(g*l*r-a*p*r-g*s*c+e*p*c+a*s*f-e*l*f)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*T,t[8]=A*T,t[9]=(g*u*r-h*_*r-g*i*m+e*_*m+h*i*f-e*u*f)*T,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*f+e*o*f)*T,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*m-e*o*m)*T,t[12]=L*T,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*p+e*u*p)*T,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*p-e*o*p)*T,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,_=a*h,p=a*u,f=o*u,E=l*c,y=l*h,A=l*u,L=i.x,C=i.y,T=i.z;return s[0]=(1-(_+f))*L,s[1]=(m+A)*L,s[2]=(g-y)*L,s[3]=0,s[4]=(m-A)*C,s[5]=(1-(d+f))*C,s[6]=(p+E)*C,s[7]=0,s[8]=(g+y)*T,s[9]=(p-E)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=gr.set(s[0],s[1],s[2]).length();const a=gr.set(s[4],s[5],s[6]).length(),o=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);const c=1/r,h=1/a,u=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=$i){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let m,g;if(o===$i)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===pl)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=$i){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,m=(i+s)*h;let g,_;if(o===$i)g=(a+r)*u,_=-2*u;else if(o===pl)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const gr=new N,ni=new pe,g1=new N(0,0,0),_1=new N(1,1,1),os=new N,fo=new N,Cn=new N,ff=new pe,pf=new na;class ts{constructor(t=0,e=0,i=0,s=ts.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pf.setFromEuler(this),this.setFromQuaternion(pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ts.DEFAULT_ORDER="XYZ";class Pm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let v1=0;const mf=new N,_r=new na,Hi=new pe,po=new N,va=new N,x1=new N,M1=new na,gf=new N(1,0,0),_f=new N(0,1,0),vf=new N(0,0,1),xf={type:"added"},S1={type:"removed"},vr={type:"childadded",child:null},Cc={type:"childremoved",child:null};class ln extends ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const t=new N,e=new ts,i=new na,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Nt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(va,po,this.up):Hi.lookAt(po,va,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Hi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S1),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,t,x1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,M1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ln.DEFAULT_UP=new N(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new N,Vi=new N,Rc=new N,Wi=new N,xr=new N,Mr=new N,Mf=new N,Pc=new N,Lc=new N,Dc=new N,Ic=new Ue,Uc=new Ue,Nc=new Ue;class oi{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ii.subVectors(t,e),s.cross(ii);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ii.subVectors(s,e),Vi.subVectors(i,e),Rc.subVectors(t,e);const a=ii.dot(ii),o=ii.dot(Vi),l=ii.dot(Rc),c=Vi.dot(Vi),h=Vi.dot(Rc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ic.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Ic.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,i),Nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(t,e,i,s){return ii.subVectors(i,e),Vi.subVectors(t,e),ii.cross(Vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ii.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return oi.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;xr.subVectors(s,i),Mr.subVectors(r,i),Pc.subVectors(t,i);const l=xr.dot(Pc),c=Mr.dot(Pc);if(l<=0&&c<=0)return e.copy(i);Lc.subVectors(t,s);const h=xr.dot(Lc),u=Mr.dot(Lc);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(xr,a);Dc.subVectors(t,r);const m=xr.dot(Dc),g=Mr.dot(Dc);if(g>=0&&m<=g)return e.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Mr,o);const p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Mf.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Mf,o);const f=1/(p+_+d);return a=_*f,o=d*f,e.copy(i).addScaledVector(xr,a).addScaledVector(Mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Fc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=s1(t,1),e=vn(e,0,1),i=vn(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Fc(a,r,t+1/3),this.g=Fc(a,r,t),this.b=Fc(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Mi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mi){const i=Lm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}copyLinearToSRGB(t){return this.r=Mc(t.r),this.g=Mc(t.g),this.b=Mc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return ee.fromWorkingColorSpace(Ke.copy(this),t),Math.round(vn(Ke.r*255,0,255))*65536+Math.round(vn(Ke.g*255,0,255))*256+Math.round(vn(Ke.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ke.copy(this),e);const i=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Mi){ee.fromWorkingColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,s=Ke.b;return t!==Mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(mo);const i=vc(ls.h,mo.h,e),s=vc(ls.s,mo.s,e),r=vc(ls.l,mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Wt;Wt.NAMES=Lm;let y1=0;class ia extends ea{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Wa(),this.name="",this.type="Material",this.blending=Ir,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mh&&(i.blendSrc=this.blendSrc),this.blendDst!==Sh&&(i.blendDst=this.blendDst),this.blendEquation!==Ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==af&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class js extends ia{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=mm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new N,go=new ae;class Ge{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pa(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pa(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pa(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pa(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==of&&(t.usage=this.usage),t}}class Dm extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Im extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class cn extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}}let E1=0;const zn=new pe,Oc=new ln,Sr=new N,Rn=new lr,xa=new lr,Xe=new N;class hn extends ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Wa(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wm(t)?Im:Dm)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return Oc.lookAt(t),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new cn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(Rn.min,xa.min),Rn.expandByPoint(Xe),Xe.addVectors(Rn.max,xa.max),Rn.expandByPoint(Xe)):(Rn.expandByPoint(xa.min),Rn.expandByPoint(xa.max))}Rn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(t,c),Xe.add(Sr)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new N,l[I]=new N;const c=new N,h=new N,u=new N,d=new ae,m=new ae,g=new ae,_=new N,p=new N;function f(I,Z,v){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,Z),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,Z),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),m.sub(d),g.sub(d);const S=1/(m.x*g.y-g.x*m.y);isFinite(S)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(S),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(S),o[I].add(_),o[Z].add(_),o[v].add(_),l[I].add(p),l[Z].add(p),l[v].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,Z=E.length;I<Z;++I){const v=E[I],S=v.start,H=v.count;for(let B=S,V=S+H;B<V;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const y=new N,A=new N,L=new N,C=new N;function T(I){L.fromBufferAttribute(s,I),C.copy(L);const Z=o[I];y.copy(Z),y.sub(L.multiplyScalar(L.dot(Z))).normalize(),A.crossVectors(C,Z);const S=A.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,S)}for(let I=0,Z=E.length;I<Z;++I){const v=E[I],S=v.start,H=v.count;for(let B=S,V=S+H;B<V;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new hn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],m=t(d,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sf=new pe,Us=new Gu,_o=new cr,yf=new N,vo=new N,xo=new N,Mo=new N,Bc=new N,So=new N,Ef=new N,yo=new N;class Mn extends ln{constructor(t=new hn,e=new js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Bc.fromBufferAttribute(u,t),a?So.addScaledVector(Bc,h):So.addScaledVector(Bc.sub(e),h))}e.add(So)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(_o.containsPoint(Us.origin)===!1&&(Us.intersectSphere(_o,yf)===null||Us.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Sf),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],f=a[p.materialIndex],E=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,L=y;A<L;A+=3){const C=o.getX(A),T=o.getX(A+1),I=o.getX(A+2);s=Eo(this,f,t,i,c,h,u,C,T,I),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,f=_;p<f;p+=3){const E=o.getX(p),y=o.getX(p+1),A=o.getX(p+2);s=Eo(this,a,t,i,c,h,u,E,y,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],f=a[p.materialIndex],E=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,L=y;A<L;A+=3){const C=A,T=A+1,I=A+2;s=Eo(this,f,t,i,c,h,u,C,T,I),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,f=_;p<f;p+=3){const E=p,y=p+1,A=p+2;s=Eo(this,a,t,i,c,h,u,E,y,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function b1(n,t,e,i,s,r,a,o){let l;if(t.side===Sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ss,o),l===null)return null;yo.copy(o),yo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(yo);return c<e.near||c>e.far?null:{distance:c,point:yo.clone(),object:n}}function Eo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,vo),n.getVertexPosition(l,xo),n.getVertexPosition(c,Mo);const h=b1(n,t,e,i,vo,xo,Mo,Ef);if(h){const u=new N;oi.getBarycoord(Ef,vo,xo,Mo,u),s&&(h.uv=oi.getInterpolatedAttribute(s,o,l,c,u,new ae)),r&&(h.uv1=oi.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};oi.getNormal(vo,xo,Mo,d.normal),h.face=d,h.barycoord=u}return h}class Xa extends hn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(u,2));function g(_,p,f,E,y,A,L,C,T,I,Z){const v=A/T,S=L/I,H=A/2,B=L/2,V=C/2,j=T+1,k=I+1;let $=0,z=0;const ot=new N;for(let et=0;et<k;et++){const at=et*S-B;for(let Kt=0;Kt<j;Kt++){const ie=Kt*v-H;ot[_]=ie*E,ot[p]=at*y,ot[f]=V,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[p]=0,ot[f]=C>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Kt/T),u.push(1-et/I),$+=1}}for(let et=0;et<I;et++)for(let at=0;at<T;at++){const Kt=d+at+j*et,ie=d+at+j*(et+1),W=d+(at+1)+j*(et+1),J=d+(at+1)+j*et;l.push(Kt,ie,J),l.push(ie,W,J),z+=6}o.addGroup(m,z,Z),m+=z,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function rn(n){const t={};for(let e=0;e<n.length;e++){const i=Vr(n[e]);for(const s in i)t[s]=i[s]}return t}function A1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Um(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const T1={clone:Vr,merge:rn};var w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends ia{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=A1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Nm extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new N,bf=new ae,Af=new ae;class ai extends Nm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ru*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ru*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,bf,Af),e.subVectors(Af,bf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_c*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const yr=-90,Er=1;class R1 extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ai(yr,Er,t,e);s.layers=this.layers,this.add(s);const r=new ai(yr,Er,t,e);r.layers=this.layers,this.add(r);const a=new ai(yr,Er,t,e);a.layers=this.layers,this.add(a);const o=new ai(yr,Er,t,e);o.layers=this.layers,this.add(o);const l=new ai(yr,Er,t,e);l.layers=this.layers,this.add(l);const c=new ai(yr,Er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Fm extends Qe{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:kr,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class P1 extends nr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xa(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:gs});r.uniforms.tEquirect.value=e;const a=new Mn(s,r),o=e.minFilter;return e.minFilter===Ys&&(e.minFilter=In),new R1(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const kc=new N,L1=new N,D1=new Nt;class Gs{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=kc.subVectors(i,e).cross(L1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(kc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||D1.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ns=new cr,bo=new N;class Om{constructor(t=new Gs,e=new Gs,i=new Gs,s=new Gs,r=new Gs,a=new Gs){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],_=s[10],p=s[11],f=s[12],E=s[13],y=s[14],A=s[15];if(i[0].setComponents(l-r,d-c,p-m,A-f).normalize(),i[1].setComponents(l+r,d+c,p+m,A+f).normalize(),i[2].setComponents(l+a,d+h,p+g,A+E).normalize(),i[3].setComponents(l-a,d-h,p-g,A-E).normalize(),i[4].setComponents(l-o,d-u,p-_,A-y).normalize(),e===$i)i[5].setComponents(l+o,d+u,p+_,A+y).normalize();else if(e===pl)i[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){return Ns.center.set(0,0,0),Ns.radius=.7071067811865476,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bm(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function I1(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){const g=u[d],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){const _=u[m];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class sa extends hn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],_=[],p=[];for(let f=0;f<h;f++){const E=f*d-a;for(let y=0;y<c;y++){const A=y*u-r;g.push(A,-E,0),_.push(0,0,1),p.push(y/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){const y=E+c*f,A=E+c*(f+1),L=E+1+c*(f+1),C=E+1+c*f;m.push(y,A,C),m.push(A,L,C)}this.setIndex(m),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(_,3)),this.setAttribute("uv",new cn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sa(t.width,t.height,t.widthSegments,t.heightSegments)}}var U1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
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
#endif`,F1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z1=`#ifdef USE_AOMAP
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
#endif`,G1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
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
#endif`,V1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,i2=`#define PI 3.141592653589793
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
} // validated`,s2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r2=`vec3 transformedNormal = objectNormal;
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
#endif`,a2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h2="gl_FragColor = linearToOutputTexel( gl_FragColor );",u2=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p2=`#ifdef USE_ENVMAP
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
#endif`,m2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g2=`#ifdef USE_ENVMAP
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
#endif`,_2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S2=`#ifdef USE_GRADIENTMAP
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
}`,y2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A2=`uniform bool receiveShadow;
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
#endif`,T2=`#ifdef USE_ENVMAP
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
#endif`,w2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L2=`PhysicalMaterial material;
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
#endif`,D2=`struct PhysicalMaterial {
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
}`,I2=`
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
#endif`,U2=`#if defined( RE_IndirectDiffuse )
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
#endif`,N2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V2=`#if defined( USE_POINTS_UV )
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
#endif`,W2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$2=`#ifdef USE_MORPHTARGETS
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
#endif`,K2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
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
#endif`,iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vv=`float getShadowMask() {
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
}`,xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uv=`uniform sampler2D t2D;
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,zv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gv=`#define DISTANCE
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
}`,Hv=`#define DISTANCE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`uniform float scale;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Kv=`#define LAMBERT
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
}`,Zv=`#define MATCAP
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
}`,Jv=`#define MATCAP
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
}`,Qv=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ax=`#define TOON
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
}`,ox=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:U1,alphahash_pars_fragment:N1,alphamap_fragment:F1,alphamap_pars_fragment:O1,alphatest_fragment:B1,alphatest_pars_fragment:k1,aomap_fragment:z1,aomap_pars_fragment:G1,batching_pars_vertex:H1,batching_vertex:V1,begin_vertex:W1,beginnormal_vertex:X1,bsdfs:q1,iridescence_fragment:Y1,bumpmap_pars_fragment:j1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:K1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:J1,color_fragment:Q1,color_pars_fragment:t2,color_pars_vertex:e2,color_vertex:n2,common:i2,cube_uv_reflection_fragment:s2,defaultnormal_vertex:r2,displacementmap_pars_vertex:a2,displacementmap_vertex:o2,emissivemap_fragment:l2,emissivemap_pars_fragment:c2,colorspace_fragment:h2,colorspace_pars_fragment:u2,envmap_fragment:d2,envmap_common_pars_fragment:f2,envmap_pars_fragment:p2,envmap_pars_vertex:m2,envmap_physical_pars_fragment:T2,envmap_vertex:g2,fog_vertex:_2,fog_pars_vertex:v2,fog_fragment:x2,fog_pars_fragment:M2,gradientmap_pars_fragment:S2,lightmap_pars_fragment:y2,lights_lambert_fragment:E2,lights_lambert_pars_fragment:b2,lights_pars_begin:A2,lights_toon_fragment:w2,lights_toon_pars_fragment:C2,lights_phong_fragment:R2,lights_phong_pars_fragment:P2,lights_physical_fragment:L2,lights_physical_pars_fragment:D2,lights_fragment_begin:I2,lights_fragment_maps:U2,lights_fragment_end:N2,logdepthbuf_fragment:F2,logdepthbuf_pars_fragment:O2,logdepthbuf_pars_vertex:B2,logdepthbuf_vertex:k2,map_fragment:z2,map_pars_fragment:G2,map_particle_fragment:H2,map_particle_pars_fragment:V2,metalnessmap_fragment:W2,metalnessmap_pars_fragment:X2,morphinstance_vertex:q2,morphcolor_vertex:Y2,morphnormal_vertex:j2,morphtarget_pars_vertex:$2,morphtarget_vertex:K2,normal_fragment_begin:Z2,normal_fragment_maps:J2,normal_pars_fragment:Q2,normal_pars_vertex:tv,normal_vertex:ev,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:iv,clearcoat_normal_fragment_maps:sv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:av,opaque_fragment:ov,packing:lv,premultiplied_alpha_fragment:cv,project_vertex:hv,dithering_fragment:uv,dithering_pars_fragment:dv,roughnessmap_fragment:fv,roughnessmap_pars_fragment:pv,shadowmap_pars_fragment:mv,shadowmap_pars_vertex:gv,shadowmap_vertex:_v,shadowmask_pars_fragment:vv,skinbase_vertex:xv,skinning_pars_vertex:Mv,skinning_vertex:Sv,skinnormal_vertex:yv,specularmap_fragment:Ev,specularmap_pars_fragment:bv,tonemapping_fragment:Av,tonemapping_pars_fragment:Tv,transmission_fragment:wv,transmission_pars_fragment:Cv,uv_pars_fragment:Rv,uv_pars_vertex:Pv,uv_vertex:Lv,worldpos_vertex:Dv,background_vert:Iv,background_frag:Uv,backgroundCube_vert:Nv,backgroundCube_frag:Fv,cube_vert:Ov,cube_frag:Bv,depth_vert:kv,depth_frag:zv,distanceRGBA_vert:Gv,distanceRGBA_frag:Hv,equirect_vert:Vv,equirect_frag:Wv,linedashed_vert:Xv,linedashed_frag:qv,meshbasic_vert:Yv,meshbasic_frag:jv,meshlambert_vert:$v,meshlambert_frag:Kv,meshmatcap_vert:Zv,meshmatcap_frag:Jv,meshnormal_vert:Qv,meshnormal_frag:tx,meshphong_vert:ex,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ax,points_vert:ox,points_frag:lx,shadow_vert:cx,shadow_frag:hx,sprite_vert:ux,sprite_frag:dx},nt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},yi={basic:{uniforms:rn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:rn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:rn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:rn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:rn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:rn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:rn([nt.points,nt.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:rn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:rn([nt.common,nt.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:rn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:rn([nt.sprite,nt.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:rn([nt.common,nt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:rn([nt.lights,nt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};yi.physical={uniforms:rn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};const Ao={r:0,b:0,g:0},Fs=new ts,fx=new pe;function px(n,t,e,i,s,r,a){const o=new Wt(0);let l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function _(E){let y=!1;const A=g(E);A===null?f(o,l):A&&A.isColor&&(f(A,1),y=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(E,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===Dl)?(h===void 0&&(h=new Mn(new Xa(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Vr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(y.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Fs)),h.material.toneMapped=ee.getTransfer(A.colorSpace)!==ve,(u!==A||d!==A.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,m=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Mn(new sa(2,2),new Li({name:"BackgroundMaterial",uniforms:Vr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ee.getTransfer(A.colorSpace)!==ve,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,m=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,y){E.getRGB(Ao,Um(n)),i.buffers.color.setClear(Ao.r,Ao.g,Ao.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:_,addToRenderList:p}}function mx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(v,S,H,B,V){let j=!1;const k=u(B,H,S);r!==k&&(r=k,c(r.object)),j=m(v,B,H,V),j&&g(v,B,H,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,A(v,S,H,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,S,H){const B=H.wireframe===!0;let V=i[v.id];V===void 0&&(V={},i[v.id]=V);let j=V[S.id];j===void 0&&(j={},V[S.id]=j);let k=j[B];return k===void 0&&(k=d(l()),j[B]=k),k}function d(v){const S=[],H=[],B=[];for(let V=0;V<e;V++)S[V]=0,H[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:H,attributeDivisors:B,object:v,attributes:{},index:null}}function m(v,S,H,B){const V=r.attributes,j=S.attributes;let k=0;const $=H.getAttributes();for(const z in $)if($[z].location>=0){const et=V[z];let at=j[z];if(at===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),et===void 0||et.attribute!==at||at&&et.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(v,S,H,B){const V={},j=S.attributes;let k=0;const $=H.getAttributes();for(const z in $)if($[z].location>=0){let et=j[z];et===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(et=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(et=v.instanceColor));const at={};at.attribute=et,et&&et.data&&(at.data=et.data),V[z]=at,k++}r.attributes=V,r.attributesNum=k,r.index=B}function _(){const v=r.newAttributes;for(let S=0,H=v.length;S<H;S++)v[S]=0}function p(v){f(v,0)}function f(v,S){const H=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;H[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),V[v]!==S&&(n.vertexAttribDivisor(v,S),V[v]=S)}function E(){const v=r.newAttributes,S=r.enabledAttributes;for(let H=0,B=S.length;H<B;H++)S[H]!==v[H]&&(n.disableVertexAttribArray(H),S[H]=0)}function y(v,S,H,B,V,j,k){k===!0?n.vertexAttribIPointer(v,S,H,V,j):n.vertexAttribPointer(v,S,H,B,V,j)}function A(v,S,H,B){_();const V=B.attributes,j=H.getAttributes(),k=S.defaultAttributeValues;for(const $ in j){const z=j[$];if(z.location>=0){let ot=V[$];if(ot===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),ot!==void 0){const et=ot.normalized,at=ot.itemSize,Kt=t.get(ot);if(Kt===void 0)continue;const ie=Kt.buffer,W=Kt.type,J=Kt.bytesPerElement,_t=W===n.INT||W===n.UNSIGNED_INT||ot.gpuType===Iu;if(ot.isInterleavedBufferAttribute){const ut=ot.data,Dt=ut.stride,Tt=ot.offset;if(ut.isInstancedInterleavedBuffer){for(let zt=0;zt<z.locationSize;zt++)f(z.location+zt,ut.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let zt=0;zt<z.locationSize;zt++)p(z.location+zt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let zt=0;zt<z.locationSize;zt++)y(z.location+zt,at/z.locationSize,W,et,Dt*J,(Tt+at/z.locationSize*zt)*J,_t)}else{if(ot.isInstancedBufferAttribute){for(let ut=0;ut<z.locationSize;ut++)f(z.location+ut,ot.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ut=0;ut<z.locationSize;ut++)p(z.location+ut);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let ut=0;ut<z.locationSize;ut++)y(z.location+ut,at/z.locationSize,W,et,at*J,at/z.locationSize*ut*J,_t)}}else if(k!==void 0){const et=k[$];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(z.location,et);break;case 3:n.vertexAttrib3fv(z.location,et);break;case 4:n.vertexAttrib4fv(z.location,et);break;default:n.vertexAttrib1fv(z.location,et)}}}}E()}function L(){I();for(const v in i){const S=i[v];for(const H in S){const B=S[H];for(const V in B)h(B[V].object),delete B[V];delete S[H]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;const S=i[v.id];for(const H in S){const B=S[H];for(const V in B)h(B[V].object),delete B[V];delete S[H]}delete i[v.id]}function T(v){for(const S in i){const H=i[S];if(H[v.id]===void 0)continue;const B=H[v.id];for(const V in B)h(B[V].object),delete B[V];delete H[v.id]}}function I(){Z(),a=!0,r!==s&&(r=s,c(r.object))}function Z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:Z,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function gx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,i,1)}function l(c,h,u,d){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<d.length;_++)e.update(g,i,d[_])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _x(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==li&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const I=T===Va&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Qi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ti&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:A,vertexTextures:L,maxSamples:C}}function vx(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Gs,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const E=r?0:i,y=E*4;let A=f.clippingState||null;l.value=A,A=h(g,d,y,m);for(let L=0;L!==y;++L)A[L]=e[L];f.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const f=m+_*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,A=m;y!==_;++y,A+=4)a.copy(u[y]).applyMatrix4(E,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function xx(n){let t=new WeakMap;function e(a,o){return o===Rh?a.mapping=kr:o===Ph&&(a.mapping=zr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Rh||o===Ph)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new P1(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class km extends Nm{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Rr=4,Tf=[.125,.215,.35,.446,.526,.582],Xs=20,zc=new km,wf=new Wt;let Gc=null,Hc=0,Vc=0,Wc=!1;const Hs=(1+Math.sqrt(5))/2,br=1/Hs,Cf=[new N(-Hs,br,0),new N(Hs,br,0),new N(-br,0,Hs),new N(br,0,Hs),new N(0,Hs,-br),new N(0,Hs,br),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Rf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Gc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gc,Hc,Vc),this._renderer.xr.enabled=Wc,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kr||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:Va,format:li,colorSpace:ws,depthBuffer:!1},s=Pf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mx(r)),this._blurMaterial=Sx(r,t,e)}return s}_compileMaterial(t){const e=new Mn(this._lodPlanes[0],t);this._renderer.compile(e,zc)}_sceneToCubeUV(t,e,i,s){const o=new ai(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(wf),h.toneMapping=_s,h.autoClear=!1;const m=new js({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new Mn(new Xa,m);let _=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(wf),_=!0);for(let f=0;f<6;f++){const E=f%3;E===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):E===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const y=this._cubeSize;To(s,E*y,f>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===kr||t.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Mn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;To(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,zc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cf[(s-r-1)%Cf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Mn(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Xs-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Xs;p>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xs}`);const f=[];let E=0;for(let T=0;T<Xs;++T){const I=T/_,Z=Math.exp(-I*I/2);f.push(Z),T===0?E+=Z:T<p&&(E+=2*Z)}for(let T=0;T<f.length;T++)f[T]=f[T]/E;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const A=this._sizeLods[s],L=3*A*(s>y-Rr?s-y+Rr:0),C=4*(this._cubeSize-A);To(e,L,C,3*A,2*A),l.setRenderTarget(e),l.render(u,zc)}}function Mx(n){const t=[],e=[],i=[];let s=n;const r=n-Rr+1+Tf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Rr?l=Tf[a-n+Rr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,p=2,f=1,E=new Float32Array(_*g*m),y=new Float32Array(p*g*m),A=new Float32Array(f*g*m);for(let C=0;C<m;C++){const T=C%3*2/3-1,I=C>2?0:-1,Z=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];E.set(Z,_*g*C),y.set(d,p*g*C);const v=[C,C,C,C,C,C];A.set(v,f*g*C)}const L=new hn;L.setAttribute("position",new Ge(E,_)),L.setAttribute("uv",new Ge(y,p)),L.setAttribute("faceIndex",new Ge(A,f)),t.push(L),s>Rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Pf(n,t,e){const i=new nr(n,t,e);return i.texture.mapping=Dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Sx(n,t,e){const i=new Float32Array(Xs),s=new N(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Lf(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Df(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Hu(){return`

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
	`}function yx(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Rh||l===Ph,h=l===kr||l===zr;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Rf(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Rf(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ex(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ko("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bx(n,t,e,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let p=0,f=_.length;p<f;p++)t.remove(_[p])}d.removeEventListener("dispose",a),delete s[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const _=m[g];for(let p=0,f=_.length;p<f;p++)t.update(_[p],n.ARRAY_BUFFER)}}function c(u){const d=[],m=u.index,g=u.attributes.position;let _=0;if(m!==null){const E=m.array;_=m.version;for(let y=0,A=E.length;y<A;y+=3){const L=E[y+0],C=E[y+1],T=E[y+2];d.push(L,C,C,T,T,L)}}else if(g!==void 0){const E=g.array;_=g.version;for(let y=0,A=E.length/3-1;y<A;y+=3){const L=y+0,C=y+1,T=y+2;d.push(L,C,C,T,T,L)}}else return;const p=new(wm(d)?Im:Dm)(d,1);p.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){const d=r.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ax(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){n.drawElements(i,m,r,d*a),e.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,d*a,g),e.update(m,i,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,i,1)}function u(d,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/a,m[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,_,0,g);let f=0;for(let E=0;E<g;E++)f+=m[E];for(let E=0;E<_.length;E++)e.update(f,i,_[E])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wx(n,t,e){const i=new WeakMap,s=new Ue;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let v=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var m=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let A=0;g===!0&&(A=1),_===!0&&(A=2),p===!0&&(A=3);let L=o.attributes.position.count*A,C=1;L>t.maxTextureSize&&(C=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const T=new Float32Array(L*C*4*u),I=new Rm(T,L,C,u);I.type=Ti,I.needsUpdate=!0;const Z=A*4;for(let S=0;S<u;S++){const H=f[S],B=E[S],V=y[S],j=L*C*4*S;for(let k=0;k<H.count;k++){const $=k*Z;g===!0&&(s.fromBufferAttribute(H,k),T[j+$+0]=s.x,T[j+$+1]=s.y,T[j+$+2]=s.z,T[j+$+3]=0),_===!0&&(s.fromBufferAttribute(B,k),T[j+$+4]=s.x,T[j+$+5]=s.y,T[j+$+6]=s.z,T[j+$+7]=0),p===!0&&(s.fromBufferAttribute(V,k),T[j+$+8]=s.x,T[j+$+9]=s.y,T[j+$+10]=s.z,T[j+$+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ae(L,C)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Cx(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class zm extends Qe{constructor(t,e,i,s,r,a,o,l,c,h=Ur){if(h!==Ur&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ur&&(i=er),i===void 0&&h===Hr&&(i=Gr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gm=new Qe,If=new zm(1,1),Hm=new Rm,Vm=new p1,Wm=new Fm,Uf=[],Nf=[],Ff=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function ra(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ul(n,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function Lx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function Dx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function Ix(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Bf.set(i),n.uniformMatrix2fv(this.addr,!1,Bf),Ve(e,i)}}function Ux(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Of.set(i),n.uniformMatrix3fv(this.addr,!1,Of),Ve(e,i)}}function Nx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Ff.set(i),n.uniformMatrix4fv(this.addr,!1,Ff),Ve(e,i)}}function Fx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function Bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function zx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function Hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function Vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function Wx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(If.compareFunction=Tm,r=If):r=Gm,e.setTexture2D(t||r,s)}function Xx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vm,s)}function qx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Wm,s)}function Yx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hm,s)}function jx(n){switch(n){case 5126:return Rx;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Ix;case 35675:return Ux;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return zx;case 36294:return Gx;case 36295:return Hx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}function $x(n,t){n.uniform1fv(this.addr,t)}function Kx(n,t){const e=ra(t,this.size,2);n.uniform2fv(this.addr,e)}function Zx(n,t){const e=ra(t,this.size,3);n.uniform3fv(this.addr,e)}function Jx(n,t){const e=ra(t,this.size,4);n.uniform4fv(this.addr,e)}function Qx(n,t){const e=ra(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function t3(n,t){const e=ra(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function e3(n,t){const e=ra(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function n3(n,t){n.uniform1iv(this.addr,t)}function i3(n,t){n.uniform2iv(this.addr,t)}function s3(n,t){n.uniform3iv(this.addr,t)}function r3(n,t){n.uniform4iv(this.addr,t)}function a3(n,t){n.uniform1uiv(this.addr,t)}function o3(n,t){n.uniform2uiv(this.addr,t)}function l3(n,t){n.uniform3uiv(this.addr,t)}function c3(n,t){n.uniform4uiv(this.addr,t)}function h3(n,t,e){const i=this.cache,s=t.length,r=Ul(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Gm,r[a])}function u3(n,t,e){const i=this.cache,s=t.length,r=Ul(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vm,r[a])}function d3(n,t,e){const i=this.cache,s=t.length,r=Ul(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wm,r[a])}function f3(n,t,e){const i=this.cache,s=t.length,r=Ul(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hm,r[a])}function p3(n){switch(n){case 5126:return $x;case 35664:return Kx;case 35665:return Zx;case 35666:return Jx;case 35674:return Qx;case 35675:return t3;case 35676:return e3;case 5124:case 35670:return n3;case 35667:case 35671:return i3;case 35668:case 35672:return s3;case 35669:case 35673:return r3;case 5125:return a3;case 36294:return o3;case 36295:return l3;case 36296:return c3;case 35678:case 36198:case 36298:case 36306:case 35682:return h3;case 35679:case 36299:case 36307:return u3;case 35680:case 36300:case 36308:case 36293:return d3;case 36289:case 36303:case 36311:case 36292:return f3}}class m3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jx(e.type)}}class g3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p3(e.type)}}class _3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Xc=/(\w+)(\])?(\[|\.)?/g;function kf(n,t){n.seq.push(t),n.map[t.id]=t}function v3(n,t,e){const i=n.name,s=i.length;for(Xc.lastIndex=0;;){const r=Xc.exec(i),a=Xc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kf(e,c===void 0?new m3(o,n,t):new g3(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new _3(o),kf(e,u)),e=u}}}class Zo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);v3(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function zf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const x3=37297;let M3=0;function S3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function y3(n){const t=ee.getPrimaries(ee.workingColorSpace),e=ee.getPrimaries(n);let i;switch(t===e?i="":t===fl&&e===dl?i="LinearDisplayP3ToLinearSRGB":t===dl&&e===fl&&(i="LinearSRGBToLinearDisplayP3"),n){case ws:case Il:return[i,"LinearTransferOETF"];case Mi:case zu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Gf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+S3(n.getShaderSource(t),a)}else return s}function E3(n,t){const e=y3(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function b3(n,t){let e;switch(t){case k_:e="Linear";break;case z_:e="Reinhard";break;case G_:e="Cineon";break;case H_:e="ACESFilmic";break;case W_:e="AgX";break;case X_:e="Neutral";break;case V_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wo=new N;function A3(){ee.getLuminanceCoefficients(wo);const n=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function w3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function C3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ta(n){return n!==""}function Hf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const R3=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(n){return n.replace(R3,L3)}const P3=new Map;function L3(n,t){let e=Ut[t];if(e===void 0){const i=P3.get(t);if(i!==void 0)e=Ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return au(e)}const D3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(n){return n.replace(D3,I3)}function I3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function U3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pm?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===v_?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function N3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case kr:case zr:t="ENVMAP_TYPE_CUBE";break;case Dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F3(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zr:t="ENVMAP_MODE_REFRACTION";break}return t}function O3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mm:t="ENVMAP_BLENDING_MULTIPLY";break;case O_:t="ENVMAP_BLENDING_MIX";break;case B_:t="ENVMAP_BLENDING_ADD";break}return t}function B3(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function k3(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=U3(e),c=N3(e),h=F3(e),u=O3(e),d=B3(e),m=T3(e),g=w3(r),_=s.createProgram();let p,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ta).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ta).join(`
`),f.length>0&&(f+=`
`)):(p=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),f=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?Ut.tonemapping_pars_fragment:"",e.toneMapping!==_s?b3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,E3("linearToOutputTexel",e.outputColorSpace),A3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=au(a),a=Hf(a,e),a=Vf(a,e),o=au(o),o=Hf(o,e),o=Vf(o,e),a=Wf(a),o=Wf(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=E+p+a,A=E+f+o,L=zf(s,s.VERTEX_SHADER,y),C=zf(s,s.FRAGMENT_SHADER,A);s.attachShader(_,L),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(S){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(L).trim(),V=s.getShaderInfoLog(C).trim();let j=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,L,C);else{const $=Gf(s,L,"vertex"),z=Gf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+H+`
`+$+`
`+z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||V==="")&&(k=!1);k&&(S.diagnostics={runnable:j,programLog:H,vertexShader:{log:B,prefix:p},fragmentShader:{log:V,prefix:f}})}s.deleteShader(L),s.deleteShader(C),I=new Zo(s,_),Z=C3(s,_)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let Z;this.getAttributes=function(){return Z===void 0&&T(this),Z};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,x3)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=C,this}let z3=0;class G3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new H3(t),e.set(t,i)),i}}class H3{constructor(t){this.id=z3++,this.code=t,this.usedTimes=0}}function V3(n,t,e,i,s,r,a){const o=new Pm,l=new G3,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,m=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,S,H,B,V){const j=B.fog,k=V.geometry,$=v.isMeshStandardMaterial?B.environment:null,z=(v.isMeshStandardMaterial?e:t).get(v.envMap||$),ot=z&&z.mapping===Dl?z.image.height:null,et=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const at=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Kt=at!==void 0?at.length:0;let ie=0;k.morphAttributes.position!==void 0&&(ie=1),k.morphAttributes.normal!==void 0&&(ie=2),k.morphAttributes.color!==void 0&&(ie=3);let W,J,_t,ut;if(et){const pn=yi[et];W=pn.vertexShader,J=pn.fragmentShader}else W=v.vertexShader,J=v.fragmentShader,l.update(v),_t=l.getVertexShaderID(v),ut=l.getFragmentShaderID(v);const Dt=n.getRenderTarget(),Tt=V.isInstancedMesh===!0,zt=V.isBatchedMesh===!0,oe=!!v.map,Gt=!!v.matcap,w=!!z,An=!!v.aoMap,Bt=!!v.lightMap,qt=!!v.bumpMap,Ct=!!v.normalMap,ge=!!v.displacementMap,Lt=!!v.emissiveMap,b=!!v.metalnessMap,x=!!v.roughnessMap,U=v.anisotropy>0,q=v.clearcoat>0,K=v.dispersion>0,X=v.iridescence>0,St=v.sheen>0,it=v.transmission>0,dt=U&&!!v.anisotropyMap,Yt=q&&!!v.clearcoatMap,Q=q&&!!v.clearcoatNormalMap,ft=q&&!!v.clearcoatRoughnessMap,Rt=X&&!!v.iridescenceMap,Pt=X&&!!v.iridescenceThicknessMap,pt=St&&!!v.sheenColorMap,kt=St&&!!v.sheenRoughnessMap,It=!!v.specularMap,ue=!!v.specularColorMap,R=!!v.specularIntensityMap,lt=it&&!!v.transmissionMap,G=it&&!!v.thicknessMap,Y=!!v.gradientMap,st=!!v.alphaMap,ct=v.alphaTest>0,Ht=!!v.alphaHash,Oe=!!v.extensions;let fn=_s;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(fn=n.toneMapping);const Zt={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:J,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:ut,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:zt,batchingColor:zt&&V._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&V.instanceColor!==null,instancingMorph:Tt&&V.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ws,alphaToCoverage:!!v.alphaToCoverage,map:oe,matcap:Gt,envMap:w,envMapMode:w&&z.mapping,envMapCubeUVHeight:ot,aoMap:An,lightMap:Bt,bumpMap:qt,normalMap:Ct,displacementMap:m&&ge,emissiveMap:Lt,normalMapObjectSpace:Ct&&v.normalMapType===K_,normalMapTangentSpace:Ct&&v.normalMapType===$_,metalnessMap:b,roughnessMap:x,anisotropy:U,anisotropyMap:dt,clearcoat:q,clearcoatMap:Yt,clearcoatNormalMap:Q,clearcoatRoughnessMap:ft,dispersion:K,iridescence:X,iridescenceMap:Rt,iridescenceThicknessMap:Pt,sheen:St,sheenColorMap:pt,sheenRoughnessMap:kt,specularMap:It,specularColorMap:ue,specularIntensityMap:R,transmission:it,transmissionMap:lt,thicknessMap:G,gradientMap:Y,opaque:v.transparent===!1&&v.blending===Ir&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:Ht,combine:v.combine,mapUv:oe&&p(v.map.channel),aoMapUv:An&&p(v.aoMap.channel),lightMapUv:Bt&&p(v.lightMap.channel),bumpMapUv:qt&&p(v.bumpMap.channel),normalMapUv:Ct&&p(v.normalMap.channel),displacementMapUv:ge&&p(v.displacementMap.channel),emissiveMapUv:Lt&&p(v.emissiveMap.channel),metalnessMapUv:b&&p(v.metalnessMap.channel),roughnessMapUv:x&&p(v.roughnessMap.channel),anisotropyMapUv:dt&&p(v.anisotropyMap.channel),clearcoatMapUv:Yt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:Q&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:kt&&p(v.sheenRoughnessMap.channel),specularMapUv:It&&p(v.specularMap.channel),specularColorMapUv:ue&&p(v.specularColorMap.channel),specularIntensityMapUv:R&&p(v.specularIntensityMap.channel),transmissionMapUv:lt&&p(v.transmissionMap.channel),thicknessMapUv:G&&p(v.thicknessMap.channel),alphaMapUv:st&&p(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ct||U),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(oe||st),fog:!!j,useFog:v.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:V.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:ie,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:fn,decodeVideoTexture:oe&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bi,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Oe&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&v.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function E(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const H in v.defines)S.push(H),S.push(v.defines[H]);return v.isRawShaderMaterial===!1&&(y(S,v),A(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function A(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),v.push(o.mask)}function L(v){const S=_[v.type];let H;if(S){const B=yi[S];H=T1.clone(B.uniforms)}else H=v.uniforms;return H}function C(v,S){let H;for(let B=0,V=h.length;B<V;B++){const j=h[B];if(j.cacheKey===S){H=j,++H.usedTimes;break}}return H===void 0&&(H=new k3(n,S,v,r),h.push(H)),H}function T(v){if(--v.usedTimes===0){const S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function I(v){l.remove(v)}function Z(){l.dispose()}return{getParameters:f,getProgramCacheKey:E,getUniforms:L,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:Z}}function W3(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function X3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,m,g,_,p){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=p),t++,f}function o(u,d,m,g,_,p){const f=a(u,d,m,g,_,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,d,m,g,_,p){const f=a(u,d,m,g,_,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||X3),i.length>1&&i.sort(d||qf),s.length>1&&s.sort(d||qf)}function h(){for(let u=t,d=n.length;u<d;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function q3(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Yf,n.set(i,[a])):s>=r.length?(a=new Yf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Y3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Wt};break;case"SpotLight":e={position:new N,direction:new N,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function j3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let $3=0;function K3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Z3(n){const t=new Y3,e=j3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new pe,a=new pe;function o(c){let h=0,u=0,d=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let m=0,g=0,_=0,p=0,f=0,E=0,y=0,A=0,L=0,C=0,T=0;c.sort(K3);for(let Z=0,v=c.length;Z<v;Z++){const S=c[Z],H=S.color,B=S.intensity,V=S.distance,j=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=H.r*B,u+=H.g*B,d+=H.b*B;else if(S.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(S.sh.coefficients[k],B);T++}else if(S.isDirectionalLight){const k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const $=S.shadow,z=e.get(S);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=S.shadow.matrix,E++}i.directional[m]=k,m++}else if(S.isSpotLight){const k=t.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(H).multiplyScalar(B),k.distance=V,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,i.spot[_]=k;const $=S.shadow;if(S.map&&(i.spotLightMap[L]=S.map,L++,$.updateMatrices(S),S.castShadow&&C++),i.spotLightMatrix[_]=$.matrix,S.castShadow){const z=e.get(S);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=j,A++}_++}else if(S.isRectAreaLight){const k=t.get(S);k.color.copy(H).multiplyScalar(B),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),i.rectArea[p]=k,p++}else if(S.isPointLight){const k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){const $=S.shadow,z=e.get(S);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=S.shadow.matrix,y++}i.point[g]=k,g++}else if(S.isHemisphereLight){const k=t.get(S);k.skyColor.copy(S.color).multiplyScalar(B),k.groundColor.copy(S.groundColor).multiplyScalar(B),i.hemi[f]=k,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=nt.LTC_FLOAT_1,i.rectAreaLTC2=nt.LTC_FLOAT_2):(i.rectAreaLTC1=nt.LTC_HALF_1,i.rectAreaLTC2=nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const I=i.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==p||I.hemiLength!==f||I.numDirectionalShadows!==E||I.numPointShadows!==y||I.numSpotShadows!==A||I.numSpotMaps!==L||I.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=A+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=p,I.hemiLength=f,I.numDirectionalShadows=E,I.numPointShadows=y,I.numSpotShadows=A,I.numSpotMaps=L,I.numLightProbes=T,i.version=$3++)}function l(c,h){let u=0,d=0,m=0,g=0,_=0;const p=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const y=c[f];if(y.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(y.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const A=i.rectArea[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const A=i.hemi[_];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function jf(n){const t=new Z3(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function J3(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new jf(n),t.set(s,[o])):r>=a.length?(o=new jf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Q3 extends ia{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tM extends ia{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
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
}`;function iM(n,t,e){let i=new Om;const s=new ae,r=new ae,a=new Ue,o=new Q3({depthPacking:j_}),l=new tM,c={},h=e.maxTextureSize,u={[Ss]:Sn,[Sn]:Ss,[bi]:bi},d=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:eM,fragmentShader:nM}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Mn(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pm;let f=this.type;this.render=function(C,T,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const Z=n.getRenderTarget(),v=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),H=n.state;H.setBlending(gs),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=f!==Xi&&this.type===Xi,V=f===Xi&&this.type!==Xi;for(let j=0,k=C.length;j<k;j++){const $=C[j],z=$.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const ot=z.getFrameExtents();if(s.multiply(ot),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,z.mapSize.y=r.y)),z.map===null||B===!0||V===!0){const at=this.type!==Xi?{minFilter:xn,magFilter:xn}:{};z.map!==null&&z.map.dispose(),z.map=new nr(s.x,s.y,at),z.map.texture.name=$.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const et=z.getViewportCount();for(let at=0;at<et;at++){const Kt=z.getViewport(at);a.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),H.viewport(a),z.updateMatrices($,at),i=z.getFrustum(),A(T,I,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===Xi&&E(z,I),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(Z,v,S)};function E(C,T){const I=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new nr(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,I,d,_,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,I,m,_,null)}function y(C,T,I,Z){let v=null;const S=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(S!==void 0)v=S;else if(v=I.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=v.uuid,B=T.uuid;let V=c[H];V===void 0&&(V={},c[H]=V);let j=V[B];j===void 0&&(j=v.clone(),V[B]=j,T.addEventListener("dispose",L)),v=j}if(v.visible=T.visible,v.wireframe=T.wireframe,Z===Xi?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const H=n.properties.get(v);H.light=I}return v}function A(C,T,I,Z,v){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Xi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const B=t.update(C),V=C.material;if(Array.isArray(V)){const j=B.groups;for(let k=0,$=j.length;k<$;k++){const z=j[k],ot=V[z.materialIndex];if(ot&&ot.visible){const et=y(C,ot,Z,v);C.onBeforeShadow(n,C,T,I,B,et,z),n.renderBufferDirect(I,null,B,et,C,z),C.onAfterShadow(n,C,T,I,B,et,z)}}}else if(V.visible){const j=y(C,V,Z,v);C.onBeforeShadow(n,C,T,I,B,j,null),n.renderBufferDirect(I,null,B,j,C,null),C.onAfterShadow(n,C,T,I,B,j,null)}}const H=C.children;for(let B=0,V=H.length;B<V;B++)A(H[B],T,I,Z,v)}function L(C){C.target.removeEventListener("dispose",L);for(const I in c){const Z=c[I],v=C.target.uuid;v in Z&&(Z[v].dispose(),delete Z[v])}}}const sM={[yh]:Eh,[bh]:wh,[Ah]:Ch,[Br]:Th,[Eh]:yh,[wh]:bh,[Ch]:Ah,[Th]:Br};function rM(n){function t(){let R=!1;const lt=new Ue;let G=null;const Y=new Ue(0,0,0,0);return{setMask:function(st){G!==st&&!R&&(n.colorMask(st,st,st,st),G=st)},setLocked:function(st){R=st},setClear:function(st,ct,Ht,Oe,fn){fn===!0&&(st*=Oe,ct*=Oe,Ht*=Oe),lt.set(st,ct,Ht,Oe),Y.equals(lt)===!1&&(n.clearColor(st,ct,Ht,Oe),Y.copy(lt))},reset:function(){R=!1,G=null,Y.set(-1,0,0,0)}}}function e(){let R=!1,lt=!1,G=null,Y=null,st=null;return{setReversed:function(ct){lt=ct},setTest:function(ct){ct?_t(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(ct){G!==ct&&!R&&(n.depthMask(ct),G=ct)},setFunc:function(ct){if(lt&&(ct=sM[ct]),Y!==ct){switch(ct){case yh:n.depthFunc(n.NEVER);break;case Eh:n.depthFunc(n.ALWAYS);break;case bh:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case Ah:n.depthFunc(n.EQUAL);break;case Th:n.depthFunc(n.GEQUAL);break;case wh:n.depthFunc(n.GREATER);break;case Ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=ct}},setLocked:function(ct){R=ct},setClear:function(ct){st!==ct&&(n.clearDepth(ct),st=ct)},reset:function(){R=!1,G=null,Y=null,st=null}}}function i(){let R=!1,lt=null,G=null,Y=null,st=null,ct=null,Ht=null,Oe=null,fn=null;return{setTest:function(Zt){R||(Zt?_t(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(Zt){lt!==Zt&&!R&&(n.stencilMask(Zt),lt=Zt)},setFunc:function(Zt,pn,ki){(G!==Zt||Y!==pn||st!==ki)&&(n.stencilFunc(Zt,pn,ki),G=Zt,Y=pn,st=ki)},setOp:function(Zt,pn,ki){(ct!==Zt||Ht!==pn||Oe!==ki)&&(n.stencilOp(Zt,pn,ki),ct=Zt,Ht=pn,Oe=ki)},setLocked:function(Zt){R=Zt},setClear:function(Zt){fn!==Zt&&(n.clearStencil(Zt),fn=Zt)},reset:function(){R=!1,lt=null,G=null,Y=null,st=null,ct=null,Ht=null,Oe=null,fn=null}}}const s=new t,r=new e,a=new i,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],m=null,g=!1,_=null,p=null,f=null,E=null,y=null,A=null,L=null,C=new Wt(0,0,0),T=0,I=!1,Z=null,v=null,S=null,H=null,B=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,k=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec($)[1]),j=k>=1):$.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),j=k>=2);let z=null,ot={};const et=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),Kt=new Ue().fromArray(et),ie=new Ue().fromArray(at);function W(R,lt,G,Y){const st=new Uint8Array(4),ct=n.createTexture();n.bindTexture(R,ct),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<G;Ht++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(lt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return ct}const J={};J[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_t(n.DEPTH_TEST),r.setFunc(Br),Bt(!1),qt(nf),_t(n.CULL_FACE),w(gs);function _t(R){c[R]!==!0&&(n.enable(R),c[R]=!0)}function ut(R){c[R]!==!1&&(n.disable(R),c[R]=!1)}function Dt(R,lt){return h[R]!==lt?(n.bindFramebuffer(R,lt),h[R]=lt,R===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=lt),R===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Tt(R,lt){let G=d,Y=!1;if(R){G=u.get(lt),G===void 0&&(G=[],u.set(lt,G));const st=R.textures;if(G.length!==st.length||G[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Ht=st.length;ct<Ht;ct++)G[ct]=n.COLOR_ATTACHMENT0+ct;G.length=st.length,Y=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,Y=!0);Y&&n.drawBuffers(G)}function zt(R){return m!==R?(n.useProgram(R),m=R,!0):!1}const oe={[Ws]:n.FUNC_ADD,[M_]:n.FUNC_SUBTRACT,[S_]:n.FUNC_REVERSE_SUBTRACT};oe[y_]=n.MIN,oe[E_]=n.MAX;const Gt={[b_]:n.ZERO,[A_]:n.ONE,[T_]:n.SRC_COLOR,[Mh]:n.SRC_ALPHA,[D_]:n.SRC_ALPHA_SATURATE,[P_]:n.DST_COLOR,[C_]:n.DST_ALPHA,[w_]:n.ONE_MINUS_SRC_COLOR,[Sh]:n.ONE_MINUS_SRC_ALPHA,[L_]:n.ONE_MINUS_DST_COLOR,[R_]:n.ONE_MINUS_DST_ALPHA,[I_]:n.CONSTANT_COLOR,[U_]:n.ONE_MINUS_CONSTANT_COLOR,[N_]:n.CONSTANT_ALPHA,[F_]:n.ONE_MINUS_CONSTANT_ALPHA};function w(R,lt,G,Y,st,ct,Ht,Oe,fn,Zt){if(R===gs){g===!0&&(ut(n.BLEND),g=!1);return}if(g===!1&&(_t(n.BLEND),g=!0),R!==x_){if(R!==_||Zt!==I){if((p!==Ws||y!==Ws)&&(n.blendEquation(n.FUNC_ADD),p=Ws,y=Ws),Zt)switch(R){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.ONE,n.ONE);break;case sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}f=null,E=null,A=null,L=null,C.set(0,0,0),T=0,_=R,I=Zt}return}st=st||lt,ct=ct||G,Ht=Ht||Y,(lt!==p||st!==y)&&(n.blendEquationSeparate(oe[lt],oe[st]),p=lt,y=st),(G!==f||Y!==E||ct!==A||Ht!==L)&&(n.blendFuncSeparate(Gt[G],Gt[Y],Gt[ct],Gt[Ht]),f=G,E=Y,A=ct,L=Ht),(Oe.equals(C)===!1||fn!==T)&&(n.blendColor(Oe.r,Oe.g,Oe.b,fn),C.copy(Oe),T=fn),_=R,I=!1}function An(R,lt){R.side===bi?ut(n.CULL_FACE):_t(n.CULL_FACE);let G=R.side===Sn;lt&&(G=!G),Bt(G),R.blending===Ir&&R.transparent===!1?w(gs):w(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),s.setMask(R.colorWrite);const Y=R.stencilWrite;a.setTest(Y),Y&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ge(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(R){Z!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),Z=R)}function qt(R){R!==g_?(_t(n.CULL_FACE),R!==v&&(R===nf?n.cullFace(n.BACK):R===__?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),v=R}function Ct(R){R!==S&&(j&&n.lineWidth(R),S=R)}function ge(R,lt,G){R?(_t(n.POLYGON_OFFSET_FILL),(H!==lt||B!==G)&&(n.polygonOffset(lt,G),H=lt,B=G)):ut(n.POLYGON_OFFSET_FILL)}function Lt(R){R?_t(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function b(R){R===void 0&&(R=n.TEXTURE0+V-1),z!==R&&(n.activeTexture(R),z=R)}function x(R,lt,G){G===void 0&&(z===null?G=n.TEXTURE0+V-1:G=z);let Y=ot[G];Y===void 0&&(Y={type:void 0,texture:void 0},ot[G]=Y),(Y.type!==R||Y.texture!==lt)&&(z!==G&&(n.activeTexture(G),z=G),n.bindTexture(R,lt||J[R]),Y.type=R,Y.texture=lt)}function U(){const R=ot[z];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function K(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function it(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ft(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Rt(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Pt(R){Kt.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Kt.copy(R))}function pt(R){ie.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ie.copy(R))}function kt(R,lt){let G=l.get(lt);G===void 0&&(G=new WeakMap,l.set(lt,G));let Y=G.get(R);Y===void 0&&(Y=n.getUniformBlockIndex(lt,R.name),G.set(R,Y))}function It(R,lt){const Y=l.get(lt).get(R);o.get(lt)!==Y&&(n.uniformBlockBinding(lt,Y,R.__bindingPointIndex),o.set(lt,Y))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},z=null,ot={},h={},u=new WeakMap,d=[],m=null,g=!1,_=null,p=null,f=null,E=null,y=null,A=null,L=null,C=new Wt(0,0,0),T=0,I=!1,Z=null,v=null,S=null,H=null,B=null,Kt.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:_t,disable:ut,bindFramebuffer:Dt,drawBuffers:Tt,useProgram:zt,setBlending:w,setMaterial:An,setFlipSided:Bt,setCullFace:qt,setLineWidth:Ct,setPolygonOffset:ge,setScissorTest:Lt,activeTexture:b,bindTexture:x,unbindTexture:U,compressedTexImage2D:q,compressedTexImage3D:K,texImage2D:ft,texImage3D:Rt,updateUBOMapping:kt,uniformBlockBinding:It,texStorage2D:Yt,texStorage3D:Q,texSubImage2D:X,texSubImage3D:St,compressedTexSubImage2D:it,compressedTexSubImage3D:dt,scissor:Pt,viewport:pt,reset:ue}}function $f(n,t,e,i){const s=aM(i);switch(e){case Mm:return n*t;case ym:return n*t;case Em:return n*t*2;case Fu:return n*t/s.components*s.byteLength;case Ou:return n*t/s.components*s.byteLength;case bm:return n*t*2/s.components*s.byteLength;case Bu:return n*t*2/s.components*s.byteLength;case Sm:return n*t*3/s.components*s.byteLength;case li:return n*t*4/s.components*s.byteLength;case ku:return n*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uh:case Fh:return Math.max(n,16)*Math.max(t,8)/4;case Ih:case Nh:return Math.max(n,8)*Math.max(t,8)/2;case Oh:case Bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $o:case tu:case eu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Am:case nu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case iu:case su:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function aM(n){switch(n){case Qi:case _m:return{byteLength:1,components:1};case Oa:case vm:case Va:return{byteLength:2,components:1};case Uu:case Nu:return{byteLength:2,components:4};case er:case Iu:case Ti:return{byteLength:4,components:1};case xm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function oM(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return m?new OffscreenCanvas(b,x):ml("canvas")}function _(b,x,U){let q=1;const K=Lt(b);if((K.width>U||K.height>U)&&(q=U/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const X=Math.floor(q*K.width),St=Math.floor(q*K.height);u===void 0&&(u=g(X,St));const it=x?g(X,St):u;return it.width=X,it.height=St,it.getContext("2d").drawImage(b,0,0,X,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+St+")."),it}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function p(b){return b.generateMipmaps&&b.minFilter!==xn&&b.minFilter!==In}function f(b){n.generateMipmap(b)}function E(b,x,U,q,K=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=x;if(x===n.RED&&(U===n.FLOAT&&(X=n.R32F),U===n.HALF_FLOAT&&(X=n.R16F),U===n.UNSIGNED_BYTE&&(X=n.R8)),x===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.R8UI),U===n.UNSIGNED_SHORT&&(X=n.R16UI),U===n.UNSIGNED_INT&&(X=n.R32UI),U===n.BYTE&&(X=n.R8I),U===n.SHORT&&(X=n.R16I),U===n.INT&&(X=n.R32I)),x===n.RG&&(U===n.FLOAT&&(X=n.RG32F),U===n.HALF_FLOAT&&(X=n.RG16F),U===n.UNSIGNED_BYTE&&(X=n.RG8)),x===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RG8UI),U===n.UNSIGNED_SHORT&&(X=n.RG16UI),U===n.UNSIGNED_INT&&(X=n.RG32UI),U===n.BYTE&&(X=n.RG8I),U===n.SHORT&&(X=n.RG16I),U===n.INT&&(X=n.RG32I)),x===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RGB8UI),U===n.UNSIGNED_SHORT&&(X=n.RGB16UI),U===n.UNSIGNED_INT&&(X=n.RGB32UI),U===n.BYTE&&(X=n.RGB8I),U===n.SHORT&&(X=n.RGB16I),U===n.INT&&(X=n.RGB32I)),x===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),U===n.UNSIGNED_INT&&(X=n.RGBA32UI),U===n.BYTE&&(X=n.RGBA8I),U===n.SHORT&&(X=n.RGBA16I),U===n.INT&&(X=n.RGBA32I)),x===n.RGB&&U===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),x===n.RGBA){const St=K?ul:ee.getTransfer(q);U===n.FLOAT&&(X=n.RGBA32F),U===n.HALF_FLOAT&&(X=n.RGBA16F),U===n.UNSIGNED_BYTE&&(X=St===ve?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(b,x){let U;return b?x===null||x===er||x===Gr?U=n.DEPTH24_STENCIL8:x===Ti?U=n.DEPTH32F_STENCIL8:x===Oa&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===er||x===Gr?U=n.DEPTH_COMPONENT24:x===Ti?U=n.DEPTH_COMPONENT32F:x===Oa&&(U=n.DEPTH_COMPONENT16),U}function A(b,x){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==xn&&b.minFilter!==In?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function L(b){const x=b.target;x.removeEventListener("dispose",L),T(x),x.isVideoTexture&&h.delete(x)}function C(b){const x=b.target;x.removeEventListener("dispose",C),Z(x)}function T(b){const x=i.get(b);if(x.__webglInit===void 0)return;const U=b.source,q=d.get(U);if(q){const K=q[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&I(b),Object.keys(q).length===0&&d.delete(U)}i.remove(b)}function I(b){const x=i.get(b);n.deleteTexture(x.__webglTexture);const U=b.source,q=d.get(U);delete q[x.__cacheKey],a.memory.textures--}function Z(b){const x=i.get(b);if(b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let K=0;K<x.__webglFramebuffer[q].length;K++)n.deleteFramebuffer(x.__webglFramebuffer[q][K]);else n.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)n.deleteFramebuffer(x.__webglFramebuffer[q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const U=b.textures;for(let q=0,K=U.length;q<K;q++){const X=i.get(U[q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(U[q])}i.remove(b)}let v=0;function S(){v=0}function H(){const b=v;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),v+=1,b}function B(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function V(b,x){const U=i.get(b);if(b.isVideoTexture&&Ct(b),b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){const q=b.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(U,b,x);return}}e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+x)}function j(b,x){const U=i.get(b);if(b.version>0&&U.__version!==b.version){ie(U,b,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+x)}function k(b,x){const U=i.get(b);if(b.version>0&&U.__version!==b.version){ie(U,b,x);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+x)}function $(b,x){const U=i.get(b);if(b.version>0&&U.__version!==b.version){W(U,b,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+x)}const z={[Lh]:n.REPEAT,[qs]:n.CLAMP_TO_EDGE,[Dh]:n.MIRRORED_REPEAT},ot={[xn]:n.NEAREST,[q_]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[gc]:n.LINEAR_MIPMAP_NEAREST,[Ys]:n.LINEAR_MIPMAP_LINEAR},et={[Z_]:n.NEVER,[i1]:n.ALWAYS,[J_]:n.LESS,[Tm]:n.LEQUAL,[Q_]:n.EQUAL,[n1]:n.GEQUAL,[t1]:n.GREATER,[e1]:n.NOTEQUAL};function at(b,x){if(x.type===Ti&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===In||x.magFilter===gc||x.magFilter===ao||x.magFilter===Ys||x.minFilter===In||x.minFilter===gc||x.minFilter===ao||x.minFilter===Ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,z[x.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,z[x.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,z[x.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ot[x.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ot[x.minFilter]),x.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===xn||x.minFilter!==ao&&x.minFilter!==Ys||x.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Kt(b,x){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",L));const q=x.source;let K=d.get(q);K===void 0&&(K={},d.set(q,K));const X=B(x);if(X!==b.__cacheKey){K[X]===void 0&&(K[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),K[X].usedTimes++;const St=K[b.__cacheKey];St!==void 0&&(K[b.__cacheKey].usedTimes--,St.usedTimes===0&&I(x)),b.__cacheKey=X,b.__webglTexture=K[X].texture}return U}function ie(b,x,U){let q=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=n.TEXTURE_3D);const K=Kt(b,x),X=x.source;e.bindTexture(q,b.__webglTexture,n.TEXTURE0+U);const St=i.get(X);if(X.version!==St.__version||K===!0){e.activeTexture(n.TEXTURE0+U);const it=ee.getPrimaries(ee.workingColorSpace),dt=x.colorSpace===ps?null:ee.getPrimaries(x.colorSpace),Yt=x.colorSpace===ps||it===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Q=_(x.image,!1,s.maxTextureSize);Q=ge(x,Q);const ft=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type);let Pt=E(x.internalFormat,ft,Rt,x.colorSpace,x.isVideoTexture);at(q,x);let pt;const kt=x.mipmaps,It=x.isVideoTexture!==!0,ue=St.__version===void 0||K===!0,R=X.dataReady,lt=A(x,Q);if(x.isDepthTexture)Pt=y(x.format===Hr,x.type),ue&&(It?e.texStorage2D(n.TEXTURE_2D,1,Pt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,Pt,Q.width,Q.height,0,ft,Rt,null));else if(x.isDataTexture)if(kt.length>0){It&&ue&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,kt[0].width,kt[0].height);for(let G=0,Y=kt.length;G<Y;G++)pt=kt[G],It?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,Rt,pt.data):e.texImage2D(n.TEXTURE_2D,G,Pt,pt.width,pt.height,0,ft,Rt,pt.data);x.generateMipmaps=!1}else It?(ue&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,Q.width,Q.height),R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,ft,Rt,Q.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,Q.width,Q.height,0,ft,Rt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){It&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Pt,kt[0].width,kt[0].height,Q.depth);for(let G=0,Y=kt.length;G<Y;G++)if(pt=kt[G],x.format!==li)if(ft!==null)if(It){if(R)if(x.layerUpdates.size>0){const st=$f(pt.width,pt.height,x.format,x.type);for(const ct of x.layerUpdates){const Ht=pt.data.subarray(ct*st/pt.data.BYTES_PER_ELEMENT,(ct+1)*st/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,ct,pt.width,pt.height,1,ft,Ht,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,pt.width,pt.height,Q.depth,ft,pt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Pt,pt.width,pt.height,Q.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?R&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,pt.width,pt.height,Q.depth,ft,Rt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,G,Pt,pt.width,pt.height,Q.depth,0,ft,Rt,pt.data)}else{It&&ue&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,kt[0].width,kt[0].height);for(let G=0,Y=kt.length;G<Y;G++)pt=kt[G],x.format!==li?ft!==null?It?R&&e.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,G,Pt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,Rt,pt.data):e.texImage2D(n.TEXTURE_2D,G,Pt,pt.width,pt.height,0,ft,Rt,pt.data)}else if(x.isDataArrayTexture)if(It){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Pt,Q.width,Q.height,Q.depth),R)if(x.layerUpdates.size>0){const G=$f(Q.width,Q.height,x.format,x.type);for(const Y of x.layerUpdates){const st=Q.data.subarray(Y*G/Q.data.BYTES_PER_ELEMENT,(Y+1)*G/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,Q.width,Q.height,1,ft,Rt,st)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,Rt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,Q.width,Q.height,Q.depth,0,ft,Rt,Q.data);else if(x.isData3DTexture)It?(ue&&e.texStorage3D(n.TEXTURE_3D,lt,Pt,Q.width,Q.height,Q.depth),R&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,Rt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,Q.width,Q.height,Q.depth,0,ft,Rt,Q.data);else if(x.isFramebufferTexture){if(ue)if(It)e.texStorage2D(n.TEXTURE_2D,lt,Pt,Q.width,Q.height);else{let G=Q.width,Y=Q.height;for(let st=0;st<lt;st++)e.texImage2D(n.TEXTURE_2D,st,Pt,G,Y,0,ft,Rt,null),G>>=1,Y>>=1}}else if(kt.length>0){if(It&&ue){const G=Lt(kt[0]);e.texStorage2D(n.TEXTURE_2D,lt,Pt,G.width,G.height)}for(let G=0,Y=kt.length;G<Y;G++)pt=kt[G],It?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,ft,Rt,pt):e.texImage2D(n.TEXTURE_2D,G,Pt,ft,Rt,pt);x.generateMipmaps=!1}else if(It){if(ue){const G=Lt(Q);e.texStorage2D(n.TEXTURE_2D,lt,Pt,G.width,G.height)}R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Rt,Q)}else e.texImage2D(n.TEXTURE_2D,0,Pt,ft,Rt,Q);p(x)&&f(q),St.__version=X.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function W(b,x,U){if(x.image.length!==6)return;const q=Kt(b,x),K=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+U);const X=i.get(K);if(K.version!==X.__version||q===!0){e.activeTexture(n.TEXTURE0+U);const St=ee.getPrimaries(ee.workingColorSpace),it=x.colorSpace===ps?null:ee.getPrimaries(x.colorSpace),dt=x.colorSpace===ps||St===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Yt=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,ft=[];for(let Y=0;Y<6;Y++)!Yt&&!Q?ft[Y]=_(x.image[Y],!0,s.maxCubemapSize):ft[Y]=Q?x.image[Y].image:x.image[Y],ft[Y]=ge(x,ft[Y]);const Rt=ft[0],Pt=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),kt=E(x.internalFormat,Pt,pt,x.colorSpace),It=x.isVideoTexture!==!0,ue=X.__version===void 0||q===!0,R=K.dataReady;let lt=A(x,Rt);at(n.TEXTURE_CUBE_MAP,x);let G;if(Yt){It&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,kt,Rt.width,Rt.height);for(let Y=0;Y<6;Y++){G=ft[Y].mipmaps;for(let st=0;st<G.length;st++){const ct=G[st];x.format!==li?Pt!==null?It?R&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st,0,0,ct.width,ct.height,Pt,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st,kt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st,0,0,ct.width,ct.height,Pt,pt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st,kt,ct.width,ct.height,0,Pt,pt,ct.data)}}}else{if(G=x.mipmaps,It&&ue){G.length>0&&lt++;const Y=Lt(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,kt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Q){It?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ft[Y].width,ft[Y].height,Pt,pt,ft[Y].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,kt,ft[Y].width,ft[Y].height,0,Pt,pt,ft[Y].data);for(let st=0;st<G.length;st++){const Ht=G[st].image[Y].image;It?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st+1,0,0,Ht.width,Ht.height,Pt,pt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st+1,kt,Ht.width,Ht.height,0,Pt,pt,Ht.data)}}else{It?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Pt,pt,ft[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,kt,Pt,pt,ft[Y]);for(let st=0;st<G.length;st++){const ct=G[st];It?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st+1,0,0,Pt,pt,ct.image[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st+1,kt,Pt,pt,ct.image[Y])}}}p(x)&&f(n.TEXTURE_CUBE_MAP),X.__version=K.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function J(b,x,U,q,K,X){const St=r.convert(U.format,U.colorSpace),it=r.convert(U.type),dt=E(U.internalFormat,St,it,U.colorSpace);if(!i.get(x).__hasExternalTextures){const Q=Math.max(1,x.width>>X),ft=Math.max(1,x.height>>X);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,X,dt,Q,ft,x.depth,0,St,it,null):e.texImage2D(K,X,dt,Q,ft,0,St,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),qt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,K,i.get(U).__webglTexture,0,Bt(x)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,K,i.get(U).__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(b,x,U){if(n.bindRenderbuffer(n.RENDERBUFFER,b),x.depthBuffer){const q=x.depthTexture,K=q&&q.isDepthTexture?q.type:null,X=y(x.stencilBuffer,K),St=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=Bt(x);qt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,X,x.width,x.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,X,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,X,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,b)}else{const q=x.textures;for(let K=0;K<q.length;K++){const X=q[K],St=r.convert(X.format,X.colorSpace),it=r.convert(X.type),dt=E(X.internalFormat,St,it,X.colorSpace),Yt=Bt(x);U&&qt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,dt,x.width,x.height):qt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,dt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,dt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),V(x.depthTexture,0);const q=i.get(x.depthTexture).__webglTexture,K=Bt(x);if(x.depthTexture.format===Ur)qt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0);else if(x.depthTexture.format===Hr)qt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Dt(b){const x=i.get(b),U=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const q=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=q}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");ut(x.__webglFramebuffer,b)}else if(U){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=n.createRenderbuffer(),_t(x.__webglDepthbuffer[q],b,!1);else{const K=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,X)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),_t(x.__webglDepthbuffer,b,!1);else{const q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(b,x,U){const q=i.get(b);x!==void 0&&J(q.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Dt(b)}function zt(b){const x=b.texture,U=i.get(b),q=i.get(x);b.addEventListener("dispose",C);const K=b.textures,X=b.isWebGLCubeRenderTarget===!0,St=K.length>1;if(St||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=x.version,a.memory.textures++),X){U.__webglFramebuffer=[];for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer[it]=[];for(let dt=0;dt<x.mipmaps.length;dt++)U.__webglFramebuffer[it][dt]=n.createFramebuffer()}else U.__webglFramebuffer[it]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer=[];for(let it=0;it<x.mipmaps.length;it++)U.__webglFramebuffer[it]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(St)for(let it=0,dt=K.length;it<dt;it++){const Yt=i.get(K[it]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&qt(b)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){const dt=K[it];U.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[it]);const Yt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),ft=E(dt.internalFormat,Yt,Q,dt.colorSpace,b.isXRRenderTarget===!0),Rt=Bt(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,ft,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,U.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),at(n.TEXTURE_CUBE_MAP,x);for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)J(U.__webglFramebuffer[it][dt],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt);else J(U.__webglFramebuffer[it],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(x)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let it=0,dt=K.length;it<dt;it++){const Yt=K[it],Q=i.get(Yt);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture),at(n.TEXTURE_2D,Yt),J(U.__webglFramebuffer,b,Yt,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,0),p(Yt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(it=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,q.__webglTexture),at(it,x),x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)J(U.__webglFramebuffer[dt],b,x,n.COLOR_ATTACHMENT0,it,dt);else J(U.__webglFramebuffer,b,x,n.COLOR_ATTACHMENT0,it,0);p(x)&&f(it),e.unbindTexture()}b.depthBuffer&&Dt(b)}function oe(b){const x=b.textures;for(let U=0,q=x.length;U<q;U++){const K=x[U];if(p(K)){const X=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,St=i.get(K).__webglTexture;e.bindTexture(X,St),f(X),e.unbindTexture()}}}const Gt=[],w=[];function An(b){if(b.samples>0){if(qt(b)===!1){const x=b.textures,U=b.width,q=b.height;let K=n.COLOR_BUFFER_BIT;const X=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(b),it=x.length>1;if(it)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[dt]);const Yt=i.get(x[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,U,q,0,0,U,q,K,n.NEAREST),l===!0&&(Gt.length=0,w.length=0,Gt.push(n.COLOR_ATTACHMENT0+dt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Gt.push(X),w.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,w)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,St.__webglColorRenderbuffer[dt]);const Yt=i.get(x[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const x=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Bt(b){return Math.min(s.maxSamples,b.samples)}function qt(b){const x=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ct(b){const x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function ge(b,x){const U=b.colorSpace,q=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==ws&&U!==ps&&(ee.getTransfer(U)===ve?(q!==li||K!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),x}function Lt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=S,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=k,this.setTextureCube=$,this.rebindTextures=Tt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=qt}function lM(n,t){function e(i,s=ps){let r;const a=ee.getTransfer(s);if(i===Qi)return n.UNSIGNED_BYTE;if(i===Uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_m)return n.BYTE;if(i===vm)return n.SHORT;if(i===Oa)return n.UNSIGNED_SHORT;if(i===Iu)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Va)return n.HALF_FLOAT;if(i===Mm)return n.ALPHA;if(i===Sm)return n.RGB;if(i===li)return n.RGBA;if(i===ym)return n.LUMINANCE;if(i===Em)return n.LUMINANCE_ALPHA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===Fu)return n.RED;if(i===Ou)return n.RED_INTEGER;if(i===bm)return n.RG;if(i===Bu)return n.RG_INTEGER;if(i===ku)return n.RGBA_INTEGER;if(i===Xo||i===qo||i===Yo||i===jo)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ih||i===Uh||i===Nh||i===Fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oh||i===Bh||i===kh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oh||i===Bh)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zh||i===Gh||i===Hh||i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===jh||i===$h||i===Kh||i===Zh||i===Jh||i===Qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$h)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qh)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===tu||i===eu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Am||i===nu||i===iu||i===su)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class cM extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class $s extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hM={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new $s;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`;class fM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Li({vertexShader:uM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mn(new sa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pM extends ea{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null;const _=new fM,p=e.getContextAttributes();let f=null,E=null;const y=[],A=[],L=new ae;let C=null;const T=new ai;T.layers.enable(1),T.viewport=new Ue;const I=new ai;I.layers.enable(2),I.viewport=new Ue;const Z=[T,I],v=new cM;v.layers.enable(1),v.layers.enable(2);let S=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=y[W];return J===void 0&&(J=new qc,y[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=y[W];return J===void 0&&(J=new qc,y[W]=J),J.getGripSpace()},this.getHand=function(W){let J=y[W];return J===void 0&&(J=new qc,y[W]=J),J.getHandSpace()};function B(W){const J=A.indexOf(W.inputSource);if(J===-1)return;const _t=y[J];_t!==void 0&&(_t.update(W.inputSource,W.frame,c||a),_t.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let W=0;W<y.length;W++){const J=A[W];J!==null&&(A[W]=null,y[W].disconnect(J))}S=null,H=null,_.reset(),t.setRenderTarget(f),m=null,d=null,u=null,s=null,E=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new nr(m.framebufferWidth,m.framebufferHeight,{format:li,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,_t=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=p.stencil?Hr:Ur,_t=p.stencil?Gr:er);const Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new nr(d.textureWidth,d.textureHeight,{format:li,type:Qi,depthTexture:new zm(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(W){for(let J=0;J<W.removed.length;J++){const _t=W.removed[J],ut=A.indexOf(_t);ut>=0&&(A[ut]=null,y[ut].disconnect(_t))}for(let J=0;J<W.added.length;J++){const _t=W.added[J];let ut=A.indexOf(_t);if(ut===-1){for(let Tt=0;Tt<y.length;Tt++)if(Tt>=A.length){A.push(_t),ut=Tt;break}else if(A[Tt]===null){A[Tt]=_t,ut=Tt;break}if(ut===-1)break}const Dt=y[ut];Dt&&Dt.connect(_t)}}const k=new N,$=new N;function z(W,J,_t){k.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(_t.matrixWorld);const ut=k.distanceTo($),Dt=J.projectionMatrix.elements,Tt=_t.projectionMatrix.elements,zt=Dt[14]/(Dt[10]-1),oe=Dt[14]/(Dt[10]+1),Gt=(Dt[9]+1)/Dt[5],w=(Dt[9]-1)/Dt[5],An=(Dt[8]-1)/Dt[0],Bt=(Tt[8]+1)/Tt[0],qt=zt*An,Ct=zt*Bt,ge=ut/(-An+Bt),Lt=ge*-An;if(J.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Lt),W.translateZ(ge),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Dt[10]===-1)W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const b=zt+ge,x=oe+ge,U=qt-Lt,q=Ct+(ut-Lt),K=Gt*oe/x*b,X=w*oe/x*b;W.projectionMatrix.makePerspective(U,q,K,X,b,x),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ot(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,_t=W.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),v.near=I.near=T.near=J,v.far=I.far=T.far=_t,(S!==v.near||H!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,H=v.far);const ut=W.parent,Dt=v.cameras;ot(v,ut);for(let Tt=0;Tt<Dt.length;Tt++)ot(Dt[Tt],ut);Dt.length===2?z(v,T,I):v.projectionMatrix.copy(T.projectionMatrix),et(W,v,ut)};function et(W,J,_t){_t===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(_t.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ru*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let at=null;function Kt(W,J){if(h=J.getViewerPose(c||a),g=J,h!==null){const _t=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let ut=!1;_t.length!==v.cameras.length&&(v.cameras.length=0,ut=!0);for(let Tt=0;Tt<_t.length;Tt++){const zt=_t[Tt];let oe=null;if(m!==null)oe=m.getViewport(zt);else{const w=u.getViewSubImage(d,zt);oe=w.viewport,Tt===0&&(t.setRenderTargetTextures(E,w.colorTexture,d.ignoreDepthValues?void 0:w.depthStencilTexture),t.setRenderTarget(E))}let Gt=Z[Tt];Gt===void 0&&(Gt=new ai,Gt.layers.enable(Tt),Gt.viewport=new Ue,Z[Tt]=Gt),Gt.matrix.fromArray(zt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(zt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(oe.x,oe.y,oe.width,oe.height),Tt===0&&(v.matrix.copy(Gt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ut===!0&&v.cameras.push(Gt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Tt=u.getDepthInformation(_t[0]);Tt&&Tt.isValid&&Tt.texture&&_.init(t,Tt,s.renderState)}}for(let _t=0;_t<y.length;_t++){const ut=A[_t],Dt=y[_t];ut!==null&&Dt!==void 0&&Dt.update(ut,J,c||a)}at&&at(W,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const ie=new Bm;ie.setAnimationLoop(Kt),this.setAnimationLoop=function(W){at=W},this.dispose=function(){}}}const Os=new ts,mM=new pe;function gM(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Um(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,E,y,A){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,A)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,E,y):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Sn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Sn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const E=t.get(f),y=E.envMap,A=E.envMapRotation;y&&(p.envMap.value=y,Os.copy(A),Os.x*=-1,Os.y*=-1,Os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),p.envMapRotation.value.setFromMatrix4(mM.makeRotationFromEuler(Os)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,E,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=y*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,E){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Sn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){const E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _M(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,y){const A=y.program;i.uniformBlockBinding(E,A)}function c(E,y){let A=s[E.id];A===void 0&&(g(E),A=h(E),s[E.id]=A,E.addEventListener("dispose",p));const L=y.program;i.updateUBOMapping(E,L);const C=t.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){const y=u();E.__bindingPointIndex=y;const A=n.createBuffer(),L=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,A),A}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const y=s[E.id],A=E.uniforms,L=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let C=0,T=A.length;C<T;C++){const I=Array.isArray(A[C])?A[C]:[A[C]];for(let Z=0,v=I.length;Z<v;Z++){const S=I[Z];if(m(S,C,Z,L)===!0){const H=S.__offset,B=Array.isArray(S.value)?S.value:[S.value];let V=0;for(let j=0;j<B.length;j++){const k=B[j],$=_(k);typeof k=="number"||typeof k=="boolean"?(S.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,H+V,S.__data)):k.isMatrix3?(S.__data[0]=k.elements[0],S.__data[1]=k.elements[1],S.__data[2]=k.elements[2],S.__data[3]=0,S.__data[4]=k.elements[3],S.__data[5]=k.elements[4],S.__data[6]=k.elements[5],S.__data[7]=0,S.__data[8]=k.elements[6],S.__data[9]=k.elements[7],S.__data[10]=k.elements[8],S.__data[11]=0):(k.toArray(S.__data,V),V+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(E,y,A,L){const C=E.value,T=y+"_"+A;if(L[T]===void 0)return typeof C=="number"||typeof C=="boolean"?L[T]=C:L[T]=C.clone(),!0;{const I=L[T];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return L[T]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(E){const y=E.uniforms;let A=0;const L=16;for(let T=0,I=y.length;T<I;T++){const Z=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,S=Z.length;v<S;v++){const H=Z[v],B=Array.isArray(H.value)?H.value:[H.value];for(let V=0,j=B.length;V<j;V++){const k=B[V],$=_(k),z=A%L,ot=z%$.boundary,et=z+ot;A+=ot,et!==0&&L-et<$.storage&&(A+=L-et),H.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=A,A+=$.storage}}}const C=A%L;return C>0&&(A+=L-C),E.__size=A,E.__cache={},this}function _(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function p(E){const y=E.target;y.removeEventListener("dispose",p);const A=a.indexOf(y.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(const E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class vM{constructor(t={}){const{canvas:e=r1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const f=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mi,this.toneMapping=_s,this.toneMappingExposure=1;const y=this;let A=!1,L=0,C=0,T=null,I=-1,Z=null;const v=new Ue,S=new Ue;let H=null;const B=new Wt(0);let V=0,j=e.width,k=e.height,$=1,z=null,ot=null;const et=new Ue(0,0,j,k),at=new Ue(0,0,j,k);let Kt=!1;const ie=new Om;let W=!1,J=!1;const _t=new pe,ut=new pe,Dt=new N,Tt=new Ue,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Gt(){return T===null?$:1}let w=i;function An(M,P){return e.getContext(M,P)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Du}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",ct,!1),w===null){const P="webgl2";if(w=An(P,M),w===null)throw An(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Bt,qt,Ct,ge,Lt,b,x,U,q,K,X,St,it,dt,Yt,Q,ft,Rt,Pt,pt,kt,It,ue,R;function lt(){Bt=new Ex(w),Bt.init(),It=new lM(w,Bt),qt=new _x(w,Bt,t,It),Ct=new rM(w),qt.reverseDepthBuffer&&Ct.buffers.depth.setReversed(!0),ge=new Tx(w),Lt=new W3,b=new oM(w,Bt,Ct,Lt,qt,It,ge),x=new xx(y),U=new yx(y),q=new I1(w),ue=new mx(w,q),K=new bx(w,q,ge,ue),X=new Cx(w,K,q,ge),Pt=new wx(w,qt,b),Q=new vx(Lt),St=new V3(y,x,U,Bt,qt,ue,Q),it=new gM(y,Lt),dt=new q3,Yt=new J3(Bt),Rt=new px(y,x,U,Ct,X,d,l),ft=new iM(y,X,qt),R=new _M(w,ge,qt,Ct),pt=new gx(w,Bt,ge),kt=new Ax(w,Bt,ge),ge.programs=St.programs,y.capabilities=qt,y.extensions=Bt,y.properties=Lt,y.renderLists=dt,y.shadowMap=ft,y.state=Ct,y.info=ge}lt();const G=new pM(y,w);this.xr=G,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const M=Bt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Bt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(M){M!==void 0&&($=M,this.setSize(j,k,!1))},this.getSize=function(M){return M.set(j,k)},this.setSize=function(M,P,F=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=M,k=P,e.width=Math.floor(M*$),e.height=Math.floor(P*$),F===!0&&(e.style.width=M+"px",e.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(j*$,k*$).floor()},this.setDrawingBufferSize=function(M,P,F){j=M,k=P,$=F,e.width=Math.floor(M*F),e.height=Math.floor(P*F),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(v)},this.getViewport=function(M){return M.copy(et)},this.setViewport=function(M,P,F,O){M.isVector4?et.set(M.x,M.y,M.z,M.w):et.set(M,P,F,O),Ct.viewport(v.copy(et).multiplyScalar($).round())},this.getScissor=function(M){return M.copy(at)},this.setScissor=function(M,P,F,O){M.isVector4?at.set(M.x,M.y,M.z,M.w):at.set(M,P,F,O),Ct.scissor(S.copy(at).multiplyScalar($).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){Ct.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){z=M},this.setTransparentSort=function(M){ot=M},this.getClearColor=function(M){return M.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(M=!0,P=!0,F=!0){let O=0;if(M){let D=!1;if(T!==null){const tt=T.texture.format;D=tt===ku||tt===Bu||tt===Ou}if(D){const tt=T.texture.type,rt=tt===Qi||tt===er||tt===Oa||tt===Gr||tt===Uu||tt===Nu,mt=Rt.getClearColor(),vt=Rt.getClearAlpha(),At=mt.r,wt=mt.g,yt=mt.b;rt?(m[0]=At,m[1]=wt,m[2]=yt,m[3]=vt,w.clearBufferuiv(w.COLOR,0,m)):(g[0]=At,g[1]=wt,g[2]=yt,g[3]=vt,w.clearBufferiv(w.COLOR,0,g))}else O|=w.COLOR_BUFFER_BIT}P&&(O|=w.DEPTH_BUFFER_BIT,w.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),F&&(O|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),dt.dispose(),Yt.dispose(),Lt.dispose(),x.dispose(),U.dispose(),X.dispose(),ue.dispose(),R.dispose(),St.dispose(),G.dispose(),G.removeEventListener("sessionstart",jd),G.removeEventListener("sessionend",$d),Ls.stop()};function Y(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const M=ge.autoReset,P=ft.enabled,F=ft.autoUpdate,O=ft.needsUpdate,D=ft.type;lt(),ge.autoReset=M,ft.enabled=P,ft.autoUpdate=F,ft.needsUpdate=O,ft.type=D}function ct(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ht(M){const P=M.target;P.removeEventListener("dispose",Ht),Oe(P)}function Oe(M){fn(M),Lt.remove(M)}function fn(M){const P=Lt.get(M).programs;P!==void 0&&(P.forEach(function(F){St.releaseProgram(F)}),M.isShaderMaterial&&St.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,F,O,D,tt){P===null&&(P=zt);const rt=D.isMesh&&D.matrixWorld.determinant()<0,mt=d_(M,P,F,O,D);Ct.setMaterial(O,rt);let vt=F.index,At=1;if(O.wireframe===!0){if(vt=K.getWireframeAttribute(F),vt===void 0)return;At=2}const wt=F.drawRange,yt=F.attributes.position;let se=wt.start*At,_e=(wt.start+wt.count)*At;tt!==null&&(se=Math.max(se,tt.start*At),_e=Math.min(_e,(tt.start+tt.count)*At)),vt!==null?(se=Math.max(se,0),_e=Math.min(_e,vt.count)):yt!=null&&(se=Math.max(se,0),_e=Math.min(_e,yt.count));const we=_e-se;if(we<0||we===1/0)return;ue.setup(D,O,mt,F,vt);let Tn,Qt=pt;if(vt!==null&&(Tn=q.get(vt),Qt=kt,Qt.setIndex(Tn)),D.isMesh)O.wireframe===!0?(Ct.setLineWidth(O.wireframeLinewidth*Gt()),Qt.setMode(w.LINES)):Qt.setMode(w.TRIANGLES);else if(D.isLine){let Et=O.linewidth;Et===void 0&&(Et=1),Ct.setLineWidth(Et*Gt()),D.isLineSegments?Qt.setMode(w.LINES):D.isLineLoop?Qt.setMode(w.LINE_LOOP):Qt.setMode(w.LINE_STRIP)}else D.isPoints?Qt.setMode(w.POINTS):D.isSprite&&Qt.setMode(w.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Qt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Et=D._multiDrawStarts,je=D._multiDrawCounts,te=D._multiDrawCount,ti=vt?q.get(vt).bytesPerElement:1,hr=Lt.get(O).currentProgram.getUniforms();for(let wn=0;wn<te;wn++)hr.setValue(w,"_gl_DrawID",wn),Qt.render(Et[wn]/ti,je[wn])}else if(D.isInstancedMesh)Qt.renderInstances(se,we,D.count);else if(F.isInstancedBufferGeometry){const Et=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,je=Math.min(F.instanceCount,Et);Qt.renderInstances(se,we,je)}else Qt.render(se,we)};function Zt(M,P,F){M.transparent===!0&&M.side===bi&&M.forceSinglePass===!1?(M.side=Sn,M.needsUpdate=!0,ro(M,P,F),M.side=Ss,M.needsUpdate=!0,ro(M,P,F),M.side=bi):ro(M,P,F)}this.compile=function(M,P,F=null){F===null&&(F=M),p=Yt.get(F),p.init(P),E.push(p),F.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),M!==F&&M.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();const O=new Set;return M.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const tt=D.material;if(tt)if(Array.isArray(tt))for(let rt=0;rt<tt.length;rt++){const mt=tt[rt];Zt(mt,F,D),O.add(mt)}else Zt(tt,F,D),O.add(tt)}),E.pop(),p=null,O},this.compileAsync=function(M,P,F=null){const O=this.compile(M,P,F);return new Promise(D=>{function tt(){if(O.forEach(function(rt){Lt.get(rt).currentProgram.isReady()&&O.delete(rt)}),O.size===0){D(M);return}setTimeout(tt,10)}Bt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let pn=null;function ki(M){pn&&pn(M)}function jd(){Ls.stop()}function $d(){Ls.start()}const Ls=new Bm;Ls.setAnimationLoop(ki),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(M){pn=M,G.setAnimationLoop(M),M===null?Ls.stop():Ls.start()},G.addEventListener("sessionstart",jd),G.addEventListener("sessionend",$d),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(P),P=G.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,P,T),p=Yt.get(M,E.length),p.init(P),E.push(p),ut.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ie.setFromProjectionMatrix(ut),J=this.localClippingEnabled,W=Q.init(this.clippingPlanes,J),_=dt.get(M,f.length),_.init(),f.push(_),G.enabled===!0&&G.isPresenting===!0){const tt=y.xr.getDepthSensingMesh();tt!==null&&dc(tt,P,-1/0,y.sortObjects)}dc(M,P,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(z,ot),oe=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,oe&&Rt.addToRenderList(_,M),this.info.render.frame++,W===!0&&Q.beginShadows();const F=p.state.shadowsArray;ft.render(F,M,P),W===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=_.opaque,D=_.transmissive;if(p.setupLights(),P.isArrayCamera){const tt=P.cameras;if(D.length>0)for(let rt=0,mt=tt.length;rt<mt;rt++){const vt=tt[rt];Zd(O,D,M,vt)}oe&&Rt.render(M);for(let rt=0,mt=tt.length;rt<mt;rt++){const vt=tt[rt];Kd(_,M,vt,vt.viewport)}}else D.length>0&&Zd(O,D,M,P),oe&&Rt.render(M),Kd(_,M,P);T!==null&&(b.updateMultisampleRenderTarget(T),b.updateRenderTargetMipmap(T)),M.isScene===!0&&M.onAfterRender(y,M,P),ue.resetDefaultState(),I=-1,Z=null,E.pop(),E.length>0?(p=E[E.length-1],W===!0&&Q.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function dc(M,P,F,O){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ie.intersectsSprite(M)){O&&Tt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ut);const rt=X.update(M),mt=M.material;mt.visible&&_.push(M,rt,mt,F,Tt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ie.intersectsObject(M))){const rt=X.update(M),mt=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Tt.copy(M.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Tt.copy(rt.boundingSphere.center)),Tt.applyMatrix4(M.matrixWorld).applyMatrix4(ut)),Array.isArray(mt)){const vt=rt.groups;for(let At=0,wt=vt.length;At<wt;At++){const yt=vt[At],se=mt[yt.materialIndex];se&&se.visible&&_.push(M,rt,se,F,Tt.z,yt)}}else mt.visible&&_.push(M,rt,mt,F,Tt.z,null)}}const tt=M.children;for(let rt=0,mt=tt.length;rt<mt;rt++)dc(tt[rt],P,F,O)}function Kd(M,P,F,O){const D=M.opaque,tt=M.transmissive,rt=M.transparent;p.setupLightsView(F),W===!0&&Q.setGlobalState(y.clippingPlanes,F),O&&Ct.viewport(v.copy(O)),D.length>0&&so(D,P,F),tt.length>0&&so(tt,P,F),rt.length>0&&so(rt,P,F),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Zd(M,P,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[O.id]===void 0&&(p.state.transmissionRenderTarget[O.id]=new nr(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Va:Qi,minFilter:Ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const tt=p.state.transmissionRenderTarget[O.id],rt=O.viewport||v;tt.setSize(rt.z,rt.w);const mt=y.getRenderTarget();y.setRenderTarget(tt),y.getClearColor(B),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),oe&&Rt.render(F);const vt=y.toneMapping;y.toneMapping=_s;const At=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),p.setupLightsView(O),W===!0&&Q.setGlobalState(y.clippingPlanes,O),so(M,F,O),b.updateMultisampleRenderTarget(tt),b.updateRenderTargetMipmap(tt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let yt=0,se=P.length;yt<se;yt++){const _e=P[yt],we=_e.object,Tn=_e.geometry,Qt=_e.material,Et=_e.group;if(Qt.side===bi&&we.layers.test(O.layers)){const je=Qt.side;Qt.side=Sn,Qt.needsUpdate=!0,Jd(we,F,O,Tn,Qt,Et),Qt.side=je,Qt.needsUpdate=!0,wt=!0}}wt===!0&&(b.updateMultisampleRenderTarget(tt),b.updateRenderTargetMipmap(tt))}y.setRenderTarget(mt),y.setClearColor(B,V),At!==void 0&&(O.viewport=At),y.toneMapping=vt}function so(M,P,F){const O=P.isScene===!0?P.overrideMaterial:null;for(let D=0,tt=M.length;D<tt;D++){const rt=M[D],mt=rt.object,vt=rt.geometry,At=O===null?rt.material:O,wt=rt.group;mt.layers.test(F.layers)&&Jd(mt,P,F,vt,At,wt)}}function Jd(M,P,F,O,D,tt){M.onBeforeRender(y,P,F,O,D,tt),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),D.onBeforeRender(y,P,F,O,M,tt),D.transparent===!0&&D.side===bi&&D.forceSinglePass===!1?(D.side=Sn,D.needsUpdate=!0,y.renderBufferDirect(F,P,O,D,M,tt),D.side=Ss,D.needsUpdate=!0,y.renderBufferDirect(F,P,O,D,M,tt),D.side=bi):y.renderBufferDirect(F,P,O,D,M,tt),M.onAfterRender(y,P,F,O,D,tt)}function ro(M,P,F){P.isScene!==!0&&(P=zt);const O=Lt.get(M),D=p.state.lights,tt=p.state.shadowsArray,rt=D.state.version,mt=St.getParameters(M,D.state,tt,P,F),vt=St.getProgramCacheKey(mt);let At=O.programs;O.environment=M.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(M.isMeshStandardMaterial?U:x).get(M.envMap||O.environment),O.envMapRotation=O.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",Ht),At=new Map,O.programs=At);let wt=At.get(vt);if(wt!==void 0){if(O.currentProgram===wt&&O.lightsStateVersion===rt)return tf(M,mt),wt}else mt.uniforms=St.getUniforms(M),M.onBeforeCompile(mt,y),wt=St.acquireProgram(mt,vt),At.set(vt,wt),O.uniforms=mt.uniforms;const yt=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(yt.clippingPlanes=Q.uniform),tf(M,mt),O.needsLights=p_(M),O.lightsStateVersion=rt,O.needsLights&&(yt.ambientLightColor.value=D.state.ambient,yt.lightProbe.value=D.state.probe,yt.directionalLights.value=D.state.directional,yt.directionalLightShadows.value=D.state.directionalShadow,yt.spotLights.value=D.state.spot,yt.spotLightShadows.value=D.state.spotShadow,yt.rectAreaLights.value=D.state.rectArea,yt.ltc_1.value=D.state.rectAreaLTC1,yt.ltc_2.value=D.state.rectAreaLTC2,yt.pointLights.value=D.state.point,yt.pointLightShadows.value=D.state.pointShadow,yt.hemisphereLights.value=D.state.hemi,yt.directionalShadowMap.value=D.state.directionalShadowMap,yt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,yt.spotShadowMap.value=D.state.spotShadowMap,yt.spotLightMatrix.value=D.state.spotLightMatrix,yt.spotLightMap.value=D.state.spotLightMap,yt.pointShadowMap.value=D.state.pointShadowMap,yt.pointShadowMatrix.value=D.state.pointShadowMatrix),O.currentProgram=wt,O.uniformsList=null,wt}function Qd(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=Zo.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function tf(M,P){const F=Lt.get(M);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function d_(M,P,F,O,D){P.isScene!==!0&&(P=zt),b.resetTextureUnits();const tt=P.fog,rt=O.isMeshStandardMaterial?P.environment:null,mt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ws,vt=(O.isMeshStandardMaterial?U:x).get(O.envMap||rt),At=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,wt=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),yt=!!F.morphAttributes.position,se=!!F.morphAttributes.normal,_e=!!F.morphAttributes.color;let we=_s;O.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(we=y.toneMapping);const Tn=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Qt=Tn!==void 0?Tn.length:0,Et=Lt.get(O),je=p.state.lights;if(W===!0&&(J===!0||M!==Z)){const kn=M===Z&&O.id===I;Q.setState(O,M,kn)}let te=!1;O.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==je.state.version||Et.outputColorSpace!==mt||D.isBatchedMesh&&Et.batching===!1||!D.isBatchedMesh&&Et.batching===!0||D.isBatchedMesh&&Et.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Et.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Et.instancing===!1||!D.isInstancedMesh&&Et.instancing===!0||D.isSkinnedMesh&&Et.skinning===!1||!D.isSkinnedMesh&&Et.skinning===!0||D.isInstancedMesh&&Et.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Et.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Et.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Et.instancingMorph===!1&&D.morphTexture!==null||Et.envMap!==vt||O.fog===!0&&Et.fog!==tt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==At||Et.vertexTangents!==wt||Et.morphTargets!==yt||Et.morphNormals!==se||Et.morphColors!==_e||Et.toneMapping!==we||Et.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Et.__version=O.version);let ti=Et.currentProgram;te===!0&&(ti=ro(O,P,D));let hr=!1,wn=!1,fc=!1;const De=ti.getUniforms(),is=Et.uniforms;if(Ct.useProgram(ti.program)&&(hr=!0,wn=!0,fc=!0),O.id!==I&&(I=O.id,wn=!0),hr||Z!==M){qt.reverseDepthBuffer?(_t.copy(M.projectionMatrix),o1(_t),l1(_t),De.setValue(w,"projectionMatrix",_t)):De.setValue(w,"projectionMatrix",M.projectionMatrix),De.setValue(w,"viewMatrix",M.matrixWorldInverse);const kn=De.map.cameraPosition;kn!==void 0&&kn.setValue(w,Dt.setFromMatrixPosition(M.matrixWorld)),qt.logarithmicDepthBuffer&&De.setValue(w,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&De.setValue(w,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,wn=!0,fc=!0)}if(D.isSkinnedMesh){De.setOptional(w,D,"bindMatrix"),De.setOptional(w,D,"bindMatrixInverse");const kn=D.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),De.setValue(w,"boneTexture",kn.boneTexture,b))}D.isBatchedMesh&&(De.setOptional(w,D,"batchingTexture"),De.setValue(w,"batchingTexture",D._matricesTexture,b),De.setOptional(w,D,"batchingIdTexture"),De.setValue(w,"batchingIdTexture",D._indirectTexture,b),De.setOptional(w,D,"batchingColorTexture"),D._colorsTexture!==null&&De.setValue(w,"batchingColorTexture",D._colorsTexture,b));const pc=F.morphAttributes;if((pc.position!==void 0||pc.normal!==void 0||pc.color!==void 0)&&Pt.update(D,F,ti),(wn||Et.receiveShadow!==D.receiveShadow)&&(Et.receiveShadow=D.receiveShadow,De.setValue(w,"receiveShadow",D.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(is.envMap.value=vt,is.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(is.envMapIntensity.value=P.environmentIntensity),wn&&(De.setValue(w,"toneMappingExposure",y.toneMappingExposure),Et.needsLights&&f_(is,fc),tt&&O.fog===!0&&it.refreshFogUniforms(is,tt),it.refreshMaterialUniforms(is,O,$,k,p.state.transmissionRenderTarget[M.id]),Zo.upload(w,Qd(Et),is,b)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Zo.upload(w,Qd(Et),is,b),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&De.setValue(w,"center",D.center),De.setValue(w,"modelViewMatrix",D.modelViewMatrix),De.setValue(w,"normalMatrix",D.normalMatrix),De.setValue(w,"modelMatrix",D.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const kn=O.uniformsGroups;for(let mc=0,m_=kn.length;mc<m_;mc++){const ef=kn[mc];R.update(ef,ti),R.bind(ef,ti)}}return ti}function f_(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function p_(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(M,P,F){Lt.get(M.texture).__webglTexture=P,Lt.get(M.depthTexture).__webglTexture=F;const O=Lt.get(M);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,P){const F=Lt.get(M);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,F=0){T=M,L=P,C=F;let O=!0,D=null,tt=!1,rt=!1;if(M){const vt=Lt.get(M);if(vt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(w.FRAMEBUFFER,null),O=!1;else if(vt.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(vt.__hasExternalTextures)b.rebindTextures(M,Lt.get(M.texture).__webglTexture,Lt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const yt=M.depthTexture;if(vt.__boundDepthTexture!==yt){if(yt!==null&&Lt.has(yt)&&(M.width!==yt.image.width||M.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}const At=M.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(rt=!0);const wt=Lt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(wt[P])?D=wt[P][F]:D=wt[P],tt=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?D=Lt.get(M).__webglMultisampledFramebuffer:Array.isArray(wt)?D=wt[F]:D=wt,v.copy(M.viewport),S.copy(M.scissor),H=M.scissorTest}else v.copy(et).multiplyScalar($).floor(),S.copy(at).multiplyScalar($).floor(),H=Kt;if(Ct.bindFramebuffer(w.FRAMEBUFFER,D)&&O&&Ct.drawBuffers(M,D),Ct.viewport(v),Ct.scissor(S),Ct.setScissorTest(H),tt){const vt=Lt.get(M.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+P,vt.__webglTexture,F)}else if(rt){const vt=Lt.get(M.texture),At=P||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,vt.__webglTexture,F||0,At)}I=-1},this.readRenderTargetPixels=function(M,P,F,O,D,tt,rt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&rt!==void 0&&(mt=mt[rt]),mt){Ct.bindFramebuffer(w.FRAMEBUFFER,mt);try{const vt=M.texture,At=vt.format,wt=vt.type;if(!qt.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-O&&F>=0&&F<=M.height-D&&w.readPixels(P,F,O,D,It.convert(At),It.convert(wt),tt)}finally{const vt=T!==null?Lt.get(T).__webglFramebuffer:null;Ct.bindFramebuffer(w.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(M,P,F,O,D,tt,rt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&rt!==void 0&&(mt=mt[rt]),mt){const vt=M.texture,At=vt.format,wt=vt.type;if(!qt.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=M.width-O&&F>=0&&F<=M.height-D){Ct.bindFramebuffer(w.FRAMEBUFFER,mt);const yt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,yt),w.bufferData(w.PIXEL_PACK_BUFFER,tt.byteLength,w.STREAM_READ),w.readPixels(P,F,O,D,It.convert(At),It.convert(wt),0);const se=T!==null?Lt.get(T).__webglFramebuffer:null;Ct.bindFramebuffer(w.FRAMEBUFFER,se);const _e=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await a1(w,_e,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,yt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,tt),w.deleteBuffer(yt),w.deleteSync(_e),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,P=null,F=0){M.isTexture!==!0&&(Ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,M=arguments[1]);const O=Math.pow(2,-F),D=Math.floor(M.image.width*O),tt=Math.floor(M.image.height*O),rt=P!==null?P.x:0,mt=P!==null?P.y:0;b.setTexture2D(M,0),w.copyTexSubImage2D(w.TEXTURE_2D,F,0,0,rt,mt,D,tt),Ct.unbindTexture()},this.copyTextureToTexture=function(M,P,F=null,O=null,D=0){M.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,M=arguments[1],P=arguments[2],D=arguments[3]||0,F=null);let tt,rt,mt,vt,At,wt;F!==null?(tt=F.max.x-F.min.x,rt=F.max.y-F.min.y,mt=F.min.x,vt=F.min.y):(tt=M.image.width,rt=M.image.height,mt=0,vt=0),O!==null?(At=O.x,wt=O.y):(At=0,wt=0);const yt=It.convert(P.format),se=It.convert(P.type);b.setTexture2D(P,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,P.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,P.unpackAlignment);const _e=w.getParameter(w.UNPACK_ROW_LENGTH),we=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Tn=w.getParameter(w.UNPACK_SKIP_PIXELS),Qt=w.getParameter(w.UNPACK_SKIP_ROWS),Et=w.getParameter(w.UNPACK_SKIP_IMAGES),je=M.isCompressedTexture?M.mipmaps[D]:M.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,je.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,je.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,mt),w.pixelStorei(w.UNPACK_SKIP_ROWS,vt),M.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,D,At,wt,tt,rt,yt,se,je.data):M.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,D,At,wt,je.width,je.height,yt,je.data):w.texSubImage2D(w.TEXTURE_2D,D,At,wt,tt,rt,yt,se,je),w.pixelStorei(w.UNPACK_ROW_LENGTH,_e),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,we),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Tn),w.pixelStorei(w.UNPACK_SKIP_ROWS,Qt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Et),D===0&&P.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(M,P,F=null,O=null,D=0){M.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,M=arguments[2],P=arguments[3],D=arguments[4]||0);let tt,rt,mt,vt,At,wt,yt,se,_e;const we=M.isCompressedTexture?M.mipmaps[D]:M.image;F!==null?(tt=F.max.x-F.min.x,rt=F.max.y-F.min.y,mt=F.max.z-F.min.z,vt=F.min.x,At=F.min.y,wt=F.min.z):(tt=we.width,rt=we.height,mt=we.depth,vt=0,At=0,wt=0),O!==null?(yt=O.x,se=O.y,_e=O.z):(yt=0,se=0,_e=0);const Tn=It.convert(P.format),Qt=It.convert(P.type);let Et;if(P.isData3DTexture)b.setTexture3D(P,0),Et=w.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)b.setTexture2DArray(P,0),Et=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,P.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,P.unpackAlignment);const je=w.getParameter(w.UNPACK_ROW_LENGTH),te=w.getParameter(w.UNPACK_IMAGE_HEIGHT),ti=w.getParameter(w.UNPACK_SKIP_PIXELS),hr=w.getParameter(w.UNPACK_SKIP_ROWS),wn=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,we.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,we.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,vt),w.pixelStorei(w.UNPACK_SKIP_ROWS,At),w.pixelStorei(w.UNPACK_SKIP_IMAGES,wt),M.isDataTexture||M.isData3DTexture?w.texSubImage3D(Et,D,yt,se,_e,tt,rt,mt,Tn,Qt,we.data):P.isCompressedArrayTexture?w.compressedTexSubImage3D(Et,D,yt,se,_e,tt,rt,mt,Tn,we.data):w.texSubImage3D(Et,D,yt,se,_e,tt,rt,mt,Tn,Qt,we),w.pixelStorei(w.UNPACK_ROW_LENGTH,je),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,te),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ti),w.pixelStorei(w.UNPACK_SKIP_ROWS,hr),w.pixelStorei(w.UNPACK_SKIP_IMAGES,wn),D===0&&P.generateMipmaps&&w.generateMipmap(Et),Ct.unbindTexture()},this.initRenderTarget=function(M){Lt.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),Ct.unbindTexture()},this.resetState=function(){L=0,C=0,T=null,Ct.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===zu?"display-p3":"srgb",e.unpackColorSpace=ee.workingColorSpace===Il?"display-p3":"srgb"}}class xM extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class MM extends Qe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=xn,h=xn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kf extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ar=new pe,Zf=new pe,Co=[],Jf=new lr,SM=new pe,Ma=new Mn,Sa=new cr;class Qf extends Mn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,SM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new lr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),Jf.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Jf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),Sa.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),t.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Zf.multiplyMatrices(i,Ar),Ma.matrixWorld=Zf,Ma.raycast(t,Co);for(let a=0,o=Co.length;a<o;a++){const l=Co[a];l.instanceId=r,l.object=this,e.push(l)}Co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new MM(new Float32Array(s*this.count),s,this.count,Fu,Ti));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xm extends ia{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gl=new N,_l=new N,tp=new pe,ya=new Gu,Ro=new cr,Yc=new N,ep=new N;class yM extends ln{constructor(t=new hn,e=new Xm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)gl.fromBufferAttribute(e,s-1),_l.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=gl.distanceTo(_l);t.setAttribute("lineDistance",new cn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;tp.copy(s).invert(),ya.copy(t.ray).applyMatrix4(tp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=c){const f=h.getX(_),E=h.getX(_+1),y=Po(this,t,ya,l,f,E);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(m),f=Po(this,t,ya,l,_,p);f&&e.push(f)}}else{const m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=c){const f=Po(this,t,ya,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=Po(this,t,ya,l,g-1,m);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Po(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(gl.fromBufferAttribute(a,s),_l.fromBufferAttribute(a,r),e.distanceSqToSegment(gl,_l,Yc,ep)>i)return;Yc.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Yc);if(!(l<t.near||l>t.far))return{distance:l,point:ep.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const np=new N,ip=new N;class sp extends yM{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)np.fromBufferAttribute(e,s),ip.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+np.distanceTo(ip);t.setAttribute("lineDistance",new cn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class EM extends ia{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rp=new pe,ou=new Gu,Lo=new cr,Do=new N;class bM extends ln{constructor(t=new hn,e=new EM){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;rp.copy(s).invert(),ou.copy(t.ray).applyMatrix4(rp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,_=m;g<_;g++){const p=c.getX(g);Do.fromBufferAttribute(u,p),ap(Do,p,l,s,t,e,this)}}else{const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,_=m;g<_;g++)Do.fromBufferAttribute(u,g),ap(Do,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ap(n,t,e,i,s,r,a){const o=ou.distanceSqToPoint(n);if(o<e){const l=new N;ou.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class qm extends Qe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vu extends hn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new N,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const m=i+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new cn(a,3)),this.setAttribute("normal",new cn(o,3)),this.setAttribute("uv",new cn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wu extends hn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,m=new N,g=new ae;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const f=r+p/i*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const p=_*(i+1);for(let f=0;f<i;f++){const E=f+p,y=E,A=E+i+1,L=E+i+2,C=E+1;o.push(y,A,C),o.push(A,L,C)}}this.setIndex(o),this.setAttribute("position",new cn(l,3)),this.setAttribute("normal",new cn(c,3)),this.setAttribute("uv",new cn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Du}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Du);const de={enterThreshold:.62,holdThreshold:.52,enterConfirmFrames:14,breakConfirmFrames:9,chargeFrames:50,cooldownMs:1500,danmakuFillMs:900,readableWindowMs:700,whiteFlashFrames:1,hitStopMs:80,particleLifeMs:2200,voidMs:400,guideHintAtMs:5e3,guideBtnAtMs:15e3},on={pixelRatioCap:2,renderScale:{high:1,mid:.8,low:.65},particleCount:{high:1200,mid:600,low:300},danmakuMax:18,detectFps:18,pipFps:24},Ym=de.chargeFrames/60*1e3,jc={min:.38,max:.8},AM={minClamp:.02},TM=.35,jt={jointCount:21,bones:[[1,2],[2,3],[3,4],[5,6],[6,7],[7,8],[9,10],[10,11],[11,12],[13,14],[14,15],[15,16],[17,18],[18,19],[19,20]],palmPolygon:[0,1,5,9,13,17],tips:[4,8,12,16,20],mcps:[2,5,9,13,17],wrist:0,middleMcp:9},ri={zoom:1.12,jointRadiusRatio:.055,jointRadiusPx:{min:2.2,max:10},pulseRingScale:2.6,revealFadeMs:420,breathePeriodMs:2600,scanLineMs:1200},pi={fontPx:{small:12,mid:16,big:22},readablePx:28,speedPxPerSec:{log:150,metric:105,sass:78},spawnPerSecFill:26,itemPoolSize:32,readableCount:3,dimAlpha:.22},Ra={sampleStepPx:5,fragmentCount:{high:36,mid:26,low:16},noiseMaskLevels:12,displacementPx:26,shakeMs:260},Jo={dropFps:46,degradeAfterWindows:2,recoverAfterWindows:6,lowRatio:1.5},Qo=["plain","sassy","absurd"],wM={plain:"正经",sassy:"毒舌",absurd:"离谱"},Ze={base:46,holdWeight:22,holdFullSec:2.4,extWeight:20,jitterPenalty:60,rateMin:21,rateMax:99,jitterRef:.02},Bs={windowMs:600,minReversals:2,minAmplitude:.18,cooldownMs:2e3},qi={tapThreshold:.18,releaseThreshold:.26,tapConfirmFrames:6,tapReleaseFrames:6,tapCooldownMs:600,holdChargeFrames:45,holdCooldownMs:1200,otherFingersMax:.72},Ea={closeThreshold:.28,openThreshold:.36,confirmFrames:8},vs={decayFactor:.5,energyBallParticles:400,atlasThemes:3,followAlpha:.3,unlockHoldMs:1e3,fadeMs:260},CM={queueLimit:500},RM={idleExitMs:45e3},$c={dissolveMs:400,cardW:720,cardH:960},PM={holdChargeMs:Ym},re={gain:.12,boomHzFrom:180,boomHzTo:32,boomMs:520,humHz:58,boomThrottleMs:1500,scanMs:420,scanHzFrom:220,scanHzTo:660,tickMs:38,reportMs:360,reportHz:520,chargeHzFrom:180,chargeHzTo:620};class LM{constructor(){this.ctx=null,this.master=null,this.noise=null,this.humOsc=null,this.humGain=null,this.muted=!1,this.reduced=!1,this.lastBoom=0,this.frame=0,this.playedThisFrame=new Set,this.failed=!1}get supported(){return!this.failed&&typeof window<"u"&&!!(window.AudioContext??window.webkitAudioContext)}get ready(){return!!this.ctx}unlock(){if(!(this.ctx||this.failed)){if(!this.supported){this.failed=!0;return}try{const t=window.AudioContext??window.webkitAudioContext,e=new t,i=e.createGain();i.gain.value=this.effectiveGain(),i.connect(e.destination),this.ctx=e,this.master=i,this.noise=DM(e),e.resume?.()}catch{this.failed=!0}}}effectiveGain(){return this.muted||this.reduced?0:re.gain}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=this.effectiveGain())}get isMuted(){return this.muted}setReduced(t){this.reduced=t,this.master&&(this.master.gain.value=this.effectiveGain())}beginFrame(){this.frame++,this.playedThisFrame.clear()}gate(t){return!this.ctx||!this.master||this.effectiveGain()===0||this.playedThisFrame.has(t)?!1:(this.playedThisFrame.add(t),!0)}scan(){if(!this.gate("scan"))return;const t=this.ctx,e=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(re.scanHzFrom,e),i.frequency.exponentialRampToValueAtTime(re.scanHzTo,e+re.scanMs/1e3),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.5,e+.02),s.gain.exponentialRampToValueAtTime(1e-4,e+re.scanMs/1e3),i.connect(s).connect(this.master),i.start(e),i.stop(e+re.scanMs/1e3+.02)}tick(){if(!this.gate("tick")||!this.noise)return;const t=this.ctx,e=t.currentTime,i=t.createBufferSource();i.buffer=this.noise;const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=2400;const r=t.createGain();r.gain.setValueAtTime(.35,e),r.gain.exponentialRampToValueAtTime(1e-4,e+re.tickMs/1e3),i.connect(s).connect(r).connect(this.master),i.start(e,Math.random()*.4,re.tickMs/1e3)}boom(t=performance.now()){if(!this.ctx||!this.master||this.effectiveGain()===0||t-this.lastBoom<re.boomThrottleMs||!this.gate("boom"))return;this.lastBoom=t;const e=this.ctx,i=e.currentTime,s=re.boomMs/1e3,r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(re.boomHzFrom,i),r.frequency.exponentialRampToValueAtTime(re.boomHzTo,i+s);const a=e.createGain();if(a.gain.setValueAtTime(.9,i),a.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(a).connect(this.master),r.start(i),r.stop(i+s+.02),this.noise){const o=e.createBufferSource();o.buffer=this.noise;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(6e3,i),l.frequency.exponentialRampToValueAtTime(300,i+s*.7);const c=e.createGain();c.gain.setValueAtTime(.5,i),c.gain.exponentialRampToValueAtTime(1e-4,i+s*.8),o.connect(l).connect(c).connect(this.master),o.start(i,0,s*.8)}}humStart(){if(!this.ctx||!this.master||this.humOsc||this.effectiveGain()===0)return;const t=this.ctx,e=t.createOscillator(),i=t.createGain();e.type="triangle",e.frequency.value=re.humHz,i.gain.setValueAtTime(1e-4,t.currentTime),i.gain.exponentialRampToValueAtTime(.28,t.currentTime+.4),e.connect(i).connect(this.master),e.start(),this.humOsc=e,this.humGain=i}humStop(){const t=this.humOsc,e=this.humGain;if(this.humOsc=null,this.humGain=null,!t||!e||!this.ctx)return;const i=this.ctx.currentTime;try{e.gain.cancelScheduledValues(i),e.gain.setValueAtTime(Math.max(1e-4,e.gain.value),i),e.gain.exponentialRampToValueAtTime(1e-4,i+.25),t.stop(i+.3)}catch{}}report(){if(!this.gate("report"))return;const t=this.ctx,e=t.currentTime;[0,.12].forEach((i,s)=>{const r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.value=re.reportHz*(s===0?1:1.5),a.gain.setValueAtTime(1e-4,e+i),a.gain.exponentialRampToValueAtTime(.4,e+i+.02),a.gain.exponentialRampToValueAtTime(1e-4,e+i+re.reportMs/1e3),r.connect(a).connect(this.master),r.start(e+i),r.stop(e+i+re.reportMs/1e3+.02)})}charge(t){if(!this.gate("charge"))return;const e=this.ctx,i=e.currentTime,s=e.createOscillator(),r=e.createGain();s.type="square";const a=re.chargeHzFrom+(re.chargeHzTo-re.chargeHzFrom)*Math.max(0,Math.min(1,t));s.frequency.value=a,r.gain.setValueAtTime(.12,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.08),s.connect(r).connect(this.master),s.start(i),s.stop(i+.1)}dispose(){this.humStop(),this.ctx?.close().catch(()=>{}),this.ctx=null,this.master=null,this.noise=null}}function DM(n){const t=Math.floor(n.sampleRate*.5),e=n.createBuffer(1,t,n.sampleRate),i=e.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1;return e}const op={wave:4,palm:3,pinch:2,fist:1},IM=8;class UM{constructor(){this.claims=[],this.count=0,this.winners=[],this.last={ts:0,winner:"",event:"",confidence:0,losers:[],contested:!1}}claim(t,e,i,s,r=0,a=""){if(this.count>=IM)return;const o=this.claims[this.count]??(this.claims[this.count]={gesture:"palm",confidence:0,type:"palm.start",value:0,text:"",run:null});o.gesture=t,o.confidence=e,o.type=i,o.value=r,o.text=a,o.run=s,this.count++}flush(t){const e=this.last;if(this.count===0)return e;e.ts=t,e.winner="",e.event="",e.confidence=0,e.losers.length&&(e.losers.length=0);let i=this.claims[0].gesture,s=op[i],r=this.claims[0].confidence;for(let c=1;c<this.count;c++){const h=this.claims[c],u=op[h.gesture];(u>s||u===s&&h.confidence>r)&&(i=h.gesture,s=u,r=h.confidence)}const a=this.winners;a.length=0;let o=0,l="";for(let c=0;c<this.count;c++){const h=this.claims[c];h.gesture!==l&&(o++,l=h.gesture),h.gesture===i?a.push(h):e.losers.push({gesture:h.gesture,event:h.type})}e.winner=i,e.event=a[a.length-1]?.type??"",e.confidence=r,e.contested=o>1,this.count=0;for(let c=0;c<a.length;c++)a[c].run?.();return e}clear(){this.count=0}}const Kc=8;class NM{constructor(){this.map=new Map,this.anyHandlers=[],this.slots=Array.from({length:Kc},()=>({type:"hand.found",ts:0,value:0,from:"",to:"",text:""})),this.depth=0}on(t,e){let i=this.map.get(t);return i||(i=[],this.map.set(t,i)),i.push(e),()=>{const s=i.indexOf(e);s>=0&&i.splice(s,1)}}onAny(t){return this.anyHandlers.push(t),()=>{const e=this.anyHandlers.indexOf(t);e>=0&&this.anyHandlers.splice(e,1)}}emit(t,e,i=0,s=""){const r=this.slots[Math.min(this.depth,Kc-1)];r.type=t,r.ts=e,r.value=i,r.from="",r.to="",r.text=s,this.depth++;try{const a=this.map.get(t);if(a)for(let o=0;o<a.length;o++)a[o](r);for(let o=0;o<this.anyHandlers.length;o++)this.anyHandlers[o](r)}finally{this.depth--}}emitState(t,e,i){const s=this.slots[Math.min(this.depth,Kc-1)];s.type="state.changed",s.ts=i,s.value=0,s.from=t,s.to=e,s.text="",this.depth++;try{const r=this.map.get("state.changed");if(r)for(let a=0;a<r.length;a++)r[a](s);for(let a=0;a<this.anyHandlers.length;a++)this.anyHandlers[a](s)}finally{this.depth--}}dispose(){this.map.clear(),this.anyHandlers.length=0}}const FM=1200;class OM{constructor(t,e){this.bus=t,this.arbiter=e,this.phase="OPEN",this.extension=1,this.confidence=0,this.progress=0,this.closeCount=0,this.openCount=0}get closed(){return this.phase==="CLOSED"}update(t,e,i){const s=BM(t);if(!s){this.extension=1,this.confidence=0,this.openCount++,this.phase==="CLOSED"&&this.openCount>=Ea.confirmFrames?this.end(e):this.phase==="CLOSING"&&(this.phase="OPEN"),this.progress=0;return}this.extension=s.extension,this.confidence=s.score,this.extension<Ea.closeThreshold?(this.openCount=0,this.closeCount++,this.phase==="OPEN"&&(this.phase="CLOSING"),this.phase==="CLOSING"&&this.closeCount>=Ea.confirmFrames&&(this.phase="CLOSED",this.progress=0,this.arbiter.claim("fist",this.confidence,"fist.start",()=>this.bus.emit("fist.start",e))),this.phase==="CLOSED"&&(this.progress=Math.min(1,this.progress+Math.max(0,i)/FM))):this.extension>Ea.openThreshold&&(this.closeCount=0,this.openCount++,this.phase==="CLOSED"&&this.openCount>=Ea.confirmFrames?this.end(e):this.phase==="CLOSING"&&(this.phase="OPEN",this.progress=0))}end(t){this.phase="OPEN",this.openCount=0,this.closeCount=0,this.progress=0,this.arbiter.claim("fist",this.confidence,"fist.end",()=>this.bus.emit("fist.end",t))}reset(){this.phase="OPEN",this.progress=0,this.closeCount=0,this.openCount=0}}function BM(n){if(n.length===0)return null;let t=n[0];for(let e=1;e<n.length;e++)n[e].extension<t.extension&&(t=n[e]);return t}class kM{constructor(t,e,i){this.bus=t,this.metrics=e,this.arbiter=i,this.phase="NONE",this.progress=0,this.extension=0,this.confidence=0,this.enterCount=0,this.breakCount=0,this.lowCount=0,this.charged=!1,this.locked=!1,this.cooldownUntil=0,this.lastTs=0,this.excluded=null,this.prevTs=0}setExclusion(t){this.excluded=t}emit(t,e,i=0){this.arbiter.claim("palm",this.confidence,t,()=>this.bus.emit(t,e,i),i)}setLocked(t){this.locked=t,t&&this.resetAttempt(!1)}beginCooldown(t){this.cooldownUntil=t+de.cooldownMs,this.phase="COOLDOWN",this.resetAttempt(!1)}fallbackStart(t){return t<this.cooldownUntil?!1:(this.phase="ACTIVE",this.charged=!1,this.progress=0,this.enterCount=0,this.breakCount=0,this.metrics.beginHold(t),this.emit("palm.start",t),!0)}fallbackProgress(t,e){this.charged||(this.progress=e<0?0:e>1?1:e,this.emit("palm.progress",t,this.progress),this.progress>=1&&(this.charged=!0,this.metrics.endHold(t),this.emit("palm.chargeDone",t)))}fallbackBreak(t){this.phase==="ACTIVE"&&(this.metrics.markAborted(t),this.metrics.endHold(t),this.emit("palm.break",t)),this.resetAttempt(!1),this.phase="NONE"}resetAttempt(t){this.progress=0,this.enterCount=0,this.breakCount=0,this.lowCount=0,this.charged=!1,t&&this.metrics.endHold(this.lastTs)}update(t,e){this.lastTs=e;let i=null;for(let a=0;a<t.length;a++)(!i||t[a].extension>i.extension)&&(i=t[a]);if(i?(this.extension=i.extension,this.confidence=i.score):(this.extension=0,this.confidence=0),e<this.cooldownUntil){this.phase="COOLDOWN",this.progress=0;return}if(this.locked||!i){(this.phase==="ACTIVE"||this.phase==="CANDIDATE")&&(this.locked||(this.metrics.markAborted(e),this.metrics.endHold(e),this.emit("palm.break",e))),this.resetAttempt(!1),this.phase=this.locked?"COOLDOWN":"NONE";return}const r=i.extension;switch(this.phase){case"NONE":case"COOLDOWN":{this.phase="NONE",r>=de.enterThreshold?(this.enterCount++,this.phase="CANDIDATE",this.enterCount>=de.enterConfirmFrames&&this.enter()&&(this.phase="ACTIVE")):this.enterCount=0;break}case"CANDIDATE":{r>=de.enterThreshold?(this.enterCount++,this.lowCount=0,this.enterCount>=de.enterConfirmFrames&&this.enter()&&(this.phase="ACTIVE")):(this.enterCount=0,this.lowCount++,r<de.holdThreshold&&this.lowCount>=de.breakConfirmFrames&&(this.phase="NONE",this.lowCount=0));break}case"ACTIVE":{if(r>=de.holdThreshold){if(this.breakCount=0,!this.charged){const a=this.lastFrameDt(e);this.progress+=a/Ym,this.progress>1&&(this.progress=1),this.emit("palm.progress",e,this.progress),this.progress>=1&&(this.charged=!0,this.metrics.endHold(e),this.emit("palm.chargeDone",e))}}else this.breakCount++,this.breakCount>=de.breakConfirmFrames&&(this.metrics.markAborted(e),this.metrics.endHold(e),this.emit("palm.break",e),this.resetAttempt(!1),this.phase="NONE");break}}}lastFrameDt(t){const e=this.prevTs?Math.min(120,Math.max(0,t-this.prevTs)):55.55555555555556;return this.prevTs=t,e}enter(){return this.excluded?.()?!1:(this.charged=!1,this.progress=0,this.metrics.beginHold(this.lastTs),this.emit("palm.start",this.lastTs),!0)}debugDispatch(t,e){this.bus.emit(t,e)}}const zM=qi.holdChargeFrames/60*1e3,GM=.12;class HM{constructor(t,e){this.bus=t,this.arbiter=e,this.phase="NONE",this.distance=1,this.progress=0,this.confidence=0,this.pointX=.5,this.pointY=.5,this.confirmCount=0,this.releaseCount=0,this.charged=!1,this.holdStartEmitted=!1,this.cooldownUntil=0,this.prevTs=0}get active(){return this.phase==="CANDIDATE"||this.phase==="HOLD"}update(t,e,i){const s=this.prevTs?Math.min(120,Math.max(0,e-this.prevTs)):55.55555555555556;this.prevTs=e;const r=VM(t);if(r?(this.distance=r.pinch,this.confidence=r.score,this.pointX=(r.joints[4].x+r.joints[8].x)*.5,this.pointY=(r.joints[4].y+r.joints[8].y)*.5):(this.distance=1,this.confidence=0),e<this.cooldownUntil){this.phase="COOLDOWN",this.progress=0;return}const a=!!r&&r.pinch<qi.tapThreshold&&r.otherExt<qi.otherFingersMax&&!i&&r.extension<.9;switch(this.phase){case"NONE":case"COOLDOWN":{this.phase="NONE",this.progress=0,this.charged=!1,this.holdStartEmitted=!1,this.releaseCount=0,a?(this.confirmCount=1,this.phase="CANDIDATE"):this.confirmCount=0;break}case"CANDIDATE":{a?(this.confirmCount++,this.releaseCount=0,this.confirmCount>=qi.tapConfirmFrames&&(this.phase="HOLD",this.progress=0,this.releaseCount=0)):(this.confirmCount=0,this.phase="NONE");break}case"HOLD":{if(r&&r.pinch>qi.releaseThreshold){if(this.releaseCount++,this.releaseCount>=qi.tapReleaseFrames){this.finish(!1,e);break}}else if(a){if(this.releaseCount=0,this.progress=Math.min(1,this.progress+s/zM),!this.holdStartEmitted&&this.progress>=GM&&(this.holdStartEmitted=!0,this.arbiter.claim("pinch",this.confidence,"pinch.holdStart",()=>this.bus.emit("pinch.holdStart",e))),this.holdStartEmitted){const o=this.progress;this.arbiter.claim("pinch",this.confidence,"pinch.progress",()=>this.bus.emit("pinch.progress",e,o),o)}this.progress>=1&&!this.charged&&(this.charged=!0,this.finish(!0,e))}else this.finish(!1,e);break}}}finish(t,e){const i=this.confidence;t?(this.arbiter.claim("pinch",i,"pinch.release",()=>this.bus.emit("pinch.release",e,1,"charged")),this.cooldownUntil=e+qi.holdCooldownMs):this.holdStartEmitted?(this.arbiter.claim("pinch",i,"pinch.release",()=>this.bus.emit("pinch.release",e,0,"aborted")),this.cooldownUntil=e+qi.holdCooldownMs):(this.arbiter.claim("pinch",i,"pinch.tap",()=>this.bus.emit("pinch.tap",e)),this.cooldownUntil=e+qi.tapCooldownMs),this.phase="COOLDOWN",this.progress=0,this.confirmCount=0,this.releaseCount=0,this.charged=!1,this.holdStartEmitted=!1}debugTap(t){this.bus.emit("pinch.tap",t)}debugHold(t){this.bus.emit("pinch.holdStart",t),this.bus.emit("pinch.progress",t,1),this.bus.emit("pinch.release",t,1,"charged")}reset(){this.phase="NONE",this.progress=0,this.confirmCount=0,this.releaseCount=0,this.charged=!1,this.holdStartEmitted=!1}}function VM(n){if(n.length===0)return null;let t=n[0];for(let e=1;e<n.length;e++)n[e].pinch<t.pinch&&(t=n[e]);return t}const Tr=24;class WM{constructor(t,e){this.bus=t,this.arbiter=e,this.lastSwing=0,this.reversals=0,this.inCooldown=!1,this.wx=new Float32Array(Tr),this.wt=new Float32Array(Tr),this.count=0,this.head=0,this.cooldownUntil=0}update(t,e){if(this.inCooldown=e<this.cooldownUntil,t.length===0||this.inCooldown)return;const i=XM(t);this.wx[this.head]=i.centerX,this.wt[this.head]=e,this.head=(this.head+1)%Tr,this.count<Tr&&this.count++;const{reversals:s,maxSwing:r}=this.scan(e);if(this.reversals=s,this.lastSwing=r,s>=Bs.minReversals&&r>=Bs.minAmplitude){this.count=0,this.cooldownUntil=e+Bs.cooldownMs,this.inCooldown=!0;const a=Math.min(1,r/(Bs.minAmplitude*1.5));this.arbiter.claim("wave",a,"wave",()=>this.bus.emit("wave",e))}}scan(t){let e=0,i=0,s=0,r=0,a=0,o=!1;const l=this.count;for(let c=0;c<l;c++){const h=(this.head-l+c+Tr)%Tr;if(t-this.wt[h]>Bs.windowMs){o=!1,i=0;continue}const u=this.wx[h];if(!o){a=u,s=u,o=!0;continue}const d=u-a;if(a=u,Math.abs(d)<.0015)continue;const m=d>0?1:-1;if(i!==0&&m!==i){e++;const g=Math.abs(u-s);g>r&&(r=g),s=u}else i===0&&(s=u);i=m}return{reversals:e,maxSwing:r}}debugFire(t){this.cooldownUntil=t+Bs.cooldownMs,this.count=0,this.reversals=0,this.lastSwing=Bs.minAmplitude,this.bus.emit("wave",t)}}function XM(n){if(n.length===1)return n[0];let t=n[0],e=Math.abs(t.centerX-.5);for(let i=1;i<n.length;i++){const s=Math.abs(n[i].centerX-.5);s<e&&(t=n[i],e=s)}return t}const Zc=n=>n.toFixed(2);class qM{constructor(){this.holdStartTs=0,this.holdMs=0,this.holding=!1,this.sampleCount=0,this.extSum=0,this.extMin=1,this.extMax=0,this.peakExt=0,this.prevExt=-1,this.jitterSum=0,this.jitterCount=0,this.leftSum=0,this.leftCount=0,this.rightSum=0,this.rightCount=0,this.aborted=!1,this.abortedAt=0,this.lastHoldSec=0,this.lastJitter=0}reset(){this.holdStartTs=0,this.holdMs=0,this.holding=!1,this.sampleCount=0,this.extSum=0,this.extMin=1,this.extMax=0,this.peakExt=0,this.prevExt=-1,this.jitterSum=0,this.jitterCount=0,this.leftSum=0,this.leftCount=0,this.rightSum=0,this.rightCount=0,this.aborted=!1,this.abortedAt=0,this.lastHoldSec=0,this.lastJitter=0}beginHold(t){this.holding=!0,this.holdStartTs=t,this.prevExt=-1}endHold(t){this.holding&&(this.holding=!1,this.holdMs+=Math.max(0,t-this.holdStartTs),this.lastHoldSec=this.holdMs/1e3)}markAborted(t){this.aborted=!0,this.abortedAt=t}ingest(t,e){let i=0,s=0,r=0,a=0;for(let c=0;c<t.length;c++){const h=t[c];h.handedness==="Left"?(i+=h.extension,s++):(r+=h.extension,a++)}if(s&&(this.leftSum+=i/s,this.leftCount++),a&&(this.rightSum+=r/a,this.rightCount++),!this.holding)return;let o=0;for(let c=0;c<t.length;c++)t[c].extension>o&&(o=t[c].extension);this.sampleCount++,this.extSum+=o,o<this.extMin&&(this.extMin=o),o>this.extMax&&(this.extMax=o),o>this.peakExt&&(this.peakExt=o),this.prevExt>=0&&(this.jitterSum+=Math.abs(o-this.prevExt),this.jitterCount++),this.prevExt=o;const l=this.holdMs+Math.max(0,e-this.holdStartTs);this.lastHoldSec=l/1e3,this.lastJitter=this.jitterCount?this.jitterSum/this.jitterCount:0}get samples(){return this.sampleCount}estimateRate(){const t=this.lastHoldSec,e=Math.min(1,this.lastJitter/Ze.jitterRef);let i=Ze.base+Ze.holdWeight*Math.min(1,t/Ze.holdFullSec)+Ze.extWeight*(this.peakExt||0)-Ze.jitterPenalty*e;return i+=(1-e)*6,Math.max(Ze.rateMin,Math.min(Ze.rateMax,i))}commit(){const t=this.holdMs/1e3,e=this.jitterCount?this.jitterSum/this.jitterCount:0,i=this.peakExt,s=this.extMax-this.extMin,r=this.leftCount?this.leftSum/this.leftCount:0,a=this.rightCount?this.rightSum/this.rightCount:0,l=this.leftCount>0&&this.rightCount>0&&Math.min(this.leftCount,this.rightCount)>=3?Math.abs(r-a):null,c=Math.min(1,e/Ze.jitterRef);let h=Ze.base+Ze.holdWeight*Math.min(1,t/Ze.holdFullSec)+Ze.extWeight*i-Ze.jitterPenalty*c;h+=(1-c)*6,this.aborted&&(h-=4),h=Math.round(Math.max(Ze.rateMin,Math.min(Ze.rateMax,h)));const u=Math.min(3,Math.floor(h/26)),d=[];return l!==null?d.push({label:"左右手伸展差",value:`${Zc(l)}`,source:"同屏两手伸展度均值之差"}):d.push({label:"伸展度极差",value:`${Zc(s)}`,source:"保持期间伸展度最大-最小"}),d.push({label:"保持时长",value:`${t.toFixed(1)}s`,source:"palm.start → chargeDone 累计"}),d.push({label:"抖幅均值",value:Zc(e),source:`相邻帧伸展度变化均值 · ${this.jitterCount} 帧采样`}),{rate:h,items:d,tagTier:u,internal:{holdSec:t,jitter:e,peakExt:i,handDiff:l,span:s,aborted:this.aborted,abortedAt:this.abortedAt}}}}class YM{constructor(){this.vw=1,this.vh=1,this.videoAspect=4/3}setViewport(t,e){this.vw=Math.max(1,t),this.vh=Math.max(1,e)}setVideoAspect(t){isFinite(t)&&t>0&&(this.videoAspect=t)}coverScale(){const t=this.vw/this.vh;return Math.max(t/this.videoAspect,1)}normalize(t){const e=this.videoAspect,i=this.coverScale(),s=this.vw/this.vh,r=e*i,a=ri.zoom,o=new Array(jt.jointCount);let l=1e9,c=1e9,h=-1e9,u=-1e9,d=0,m=0;for(let V=0;V<jt.jointCount;V++){const j=t.pts[V*3],k=t.pts[V*3+1],z=(1-j-.5)*r*a,ot=(k-.5)*i*a,et=.5+z/s,at=.5+ot;o[V]={x:et,y:at},et<l&&(l=et),et>h&&(h=et),at<c&&(c=at),at>u&&(u=at),d+=et,m+=at}const g=t.pts[jt.wrist*3],_=t.pts[jt.wrist*3+1],p=t.pts[jt.middleMcp*3],f=t.pts[jt.middleMcp*3+1],E=(g-p)*e,y=_-f,A=Math.max(Math.hypot(E,y),AM.minClamp);let L=0,C=0;for(let V=0;V<5;V++){const j=jt.tips[V],k=jt.mcps[V],$=(t.pts[j*3]-t.pts[k*3])*e,z=t.pts[j*3+1]-t.pts[k*3+1],et=(Math.hypot($,z)/A-jc.min)/(jc.max-jc.min),at=et<0?0:et>1?1:et;L+=at,V>=2&&(C+=at)}const T=L/5,I=C/3,Z=L===0?0:T,v=(t.pts[jt.tips[0]*3]-t.pts[jt.tips[1]*3])*e,S=t.pts[jt.tips[0]*3+1]-t.pts[jt.tips[1]*3+1],H=Math.hypot(v,S)/A,B=Math.hypot(o[jt.wrist].x-o[jt.middleMcp].x,o[jt.wrist].y-o[jt.middleMcp].y);return{handedness:t.handedness,score:t.score,joints:o,palmSize:B,extension:T,otherExt:I,pinch:H,rawRatio:Z,centerX:d/jt.jointCount,centerY:m/jt.jointCount,minX:l,minY:c,maxX:h,maxY:u}}}const jM={IDLE:{"palm.start":"SCAN","play.enter":"SANDBOX"},SCAN:{"palm.chargeDone":"BURST","palm.break":"IDLE"},BURST:{"burst.end":"VOID"},VOID:{"void.end":"REPORT"},REPORT:{"palm.start":"SCAN","play.enter":"SANDBOX"},SANDBOX:{"play.exit":"IDLE"},EXIT:{}};class $M{constructor(t){this.bus=t,this.state="IDLE",this.deepScan=!1,this.enteredAt=0,this.runCount=0,this.activePlay="",this.offs=[];const e=["palm.start","palm.break","palm.chargeDone","burst.end","void.end","wave","play.enter","play.exit"];for(const i of e)this.offs.push(t.on(i,s=>{this.handle(s.type,s.ts,s.text)}))}handle(t,e,i=""){if(t==="wave"){this.state!=="EXIT"&&this.go("EXIT",e);return}const s=jM[this.state][t];!s||s===this.state||(t==="play.enter"&&(this.activePlay=i),this.go(s,e))}go(t,e){const i=this.state;this.state=t,this.enteredAt=e,t==="SCAN"&&(this.deepScan=i==="REPORT"),t==="REPORT"&&this.runCount++,t==="IDLE"&&i==="SANDBOX"&&(this.activePlay=""),this.bus.emitState(i,t,e)}restart(t){this.state==="EXIT"&&(this.deepScan=!1,this.go("IDLE",t))}resetToIdle(t){this.deepScan=!1,this.state!=="IDLE"?this.go("IDLE",t):this.enteredAt=t}dispose(){for(const t of this.offs)t();this.offs.length=0}}var qa=typeof self<"u"?self:{};function jm(n){t:{for(var t=["CLOSURE_FLAGS"],e=qa,i=0;i<t.length;i++)if((e=e[t[i]])==null){t=null;break t}t=e}return(n=t&&t[n])!=null&&n}function ks(){throw Error("Invalid UTF8")}function lp(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let Io,Jc;const KM=typeof TextDecoder<"u";let ZM;const JM=typeof TextEncoder<"u";function $m(n){if(JM)n=(ZM||(ZM=new TextEncoder)).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(128>t)i[e++]=t;else{if(2048>t)i[e++]=t>>6|192;else{if(55296<=t&&57343>=t){if(56319>=t&&s<n.length){const r=n.charCodeAt(++s);if(56320<=r&&57343>=r){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}var Ba,Km=jm(610401301),QM=jm(188588736);const cp=qa.navigator;function lu(n){return!!Km&&!!Ba&&Ba.brands.some(({brand:t})=>t&&t.indexOf(n)!=-1)}function qn(n){var t;return(t=qa.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(n)!=-1}function ms(){return!!Km&&!!Ba&&0<Ba.brands.length}function Qc(){return ms()?lu("Chromium"):(qn("Chrome")||qn("CriOS"))&&!(!ms()&&qn("Edge"))||qn("Silk")}function Xu(n){return Xu[" "](n),n}Ba=cp&&cp.userAgentData||null,Xu[" "]=function(){};var tS=!ms()&&(qn("Trident")||qn("MSIE"));!qn("Android")||Qc(),Qc(),qn("Safari")&&(Qc()||!ms()&&qn("Coast")||!ms()&&qn("Opera")||!ms()&&qn("Edge")||(ms()?lu("Microsoft Edge"):qn("Edg/"))||ms()&&lu("Opera"));var Zm={},wa=null;function eS(n){var t=n.length,e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);var i=new Uint8Array(e),s=0;return function(r,a){function o(m){for(;l<r.length;){var g=r.charAt(l++),_=wa[g];if(_!=null)return _;if(!/^[\s\xa0]*$/.test(g))throw Error("Unknown base64 encoding at char: "+g)}return m}Jm();for(var l=0;;){var c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}}(n,function(r){i[s++]=r}),s!==e?i.subarray(0,s):i}function Jm(){if(!wa){wa={};for(var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"],e=0;5>e;e++){var i=n.concat(t[e].split(""));Zm[e]=i;for(var s=0;s<i.length;s++){var r=i[s];wa[r]===void 0&&(wa[r]=s)}}}}var Qm=typeof Uint8Array<"u",tg=!tS&&typeof btoa=="function";function hp(n){if(!tg){var t;t===void 0&&(t=0),Jm(),t=Zm[t];var e=Array(Math.floor(n.length/3)),i=t[64]||"";let l=0,c=0;for(;l<n.length-2;l+=3){var s=n[l],r=n[l+1],a=n[l+2],o=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|a>>6],a=t[63&a],e[c++]=o+s+r+a}switch(o=0,a=i,n.length-l){case 2:a=t[(15&(o=n[l+1]))<<2]||i;case 1:n=n[l],e[c]=t[n>>2]+t[(3&n)<<4|o>>4]+a+i}return e.join("")}for(t="",e=0,i=n.length-10240;e<i;)t+=String.fromCharCode.apply(null,n.subarray(e,e+=10240));return t+=String.fromCharCode.apply(null,e?n.subarray(e):n),btoa(t)}const up=/[-_.]/g,nS={"-":"+",_:"/",".":"="};function iS(n){return nS[n]||""}function eg(n){if(!tg)return eS(n);up.test(n)&&(n=n.replace(up,iS)),n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Ya(n){return Qm&&n!=null&&n instanceof Uint8Array}let sS;function Nl(){return sS||(sS=new Uint8Array(0))}var Wr={};let rS;function ng(n){if(n!==Wr)throw Error("illegal external caller")}function ir(){return rS||(rS=new Ki(null,Wr))}function qu(n){ng(Wr);var t=n.g;return(t=t==null||Ya(t)?t:typeof t=="string"?eg(t):null)==null?t:n.g=t}var Ki=class{constructor(n,t){if(ng(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}h(){const n=qu(this);return n?new Uint8Array(n):Nl()}};function ig(n,t){return Error(`Invalid wire type: ${n} (at position ${t})`)}function Yu(){return Error("Failed to read varint, encoding is invalid.")}function sg(n,t){return Error(`Tried to read past the end of the data ${t} > ${n}`)}function ju(n){if(typeof n=="string")return{buffer:eg(n),P:!1};if(Array.isArray(n))return{buffer:new Uint8Array(n),P:!1};if(n.constructor===Uint8Array)return{buffer:n,P:!1};if(n.constructor===ArrayBuffer)return{buffer:new Uint8Array(n),P:!1};if(n.constructor===Ki)return{buffer:qu(n)||Nl(),P:!0};if(n instanceof Uint8Array)return{buffer:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),P:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function $u(){return typeof BigInt=="function"}const aS=typeof Uint8Array.prototype.slice=="function";let rg,xe=0,ke=0;function Ks(n){const t=0>n;let e=(n=Math.abs(n))>>>0;if(n=Math.floor((n-e)/4294967296),t){const[i,s]=Ju(e,n);n=s,e=i}xe=e>>>0,ke=n>>>0}function Ku(n){const t=rg||(rg=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+n,!0),ke=0,xe=t.getUint32(0,!0)}function cu(n,t){return 4294967296*t+(n>>>0)}function Zu(n,t){const e=2147483648&t;return e&&(t=~t>>>0,(n=1+~n>>>0)==0&&(t=t+1>>>0)),n=cu(n,t),e?-n:n}function vl(n,t){if(n>>>=0,2097151>=(t>>>=0))var e=""+(4294967296*t+n);else $u()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,1e7<=n&&(e+=Math.floor(n/1e7),n%=1e7),1e7<=e&&(t+=Math.floor(e/1e7),e%=1e7),e=t+dp(e)+dp(n));return e}function dp(n){return n=String(n),"0000000".slice(n.length)+n}function ag(){var n=xe,t=ke;if(2147483648&t)if($u())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=Ju(n,t);n="-"+vl(e,i)}else n=vl(n,t);return n}function Fl(n){if(16>n.length)Ks(Number(n));else if($u())n=BigInt(n),xe=Number(n&BigInt(4294967295))>>>0,ke=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");ke=xe=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));ke*=1e6,xe=1e6*xe+r,4294967296<=xe&&(ke+=Math.trunc(xe/4294967296),ke>>>=0,xe>>>=0)}if(t){const[i,s]=Ju(xe,ke);xe=i,ke=s}}}function Ju(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function Qu(n,t){let e,i=0,s=0,r=0;const a=n.h;let o=n.g;do e=a[o++],i|=(127&e)<<r,r+=7;while(32>r&&128&e);for(32<r&&(s|=(127&e)>>4),r=3;32>r&&128&e;r+=7)e=a[o++],s|=(127&e)<<r;if(Zs(n,o),128>e)return t(i>>>0,s>>>0);throw Yu()}function td(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Zs(n,e),!!(127&t)}throw Yu()}function ys(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Yu();return Zs(n,e),s}function Es(n){return ys(n)>>>0}function hu(n){var t=n.h;const e=n.g,i=t[e],s=t[e+1],r=t[e+2];return t=t[e+3],Zs(n,n.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function uu(n){var t=hu(n);n=2*(t>>31)+1;const e=t>>>23&255;return t&=8388607,e==255?t?NaN:1/0*n:e==0?n*Math.pow(2,-149)*t:n*Math.pow(2,e-150)*(t+Math.pow(2,23))}function oS(n){return ys(n)}function th(n,t,{ca:e=!1}={}){n.ca=e,t&&(t=ju(t),n.h=t.buffer,n.m=t.P,n.j=0,n.l=n.h.length,n.g=n.j)}function Zs(n,t){if(n.g=t,t>n.l)throw sg(n.l,t)}function og(n,t){if(0>t)throw Error(`Tried to read a negative byte length: ${t}`);const e=n.g,i=e+t;if(i>n.l)throw sg(t,n.l-e);return n.g=i,e}function lg(n,t){if(t==0)return ir();var e=og(n,t);return n.ca&&n.m?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?Nl():aS?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?ir():new Ki(e,Wr)}var fp=[];function cg(n){var t=n.g;if(t.g==t.l)return!1;n.l=n.g.g;var e=Es(n.g);if(t=e>>>3,!(0<=(e&=7)&&5>=e))throw ig(e,n.l);if(1>t)throw Error(`Invalid field number: ${t} (at position ${n.l})`);return n.m=t,n.h=e,!0}function tl(n){switch(n.h){case 0:n.h!=0?tl(n):td(n.g);break;case 1:Zs(n=n.g,n.g+8);break;case 2:if(n.h!=2)tl(n);else{var t=Es(n.g);Zs(n=n.g,n.g+t)}break;case 5:Zs(n=n.g,n.g+4);break;case 3:for(t=n.m;;){if(!cg(n))throw Error("Unmatched start-group tag: stream EOF");if(n.h==4){if(n.m!=t)throw Error("Unmatched end-group tag");break}tl(n)}break;default:throw ig(n.h,n.l)}}function ja(n,t,e){const i=n.g.l,s=Es(n.g),r=n.g.g+s;let a=r-i;if(0>=a&&(n.g.l=r,e(t,n,void 0,void 0,void 0),a=r-n.g.g),a)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-a} bytes, either the data ended unexpectedly or the message misreported its own length`);return n.g.g=r,n.g.l=i,t}function ed(n){var t=Es(n.g),e=og(n=n.g,t);if(n=n.h,KM){var i,s=n;(i=Jc)||(i=Jc=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(o){if(Io===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Io=!0}catch{Io=!1}}throw!Io&&(Jc=void 0),o}}else{t=(r=e)+t,e=[];let o,l=null;for(;r<t;){var a=n[r++];128>a?e.push(a):224>a?r>=t?ks():(o=n[r++],194>a||(192&o)!=128?(r--,ks()):e.push((31&a)<<6|63&o)):240>a?r>=t-1?ks():(o=n[r++],(192&o)!=128||a===224&&160>o||a===237&&160<=o||(192&(i=n[r++]))!=128?(r--,ks()):e.push((15&a)<<12|(63&o)<<6|63&i)):244>=a?r>=t-2?ks():(o=n[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,ks()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,e.push(55296+(a>>10&1023),56320+(1023&a)))):ks(),8192<=e.length&&(l=lp(l,e),e.length=0)}r=lp(l,e)}return r}function hg(n){const t=Es(n.g);return lg(n.g,t)}function Ol(n,t,e){var i=Es(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var Uo=[];function pp(n){return n?/^\d+$/.test(n)?(Fl(n),new mp(xe,ke)):null:lS||(lS=new mp(0,0))}var mp=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let lS;function gp(n){return n?/^-?\d+$/.test(n)?(Fl(n),new _p(xe,ke)):null:cS||(cS=new _p(0,0))}var _p=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let cS;function xl(n,t,e){for(;0<e||127<t;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function $a(n,t){for(;127<t;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function Bl(n,t){if(0<=t)$a(n,t);else{for(let e=0;9>e;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function ka(n,t){n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Xr(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function Zn(n,t,e){$a(n.g,8*t+e)}function nd(n,t){return Zn(n,t,2),t=n.g.end(),Xr(n,t),t.push(n.h),t}function id(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;127<e;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function kl(n,t,e){Zn(n,t,2),$a(n.g,e.length),Xr(n,n.g.end()),Xr(n,e)}function du(n,t,e,i){e!=null&&(t=nd(n,t),i(e,n),id(n,t))}class aa{constructor(t,e,i,s){this.g=t,this.h=e,this.l=i,this.pa=s}}function Nn(n){return Array.prototype.slice.call(n)}function sd(n){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():n}var Di=sd(),vp=sd("0di"),eh=sd("2ex"),rd=Di?(n,t)=>{n[Di]|=t}:(n,t)=>{n.g!==void 0?n.g|=t:Object.defineProperties(n,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}})},Ml=Di?(n,t)=>{n[Di]&=~t}:(n,t)=>{n.g!==void 0&&(n.g&=~t)};function Je(n,t,e){return e?n|t:n&~t}var Pe=Di?n=>0|n[Di]:n=>0|n.g,ne=Di?n=>n[Di]:n=>n.g,Re=Di?(n,t)=>(n[Di]=t,n):(n,t)=>(n.g!==void 0?n.g=t:Object.defineProperties(n,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}}),n);function oa(n){return rd(n,34),n}function hS(n,t){Re(t,-14591&(0|n))}function fu(n,t){Re(t,-14557&(34|n))}function ug(n){return(n=n>>14&1023)===0?536870912:n}var ad,Ka={},dg={};function xp(n){return!(!n||typeof n!="object"||n.Ja!==dg)}function od(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)&&n.constructor===Object}function ld(n,t,e){if(n!=null){if(typeof n=="string")n=n?new Ki(n,Wr):ir();else if(n.constructor!==Ki)if(Ya(n))n=n.length?new Ki(e?n:new Uint8Array(n),Wr):ir();else{if(!t)throw Error();n=void 0}}return n}function Sl(n,t,e){if(!Array.isArray(n)||n.length)return!1;const i=Pe(n);return!!(1&i)||!(!t||!(Array.isArray(t)?t.includes(e):t.has(e)))&&(Re(n,1|i),!0)}const Mp=[];function Fi(n){if(2&n)throw Error()}Re(Mp,55),ad=Object.freeze(Mp);class yl{constructor(t,e,i){this.l=0,this.g=t,this.h=e,this.m=i}next(){if(this.l<this.g.length){const t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new yl(this.g,this.h,this.m)}}let xs,uS,dS;function fg(n,t){(t=xs?t[xs]:void 0)&&(n[xs]=Nn(t))}function pg(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function fS(){const n=Error();pg(n,"incident"),function(t){qa.setTimeout(()=>{throw t},0)}(n)}function pu(n){return pg(n=Error(n),"warning"),n}function Cs(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function mg(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}Object.freeze(new class{}),Object.freeze(new class{});const pS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function zl(n){const t=typeof n;return t==="number"?Number.isFinite(n):t==="string"&&pS.test(n)}function la(n){if(n==null)return n;if(typeof n=="string"){if(!n)return;n=+n}return typeof n=="number"&&Number.isFinite(n)?0|n:void 0}function mS(n){if(n==null)return n;if(typeof n=="string"){if(!n)return;n=+n}return typeof n=="number"&&Number.isFinite(n)?n>>>0:void 0}function Sp(n){return n[0]!=="-"&&(20>n.length||n.length===20&&184467>Number(n.substring(0,6)))}function gg(n){return n[0]==="-"?20>n.length||n.length===20&&-922337<Number(n.substring(0,7)):19>n.length||n.length===19&&922337>Number(n.substring(0,6))}function cd(n){return n=Math.trunc(n),Number.isSafeInteger(n)||(Ks(n),n=Zu(xe,ke)),n}function hd(n){var t=Math.trunc(Number(n));return Number.isSafeInteger(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),gg(n)||(Fl(n),n=ag()),n)}function El(n){return n==null?n:zl(n)?typeof n=="number"?cd(n):hd(n):void 0}function Za(n){if(typeof n!="string")throw Error();return n}function ca(n){if(n!=null&&typeof n!="string")throw Error();return n}function Js(n){return n==null||typeof n=="string"?n:void 0}function ud(n,t,e,i){if(n!=null&&typeof n=="object"&&n.X===Ka)return n;if(!Array.isArray(n))return e?2&i?(n=t[vp])?t=n:(oa((n=new t).s),t=t[vp]=n):t=new t:t=void 0,t;let s=e=Pe(n);return s===0&&(s|=32&i),s|=2&i,s!==e&&Re(n,s),new t(n)}function gS(n,t,e){if(t){var i=!!i;if(!zl(t=n))throw pu("int64");typeof t=="string"?i=hd(t):i?(i=Math.trunc(t),Number.isSafeInteger(i)?i=String(i):gg(t=String(i))?i=t:(Ks(i),i=ag())):i=cd(t)}else i=El(n);return typeof(e=(n=i)==null?e?0:void 0:n)=="string"&&(i=+e,Number.isSafeInteger(i))?i:e}let bl,dd,_S;function Al(n){switch(typeof n){case"boolean":return dd||(dd=[0,void 0,!0]);case"number":return 0<n?void 0:n===0?_S||(_S=[0,void 0]):[-n,void 0];case"string":return[0,n];case"object":return n}}function Qs(n,t){return _g(n,t[0],t[1])}function _g(n,t,e){if(n==null&&(n=bl),bl=void 0,n==null){var i=96;e?(n=[e],i|=512):n=[],t&&(i=-16760833&i|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(2048&(i=Pe(n)))throw Error("farr");if(64&i)return n;if(i|=64,e&&(i|=512,e!==n[0]))throw Error("mid");t:{const s=(e=n).length;if(s){const r=s-1;if(od(e[r])){if(1024<=(t=r-(+!!(512&(i|=256))-1)))throw Error("pvtlmt");i=-16760833&i|(1023&t)<<14;break t}}if(t){if(1024<(t=Math.max(t,s-(+!!(512&i)-1))))throw Error("spvt");i=-16760833&i|(1023&t)<<14}}}return Re(n,i),n}const vS={};let xS=function(){try{return Xu(new class extends Map{constructor(){super()}}),!1}catch{return!0}}();class nh{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const MS=xS?(Object.setPrototypeOf(nh.prototype,Map.prototype),Object.defineProperties(nh.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),nh):class extends Map{constructor(){super()}};function yp(n){return n}function ih(n){if(2&n.N)throw Error("Cannot mutate an immutable Map")}var Kn=class extends MS{constructor(n,t,e=yp,i=yp){super();let s=Pe(n);s|=64,Re(n,s),this.N=s,this.U=t,this.S=e,this.Z=this.U?SS:i;for(let r=0;r<n.length;r++){const a=n[r],o=e(a[0],!1,!0);let l=a[1];t?l===void 0&&(l=null):l=i(a[1],!1,!0,void 0,void 0,s),super.set(o,l)}}oa(n=Ep){if(this.size!==0)return this.Y(n)}Y(n=Ep){const t=[],e=super.entries();for(var i;!(i=e.next()).done;)(i=i.value)[0]=n(i[0]),i[1]=n(i[1]),t.push(i);return t}clear(){ih(this),super.clear()}delete(n){return ih(this),super.delete(this.S(n,!0,!1))}entries(){var n=this.na();return new yl(n,yS,this)}keys(){return this.Ia()}values(){var n=this.na();return new yl(n,Kn.prototype.get,this)}forEach(n,t){super.forEach((e,i)=>{n.call(t,this.get(i),i,this)})}set(n,t){return ih(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.Z(t,!0,!0,this.U,!1,this.N))}Oa(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.U?n===void 0?null:n:this.Z(n,!1,!0,void 0,!1,this.N),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.U;return e?((e=this.Z(t,!1,!0,e,this.ta,this.N))!==t&&super.set(n,e),e):t}}na(){return Array.from(super.keys())}Ia(){return super.keys()}[Symbol.iterator](){return this.entries()}};function SS(n,t,e,i,s,r){return n=ud(n,i,e,r),s&&(n=Hl(n)),n}function Ep(n){return n}function yS(n){return[n,this.get(n)]}let ES;function bp(){return ES||(ES=new Kn(oa([]),void 0,void 0,void 0,vS))}function fd(n,t,e,i,s){if(n!=null){if(Array.isArray(n))n=Sl(n,void 0,0)?void 0:s&&2&Pe(n)?n:Gl(n,t,e,i!==void 0,s);else if(od(n)){const r={};for(let a in n)r[a]=fd(n[a],t,e,i,s);n=r}else n=t(n,i);return n}}function Gl(n,t,e,i,s){const r=i||e?Pe(n):0;i=i?!!(32&r):void 0;const a=Nn(n);for(let o=0;o<a.length;o++)a[o]=fd(a[o],t,e,i,s);return e&&(fg(a,n),e(r,a)),a}function bS(n){return fd(n,pd,void 0,void 0,!1)}function pd(n){return n.X===Ka?n.toJSON():n instanceof Kn?n.oa(bS):function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(Sl(t,void 0,0))return}else{if(Ya(t))return hp(t);if(t instanceof Ki){const e=t.g;return e==null?"":typeof e=="string"?e:t.g=hp(e)}if(t instanceof Kn)return t.oa()}}return t}(n)}function mu(n,t,e=fu){if(n!=null){if(Qm&&n instanceof Uint8Array)return t?n:new Uint8Array(n);if(Array.isArray(n)){var i=Pe(n);return 2&i||(t&&(t=i===0||!!(32&i)&&!(64&i||!(16&i))),n=t?Re(n,-12293&(34|i)):Gl(n,mu,4&i?fu:e,!0,!0)),n}return n.X===Ka?(e=n.s,n=2&(i=ne(e))?n:md(n,e,i,!0)):n instanceof Kn&&!(2&n.N)&&(e=oa(n.Y(mu)),n=new Kn(e,n.U,n.S,n.Z)),n}}function md(n,t,e,i){return n=n.constructor,bl=t=vg(t,e,i),t=new n(t),bl=void 0,t}function vg(n,t,e){const i=e||2&t?fu:hS,s=!!(32&t);return n=function(r,a,o){const l=Nn(r);var c=l.length;const h=256&a?l[c-1]:void 0;for(c+=h?-1:0,a=512&a?1:0;a<c;a++)l[a]=o(l[a]);if(h){a=l[a]={};for(const u in h)a[u]=o(h[u])}return fg(l,r),l}(n,t,r=>mu(r,s,i)),rd(n,32|(e?2:0)),n}function Hl(n){const t=n.s,e=ne(t);return 2&e?md(n,t,e,!1):n}function xg(n,t,e,i){return!(4&t)||e!=null}function bs(n,t){return Oi(n=n.s,ne(n),t)}function Ap(n,t,e,i){if(!(0>(t=i+(+!!(512&t)-1))||t>=n.length||t>=e))return n[t]}function Oi(n,t,e,i){if(e===-1)return null;const s=ug(t);if(!(e>=s)){var r=n.length;return i&&256&t&&(i=n[r-1][e])!=null?(Ap(n,t,s,e)&&eh!=null&&(4<=(t=(n=dS??(dS={}))[eh]||0)||(n[eh]=t+1,fS())),i):Ap(n,t,s,e)}return 256&t?n[n.length-1][e]:void 0}function fe(n,t,e,i){const s=n.s;let r=ne(s);return Fi(r),Me(s,r,t,e,i),n}function Me(n,t,e,i,s){const r=ug(t);if(e>=r||s){let a=t;if(256&t)s=n[n.length-1];else{if(i==null)return a;s=n[r+(+!!(512&t)-1)]={},a|=256}return s[e]=i,e<r&&(n[e+(+!!(512&t)-1)]=void 0),a!==t&&Re(n,a),a}return n[e+(+!!(512&t)-1)]=i,256&t&&e in(n=n[n.length-1])&&delete n[e],t}function ha(n,t,e,i,s){var r=2&t;let a=Oi(n,t,e,s);Array.isArray(a)||(a=ad);const o=!(2&i);i=!(1&i);const l=!!(32&t);let c=Pe(a);return c!==0||!l||r||o?1&c||(c|=1,Re(a,c)):(c|=33,Re(a,c)),r?(n=!1,2&c||(oa(a),n=!!(4&c)),(i||n)&&Object.freeze(a)):(r=!!(2&c)||!!(2048&c),i&&r?(a=Nn(a),i=1,l&&!o&&(i|=32),Re(a,i),Me(n,t,e,a,s)):o&&32&c&&!r&&Ml(a,32)),a}function el(n,t){n=n.s;let e=ne(n);const i=Oi(n,e,t),s=Cs(i);return s!=null&&s!==i&&Me(n,e,t,s),s}function Mg(n){n=n.s;let t=ne(n);const e=Oi(n,t,1),i=ld(e,!0,!!(34&t));return i!=null&&i!==e&&Me(n,t,1,i),i}function Pr(n,t,e){const i=n.s;let s=ne(i);const r=2&s?1:2;let a=Sg(i,s,t);var o=Pe(a);if(xg(n,o,void 0)){(4&o||Object.isFrozen(a))&&(a=Nn(a),o=sr(o,s),s=Me(i,s,t,a));let l=n=0;for(;n<a.length;n++){const c=e(a[n]);c!=null&&(a[l++]=c)}l<n&&(a.length=l),o=Je(o=yg(o,s),20,!0),o=Je(o,4096,!1),o=Je(o,8192,!1),Re(a,o),2&o&&Object.freeze(a)}return Pa(o)||(e=o,(o=(n=r===1||r===4&&!!(32&o))?Je(o,2,!0):qr(o,s,!1))!==e&&Re(a,o),n&&Object.freeze(a)),r===2&&Pa(o)&&(a=Nn(a),o=qr(o=sr(o,s),s,!1),Re(a,o),Me(i,s,t,a)),a}function Sg(n,t,e){return n=Oi(n,t,e),Array.isArray(n)?n:ad}function yg(n,t){return n===0&&(n=sr(n,t)),Je(n,1,!0)}function Pa(n){return!!(2&n)&&!!(4&n)||!!(2048&n)}function Eg(n){n=Nn(n);for(let t=0;t<n.length;t++){const e=n[t]=Nn(n[t]);Array.isArray(e[1])&&(e[1]=oa(e[1]))}return n}function Tl(n,t,e){{const o=n.s;let l=ne(o);if(Fi(l),e==null)Me(o,l,t);else{var i,s=Pe(e),r=s,a=!!(2&s)||Object.isFrozen(e);if((i=!a)&&(i=!1),xg(n,s))for(s=21,a&&(e=Nn(e),r=0,s=qr(s=sr(s,l),l,!0)),n=0;n<e.length;n++)e[n]=Za(e[n]);i&&(e=Nn(e),r=0,s=qr(s=sr(s,l),l,!0)),s!==r&&Re(e,s),Me(o,l,t,e)}}}function gu(n,t,e,i){n=n.s;let s=ne(n);Fi(s),Me(n,s,t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function Ja(n,t,e,i){const s=ne(n);Fi(s),n=ha(n,s,t,2),i=e(i,!!(4&(t=Pe(n)))&&!!(4096&t)),n.push(i)}function AS(n){return n}function sh(n,t){return gd(n=n.s,ne(n),o0)===t?t:-1}function gd(n,t,e){let i=0;for(let s=0;s<e.length;s++){const r=e[s];Oi(n,t,r)!=null&&(i!==0&&(t=Me(n,t,i)),i=r)}return i}function _d(n,t,e,i){let s=ne(n);Fi(s);const r=Oi(n,s,e,i);let a;if(r!=null&&r.X===Ka)return(t=Hl(r))!==r&&Me(n,s,e,t,i),t.s;if(Array.isArray(r)){const o=Pe(r);a=2&o?vg(r,o,!1):r,a=Qs(a,t)}else a=Qs(void 0,t);return a!==r&&Me(n,s,e,a,i),a}function bg(n,t,e,i){n=n.s;let s=ne(n);const r=Oi(n,s,e,i);return(t=ud(r,t,!1,s))!==r&&t!=null&&Me(n,s,e,t,i),t}function Xt(n,t,e,i=!1){if((t=bg(n,t,e,i))==null)return t;n=n.s;let s=ne(n);if(!(2&s)){const r=Hl(t);r!==t&&Me(n,s,e,t=r,i)}return t}function Ag(n,t,e,i,s,r){var a=2,o=!!(2&t);a=o?1:a,s=!!s,r&&(r=!o),o=Sg(n,t,i);var l=Pe(o);const c=!!(4&l);if(!c){var h=o,u=t;const d=!!(2&(l=yg(l,t)));d&&(u=Je(u,2,!0));let m=!d,g=!0,_=0,p=0;for(;_<h.length;_++){const f=ud(h[_],e,!1,u);if(f instanceof e){if(!d){const E=!!(2&Pe(f.s));m&&(m=!E),g&&(g=E)}h[p++]=f}}p<_&&(h.length=p),l=Je(l,4,!0),l=Je(l,16,g),l=Je(l,8,m),Re(h,l),d&&Object.freeze(h)}if(r&&!(8&l||!o.length&&(a===1||a===4&&32&l))){for(Pa(l)&&(o=Nn(o),l=sr(l,t),t=Me(n,t,i,o)),e=o,r=l,h=0;h<e.length;h++)(l=e[h])!==(u=Hl(l))&&(e[h]=u);r=Je(r,8,!0),r=Je(r,16,!e.length),Re(e,r),l=r}return Pa(l)||(e=l,(l=(r=a===1||a===4&&!!(32&l))?Je(l,!o.length||16&l&&(!c||32&l)?2:2048,!0):qr(l,t,s))!==e&&Re(o,l),r&&Object.freeze(o)),a===2&&Pa(l)&&(o=Nn(o),l=qr(l=sr(l,t),t,s),Re(o,l),Me(n,t,i,o)),o}function es(n,t,e){n=n.s;const i=ne(n);return Ag(n,i,t,e,!1,!(2&i))}function bt(n,t,e,i,s){return i==null&&(i=void 0),fe(n,e,i,s)}function La(n,t,e,i){i==null&&(i=void 0),n=n.s;let s=ne(n);Fi(s),(e=gd(n,s,e))&&e!==t&&i!=null&&(s=Me(n,s,e)),Me(n,s,t,i)}function sr(n,t){return n=Je(n,2,!!(2&t)),n=Je(n,32,!0),Je(n,2048,!1)}function qr(n,t,e){return 32&t&&e||(n=Je(n,32,!1)),n}function wl(n,t,e,i){n=n.s;const s=ne(n);Fi(s),t=Ag(n,s,e,t,!0),e=i??new e,t.push(e),2&Pe(e.s)?Ml(t,8):Ml(t,16)}function jn(n,t){return la(bs(n,t))}function hi(n,t){return n??t}function Ie(n,t){return hi(el(n,t),0)}function Ii(n,t){return hi(Js(bs(n,t)),"")}function za(n,t,e){if(e!=null&&typeof e!="boolean")throw n=typeof e,Error(`Expected boolean but got ${n!="object"?n:e?Array.isArray(e)?"array":n:"null"}: ${e}`);fe(n,t,e)}function Ui(n,t,e){if(e!=null){if(typeof e!="number"||!Number.isFinite(e))throw pu("int32");e|=0}fe(n,t,e)}function xt(n,t,e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);fe(n,t,e)}function ui(n,t,e){t.g?t.m(n,t.g,t.h,e,!0):t.m(n,t.h,e,!0)}Kn.prototype.toJSON=void 0,Kn.prototype.Ja=dg;var gt=class{constructor(n,t){this.s=_g(n,t)}toJSON(){return Tg(this,Gl(this.s,pd,void 0,void 0,!1),!0)}l(){var n=Ly;return n.g?n.l(this,n.g,n.h,!0):n.l(this,n.h,n.defaultValue,!0)}clone(){const n=this.s;return md(this,n,ne(n),!1)}P(){return!!(2&Pe(this.s))}};function Tg(n,t,e){var i=QM?void 0:n.constructor.B;const s=ne(e?n.s:t);if(!(n=t.length))return t;let r,a;if(od(e=t[n-1])){t:{var o=e;let h={},u=!1;for(var l in o){let d=o[l];if(Array.isArray(d)){let m=d;(Sl(d,i,+l)||xp(d)&&d.size===0)&&(d=null),d!=m&&(u=!0)}d!=null?h[l]=d:u=!0}if(u){for(var c in h){o=h;break t}o=null}}o!=e&&(r=!0),n--}for(l=+!!(512&s)-1;0<n&&(e=t[c=n-1],c-=l,e==null||Sl(e,i,c)||xp(e)&&e.size===0);n--)a=!0;return(r||a)&&(t=Array.prototype.slice.call(t,0,n),o&&t.push(o)),t}function wg(n){return Array.isArray(n)?n[0]instanceof aa?n:[FS,n]:[n,void 0]}function ua(n,t){if(Array.isArray(t)){var e=Pe(t);if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),Re(t,-12289&(5|e)),2&e&&Object.freeze(t),t}}gt.prototype.X=Ka,gt.prototype.toString=function(){return Tg(this,this.s,!1).toString()};const Tp=Symbol();function vd(n){let t=n[Tp];if(!t){const e=Rg(n),i=Md(n),s=i.l;t=s?(r,a)=>s(r,a,i):(r,a)=>{for(;cg(a)&&a.h!=4;){var o=a.m,l=i[o];if(!l){var c=i.ea;c&&(c=c[o])&&(l=i[o]=TS(c))}l&&l(a,r,o)||(o=(l=a).l,tl(l),l.ia?l=void 0:(c=l.g.g-o,l.g.g=o,l=lg(l.g,c)),o=r,l&&(xs||(xs=Symbol()),(c=o[xs])?c.push(l):o[xs]=[l]))}e===Cg||e===nl||e.j||(r[uS||(uS=Symbol())]=e)},n[Tp]=t}return t}function TS(n){const t=(n=wg(n))[0].g;if(n=n[1]){const e=vd(n),i=Md(n).T;return(s,r,a)=>t(s,r,a,i,e)}return t}class rh{}let Cg,nl;const Da=Symbol();function wS(n,t,e){const i=e[1];let s;if(i){const r=i[Da];s=r?r.T:Al(i[0]),n[t]=r??i}s&&s===dd?(n.g||(n.g=new Set)).add(t):e[0]&&(n.h||(n.h=new Set)).add(t)}function wp(n,t){return[n.l,!t||0<t[0]?void 0:t]}function Rg(n){var t=n[Da];if(t)return t;if(!(t=xd(n,n[Da]=new rh,wp,wp,wS)).ea&&!t.h&&!t.g){let e=!0;for(let i in t)isNaN(i)||(e=!1);e?(Al(n[0])===dd?nl?t=nl:((t=new rh).T=Al(!0),t=nl=t):t=Cg||(Cg=new rh),t=n[Da]=t):t.j=!0}return t}function CS(n,t,e){n[t]=e}function xd(n,t,e,i,s=CS){t.T=Al(n[0]);let r=0;var a=n[++r];a&&a.constructor===Object&&(t.ea=a,typeof(a=n[++r])=="function"&&(t.l=a,t.m=n[++r],a=n[++r]));const o={};for(;Array.isArray(a)&&typeof a[0]=="number"&&0<a[0];){for(var l=0;l<a.length;l++)o[a[l]]=a;a=n[++r]}for(l=1;a!==void 0;){let u;typeof a=="number"&&(l+=a,a=n[++r]);var c=void 0;if(a instanceof aa?u=a:(u=OS,r--),u.pa){a=n[++r],c=n;var h=r;typeof a=="function"&&(a=a(),c[h]=a),c=a}for(h=l+1,typeof(a=n[++r])=="number"&&0>a&&(h-=a,a=n[++r]);l<h;l++){const d=o[l];s(t,l,c?i(u,c,d):e(u,d))}}return t}const Cp=Symbol();function Pg(n){let t=n[Cp];if(!t){const e=Vl(n);t=(i,s)=>Dg(i,s,e),n[Cp]=t}return t}const _u=Symbol();function RS(n){return n.h}function PS(n,t){let e,i;const s=n.h;return(r,a,o)=>s(r,a,o,i||(i=Vl(t).T),e||(e=Pg(t)))}function Vl(n){let t=n[_u];return t||(t=xd(n,n[_u]={},RS,PS),Lg(n),t)}const vu=Symbol();function LS(n,t){const e=n.g;return t?(i,s,r)=>e(i,s,r,t):e}function DS(n,t,e){const i=n.g;let s,r;return(a,o,l)=>i(a,o,l,r||(r=Md(t).T),s||(s=vd(t)),e)}function Md(n){let t=n[vu];return t||(Rg(n),t=xd(n,n[vu]={},LS,DS),Lg(n),t)}function Lg(n){vu in n&&Da in n&&_u in n&&(n.length=0)}function Rp(n,t){var e=n[t];if(e)return e;if((e=n.ea)&&(e=e[t])){var i=(e=wg(e))[0].h;if(e=e[1]){const s=Pg(e),r=Vl(e).T;e=(e=n.m)?e(r,s):(a,o,l)=>i(a,o,l,r,s)}else e=i;return n[t]=e}}function Dg(n,t,e){for(var i=ne(n),s=+!!(512&i)-1,r=n.length,a=512&i?1:0,o=r+(256&i?-1:0);a<o;a++){const l=n[a];if(l==null)continue;const c=a-s,h=Rp(e,c);h&&h(t,l,c)}if(256&i){i=n[r-1];for(let l in i)s=+l,Number.isNaN(s)||(r=i[l])!=null&&(o=Rp(e,s))&&o(t,r,s)}if(n=xs?n[xs]:void 0)for(Xr(t,t.g.end()),e=0;e<n.length;e++)Xr(t,qu(n[e])||Nl())}function En(n,t){return new aa(n,t,!1,!1)}function da(n,t){return new aa(n,t,!0,!1)}function Wl(n,t){return new aa(n,t,!1,!0)}function bn(n,t,e){Me(n,ne(n),t,e)}var IS=Wl(function(n,t,e,i,s){return n.h===2&&(n=ja(n,Qs([void 0,void 0],i),s),Fi(i=ne(t)),(s=Oi(t,i,e))instanceof Kn?2&s.N?((s=s.Y()).push(n),Me(t,i,e,s)):s.Oa(n):Array.isArray(s)?(2&Pe(s)&&Me(t,i,e,s=Eg(s)),s.push(n)):Me(t,i,e,[n]),!0)},function(n,t,e,i,s){if(t instanceof Kn)t.forEach((r,a)=>{du(n,e,Qs([a,r],i),s)});else if(Array.isArray(t))for(let r=0;r<t.length;r++){const a=t[r];Array.isArray(a)&&du(n,e,Qs(a,i),s)}});function Ig(n,t,e){t:if(t!=null){if(zl(t)){if(typeof t=="string"){t=hd(t);break t}if(typeof t=="number"){t=cd(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&gp(t),t!=null&&(Zn(n,e,0),typeof t=="number"?(n=n.g,Ks(t),xl(n,xe,ke)):(e=gp(t),xl(n.g,e.h,e.g))))}function Ug(n,t,e){(t=la(t))!=null&&t!=null&&(Zn(n,e,0),Bl(n.g,t))}function Ng(n,t,e){(t=mg(t))!=null&&(Zn(n,e,0),n.g.g.push(t?1:0))}function Fg(n,t,e){(t=Js(t))!=null&&kl(n,e,$m(t))}function Xl(n,t,e,i,s){du(n,e,t instanceof gt?t.s:Array.isArray(t)?Qs(t,i):void 0,s)}function Og(n,t,e){(t=t==null||typeof t=="string"||Ya(t)||t instanceof Ki?t:void 0)!=null&&kl(n,e,ju(t).buffer)}function Bg(n,t,e){return(n.h===5||n.h===2)&&(t=ha(t,ne(t),e,2,!1),n.h==2?Ol(n,uu,t):t.push(uu(n.g)),!0)}var ze,Zi=En(function(n,t,e){if(n.h!==1)return!1;var i=n.g;n=hu(i);const s=hu(i);i=2*(s>>31)+1;const r=s>>>20&2047;return n=4294967296*(1048575&s)+n,bn(t,e,r==2047?n?NaN:1/0*i:r==0?i*Math.pow(2,-1074)*n:i*Math.pow(2,r-1075)*(n+4503599627370496)),!0},function(n,t,e){(t=Cs(t))!=null&&(Zn(n,e,1),n=n.g,(e=rg||(rg=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),xe=e.getUint32(0,!0),ke=e.getUint32(4,!0),ka(n,xe),ka(n,ke))}),We=En(function(n,t,e){return n.h===5&&(bn(t,e,uu(n.g)),!0)},function(n,t,e){(t=Cs(t))!=null&&(Zn(n,e,5),n=n.g,Ku(t),ka(n,xe))}),US=da(Bg,function(n,t,e){if((t=ua(Cs,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&(Zn(i,s,5),i=i.g,Ku(r),ka(i,xe))}}),Sd=da(Bg,function(n,t,e){if((t=ua(Cs,t))!=null&&t.length){Zn(n,e,2),$a(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Ku(t[i]),ka(e,xe)}}),As=En(function(n,t,e){return n.h===0&&(bn(t,e,Qu(n.g,Zu)),!0)},Ig),ah=En(function(n,t,e){return n.h===0&&(bn(t,e,(n=Qu(n.g,Zu))===0?void 0:n),!0)},Ig),NS=En(function(n,t,e){return n.h===0&&(bn(t,e,Qu(n.g,cu)),!0)},function(n,t,e){t:if(t!=null){if(zl(t)){if(typeof t=="string"){var i=Math.trunc(Number(t));Number.isSafeInteger(i)&&0<=i?t=String(i):((i=t.indexOf("."))!==-1&&(t=t.substring(0,i)),Sp(t)||(Fl(t),t=vl(xe,ke)));break t}if(typeof t=="number"){t=0<=(t=Math.trunc(t))&&Number.isSafeInteger(t)?t:function(s){if(0>s){Ks(s);const r=vl(xe,ke);return s=Number(r),Number.isSafeInteger(s)?s:r}return Sp(String(s))?s:(Ks(s),cu(xe,ke))}(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&pp(t),t!=null&&(Zn(n,e,0),typeof t=="number"?(n=n.g,Ks(t),xl(n,xe,ke)):(e=pp(t),xl(n.g,e.h,e.g))))}),Le=En(function(n,t,e){return n.h===0&&(bn(t,e,ys(n.g)),!0)},Ug),ql=da(function(n,t,e){return(n.h===0||n.h===2)&&(t=ha(t,ne(t),e,2,!1),n.h==2?Ol(n,ys,t):t.push(ys(n.g)),!0)},function(n,t,e){if((t=ua(la,t))!=null&&t.length){e=nd(n,e);for(let i=0;i<t.length;i++)Bl(n.g,t[i]);id(n,e)}}),Yr=En(function(n,t,e){return n.h===0&&(bn(t,e,(n=ys(n.g))===0?void 0:n),!0)},Ug),Ne=En(function(n,t,e){return n.h===0&&(bn(t,e,td(n.g)),!0)},Ng),Ia=En(function(n,t,e){return n.h===0&&(bn(t,e,(n=td(n.g))===!1?void 0:n),!0)},Ng),tn=da(function(n,t,e){return n.h===2&&(Ja(t,e,AS,n=ed(n)),!0)},function(n,t,e){if((t=ua(Js,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&kl(i,s,$m(r))}}),Ts=En(function(n,t,e){return n.h===2&&(bn(t,e,(n=ed(n))===""?void 0:n),!0)},Fg),le=En(function(n,t,e){return n.h===2&&(bn(t,e,ed(n)),!0)},Fg),FS=Wl(function(n,t,e,i,s){return n.h===2&&(ja(n,_d(t,i,e,!0),s),!0)},Xl),OS=Wl(function(n,t,e,i,s){return n.h===2&&(ja(n,_d(t,i,e),s),!0)},Xl);ze=new aa(function(n,t,e,i,s){if(n.h!==2)return!1;i=Qs(void 0,i);let r=ne(t);Fi(r);let a=ha(t,r,e,3);return r=ne(t),4&Pe(a)&&(a=Nn(a),Re(a,-2079&(1|Pe(a))),Me(t,r,e,a)),a.push(i),ja(n,i,s),!0},function(n,t,e,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)Xl(n,t[r],e,i,s)},!0,!0);var he=Wl(function(n,t,e,i,s,r){if(n.h!==2)return!1;let a=ne(t);return Fi(a),(r=gd(t,a,r))&&e!==r&&Me(t,a,r),ja(n,t=_d(t,i,e),s),!0},Xl),kg=En(function(n,t,e){return n.h===2&&(bn(t,e,hg(n)),!0)},Og),BS=da(function(n,t,e){return(n.h===0||n.h===2)&&(t=ha(t,ne(t),e,2,!1),n.h==2?Ol(n,Es,t):t.push(Es(n.g)),!0)},function(n,t,e){if((t=ua(mS,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&(Zn(i,s,0),$a(i.g,r))}}),Ni=En(function(n,t,e){return n.h===0&&(bn(t,e,ys(n.g)),!0)},function(n,t,e){(t=la(t))!=null&&(t=parseInt(t,10),Zn(n,e,0),Bl(n.g,t))}),kS=da(function(n,t,e){return(n.h===0||n.h===2)&&(t=ha(t,ne(t),e,2,!1),n.h==2?Ol(n,oS,t):t.push(ys(n.g)),!0)},function(n,t,e){if((t=ua(la,t))!=null&&t.length){e=nd(n,e);for(let i=0;i<t.length;i++)Bl(n.g,t[i]);id(n,e)}});class zS{constructor(t,e){this.h=t,this.g=e,this.l=Xt,this.m=bt,this.defaultValue=void 0}}function di(n,t){return new zS(n,t)}function Rs(n,t){return(e,i)=>{if(Uo.length){const r=Uo.pop();r.o(i),th(r.g,e,i),e=r}else e=new class{constructor(r,a){if(fp.length){const o=fp.pop();th(o,r,a),r=o}else r=new class{constructor(o,l){this.h=null,this.m=!1,this.g=this.l=this.j=0,th(this,o,l)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ca=!1}}(r,a);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(a)}o({ia:r=!1}={}){this.ia=r}}(e,i);try{const r=new n,a=r.s;vd(t)(a,e);var s=r}finally{e.g.clear(),e.m=-1,e.h=-1,100>Uo.length&&Uo.push(e)}return s}}function Yl(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const a=this.g;return this.g=[],a}}}};Dg(this.s,t,Vl(n)),Xr(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let a=0;a<s;a++){const o=i[a];e.set(o,r),r+=o.length}return t.l=[e],e}}var Pp=class extends gt{constructor(n){super(n)}},zg=[0,Ts,En(function(n,t,e){return n.h===2&&(bn(t,e,(n=hg(n))===ir()?void 0:n),!0)},function(n,t,e){if(t!=null){if(t instanceof gt){const i=t.Qa;return void(i&&(t=i(t),t!=null&&kl(n,e,ju(t).buffer)))}if(Array.isArray(t))return}Og(n,t,e)})],GS=[0,le],Gg=[0,Le,Ni,Ne,-1,ql,Ni,-1],HS=[0,Ne,-1],Hg=class extends gt{constructor(){super()}};Hg.B=[6];var Vg=[0,Ne,le,Ne,Ni,-1,kS,le,-1,HS,Ni],Wg=[0,le,-2],Lp=class extends gt{constructor(){super()}},Xg=[0],qg=[0,Le,Ne,-4],Fn=class extends gt{constructor(n){super(n,2)}},Ae={},VS=[-2,Ae,Ne];Ae[336783863]=[0,le,Ne,-1,Le,[0,[1,2,3,4,5,6],he,Xg,he,Vg,he,Wg,he,qg,he,Gg,he,[0,le]],GS,Ne,[0,[1,3],[2,4],he,[0,ql],-1,he,[0,tn],-1,ze,[0,le,-1]],le];var WS=[0,Ts,Ia],Yg=[0,ah,-1,Ia,-3,ah,ql,Ts,Yr,ah,-1,Ia,Yr,Ia,-2,Ts],Qa=[-1,{}],jg=[0,le,1,Qa],$g=[0,le,tn,Qa];function On(n,t){gu(n,2,ca(t),"")}function me(n,t){Ja(n.s,3,Za,t)}function Ot(n,t){Ja(n.s,4,Za,t)}var en=class extends gt{constructor(n){super(n,500)}o(n){return bt(this,0,7,n)}};en.B=[3,4,5,6,8,13,17,1005];var XS=[-500,Ts,-1,tn,-3,VS,ze,zg,Yr,-1,jg,$g,ze,WS,Ts,Yg,Yr,tn,987,tn],qS=[0,Ts,-1,Qa],YS=[-500,le,-1,[-1,{}],998,le],jS=[-500,le,tn,-1,[-2,{},Ne],997,tn,-1],$S=[-500,le,tn,Qa,998,tn];function Bn(n,t){wl(n,1,en,t)}function Se(n,t){Ja(n.s,10,Za,t)}function $t(n,t){Ja(n.s,15,Za,t)}var dn=class extends gt{constructor(n){super(n,500)}o(n){return bt(this,0,1001,n)}};dn.B=[1,6,7,9,10,15,16,17,14,1002];var Kg=[-500,ze,XS,4,ze,YS,ze,jS,Yr,ze,$S,tn,Yr,jg,$g,ze,qS,tn,-2,Yg,Ts,-1,Ia,979,Qa,ze,zg],KS=Rs(dn,Kg);dn.prototype.g=Yl(Kg);var ZS=[0,ze,[0,Le,-2]],JS=class extends gt{constructor(n){super(n)}},QS=[0,Le,We,le,-1],yd=class extends gt{constructor(n){super(n)}g(){return es(this,JS,1)}};yd.B=[1];var Zg=[0,ze,QS],jl=Rs(yd,Zg),ty=[0,Le,We],ey=[0,Le,-1,ZS],ny=class extends gt{constructor(n){super(n)}},iy=[0,Le,-3],sy=[0,We,-3],ry=class extends gt{constructor(n){super(n)}},ay=[0,We,-1,le,We],il=class extends gt{constructor(n){super(n)}h(){return Xt(this,ny,2)}g(){return es(this,ry,5)}};il.B=[5];var oy=[0,Ni,iy,sy,ey,ze,ay],Jg=class extends gt{constructor(n){super(n)}};Jg.B=[1,2,3,8,9];var Qg=Rs(Jg,[0,tn,ql,Sd,oy,le,-1,As,ze,ty,tn,As]),t0=class extends gt{constructor(n){super(n)}},ly=[0,We,-4],e0=class extends gt{constructor(n){super(n)}};e0.B=[1];var Fr=Rs(e0,[0,ze,ly]),n0=class extends gt{constructor(n){super(n)}},cy=[0,We,-4],i0=class extends gt{constructor(n){super(n)}};i0.B=[1];var to=Rs(i0,[0,ze,cy]),s0=class extends gt{constructor(n){super(n)}};s0.B=[3];var hy=[0,Le,-1,Sd,Ni],r0=class extends gt{constructor(){super()}};r0.prototype.g=Yl([0,We,-4,As]);var uy=class extends gt{constructor(n){super(n)}},dy=[0,1,Le,le,Zg],a0=class extends gt{constructor(n){super(n)}};a0.B=[1];var fy=Rs(a0,[0,ze,dy,As]),xu=class extends gt{constructor(t){super(t)}};xu.B=[1];var py=class extends gt{constructor(n){super(n)}qa(){const n=Mg(this);return n??ir()}},my=class extends gt{constructor(n){super(n)}},o0=[1,2],gy=[0,o0,he,[0,Sd],he,[0,kg],Le,le],l0=class extends gt{constructor(n){super(n)}};l0.B=[1];var _y=Rs(l0,[0,ze,gy,As]),$l=class extends gt{constructor(n){super(n)}};$l.B=[4,5];var c0=[0,le,Le,We,tn,-1],Dp=class extends gt{constructor(n){super(n)}},vy=[0,Ne,-1],Ip=class extends gt{constructor(n){super(n)}},sl=[1,2,3,4,5],Cl=class extends gt{constructor(n){super(n)}g(){return Mg(this)!=null}h(){return Js(bs(this,2))!=null}},h0=[0,kg,le,[0,Le,As,-1],[0,NS,As]],Te=class extends gt{constructor(n){super(n)}g(){return mg(bs(this,2))??!1}},Fe=[0,h0,Ne,[0,sl,he,qg,he,Vg,he,Gg,he,Xg,he,Wg],Ni],Kl=class extends gt{constructor(n){super(n)}},Ed=[0,Fe,We,-1,Le],xy=di(502141897,Kl);Ae[502141897]=Ed;var u0=[0,h0];Ae[512499200]=u0;var d0=[0,u0];Ae[515723506]=d0;var My=Rs(class extends gt{constructor(n){super(n)}},[0,[0,Ni,-1,US,BS],hy]),f0=[0,Fe];Ae[508981768]=f0;var p0=class extends gt{constructor(n){super(n)}},bd=[0,Fe,We,f0,Ne],m0=class extends gt{constructor(n){super(n)}},g0=[0,Fe,Ed,bd,We,d0];Ae[508968149]=bd;var Sy=di(508968150,m0);Ae[508968150]=g0;var _0=class extends gt{constructor(n){super(n)}},yy=di(513916220,_0);Ae[513916220]=[0,Fe,g0,Le];var wr=class extends gt{constructor(n){super(n)}h(){return Xt(this,$l,2)}g(){fe(this,2)}},v0=[0,Fe,c0];Ae[478825465]=v0;var x0=[0,Fe];Ae[478825422]=x0;var Ey=class extends gt{constructor(n){super(n)}},M0=[0,Fe,x0,v0,-1],S0=class extends gt{constructor(n){super(n)}},y0=[0,Fe,We,Le],Ad=class extends gt{constructor(n){super(n)}},Td=[0,Fe,We],wd=class extends gt{constructor(n){super(n)}},E0=[0,Fe,y0,Td,We],b0=class extends gt{constructor(n){super(n)}},by=[0,Fe,E0,M0];Ae[463370452]=M0,Ae[464864288]=y0,Ae[474472470]=Td;var Ay=di(462713202,wd);Ae[462713202]=E0;var Ty=di(479097054,b0);Ae[479097054]=by;var wy=class extends gt{constructor(n){super(n)}},Cy=[0,Fe],A0=class extends gt{constructor(n){super(n)}},Cd=[0,Fe,We,-1,Le];Ae[514774813]=Cd;var T0=class extends gt{constructor(n){super(n)}},Rd=[0,Fe,We,Ne];Ae[518928384]=Rd;var w0=class extends gt{constructor(){super()}};w0.prototype.g=Yl([0,Fe,Td,Cy,Ed,bd,Cd,Rd]);var C0=class extends gt{constructor(n){super(n)}},Ry=di(456383383,C0);Ae[456383383]=[0,Fe,c0];var R0=class extends gt{constructor(n){super(n)}},Py=di(476348187,R0);Ae[476348187]=[0,Fe,vy];var P0=class extends gt{constructor(n){super(n)}},L0=[0,Ni,-1],Mu=class extends gt{constructor(n){super(n)}};Mu.B=[3];var Ly=di(458105876,class extends gt{constructor(n){super(n)}g(){var n=this.s;const t=ne(n);var e=2&t;return n=function(i,s,r){var a=Mu;const o=2&s;let l=!1;if(r==null){if(o)return bp();r=[]}else if(r.constructor===Kn){if(!(2&r.N)||o)return r;r=r.Y()}else Array.isArray(r)?l=!!(2&Pe(r)):r=[];if(o){if(!r.length)return bp();l||(l=!0,oa(r))}else l&&(l=!1,r=Eg(r));return l||(64&Pe(r)?Ml(r,32):32&s&&rd(r,32)),Me(i,s,2,a=new Kn(r,a,gS,void 0),!1),a}(n,t,Oi(n,t,2)),n==null||!e&&Mu&&(n.ta=!0),e=n}});Ae[458105876]=[0,L0,IS,[!0,As,[0,le,-1,tn]]];var Pd=class extends gt{constructor(n){super(n)}},D0=di(458105758,Pd);Ae[458105758]=[0,Fe,le,L0];var Ld=class extends gt{constructor(n){super(n)}};Ld.B=[5,6];var Dy=di(443442058,Ld);Ae[443442058]=[0,Fe,le,Le,We,tn,-1];var I0=class extends gt{constructor(n){super(n)}},Iy=di(516587230,I0);function Su(n,t){return t=t?t.clone():new $l,n.displayNamesLocale!==void 0?fe(t,1,ca(n.displayNamesLocale)):n.displayNamesLocale===void 0&&fe(t,1),n.maxResults!==void 0?Ui(t,2,n.maxResults):"maxResults"in n&&fe(t,2),n.scoreThreshold!==void 0?xt(t,3,n.scoreThreshold):"scoreThreshold"in n&&fe(t,3),n.categoryAllowlist!==void 0?Tl(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&fe(t,4),n.categoryDenylist!==void 0?Tl(t,5,n.categoryDenylist):"categoryDenylist"in n&&fe(t,5),t}function Dd(n,t=-1,e=""){return{categories:n.map(i=>({index:hi(jn(i,1),0)??-1,score:Ie(i,2)??0,categoryName:Ii(i,3)??"",displayName:Ii(i,4)??""})),headIndex:t,headName:e}}function U0(n){var t=Pr(n,3,Cs),e=Pr(n,2,la),i=Pr(n,1,Js),s=Pr(n,9,Js);const r={categories:[],keypoints:[]};for(let a=0;a<t.length;a++)r.categories.push({score:t[a],index:e[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((t=Xt(n,il,4)?.h())&&(r.boundingBox={originX:jn(t,1)??0,originY:jn(t,2)??0,width:jn(t,3)??0,height:jn(t,4)??0,angle:0}),Xt(n,il,4)?.g().length)for(const a of Xt(n,il,4).g())r.keypoints.push({x:el(a,1)??0,y:el(a,2)??0,score:el(a,4)??0,label:Js(bs(a,3))??""});return r}function Zl(n){const t=[];for(const e of es(n,n0,1))t.push({x:Ie(e,1)??0,y:Ie(e,2)??0,z:Ie(e,3)??0,visibility:Ie(e,4)??0});return t}function Ua(n){const t=[];for(const e of es(n,t0,1))t.push({x:Ie(e,1)??0,y:Ie(e,2)??0,z:Ie(e,3)??0,visibility:Ie(e,4)??0});return t}function Up(n){return Array.from(n,t=>127<t?t-256:t)}function Np(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(0>=i||0>=s)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let No;Ae[516587230]=[0,Fe,Cd,Rd,We];const Uy=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function N0(){if(No===void 0)try{await WebAssembly.instantiate(Uy),No=!0}catch{No=!1}return No}async function ba(n,t=""){const e=await N0()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${n}_${e}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var Vs=class{};function F0(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")}(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&1<=n.length&&17<=Number(n[1])))}async function Fp(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise((e,i)=>{t.addEventListener("load",()=>{e()},!1),t.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(t)})}importScripts(n.toString())}function O0(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Mt(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function Op(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=O0(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function Bp(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function mi(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function hs(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,a)=>{r?(e(i,a),i=[]):i.push(s)}}Vs.forVisionTasks=function(n){return ba("vision",n)},Vs.forTextTasks=function(n){return ba("text",n)},Vs.forGenAiExperimentalTasks=function(n){return ba("genai_experimental",n)},Vs.forGenAiTasks=function(n){return ba("genai",n)},Vs.forAudioTasks=function(n){return ba("audio",n)},Vs.isSimdSupported=function(){return N0()};async function Ny(n,t,e,i){return n=await(async(s,r,a,o,l)=>{if(r&&await Fp(r),!self.ModuleFactory||a&&(await Fp(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function oh(n,t){const e=Xt(n.baseOptions,Cl,1)||new Cl;typeof t=="string"?(fe(e,2,ca(t)),fe(e,1)):t instanceof Uint8Array&&(fe(e,1,ld(t,!1,!1)),fe(e,2)),bt(n.baseOptions,0,1,e)}function kp(n){try{const t=n.K.length;if(t===1)throw Error(n.K[0].message);if(1<t)throw Error("Encountered multiple errors: "+n.K.map(e=>e.message).join(", "))}finally{n.K=[]}}function ht(n,t){n.J=Math.max(n.J,t)}function Jl(n,t){n.C=new en,On(n.C,"PassThroughCalculator"),me(n.C,"free_memory"),Ot(n.C,"free_memory_unused_out"),Se(t,"free_memory"),Bn(t,n.C)}function jr(n,t){me(n.C,t),Ot(n.C,t+"_unused_out")}function Ql(n){n.g.addBoolToStream(!0,"free_memory",n.J)}var rl=class{constructor(n){this.g=n,this.K=[],this.J=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){const e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Xt(this.baseOptions,Cl,1)?.g()||Xt(this.baseOptions,Cl,1)?.h()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if(function(i,s){let r=Xt(i.baseOptions,Ip,3);if(!r){var a=r=new Ip,o=new Lp;La(a,4,sl,o)}"delegate"in s&&(s.delegate==="GPU"?(s=r,a=new Hg,La(s,2,sl,a)):(s=r,a=new Lp,La(s,4,sl,a))),bt(i.baseOptions,0,3,r)}(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then(i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)}).then(i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),oh(this,"/model.dat"),this.m(),this.L()});if(e.modelAssetBuffer instanceof Uint8Array)oh(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return async function(i){const s=[];for(var r=0;;){const{done:a,value:o}=await i.read();if(a)break;s.push(o),r+=o.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(const a of s)i.set(a,r),r+=a.length;return i}(e.modelAssetBuffer).then(i=>{oh(this,i),this.m(),this.L()})}return this.m(),this.L(),Promise.resolve()}L(){}fa(){let n;if(this.g.fa(t=>{n=KS(t)}),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener((e,i)=>{this.K.push(Error(i))}),this.g.Ma(),this.g.setGraph(n,t),this.C=void 0,kp(this)}finishProcessing(){this.g.finishProcessing(),kp(this)}close(){this.C=void 0,this.g.closeGraph()}};function Ji(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}rl.prototype.close=rl.prototype.close,function(n,t){n=n.split(".");var e,i=qa;for((n[0]in i)||i.execScript===void 0||i.execScript("var "+n[0]);n.length&&(e=n.shift());)n.length||t===void 0?i=i[e]&&i[e]!==Object.prototype[e]?i[e]:i[e]={}:i[e]=t}("TaskRunner",rl);class Fy{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function zp(n,t,e){const i=n.g;if(e=Ji(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function Gp(n,t){const e=n.g,i=Ji(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=Ji(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.K),e.vertexAttribPointer(n.K,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=Ji(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.J),e.vertexAttribPointer(n.J,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new Fy(e,i,s,r)}function Id(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function Ud(n,t,e,i){return Id(n,t),n.h||(n.m(),n.D()),e?(n.v||(n.v=Gp(n,!0)),e=n.v):(n.A||(n.A=Gp(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function tc(n,t,e){return Id(n,t),n=Ji(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function ec(n,t,e){Id(n,t),n.u||(n.u=Ji(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function Nd(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}var Fd=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=Ji(n.createProgram(),"Failed to create WebGL program"),this.ba=zp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.aa=zp(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.K=n.getAttribLocation(this.h,"aVertex"),this.J=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.ba),n.deleteShader(this.aa)}this.u&&this.g.deleteFramebuffer(this.u),this.A&&this.A.close(),this.v&&this.v.close()}};function ji(n,t){switch(t){case 0:return n.g.find(e=>e instanceof Uint8Array);case 1:return n.g.find(e=>e instanceof Float32Array);case 2:return n.g.find(e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function yu(n){var t=ji(n,1);if(!t){if(t=ji(n,0))t=new Float32Array(t).map(i=>i/255);else{t=new Float32Array(n.width*n.height);const i=$r(n);var e=Od(n);if(ec(e,i,B0(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function B0(n){let t=ji(n,2);if(!t){const e=$r(n);t=z0(n);const i=yu(n),s=k0(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Eu(n)}return t}function $r(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Ji(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function k0(n){if(n=$r(n),!Fo)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Fo=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Fo=n.R16F}return Fo}function Od(n){return n.l||(n.l=new Fd),n.l}function z0(n){const t=$r(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=ji(n,2);return e||(e=tc(Od(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Eu(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var Fo,qe=class{constructor(n,t,e,i,s,r,a){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=a,this.j&&--Hp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ha(){return!!ji(this,0)}la(){return!!ji(this,1)}R(){return!!ji(this,2)}ka(){return(t=ji(n=this,0))||(t=yu(n),t=new Uint8Array(t.map(e=>255*e)),n.g.push(t)),t;var n,t}ja(){return yu(this)}O(){return B0(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=$r(this),s=Od(this);i.activeTexture(i.TEXTURE1),e=tc(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=k0(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),ec(s,i,e),Ud(s,i,!1,()=>{z0(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Eu(this)}),Nd(s),Eu(this)}}n.push(e)}return new qe(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&$r(this).deleteTexture(ji(this,2)),Hp=-1}};qe.prototype.close=qe.prototype.close,qe.prototype.clone=qe.prototype.clone,qe.prototype.getAsWebGLTexture=qe.prototype.O,qe.prototype.getAsFloat32Array=qe.prototype.ja,qe.prototype.getAsUint8Array=qe.prototype.ka,qe.prototype.hasWebGLTexture=qe.prototype.R,qe.prototype.hasFloat32Array=qe.prototype.la,qe.prototype.hasUint8Array=qe.prototype.Ha;var Hp=250;function Ei(n,t){switch(t){case 0:return n.g.find(e=>e instanceof ImageData);case 1:return n.g.find(e=>typeof ImageBitmap<"u"&&e instanceof ImageBitmap);case 2:return n.g.find(e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function G0(n){var t=Ei(n,0);if(!t){t=Kr(n);const e=nc(n),i=new Uint8Array(n.width*n.height*4);ec(e,t,al(n)),t.readPixels(0,0,n.width,n.height,t.RGBA,t.UNSIGNED_BYTE,i),Nd(e),t=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(t)}return t}function al(n){let t=Ei(n,2);if(!t){const e=Kr(n);t=ol(n);const i=Ei(n,1)||G0(n);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),Ca(n)}return t}function Kr(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when iniitializing the image.");return n.h||(n.h=Ji(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function nc(n){return n.l||(n.l=new Fd),n.l}function ol(n){const t=Kr(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Ei(n,2);return e||(e=tc(nc(n),t),n.g.push(e),n.m=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Ca(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function Vp(n){const t=Kr(n);return Ud(nc(n),t,!0,()=>function(e,i){const s=e.canvas;if(s.width===e.width&&s.height===e.height)return i();const r=s.width,a=s.height;return s.width=e.width,s.height=e.height,e=i(),s.width=r,s.height=a,e}(n,()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))}var Ye=class{constructor(n,t,e,i,s,r,a){this.g=n,this.j=t,this.m=e,this.canvas=i,this.l=s,this.width=r,this.height=a,(this.j||this.m)&&--Wp===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ga(){return!!Ei(this,0)}ma(){return!!Ei(this,1)}R(){return!!Ei(this,2)}Ea(){return G0(this)}Da(){var n=Ei(this,1);return n||(al(this),ol(this),n=Vp(this),Ca(this),this.g.push(n),this.j=!0),n}O(){return al(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof ImageData)e=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){const i=Kr(this),s=nc(this);i.activeTexture(i.TEXTURE1),e=tc(s,i),i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),ec(s,i,e),Ud(s,i,!1,()=>{ol(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ca(this)}),Nd(s),Ca(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);al(this),ol(this),e=Vp(this),Ca(this)}n.push(e)}return new Ye(n,this.ma(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Ei(this,1).close(),this.m&&Kr(this).deleteTexture(Ei(this,2)),Wp=-1}};Ye.prototype.close=Ye.prototype.close,Ye.prototype.clone=Ye.prototype.clone,Ye.prototype.getAsWebGLTexture=Ye.prototype.O,Ye.prototype.getAsImageBitmap=Ye.prototype.Da,Ye.prototype.getAsImageData=Ye.prototype.Ea,Ye.prototype.hasWebGLTexture=Ye.prototype.R,Ye.prototype.hasImageBitmap=Ye.prototype.ma,Ye.prototype.hasImageData=Ye.prototype.Ga;var Wp=250;function fi(...n){return n.map(([t,e])=>({start:t,end:e}))}const Oy=function(n){return class extends n{Ma(){this.i._registerModelResourcesGraphService()}}}((Xp=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:F0()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Mt(this,i||"input_audio",r=>{Mt(this,s=s||"audio_header",a=>{this.i._configureAudio(r,a,n,t,e)})})}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}fa(n){mi(this,"__graph_config__",t=>{n(t)}),Mt(this,"__graph_config__",t=>{this.i._getGraphConfig(t,void 0)}),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Mt(this,i,a=>{this.i._addAudioToInputStream(this.g,t,e,a,s)})}addGpuBufferToStream(n,t,e){Mt(this,t,i=>{const[s,r]=Op(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)})}addBoolToStream(n,t,e){Mt(this,t,i=>{this.i._addBoolToInputStream(n,i,e)})}addDoubleToStream(n,t,e){Mt(this,t,i=>{this.i._addDoubleToInputStream(n,i,e)})}addFloatToStream(n,t,e){Mt(this,t,i=>{this.i._addFloatToInputStream(n,i,e)})}addIntToStream(n,t,e){Mt(this,t,i=>{this.i._addIntToInputStream(n,i,e)})}addUintToStream(n,t,e){Mt(this,t,i=>{this.i._addUintToInputStream(n,i,e)})}addStringToStream(n,t,e){Mt(this,t,i=>{Mt(this,n,s=>{this.i._addStringToInputStream(s,i,e)})})}addStringRecordToStream(n,t,e){Mt(this,t,i=>{Bp(this,Object.keys(n),s=>{Bp(this,Object.values(n),r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)})})})}addProtoToStream(n,t,e,i){Mt(this,e,s=>{Mt(this,t,r=>{const a=this.i._malloc(n.length);this.i.HEAPU8.set(n,a),this.i._addProtoToInputStream(a,n.length,r,s,i),this.i._free(a)})})}addEmptyPacketToStream(n,t){Mt(this,n,e=>{this.i._addEmptyPacketToInputStream(e,t)})}addBoolVectorToStream(n,t,e){Mt(this,t,i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)})}addDoubleVectorToStream(n,t,e){Mt(this,t,i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)})}addFloatVectorToStream(n,t,e){Mt(this,t,i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)})}addIntVectorToStream(n,t,e){Mt(this,t,i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)})}addUintVectorToStream(n,t,e){Mt(this,t,i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)})}addStringVectorToStream(n,t,e){Mt(this,t,i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)Mt(this,r,a=>{this.i._addStringVectorEntry(s,a)});this.i._addStringVectorToInputStream(s,i,e)})}addBoolToInputSidePacket(n,t){Mt(this,t,e=>{this.i._addBoolToInputSidePacket(n,e)})}addDoubleToInputSidePacket(n,t){Mt(this,t,e=>{this.i._addDoubleToInputSidePacket(n,e)})}addFloatToInputSidePacket(n,t){Mt(this,t,e=>{this.i._addFloatToInputSidePacket(n,e)})}addIntToInputSidePacket(n,t){Mt(this,t,e=>{this.i._addIntToInputSidePacket(n,e)})}addUintToInputSidePacket(n,t){Mt(this,t,e=>{this.i._addUintToInputSidePacket(n,e)})}addStringToInputSidePacket(n,t){Mt(this,t,e=>{Mt(this,n,i=>{this.i._addStringToInputSidePacket(i,e)})})}addProtoToInputSidePacket(n,t,e){Mt(this,e,i=>{Mt(this,t,s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)})})}addBoolVectorToInputSidePacket(n,t){Mt(this,t,e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)})}addDoubleVectorToInputSidePacket(n,t){Mt(this,t,e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)})}addFloatVectorToInputSidePacket(n,t){Mt(this,t,e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)})}addIntVectorToInputSidePacket(n,t){Mt(this,t,e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)})}addUintVectorToInputSidePacket(n,t){Mt(this,t,e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)})}addStringVectorToInputSidePacket(n,t){Mt(this,t,e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)Mt(this,s,r=>{this.i._addStringVectorEntry(i,r)});this.i._addStringVectorToInputSidePacket(i,e)})}attachBoolListener(n,t){mi(this,n,t),Mt(this,n,e=>{this.i._attachBoolListener(e)})}attachBoolVectorListener(n,t){hs(this,n,t),Mt(this,n,e=>{this.i._attachBoolVectorListener(e)})}attachIntListener(n,t){mi(this,n,t),Mt(this,n,e=>{this.i._attachIntListener(e)})}attachIntVectorListener(n,t){hs(this,n,t),Mt(this,n,e=>{this.i._attachIntVectorListener(e)})}attachUintListener(n,t){mi(this,n,t),Mt(this,n,e=>{this.i._attachUintListener(e)})}attachUintVectorListener(n,t){hs(this,n,t),Mt(this,n,e=>{this.i._attachUintVectorListener(e)})}attachDoubleListener(n,t){mi(this,n,t),Mt(this,n,e=>{this.i._attachDoubleListener(e)})}attachDoubleVectorListener(n,t){hs(this,n,t),Mt(this,n,e=>{this.i._attachDoubleVectorListener(e)})}attachFloatListener(n,t){mi(this,n,t),Mt(this,n,e=>{this.i._attachFloatListener(e)})}attachFloatVectorListener(n,t){hs(this,n,t),Mt(this,n,e=>{this.i._attachFloatVectorListener(e)})}attachStringListener(n,t){mi(this,n,t),Mt(this,n,e=>{this.i._attachStringListener(e)})}attachStringVectorListener(n,t){hs(this,n,t),Mt(this,n,e=>{this.i._attachStringVectorListener(e)})}attachProtoListener(n,t,e){mi(this,n,t),Mt(this,n,i=>{this.i._attachProtoListener(i,e||!1)})}attachProtoVectorListener(n,t,e){hs(this,n,t),Mt(this,n,i=>{this.i._attachProtoVectorListener(i,e||!1)})}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),mi(this,n,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)}),Mt(this,n,i=>{this.i._attachAudioListener(i,e||!1)})}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Xp{get ha(){return this.i}sa(n,t,e){Mt(this,t,i=>{const[s,r]=Op(this,n,i);this.ha._addBoundTextureAsImageToStream(i,s,r,e)})}W(n,t){mi(this,n,t),Mt(this,n,e=>{this.ha._attachImageListener(e)})}da(n,t){hs(this,n,t),Mt(this,n,e=>{this.ha._attachImageVectorListener(e)})}}));var Xp,Jn=class extends Oy{};async function Ft(n,t,e){return async function(i,s,r,a){return Ny(i,s,r,a)}(n,e.canvas??(F0()?void 0:document.createElement("canvas")),t,e)}function H0(n,t,e,i){if(n.V){const r=new r0;if(e?.regionOfInterest){if(!n.ra)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(0>s.left||0>s.top||1<s.right||1<s.bottom)throw Error("Expected RectF values to be in [0,1].");xt(r,1,(s.left+s.right)/2),xt(r,2,(s.top+s.bottom)/2),xt(r,4,s.right-s.left),xt(r,3,s.bottom-s.top)}else xt(r,1,.5),xt(r,2,.5),xt(r,4,1),xt(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(xt(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){const[a,o]=O0(t);e=Ie(r,3)*o/a,s=Ie(r,4)*a/o,xt(r,4,e),xt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.V,i)}n.g.sa(t,n.ba,i??performance.now()),n.finishProcessing()}function Qn(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");H0(n,t,e,n.J+1)}function Bi(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");H0(n,t,e,i)}function Zr(n,t,e,i){var s=t.data;const r=t.width,a=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return n=new qe([s],e,!1,n.g.i.canvas,n.M,r,t),i?n.clone():n}var yn=class extends rl{constructor(n,t,e,i){super(n),this.g=n,this.ba=t,this.V=e,this.ra=i,this.M=new Fd}l(n,t=!0){if("runningMode"in n&&za(this.baseOptions,2,!!n.runningMode&&n.runningMode!=="IMAGE"),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.M.close(),super.close()}};yn.prototype.close=yn.prototype.close;var Gn=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},bt(n=this.h=new Kl,0,1,t=new Te),xt(this.h,2,.5),xt(this.h,3,.3)}get baseOptions(){return Xt(this.h,Te,1)}set baseOptions(n){bt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&xt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&xt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},Qn(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Bi(this,n,e,t),this.j}m(){var n=new dn;Se(n,"image_in"),Se(n,"norm_rect_in"),$t(n,"detections");const t=new Fn;ui(t,xy,this.h);const e=new en;On(e,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),me(e,"IMAGE:image_in"),me(e,"NORM_RECT:norm_rect_in"),Ot(e,"DETECTIONS:detections"),e.o(t),Bn(n,e),this.g.attachProtoVectorListener("detections",(i,s)=>{for(const r of i)i=Qg(r),this.j.detections.push(U0(i));ht(this,s)}),this.g.attachEmptyPacketListener("detections",i=>{ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Gn.prototype.detectForVideo=Gn.prototype.G,Gn.prototype.detect=Gn.prototype.F,Gn.prototype.setOptions=Gn.prototype.o,Gn.createFromModelPath=async function(n,t){return Ft(Gn,n,{baseOptions:{modelAssetPath:t}})},Gn.createFromModelBuffer=function(n,t){return Ft(Gn,n,{baseOptions:{modelAssetBuffer:t}})},Gn.createFromOptions=function(n,t){return Ft(Gn,n,t)};var Bd=fi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),kd=fi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),zd=fi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),V0=fi([474,475],[475,476],[476,477],[477,474]),Gd=fi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Hd=fi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),W0=fi([469,470],[470,471],[471,472],[472,469]),Vd=fi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),X0=[...Bd,...kd,...zd,...Gd,...Hd,...Vd],q0=fi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function qp(n){n.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ce=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect",!1),this.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,bt(n=this.h=new m0,0,1,t=new Te),this.H=new p0,bt(this.h,0,3,this.H),this.j=new Kl,bt(this.h,0,2,this.j),Ui(this.j,4,1),xt(this.j,2,.5),xt(this.H,2,.5),xt(this.h,4,.5)}get baseOptions(){return Xt(this.h,Te,1)}set baseOptions(n){bt(this.h,0,1,n)}o(n){return"numFaces"in n&&Ui(this.j,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&xt(this.j,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&xt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&xt(this.H,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return qp(this),Qn(this,n,t),this.u}G(n,t,e){return qp(this),Bi(this,n,e,t),this.u}m(){var n=new dn;Se(n,"image_in"),Se(n,"norm_rect"),$t(n,"face_landmarks");const t=new Fn;ui(t,Sy,this.h);const e=new en;On(e,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),me(e,"IMAGE:image_in"),me(e,"NORM_RECT:norm_rect"),Ot(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),Bn(n,e),this.g.attachProtoVectorListener("face_landmarks",(i,s)=>{for(const r of i)i=to(r),this.u.faceLandmarks.push(Zl(i));ht(this,s)}),this.g.attachEmptyPacketListener("face_landmarks",i=>{ht(this,i)}),this.outputFaceBlendshapes&&($t(n,"blendshapes"),Ot(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=jl(r),this.u.faceBlendshapes.push(Dd(i.g()??[]));ht(this,s)}),this.g.attachEmptyPacketListener("blendshapes",i=>{ht(this,i)})),this.outputFacialTransformationMatrixes&&($t(n,"face_geometry"),Ot(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=Xt(My(r),s0,2))&&this.u.facialTransformationMatrixes.push({rows:hi(jn(i,1),0)??0,columns:hi(jn(i,2),0)??0,data:Pr(i,3,Cs).slice()??[]});ht(this,s)}),this.g.attachEmptyPacketListener("face_geometry",i=>{ht(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ce.prototype.detectForVideo=Ce.prototype.G,Ce.prototype.detect=Ce.prototype.F,Ce.prototype.setOptions=Ce.prototype.o,Ce.createFromModelPath=function(n,t){return Ft(Ce,n,{baseOptions:{modelAssetPath:t}})},Ce.createFromModelBuffer=function(n,t){return Ft(Ce,n,{baseOptions:{modelAssetBuffer:t}})},Ce.createFromOptions=function(n,t){return Ft(Ce,n,t)},Ce.FACE_LANDMARKS_LIPS=Bd,Ce.FACE_LANDMARKS_LEFT_EYE=kd,Ce.FACE_LANDMARKS_LEFT_EYEBROW=zd,Ce.FACE_LANDMARKS_LEFT_IRIS=V0,Ce.FACE_LANDMARKS_RIGHT_EYE=Gd,Ce.FACE_LANDMARKS_RIGHT_EYEBROW=Hd,Ce.FACE_LANDMARKS_RIGHT_IRIS=W0,Ce.FACE_LANDMARKS_FACE_OVAL=Vd,Ce.FACE_LANDMARKS_CONTOURS=X0,Ce.FACE_LANDMARKS_TESSELATION=q0;var gi=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect",!0),bt(n=this.j=new _0,0,1,t=new Te)}get baseOptions(){return Xt(this.j,Te,1)}set baseOptions(n){bt(this.j,0,1,n)}o(n){return super.l(n)}Pa(n,t,e){const i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:e,Qn(this,n,i??{}),!this.h)return this.u}m(){var n=new dn;Se(n,"image_in"),Se(n,"norm_rect"),$t(n,"stylized_image");const t=new Fn;ui(t,yy,this.j);const e=new en;On(e,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),me(e,"IMAGE:image_in"),me(e,"NORM_RECT:norm_rect"),Ot(e,"STYLIZED_IMAGE:stylized_image"),e.o(t),Bn(n,e),this.g.W("stylized_image",(i,s)=>{var r=!this.h,a=i.data,o=i.width;const l=o*(i=i.height);if(a instanceof Uint8Array)if(a.length===3*l){const c=new Uint8ClampedArray(4*l);for(let h=0;h<l;++h)c[4*h]=a[3*h],c[4*h+1]=a[3*h+1],c[4*h+2]=a[3*h+2],c[4*h+3]=255;a=new ImageData(c,o,i)}else{if(a.length!==4*l)throw Error("Unsupported channel count: "+a.length/l);a=new ImageData(new Uint8ClampedArray(a.buffer,a.byteOffset,a.length),o,i)}else if(!(a instanceof WebGLTexture))throw Error(`Unsupported format: ${a.constructor.name}`);o=new Ye([a],!1,!1,this.g.i.canvas,this.M,o,i),this.u=r=r?o.clone():o,this.h&&this.h(r),ht(this,s)}),this.g.attachEmptyPacketListener("stylized_image",i=>{this.u=null,this.h&&this.h(null),ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};gi.prototype.stylize=gi.prototype.Pa,gi.prototype.setOptions=gi.prototype.o,gi.createFromModelPath=function(n,t){return Ft(gi,n,{baseOptions:{modelAssetPath:t}})},gi.createFromModelBuffer=function(n,t){return Ft(gi,n,{baseOptions:{modelAssetBuffer:t}})},gi.createFromOptions=function(n,t){return Ft(gi,n,t)};var Wd=fi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Yp(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function jp(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function $p(n,t=!0){const e=[];for(const s of n){var i=jl(s);n=[];for(const r of i.g())i=t&&jn(r,1)!=null?hi(jn(r,1),0):-1,n.push({score:Ie(r,2)??0,index:i,categoryName:Ii(r,3)??"",displayName:Ii(r,4)??""});e.push(n)}return e}var Pn=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],bt(n=this.v=new b0,0,1,t=new Te),this.A=new wd,bt(this.v,0,2,this.A),this.u=new Ad,bt(this.A,0,3,this.u),this.h=new S0,bt(this.A,0,2,this.h),this.j=new Ey,bt(this.v,0,3,this.j),xt(this.h,2,.5),xt(this.A,4,.5),xt(this.u,2,.5)}get baseOptions(){return Xt(this.v,Te,1)}set baseOptions(n){bt(this.v,0,1,n)}o(n){if(Ui(this.h,3,n.numHands??1),"minHandDetectionConfidence"in n&&xt(this.h,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&xt(this.A,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&xt(this.u,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new wr,e=t,i=Su(n.cannedGesturesClassifierOptions,Xt(this.j,wr,3)?.h());bt(e,0,2,i),bt(this.j,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&Xt(this.j,wr,3)?.g();return n.customGesturesClassifierOptions?(bt(e=t=new wr,0,2,i=Su(n.customGesturesClassifierOptions,Xt(this.j,wr,4)?.h())),bt(this.j,0,4,t)):n.customGesturesClassifierOptions===void 0&&Xt(this.j,wr,4)?.g(),this.l(n)}Ka(n,t){return Yp(this),Qn(this,n,t),jp(this)}La(n,t,e){return Yp(this),Bi(this,n,e,t),jp(this)}m(){var n=new dn;Se(n,"image_in"),Se(n,"norm_rect"),$t(n,"hand_gestures"),$t(n,"hand_landmarks"),$t(n,"world_hand_landmarks"),$t(n,"handedness");const t=new Fn;ui(t,Ty,this.v);const e=new en;On(e,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),me(e,"IMAGE:image_in"),me(e,"NORM_RECT:norm_rect"),Ot(e,"HAND_GESTURES:hand_gestures"),Ot(e,"LANDMARKS:hand_landmarks"),Ot(e,"WORLD_LANDMARKS:world_hand_landmarks"),Ot(e,"HANDEDNESS:handedness"),e.o(t),Bn(n,e),this.g.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(const r of i){i=to(r);const a=[];for(const o of es(i,n0,1))a.push({x:Ie(o,1)??0,y:Ie(o,2)??0,z:Ie(o,3)??0,visibility:Ie(o,4)??0});this.landmarks.push(a)}ht(this,s)}),this.g.attachEmptyPacketListener("hand_landmarks",i=>{ht(this,i)}),this.g.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(const r of i){i=Fr(r);const a=[];for(const o of es(i,t0,1))a.push({x:Ie(o,1)??0,y:Ie(o,2)??0,z:Ie(o,3)??0,visibility:Ie(o,4)??0});this.worldLandmarks.push(a)}ht(this,s)}),this.g.attachEmptyPacketListener("world_hand_landmarks",i=>{ht(this,i)}),this.g.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...$p(i,!1)),ht(this,s)}),this.g.attachEmptyPacketListener("hand_gestures",i=>{ht(this,i)}),this.g.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...$p(i)),ht(this,s)}),this.g.attachEmptyPacketListener("handedness",i=>{ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function Kp(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}Pn.prototype.recognizeForVideo=Pn.prototype.La,Pn.prototype.recognize=Pn.prototype.Ka,Pn.prototype.setOptions=Pn.prototype.o,Pn.createFromModelPath=function(n,t){return Ft(Pn,n,{baseOptions:{modelAssetPath:t}})},Pn.createFromModelBuffer=function(n,t){return Ft(Pn,n,{baseOptions:{modelAssetBuffer:t}})},Pn.createFromOptions=function(n,t){return Ft(Pn,n,t)},Pn.HAND_CONNECTIONS=Wd;var _n=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],bt(n=this.j=new wd,0,1,t=new Te),this.u=new Ad,bt(this.j,0,3,this.u),this.h=new S0,bt(this.j,0,2,this.h),Ui(this.h,3,1),xt(this.h,2,.5),xt(this.u,2,.5),xt(this.j,4,.5)}get baseOptions(){return Xt(this.j,Te,1)}set baseOptions(n){bt(this.j,0,1,n)}o(n){return"numHands"in n&&Ui(this.h,3,n.numHands??1),"minHandDetectionConfidence"in n&&xt(this.h,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&xt(this.j,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&xt(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Qn(this,n,t),Kp(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Bi(this,n,e,t),Kp(this)}m(){var n=new dn;Se(n,"image_in"),Se(n,"norm_rect"),$t(n,"hand_landmarks"),$t(n,"world_hand_landmarks"),$t(n,"handedness");const t=new Fn;ui(t,Ay,this.j);const e=new en;On(e,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),me(e,"IMAGE:image_in"),me(e,"NORM_RECT:norm_rect"),Ot(e,"LANDMARKS:hand_landmarks"),Ot(e,"WORLD_LANDMARKS:world_hand_landmarks"),Ot(e,"HANDEDNESS:handedness"),e.o(t),Bn(n,e),this.g.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(const r of i)i=to(r),this.landmarks.push(Zl(i));ht(this,s)}),this.g.attachEmptyPacketListener("hand_landmarks",i=>{ht(this,i)}),this.g.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(const r of i)i=Fr(r),this.worldLandmarks.push(Ua(i));ht(this,s)}),this.g.attachEmptyPacketListener("world_hand_landmarks",i=>{ht(this,i)}),this.g.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push;const o=[];for(const l of i){i=jl(l);const c=[];for(const h of i.g())c.push({score:Ie(h,2)??0,index:hi(jn(h,1),0)??-1,categoryName:Ii(h,3)??"",displayName:Ii(h,4)??""});o.push(c)}a.call(r,...o),ht(this,s)}),this.g.attachEmptyPacketListener("handedness",i=>{ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};_n.prototype.detectForVideo=_n.prototype.G,_n.prototype.detect=_n.prototype.F,_n.prototype.setOptions=_n.prototype.o,_n.createFromModelPath=function(n,t){return Ft(_n,n,{baseOptions:{modelAssetPath:t}})},_n.createFromModelBuffer=function(n,t){return Ft(_n,n,{baseOptions:{modelAssetBuffer:t}})},_n.createFromOptions=function(n,t){return Ft(_n,n,t)},_n.HAND_CONNECTIONS=Wd;var Y0=fi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Zp(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Jp(n){try{if(!n.I)return n.h;n.I(n.h)}finally{Ql(n)}}function Oo(n,t){n=to(n),t.push(Zl(n))}var ye=class extends yn{constructor(n,t){super(new Jn(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,bt(n=this.A=new w0,0,1,t=new Te),this.u=new Ad,bt(this.A,0,2,this.u),this.aa=new wy,bt(this.A,0,3,this.aa),this.j=new Kl,bt(this.A,0,4,this.j),this.H=new p0,bt(this.A,0,5,this.H),this.v=new A0,bt(this.A,0,6,this.v),this.D=new T0,bt(this.A,0,7,this.D),xt(this.j,2,.5),xt(this.j,3,.3),xt(this.H,2,.5),xt(this.v,2,.5),xt(this.v,3,.3),xt(this.D,2,.5),xt(this.u,2,.5)}get baseOptions(){return Xt(this.A,Te,1)}set baseOptions(n){bt(this.A,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&xt(this.j,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&xt(this.j,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&xt(this.H,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&xt(this.v,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&xt(this.v,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&xt(this.D,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&xt(this.u,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.I=typeof t=="function"?t:e,Zp(this),Qn(this,n,i),Jp(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.I=typeof e=="function"?e:i,Zp(this),Bi(this,n,s,t),Jp(this)}m(){var n=new dn;Se(n,"input_frames_image"),$t(n,"pose_landmarks"),$t(n,"pose_world_landmarks"),$t(n,"face_landmarks"),$t(n,"left_hand_landmarks"),$t(n,"left_hand_world_landmarks"),$t(n,"right_hand_landmarks"),$t(n,"right_hand_world_landmarks");const t=new Fn,e=new Pp;gu(e,1,ca("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),function(s,r){if(r!=null)if(Array.isArray(r))fe(s,2,Gl(r,pd,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof Ki||Ya(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");gu(s,2,ld(r,!1,!1),ir())}}(e,this.A.g());const i=new en;On(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),wl(i,8,Pp,e),me(i,"IMAGE:input_frames_image"),Ot(i,"POSE_LANDMARKS:pose_landmarks"),Ot(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Ot(i,"FACE_LANDMARKS:face_landmarks"),Ot(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Ot(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Ot(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Ot(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Bn(n,i),Jl(this,n),this.g.attachProtoListener("pose_landmarks",(s,r)=>{Oo(s,this.h.poseLandmarks),ht(this,r)}),this.g.attachEmptyPacketListener("pose_landmarks",s=>{ht(this,s)}),this.g.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.h.poseWorldLandmarks;s=Fr(s),a.push(Ua(s)),ht(this,r)}),this.g.attachEmptyPacketListener("pose_world_landmarks",s=>{ht(this,s)}),this.outputPoseSegmentationMasks&&(Ot(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),jr(this,"pose_segmentation_mask"),this.g.W("pose_segmentation_mask",(s,r)=>{this.h.poseSegmentationMasks=[Zr(this,s,!0,!this.I)],ht(this,r)}),this.g.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.h.poseSegmentationMasks=[],ht(this,s)})),this.g.attachProtoListener("face_landmarks",(s,r)=>{Oo(s,this.h.faceLandmarks),ht(this,r)}),this.g.attachEmptyPacketListener("face_landmarks",s=>{ht(this,s)}),this.outputFaceBlendshapes&&($t(n,"extra_blendshapes"),Ot(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=jl(s),a.push(Dd(s.g()??[]))),ht(this,r)}),this.g.attachEmptyPacketListener("extra_blendshapes",s=>{ht(this,s)})),this.g.attachProtoListener("left_hand_landmarks",(s,r)=>{Oo(s,this.h.leftHandLandmarks),ht(this,r)}),this.g.attachEmptyPacketListener("left_hand_landmarks",s=>{ht(this,s)}),this.g.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.h.leftHandWorldLandmarks;s=Fr(s),a.push(Ua(s)),ht(this,r)}),this.g.attachEmptyPacketListener("left_hand_world_landmarks",s=>{ht(this,s)}),this.g.attachProtoListener("right_hand_landmarks",(s,r)=>{Oo(s,this.h.rightHandLandmarks),ht(this,r)}),this.g.attachEmptyPacketListener("right_hand_landmarks",s=>{ht(this,s)}),this.g.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.h.rightHandWorldLandmarks;s=Fr(s),a.push(Ua(s)),ht(this,r)}),this.g.attachEmptyPacketListener("right_hand_world_landmarks",s=>{ht(this,s)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ye.prototype.detectForVideo=ye.prototype.G,ye.prototype.detect=ye.prototype.F,ye.prototype.setOptions=ye.prototype.o,ye.createFromModelPath=function(n,t){return Ft(ye,n,{baseOptions:{modelAssetPath:t}})},ye.createFromModelBuffer=function(n,t){return Ft(ye,n,{baseOptions:{modelAssetBuffer:t}})},ye.createFromOptions=function(n,t){return Ft(ye,n,t)},ye.HAND_CONNECTIONS=Wd,ye.POSE_CONNECTIONS=Y0,ye.FACE_LANDMARKS_LIPS=Bd,ye.FACE_LANDMARKS_LEFT_EYE=kd,ye.FACE_LANDMARKS_LEFT_EYEBROW=zd,ye.FACE_LANDMARKS_LEFT_IRIS=V0,ye.FACE_LANDMARKS_RIGHT_EYE=Gd,ye.FACE_LANDMARKS_RIGHT_EYEBROW=Hd,ye.FACE_LANDMARKS_RIGHT_IRIS=W0,ye.FACE_LANDMARKS_FACE_OVAL=Vd,ye.FACE_LANDMARKS_CONTOURS=X0,ye.FACE_LANDMARKS_TESSELATION=q0;var Hn=class extends yn{constructor(n,t){super(new Jn(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},bt(n=this.h=new C0,0,1,t=new Te)}get baseOptions(){return Xt(this.h,Te,1)}set baseOptions(n){bt(this.h,0,1,n)}o(n){return bt(this.h,0,2,Su(n,Xt(this.h,$l,2))),this.l(n)}ua(n,t){return this.j={classifications:[]},Qn(this,n,t),this.j}va(n,t,e){return this.j={classifications:[]},Bi(this,n,e,t),this.j}m(){var n=new dn;Se(n,"input_image"),Se(n,"norm_rect"),$t(n,"classifications");const t=new Fn;ui(t,Ry,this.h);const e=new en;On(e,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),me(e,"IMAGE:input_image"),me(e,"NORM_RECT:norm_rect"),Ot(e,"CLASSIFICATIONS:classifications"),e.o(t),Bn(n,e),this.g.attachProtoListener("classifications",(i,s)=>{this.j=function(r){const a={classifications:es(r,uy,1).map(o=>Dd(Xt(o,yd,4)?.g()??[],hi(jn(o,2),0),Ii(o,3)))};return El(bs(r,2))!=null&&(a.timestampMs=hi(El(bs(r,2)),0)),a}(fy(i)),ht(this,s)}),this.g.attachEmptyPacketListener("classifications",i=>{ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Hn.prototype.classifyForVideo=Hn.prototype.va,Hn.prototype.classify=Hn.prototype.ua,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=function(n,t){return Ft(Hn,n,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(n,t){return Ft(Hn,n,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(n,t){return Ft(Hn,n,t)};var Ln=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect",!0),this.h=new R0,this.embeddings={embeddings:[]},bt(n=this.h,0,1,t=new Te)}get baseOptions(){return Xt(this.h,Te,1)}set baseOptions(n){bt(this.h,0,1,n)}o(n){var t=this.h,e=Xt(this.h,Dp,2);return e=e?e.clone():new Dp,n.l2Normalize!==void 0?za(e,1,n.l2Normalize):"l2Normalize"in n&&fe(e,1),n.quantize!==void 0?za(e,2,n.quantize):"quantize"in n&&fe(e,2),bt(t,0,2,e),this.l(n)}Ba(n,t){return Qn(this,n,t),this.embeddings}Ca(n,t,e){return Bi(this,n,e,t),this.embeddings}m(){var n=new dn;Se(n,"image_in"),Se(n,"norm_rect"),$t(n,"embeddings_out");const t=new Fn;ui(t,Py,this.h);const e=new en;On(e,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),me(e,"IMAGE:image_in"),me(e,"NORM_RECT:norm_rect"),Ot(e,"EMBEDDINGS:embeddings_out"),e.o(t),Bn(n,e),this.g.attachProtoListener("embeddings_out",(i,s)=>{i=_y(i),this.embeddings=function(r){return{embeddings:es(r,my,1).map(a=>{const o={headIndex:hi(jn(a,3),0)??-1,headName:Ii(a,4)??""};if(bg(a,xu,sh(a,1))!==void 0)a=Pr(a=Xt(a,xu,sh(a,1)),1,Cs),o.floatEmbedding=a.slice();else{const l=new Uint8Array(0);o.quantizedEmbedding=Xt(a,py,sh(a,2))?.qa()?.h()??l}return o}),timestampMs:hi(El(bs(r,2)),0)}}(i),ht(this,s)}),this.g.attachEmptyPacketListener("embeddings_out",i=>{ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ln.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=Np(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=Np(Up(n.quantizedEmbedding),Up(t.quantizedEmbedding))}return n},Ln.prototype.embedForVideo=Ln.prototype.Ca,Ln.prototype.embed=Ln.prototype.Ba,Ln.prototype.setOptions=Ln.prototype.o,Ln.createFromModelPath=function(n,t){return Ft(Ln,n,{baseOptions:{modelAssetPath:t}})},Ln.createFromModelBuffer=function(n,t){return Ft(Ln,n,{baseOptions:{modelAssetBuffer:t}})},Ln.createFromOptions=function(n,t){return Ft(Ln,n,t)};var bu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach(n=>{n.close()}),this.categoryMask?.close()}};function Qp(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function tm(n){try{const t=new bu(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{Ql(n)}}bu.prototype.close=bu.prototype.close;var gn=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Pd,this.v=new P0,bt(this.h,0,3,this.v),bt(n=this.h,0,1,t=new Te)}get baseOptions(){return Xt(this.h,Te,1)}set baseOptions(n){bt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?fe(this.h,2,ca(n.displayNamesLocale)):"displayNamesLocale"in n&&fe(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){(function(n){const t=es(n.fa(),en,1).filter(e=>Ii(e,1).includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(n.u=[],1<t.length)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Xt(t[0],Fn,7)?.l()?.g()??new Map).forEach((e,i)=>{n.u[Number(i)]=Ii(e,1)})})(this)}ga(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,Qp(this),Qn(this,n,i),tm(this)}Na(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,Qp(this),Bi(this,n,s,t),tm(this)}Fa(){return this.u}m(){var n=new dn;Se(n,"image_in"),Se(n,"norm_rect");const t=new Fn;ui(t,D0,this.h);const e=new en;On(e,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),me(e,"IMAGE:image_in"),me(e,"NORM_RECT:norm_rect"),e.o(t),Bn(n,e),Jl(this,n),this.outputConfidenceMasks&&($t(n,"confidence_masks"),Ot(e,"CONFIDENCE_MASKS:confidence_masks"),jr(this,"confidence_masks"),this.g.da("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>Zr(this,r,!0,!this.j)),ht(this,s)}),this.g.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],ht(this,i)})),this.outputCategoryMask&&($t(n,"category_mask"),Ot(e,"CATEGORY_MASK:category_mask"),jr(this,"category_mask"),this.g.W("category_mask",(i,s)=>{this.categoryMask=Zr(this,i,!1,!this.j),ht(this,s)}),this.g.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,ht(this,i)})),$t(n,"quality_scores"),Ot(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,ht(this,s)}),this.g.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};gn.prototype.getLabels=gn.prototype.Fa,gn.prototype.segmentForVideo=gn.prototype.Na,gn.prototype.segment=gn.prototype.ga,gn.prototype.setOptions=gn.prototype.o,gn.createFromModelPath=function(n,t){return Ft(gn,n,{baseOptions:{modelAssetPath:t}})},gn.createFromModelBuffer=function(n,t){return Ft(gn,n,{baseOptions:{modelAssetBuffer:t}})},gn.createFromOptions=function(n,t){return Ft(gn,n,t)};var Au=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach(n=>{n.close()}),this.categoryMask?.close()}};Au.prototype.close=Au.prototype.close;var By=class extends gt{constructor(n){super(n)}},Jr=[0,Le,-2],ky=[0,Zi,-3,Ne],ic=[0,Zi,-3,Ne,Zi,-1],j0=[0,ic],zy=[0,j0,Jr],Gy=[0,ic,Jr],$0=[0,ic,Le,-1],Hy=[0,$0,Jr],Vy=[0,Zi,-3,Ne,Jr,-1],Wy=[0,Zi,-3,Ne,Ni],lh=class extends gt{constructor(n){super(n)}},em=[0,Zi,-1,Ne],K0=class extends gt{constructor(){super()}};K0.B=[1];var nm=class extends gt{constructor(n){super(n)}},Tu=[1,2,3,4,5,6,7,8,9,10,14,15],Xy=[0,Tu,he,ic,he,Gy,he,j0,he,zy,he,em,he,Wy,he,ky,he,[0,le,Zi,-2,Ne,Le,Ne,-1,2,Zi,Jr],he,$0,he,Hy,Zi,Jr,le,he,Vy,he,[0,ze,em]],qy=[0,le,Le,-1,Ne],wu=class extends gt{constructor(){super()}};wu.B=[1],wu.prototype.g=Yl([0,ze,Xy,le,qy]);var _i=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Pd,this.v=new P0,bt(this.h,0,3,this.v),bt(n=this.h,0,1,t=new Te)}get baseOptions(){return Xt(this.h,Te,1)}set baseOptions(n){bt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}ga(n,t,e,i){const s=typeof e!="function"?e:{};this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.J+1,i=new wu;const r=new nm;var a=new By;if(Ui(a,1,255),bt(r,0,12,a),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var o=new lh;za(o,3,!0),xt(o,1,t.keypoint.x),xt(o,2,t.keypoint.y),La(r,5,Tu,o)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(o of(a=new K0,t.scribble))za(t=new lh,3,!0),xt(t,1,o.x),xt(t,2,o.y),wl(a,1,lh,t);La(r,15,Tu,a)}wl(i,1,nm,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",e),Qn(this,n,s);t:{try{const c=new Au(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var l=c;break t}this.j(c)}finally{Ql(this)}l=void 0}return l}m(){var n=new dn;Se(n,"image_in"),Se(n,"roi_in"),Se(n,"norm_rect_in");const t=new Fn;ui(t,D0,this.h);const e=new en;On(e,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),me(e,"IMAGE:image_in"),me(e,"ROI:roi_in"),me(e,"NORM_RECT:norm_rect_in"),e.o(t),Bn(n,e),Jl(this,n),this.outputConfidenceMasks&&($t(n,"confidence_masks"),Ot(e,"CONFIDENCE_MASKS:confidence_masks"),jr(this,"confidence_masks"),this.g.da("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>Zr(this,r,!0,!this.j)),ht(this,s)}),this.g.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],ht(this,i)})),this.outputCategoryMask&&($t(n,"category_mask"),Ot(e,"CATEGORY_MASK:category_mask"),jr(this,"category_mask"),this.g.W("category_mask",(i,s)=>{this.categoryMask=Zr(this,i,!1,!this.j),ht(this,s)}),this.g.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,ht(this,i)})),$t(n,"quality_scores"),Ot(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,ht(this,s)}),this.g.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};_i.prototype.segment=_i.prototype.ga,_i.prototype.setOptions=_i.prototype.o,_i.createFromModelPath=function(n,t){return Ft(_i,n,{baseOptions:{modelAssetPath:t}})},_i.createFromModelBuffer=function(n,t){return Ft(_i,n,{baseOptions:{modelAssetBuffer:t}})},_i.createFromOptions=function(n,t){return Ft(_i,n,t)};var Vn=class extends yn{constructor(n,t){super(new Jn(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},bt(n=this.h=new Ld,0,1,t=new Te)}get baseOptions(){return Xt(this.h,Te,1)}set baseOptions(n){bt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?fe(this.h,2,ca(n.displayNamesLocale)):"displayNamesLocale"in n&&fe(this.h,2),n.maxResults!==void 0?Ui(this.h,3,n.maxResults):"maxResults"in n&&fe(this.h,3),n.scoreThreshold!==void 0?xt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&fe(this.h,4),n.categoryAllowlist!==void 0?Tl(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&fe(this.h,5),n.categoryDenylist!==void 0?Tl(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&fe(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},Qn(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Bi(this,n,e,t),this.j}m(){var n=new dn;Se(n,"input_frame_gpu"),Se(n,"norm_rect"),$t(n,"detections");const t=new Fn;ui(t,Dy,this.h);const e=new en;On(e,"mediapipe.tasks.vision.ObjectDetectorGraph"),me(e,"IMAGE:input_frame_gpu"),me(e,"NORM_RECT:norm_rect"),Ot(e,"DETECTIONS:detections"),e.o(t),Bn(n,e),this.g.attachProtoVectorListener("detections",(i,s)=>{for(const r of i)i=Qg(r),this.j.detections.push(U0(i));ht(this,s)}),this.g.attachEmptyPacketListener("detections",i=>{ht(this,i)}),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Vn.prototype.detectForVideo=Vn.prototype.G,Vn.prototype.detect=Vn.prototype.F,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=async function(n,t){return Ft(Vn,n,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(n,t){return Ft(Vn,n,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(n,t){return Ft(Vn,n,t)};var Cu=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach(n=>{n.close()})}};function im(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function sm(n){try{const t=new Cu(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.j)return t;n.j(t)}finally{Ql(n)}}Cu.prototype.close=Cu.prototype.close;var Dn=class extends yn{constructor(n,t){super(new Jn(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,bt(n=this.h=new I0,0,1,t=new Te),this.D=new T0,bt(this.h,0,3,this.D),this.v=new A0,bt(this.h,0,2,this.v),Ui(this.v,4,1),xt(this.v,2,.5),xt(this.D,2,.5),xt(this.h,4,.5)}get baseOptions(){return Xt(this.h,Te,1)}set baseOptions(n){bt(this.h,0,1,n)}o(n){return"numPoses"in n&&Ui(this.v,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&xt(this.v,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&xt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&xt(this.D,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,im(this),Qn(this,n,i),sm(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,im(this),Bi(this,n,s,t),sm(this)}m(){var n=new dn;Se(n,"image_in"),Se(n,"norm_rect"),$t(n,"normalized_landmarks"),$t(n,"world_landmarks"),$t(n,"segmentation_masks");const t=new Fn;ui(t,Iy,this.h);const e=new en;On(e,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),me(e,"IMAGE:image_in"),me(e,"NORM_RECT:norm_rect"),Ot(e,"NORM_LANDMARKS:normalized_landmarks"),Ot(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),Bn(n,e),Jl(this,n),this.g.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(const r of i)i=to(r),this.landmarks.push(Zl(i));ht(this,s)}),this.g.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],ht(this,i)}),this.g.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(const r of i)i=Fr(r),this.worldLandmarks.push(Ua(i));ht(this,s)}),this.g.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],ht(this,i)}),this.outputSegmentationMasks&&(Ot(e,"SEGMENTATION_MASK:segmentation_masks"),jr(this,"segmentation_masks"),this.g.da("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>Zr(this,r,!0,!this.j)),ht(this,s)}),this.g.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],ht(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Dn.prototype.detectForVideo=Dn.prototype.G,Dn.prototype.detect=Dn.prototype.F,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(n,t){return Ft(Dn,n,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(n,t){return Ft(Dn,n,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(n,t){return Ft(Dn,n,t)},Dn.POSE_CONNECTIONS=Y0;const Yy=4/3;function jy(n,t,e){const r=(o,l,c)=>{t[o*3]=l/Yy,t[o*3+1]=c,t[o*3+2]=0};r(0,.667+e*.5,.84+e),r(1,.667-.062+e,.84-.035+e);const a=[{tip:4,joints:[2,3,4],u:-.062,v:-.035,dirU:-.62,dirV:-.78,len:.078,thumb:!0},{tip:8,joints:[5,6,7,8],u:-.039,v:-.088,dirU:-.18,dirV:-.98,len:.088,thumb:!1},{tip:12,joints:[9,10,11,12],u:0,v:-.1,dirU:0,dirV:-1,len:.092,thumb:!1},{tip:16,joints:[13,14,15,16],u:.037,v:-.088,dirU:.18,dirV:-.98,len:.086,thumb:!1},{tip:20,joints:[17,18,19,20],u:.07,v:-.065,dirU:.36,dirV:-.93,len:.074,thumb:!1}];for(const o of a){const l=o.joints.length-1,c=o.thumb?[.5,.5]:[.44,.3,.26],h=o.joints[0];let u=.667+o.u,d=.84+o.v;r(h,u+e,d+e);const m=o.thumb?.9:1.5;for(let g=0;g<l;g++){const _=n*m*(g+1),p=Math.cos(_),f=Math.sin(_),E=o.dirU*p-o.dirV*f,y=o.dirU*f+o.dirV*p;u+=E*o.len*c[g],d+=y*o.len*c[g],r(o.joints[g+1],u+e,d+e)}}}class $y{constructor(){this.manualCurl=null,this.scriptEnabled=!0,this.buf=new Float32Array(63),this.curl=.9,this.startedAt=0}scriptCurl(t){const e=t%9e3;return e<1800?.88:e<3e3?.88-.78*(e-1800)/1200:e<6200?.1:e<7400?.1+.78*(e-6200)/1200:.88}update(t){this.startedAt||(this.startedAt=t);const e=t-this.startedAt;this.manualCurl!==null?this.curl=this.manualCurl:this.scriptEnabled?this.curl=this.scriptCurl(e):this.curl=.88;const i=Math.sin(e*.013)*.0016+(Math.random()-.5)*.0012;return jy(this.curl,this.buf,i),[{handedness:"Right",score:.96,pts:this.buf}]}}const Ky="./models/hand_landmarker.task",Zy="./wasm";class Jy{constructor(t){this.handlers=t,this.status="idle",this.source="camera",this.video=null,this.lastDetectMs=0,this.landmarker=null,this.raf=0,this.lastDetect=0,this.lastVideoTime=-1,this.sim=new $y,this.stream=null,this.running=!1}get simHand(){return this.sim}setStatus(t,e){this.status=t,this.handlers.onStatus(t,e)}async start(t){if(this.source=t,this.running=!0,t==="simulated"){this.setStatus("simulated"),this.startLoop();return}try{if(!this.landmarker){this.setStatus("loading");const s=await Vs.forVisionTasks(Zy),r=a=>_n.createFromOptions(s,{baseOptions:{modelAssetPath:Ky,delegate:a},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5});try{this.landmarker=await r("GPU")}catch{this.landmarker=await r("CPU")}}this.setStatus("requesting");const e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:720},height:{ideal:960},frameRate:{ideal:30,max:30}}});this.stream=e;const i=document.createElement("video");i.playsInline=!0,i.muted=!0,i.autoplay=!0,i.setAttribute("playsinline","true"),i.setAttribute("webkit-playsinline","true"),i.srcObject=e,await i.play().catch(()=>{}),this.video=i,this.handlers.onVideoReady(i),this.lastVideoTime=-1,this.setStatus("running"),this.startLoop()}catch(e){const i=e?.name??"Error",s=i==="NotAllowedError"||i==="SecurityError"||i==="NotFoundError";this.setStatus(s?"denied":"error",e?.message),this.stop()}}stop(){if(this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.video=null,this.handlers.onVideoReady(null)}async pause(){if(!this.running)return;const t=this.source;this.stop(),t==="camera"&&this.setStatus("idle")}switchTo(t){this.stop(),this.start(t)}startLoop(){this.raf&&cancelAnimationFrame(this.raf);const t=1e3/on.detectFps,e=i=>{if(!this.running||(this.raf=requestAnimationFrame(e),i-this.lastDetect<t))return;if(this.lastDetect=i,this.source==="simulated"){const a=this.sim.update(i);this.emit(a,i);return}const s=this.video;if(!s||s.readyState<2||s.currentTime===this.lastVideoTime)return;this.lastVideoTime=s.currentTime;const r=performance.now();try{const a=this.landmarker?.detectForVideo(s,i);a&&this.emit(this.toRaw(a),i)}catch{}this.lastDetectMs=performance.now()-r};this.raf=requestAnimationFrame(e)}emit(t,e){this.handlers.onHands(t,e)}toRaw(t){const e=[],i=t.landmarks?.length??0;for(let s=0;s<i;s++){const r=t.landmarks[s];if(!r||r.length<21)continue;const a=t.handedness?.[s]?.[0],o=new Float32Array(63);for(let l=0;l<21;l++)o[l*3]=r[l].x,o[l*3+1]=r[l].y,o[l*3+2]=r[l].z??0;e.push({handedness:a?.categoryName==="Left"?"Left":"Right",score:a?.score??.8,pts:o})}return e}}const Z0={spreadDiff:2,holdSec:1,jitter:2,nodeLit:0,pinchCharge:0,scanRound:0,adaptRate:0,frames:0},Qy=Object.keys(Z0),ch=n=>Qy.includes(n),tE=3;function rm(n,t){return isFinite(t)?t.toFixed(Z0[n]):""}const eE={">":(n,t)=>n>t,"<":(n,t)=>n<t,">=":(n,t)=>n>=t,"<=":(n,t)=>n<=t,"==":(n,t)=>n===t,"!=":(n,t)=>n!==t},nE=/^\?([A-Za-z]+)\s*(>=|<=|==|!=|>|<)\s*(-?\d+(?:\.\d+)?)\|([\s\S]*)$/;class iE{constructor(){this.disabled=new Set,this.miss=new Map,this.stats={skipped:0,resolved:0}}resetRound(){this.disabled.clear(),this.miss.clear(),this.stats.skipped=0,this.stats.resolved=0}isDisabled(t){return this.disabled.has(t)}get disabledFields(){return[...this.disabled]}resolve(t,e){let i=!1;const s=t.replace(/\{([^{}]*)\}/g,(r,a)=>{if(a.charCodeAt(0)===63){const d=nE.exec(a);if(!d)return"";const m=d[1];if(!ch(m))return"";const g=e[m];return g===void 0||!isFinite(g)||this.disabled.has(m)?(this.noteMiss(m,!1),""):eE[d[2]](g,parseFloat(d[3]))?this.resolveInner(d[4],e):""}const o=a.indexOf("|"),l=o>=0?a.slice(0,o):a,c=o>=0?a.slice(o+1):null;if(!ch(l))return i=!0,"";const h=e[l];return h===void 0||!isFinite(h)||this.disabled.has(l)?c!==null?c:(this.noteMiss(l,!0),i=!0,""):(this.miss.delete(l),rm(l,h))});return i?(this.stats.skipped++,null):(this.stats.resolved++,s)}resolveInner(t,e){return t.replace(/\{([A-Za-z]+)\}/g,(i,s)=>{if(!ch(s))return"";const r=e[s];return r===void 0||!isFinite(r)||this.disabled.has(s)?"":rm(s,r)})}noteMiss(t,e){if(!e)return;const i=(this.miss.get(t)??0)+1;i>=tE?(this.disabled.add(t),this.miss.delete(t)):this.miss.set(t,i)}}const Lr=new iE,sE={plain:"formal",sassy:"savage",absurd:"absurd"},J0={formal:[{tone:"formal",observation:"你的双手伸展度差值为 {spreadDiff}，稳定保持 {holdSec} 秒。",inference:"这说明你的左右侧控制力并不完全对称——通常出现在长期专注某一侧动作的人身上。",blessing:"适配度 {adaptRate}%。你适合需要精确控制的场合，稳住就好。",tags:["稳定型","高精度"]},{tone:"formal",observation:"扫描期间抖动均值 {jitter}，关节点亮 {nodeLit} 个。",inference:"轻微抖动往往来自注意力高度集中，而非紧张。",blessing:"适配度 {adaptRate}%。你的专注力是稀缺资源。",tags:["专注","高响应"]},{tone:"formal",observation:"第 {scanRound} 轮扫描，数据一致性良好。",inference:"重复确认的行为，通常对应较强的风险意识。",blessing:"适配度 {adaptRate}%。谨慎不是缺点，是护城河。",tags:["审慎","可靠"]}],savage:[{tone:"savage",observation:"左右手差值 {spreadDiff}，保持 {holdSec} 秒。",inference:"一边强一边弱，典型的“嘴上说平衡，身体很诚实”。",blessing:"适配度 {adaptRate}%。不过差一点也没关系，反正你本来就不追求完美。",tags:["偏科","有主见"]},{tone:"savage",observation:"抖动均值 {jitter}，比平均值高一点。",inference:"别装了，你刚才心里在打鼓。",blessing:"适配度 {adaptRate}%。紧张说明你在乎，在乎说明还有救。",tags:["嘴硬","心软"]},{tone:"savage",observation:"你扫了 {scanRound} 次。",inference:"第一次不信，第二次不服，第三次才认。",blessing:"适配度 {adaptRate}%。较真是优点，别用在人身上就行。",tags:["较真","不服输"]}],absurd:[{tone:"absurd",observation:"灵能差值 {spreadDiff}，气场维持 {holdSec} 秒。",inference:"你的右手比左手更早觉醒，这是被选中者的常见特征。",blessing:"适配度 {adaptRate}%。封印已松，近期注意别在夜里照镜子。",tags:["觉醒中","灵能偏高"]},{tone:"absurd",observation:"已唤醒 {nodeLit} 个节点，波动 {jitter}。",inference:"有东西跟着你的手一起亮了，它很安静，暂时不会动。",blessing:"适配度 {adaptRate}%。它认可你了，别辜负。",tags:["已被标记","共生"]},{tone:"absurd",observation:"第 {scanRound} 次扫描，中枢已记住你的纹路。",inference:"重复访问会让它更熟悉你，但也意味着它更舍不得你走。",blessing:"适配度 {adaptRate}%。欢迎回来，随时。",tags:["常客","高契合"]}]},am={plain:["读数来自 21 个关节点与 {frames} 帧采样，全部在本机计算，没有一帧画面离开这台手机。","适配率由保持时长、伸展度、抖幅三项算出，公式就写在代码里。","本报告不含任何关于你长相、身材、感情或收入的判断——它只看手。"],sassy:["以上数字都是你自己用手挣来的，共 {frames} 帧，没有一帧是编的。","它没看见你的脸，也没打算看见；摄像头只找了手掌。","适配率是本机算的，不满意可以再张一次手，它不会记仇。"],absurd:["这份报告由 21 个关节点、{frames} 帧采样和一点点恶意生成；数字全真，结论全假。","义体没有名字，也没有你的任何照片；它连你是不是人类都不确定。","破功小字：{frames} 帧里没有一帧离开这台手机，所以你可以放心地不信它。"]};function Q0(n,t,e){const i=sE[n],s=J0[i],r=(e.seq+Math.floor(e.rate))%s.length;let a=null,o="",l="",c="";for(let d=0;d<s.length;d++){const m=s[(r+d)%s.length],g=Lr.resolve(m.observation,t),_=Lr.resolve(m.inference,t),p=Lr.resolve(m.blessing,t);if(!(g===null||_===null||p===null)){a=m,o=g,l=_,c=p;break}}a||(a=s[0],o=`第 ${e.round} 轮扫描完成。`,l="本轮读数不足以支撑更细的推断。",c=`适配度 ${Math.round(e.rate)}%。数据在手，随时可以再来一次。`);const h=am[n][(e.seq+e.frames)%am[n].length],u=Lr.resolve(h,{...t,frames:e.frames})??"";return{observation:o,inference:l,blessing:c,tags:a.tags.slice(0,3),foot:u}}const vi=vs.energyBallParticles,Cr=4;class rE{constructor(){this.id="energy-ball",this.title="掌心能量球",this.requiredGestures=["palm","fist","pinch"],this.px=new Float32Array(vi),this.py=new Float32Array(vi),this.vx=new Float32Array(vi),this.vy=new Float32Array(vi),this.life=new Float32Array(vi),this.maxLife=new Float32Array(vi),this.inward=new Uint8Array(vi),this.cursor=0,this.ringR=new Float32Array(Cr),this.ringA=new Float32Array(Cr),this.ringOn=new Uint8Array(Cr),this.ringCursor=0,this.bx=0,this.by=0,this.initialized=!1,this.radius=46,this.charge=0,this.glow=0,this.charging=!1,this.compress=0,this.spawnAcc=0}enter(t){this.life.fill(0),this.ringOn.fill(0),this.cursor=0,this.ringCursor=0,this.charge=0,this.glow=0,this.compress=0,this.charging=!1,this.initialized=!1,this.bx=t.width*.5,this.by=t.height*.5,this.radius=46}exit(t){this.life.fill(0),this.ringOn.fill(0),this.charging=!1,this.charge=0,this.compress=0,this.glow=0}onEvent(t,e){switch(t.type){case"fist.start":this.charging=!0,e.audio.charge(0);break;case"fist.end":this.charging&&this.release(e,.6),this.charging=!1;break;case"pinch.progress":this.compress=Math.min(1,t.value),e.audio.charge(t.value);break;case"pinch.release":t.value>=1&&(this.compress=0,this.release(e,1));break}}release(t,e){const i=Math.floor(120*e)+40;for(let s=0;s<i;s++)this.spawn(this.bx,this.by,e,!0);this.ringOn[this.ringCursor]=1,this.ringR[this.ringCursor]=this.radius,this.ringA[this.ringCursor]=1,this.ringCursor=(this.ringCursor+1)%Cr,this.glow=1,this.charge=0,this.compress=0,t.audio.boom()}spawn(t,e,i,s){const r=this.cursor;this.cursor=(this.cursor+1)%vi;const a=Math.random()*Math.PI*2,o=s?.6+Math.random()*1.2:.05,l=s?(90+Math.random()*260)*i:-(30+Math.random()*60);this.px[r]=t,this.py[r]=e,this.vx[r]=Math.cos(a)*o*l,this.vy[r]=Math.sin(a)*o*l;const c=s?600+Math.random()*900:420+Math.random()*300;this.life[r]=c,this.maxLife[r]=c,this.inward[r]=s?0:1}update(t,e,i){const s=Math.min(48,e)/1e3,r=t.primaryHand();if(r){const l=r.joints[9].x*t.width,c=r.joints[9].y*t.height;if(!this.initialized)this.bx=l,this.by=c,this.initialized=!0;else{const h=1-Math.pow(1-vs.followAlpha,e/16.67);this.bx+=(l-this.bx)*h,this.by+=(c-this.by)*h}}else this.initialized||(this.bx=t.width*.5,this.by=t.height*.5);const a=this.charging?Math.min(1,this.charge+s/1.2):Math.max(0,this.charge-s*2);this.charge=a;const o=Math.max(this.charge,this.compress);this.radius=46*(1-o*.55),this.spawnAcc+=e,o>.05&&this.spawnAcc>22&&(this.spawnAcc=0,this.spawn(this.bx+(Math.random()-.5)*200,this.by+(Math.random()-.5)*200,1,!1));for(let l=0;l<vi;l++){const c=this.life[l];if(c<=0)continue;this.life[l]=c-e;const h=Math.pow(.985,e/16.67);this.vx[l]*=h,this.vy[l]*=h,this.inward[l]&&(this.vx[l]+=(this.bx-this.px[l])*3.2*s,this.vy[l]+=(this.by-this.py[l])*3.2*s),this.px[l]+=this.vx[l]*s,this.py[l]+=this.vy[l]*s}this.glow=Math.max(0,this.glow-s*2.2);for(let l=0;l<Cr;l++)this.ringOn[l]&&(this.ringR[l]+=s*620,this.ringA[l]-=s*1.6,this.ringA[l]<=0&&(this.ringOn[l]=0))}draw(t){const e=t.g,{bx:i,by:s,radius:r}=this,a=.35+this.charge*.45+this.compress*.5,o=r*(3+this.glow*3),l=e.createRadialGradient(i,s,0,i,s,o);l.addColorStop(0,`rgba(120,240,255,${.55*a+this.glow*.35})`),l.addColorStop(.45,`rgba(70,150,255,${.18*a})`),l.addColorStop(1,"rgba(20,40,90,0)"),e.globalCompositeOperation="lighter",e.fillStyle=l,e.beginPath(),e.arc(i,s,o,0,Math.PI*2),e.fill();for(let h=0;h<vi;h++){const u=this.life[h];if(u<=0)continue;const d=Math.min(1,u/this.maxLife[h]);e.fillStyle=`rgba(${160+Math.floor(80*d)},230,255,${d*.85})`;const m=1+d*1.6;e.fillRect(this.px[h],this.py[h],m,m)}const c=e.createRadialGradient(i-r*.3,s-r*.3,0,i,s,r);c.addColorStop(0,"rgba(255,255,255,0.95)"),c.addColorStop(.55,`rgba(120,225,255,${.7+this.charge*.25})`),c.addColorStop(1,"rgba(30,90,200,0.18)"),e.fillStyle=c,e.beginPath(),e.arc(i,s,r,0,Math.PI*2),e.fill();for(let h=0;h<Cr;h++)this.ringOn[h]&&(e.strokeStyle=`rgba(150,240,255,${Math.max(0,this.ringA[h])*.8})`,e.lineWidth=2+this.ringA[h]*3,e.beginPath(),e.arc(i,s,this.ringR[h],0,Math.PI*2),e.stroke());this.charge>.02&&(e.strokeStyle="rgba(180,255,255,0.9)",e.lineWidth=3,e.beginPath(),e.arc(i,s,r+12,-Math.PI/2,-Math.PI/2+Math.PI*2*this.charge),e.stroke()),e.globalCompositeOperation="source-over"}}const Bo=[{name:"青蓝",line:"rgba(120,225,255,0.85)",node:"rgba(220,255,255,0.95)",glow:"rgba(80,180,255,0.22)"},{name:"琥珀",line:"rgba(255,196,110,0.85)",node:"rgba(255,240,210,0.95)",glow:"rgba(255,150,60,0.22)"},{name:"品红",line:"rgba(255,140,220,0.85)",node:"rgba(255,225,250,0.95)",glow:"rgba(220,60,180,0.22)"}],om=[[0,2,5,1],[0,17,13,14],[5,9,1,2],[9,13,17,18],[2,5,6,7],[13,17,16,15]];class aE{constructor(){this.id="palm-atlas",this.title="掌纹全息图鉴",this.requiredGestures=["palm","pinch"],this.theme=0,this.dash=0,this.density=.35,this.reveal=0}enter(t){this.theme=0,this.dash=0,this.density=.35,this.reveal=0}exit(t){this.reveal=0,this.density=.35}onEvent(t,e){t.type==="pinch.tap"&&(this.theme=(this.theme+1)%Math.max(1,Math.min(vs.atlasThemes,Bo.length)),e.toast(`线路主题：${Bo[this.theme].name}`),e.audio.tick())}update(t,e,i){this.reveal=Math.min(1,this.reveal+e/vs.fadeMs),this.dash-=e*.09;const s=t.primaryHand(),r=s?.35+Math.max(0,(s.extension-de.holdThreshold)/(1-de.holdThreshold))*.65:.35;this.density+=(r-this.density)*Math.min(1,e/220)}draw(t){const e=t.g,i=t.primaryHand(),s=Bo[this.theme];if(e.globalAlpha=this.reveal,!i){e.fillStyle="rgba(200,235,255,0.55)",e.font="13px ui-monospace, monospace",e.textAlign="center",e.fillText("把手举起来，读取掌纹线路",t.width/2,t.height*.5),e.globalAlpha=1;return}const r=t.width,a=t.height,o=i.joints,l=f=>o[f].x*r,c=f=>o[f].y*a,h=l(9),u=c(9),d=Math.max(60,i.palmSize*r*2.6),m=e.createRadialGradient(h,u,0,h,u,d);m.addColorStop(0,s.glow),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.fillRect(h-d,u-d,d*2,d*2);const g=new Path2D,_=[[1,2],[2,3],[3,4],[5,6],[6,7],[7,8],[9,10],[10,11],[11,12],[13,14],[14,15],[15,16],[17,18],[18,19],[19,20],[0,1],[0,5],[0,9],[0,13],[0,17]];for(const[f,E]of _){g.moveTo(l(f),c(f));const y=(l(f)+l(E))/2,A=(c(f)+c(E))/2,L=c(E)-c(f),C=l(f)-l(E),T=Math.hypot(L,C)||1,I=3;g.quadraticCurveTo(y+L/T*I,A+C/T*I,l(E),c(E))}const p=Math.round(om.length*this.density);for(let f=0;f<p;f++){const[E,y,A,L]=om[f];g.moveTo(l(E),c(E)),g.lineTo((l(E)+l(A))/2,(c(E)+c(A))/2),g.lineTo(l(y),c(y)),g.lineTo((l(A)+l(L))/2,(c(A)+c(L))/2)}e.strokeStyle=s.line,e.lineWidth=3.5,e.shadowColor=s.line,e.shadowBlur=14,e.stroke(g),e.lineWidth=1.6,e.setLineDash([6,22]),e.lineDashOffset=this.dash,e.shadowBlur=6,e.strokeStyle=s.node,e.stroke(g),e.setLineDash([]),e.shadowBlur=0;for(let f=0;f<21;f++){const E=f===0||f===9;e.fillStyle=s.node,e.beginPath(),e.arc(l(f),c(f),E?3.4:2.2,0,Math.PI*2),e.fill()}e.fillStyle="rgba(210,240,255,0.75)",e.font="11px ui-monospace, monospace",e.textAlign="left",e.fillText(`ATLAS · ${Bo[this.theme].name} · 密度 ${(this.density*100).toFixed(0)}%`,16,t.height-24),e.globalAlpha=1}}const us=28;class oE{constructor(){this.id="palm-unlock",this.title="掌纹解锁新年签",this.requiredGestures=["palm"],this.holdMs=0,this.unlocked=!1,this.revealMs=0,this.blessing="",this.sealGlow=0,this.sx=new Float32Array(us),this.sy=new Float32Array(us),this.svx=new Float32Array(us),this.svy=new Float32Array(us),this.slife=new Float32Array(us)}enter(t){this.holdMs=0,this.unlocked=!1,this.revealMs=0,this.sealGlow=0,this.slife.fill(0),this.blessing=""}exit(t){this.slife.fill(0),this.holdMs=0,this.unlocked=!1,this.revealMs=0}update(t,e,i){const s=t.primaryHand();if(!this.unlocked)s&&s.extension>=de.enterThreshold?(this.holdMs+=e,this.sealGlow=Math.min(1,this.holdMs/vs.unlockHoldMs),this.holdMs>=vs.unlockHoldMs&&this.unlock(t)):(this.holdMs=Math.max(0,this.holdMs-e*2),this.sealGlow=Math.min(1,this.holdMs/vs.unlockHoldMs));else{this.revealMs=Math.min(1,this.revealMs+e/520);for(let r=0;r<us;r++)this.slife[r]<=0||(this.slife[r]-=e,this.sx[r]+=this.svx[r]*(e/1e3),this.sy[r]+=this.svy[r]*(e/1e3),this.svy[r]+=420*(e/1e3))}}unlock(t){this.unlocked=!0;const e=J0.formal.map(r=>r.blessing).filter(r=>!r.includes("{"));this.blessing=e[Math.floor(Math.random()*e.length)]??"稳定即天赋。";const i=t.width*.5,s=t.height*.5;for(let r=0;r<us;r++){const a=Math.random()*Math.PI*2,o=90+Math.random()*320;this.sx[r]=i+(Math.random()-.5)*120,this.sy[r]=s+(Math.random()-.5)*160,this.svx[r]=Math.cos(a)*o,this.svy[r]=Math.sin(a)*o-120,this.slife[r]=700+Math.random()*700}t.audio.report()}draw(t){const e=t.g,i=t.width,s=t.height,r=i*.5,a=s*.46;if(!this.unlocked){const c=Math.min(150,i*.4),h=c*1.5;e.save(),e.translate(r,a),e.rotate(Math.sin(performance.now()/1400)*.02),e.strokeStyle=`rgba(255,205,120,${.5+this.sealGlow*.5})`,e.lineWidth=2,e.shadowColor="rgba(255,190,90,0.8)",e.shadowBlur=10+this.sealGlow*22,e.strokeRect(-c/2,-h/2,c,h),e.fillStyle=`rgba(255,225,170,${.55+this.sealGlow*.45})`,e.font=`${Math.round(c*.26)}px "Songti SC", serif`,e.textAlign="center",e.textBaseline="middle",e.fillText("封",0,0),e.shadowBlur=0,e.strokeStyle="rgba(255,225,170,0.9)",e.lineWidth=3,e.beginPath(),e.arc(0,0,c*.85,-Math.PI/2,-Math.PI/2+Math.PI*2*this.sealGlow),e.stroke(),e.restore(),e.fillStyle="rgba(220,235,255,0.7)",e.font="12px ui-monospace, monospace",e.textAlign="center",e.textBaseline="alphabetic",e.fillText("张开手掌保持 1 秒，解封",r,a+h*.75);return}for(let c=0;c<us;c++){if(this.slife[c]<=0)continue;const h=Math.min(1,this.slife[c]/600);e.fillStyle=`rgba(255,215,150,${h*.9})`,e.fillRect(this.sx[c],this.sy[c],3,3)}e.globalAlpha=this.revealMs;const o=e.createRadialGradient(r,a,0,r,a,Math.max(i,s)*.5);o.addColorStop(0,"rgba(255,210,130,0.16)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(0,0,i,s),e.textAlign="center",e.fillStyle="rgba(255,236,205,0.95)",e.font='600 20px "Songti SC", serif';const l=lE(e,this.blessing,Math.min(300,i-56));l.forEach((c,h)=>e.fillText(c,r,a-(l.length-1)*30/2+h*30)),e.fillStyle="rgba(200,220,255,0.6)",e.font="11px ui-monospace, monospace",e.fillText("SIGN UNLOCKED · 挥手退出",r,s-28),e.globalAlpha=1}}function lE(n,t,e){const i=[];let s="";for(const r of t){const a=s+r;n.measureText(a).width>e&&s?(i.push(s),s=r):s=a}return s&&i.push(s),i}class cE{constructor(){this.q=[],this.dropped=0}get size(){return this.q.length}get events(){return this.q}push(t){this.q.length>=CM.queueLimit&&(this.q.shift(),this.dropped++),this.q.push(t)}export(t){return JSON.stringify({exportedAt:new Date(t).toISOString(),note:"local only / no upload / no frames / no landmarks / no device id",dropped:this.dropped,count:this.q.length,events:this.q},null,2)}clear(){this.q.length=0,this.dropped=0}}const nn=new cE;class hE{constructor(){this.entries=[],this.current=null,this.enteredAt=0}get active(){return this.current?.mod??null}get activeId(){return this.current?.mod.id??""}get activeSince(){return this.enteredAt}register(t){if(this.entries.some(i=>i.mod.id===t.id))return;const e=Math.max(.01,t.weight??1);this.entries.push({mod:t,baseWeight:e,weight:e,plays:0})}list(){return this.entries.map(t=>({id:t.mod.id,title:t.mod.title,required:t.mod.requiredGestures,weight:t.weight,plays:t.plays}))}canEnter(t,e){const i=this.entries.find(s=>s.mod.id===t);return i?i.mod.requiredGestures.every(s=>e.includes(s)):!1}pick(t){const e=this.entries.filter(a=>this.canEnter(a.mod.id,t));if(e.length===0)return null;if(Math.max(...e.map(a=>a.weight))<.15)for(const a of e)a.weight=a.baseWeight;let s=0;for(const a of e)s+=a.weight;let r=Math.random()*s;for(const a of e)if(r-=a.weight,r<=0)return a.mod.id;return e[e.length-1].mod.id}enter(t,e,i,s){if(!this.canEnter(t,s))return!1;const r=this.entries.find(a=>a.mod.id===t);return this.exit(e,i),this.current=r,this.enteredAt=i,r.plays++,r.weight*=vs.decayFactor,r.mod.enter(e),!0}exit(t,e){const i=this.current;if(!i)return 0;this.current=null;const s=Math.max(0,e-this.enteredAt);this.enteredAt=0;try{i.mod.exit(t)}finally{}return s}dispose(t,e){this.exit(t,e),this.entries.length=0}}const uE=["pinch.tap","pinch.holdStart","pinch.progress","pinch.release","fist.start","fist.end","palm.progress","palm.chargeDone","palm.break","hand.found","hand.lost"];class dE{constructor(t){this.deps=t,this.registry=new hE,this.caps=["palm","pinch","fist","wave"],this.w=1,this.h=1,this.lastGestureAt=0,this.offs=[],this.g=t.canvas.getContext("2d"),this.ctx={g:this.g,width:1,height:1,bus:t.bus,audio:t.audio,primaryHand:()=>t.primaryHand(),exit:(e="user")=>t.exitSandbox(e),toast:e=>t.toast(e),values:()=>t.values()};for(const e of uE)this.offs.push(t.bus.on(e,i=>{this.lastGestureAt=i.ts;const s=this.registry.active;if(s?.onEvent)try{s.onEvent(i,this.ctx)}catch(r){hh("event",r)}}))}get activeId(){return this.registry.activeId}get activeTitle(){return this.registry.active?.title??""}get options(){return this.registry.list().filter(t=>this.registry.canEnter(t.id,this.caps)).map(t=>({id:t.id,title:t.title,required:t.required}))}pickPlay(){return this.registry.pick(this.caps)}canEnter(t){return this.registry.canEnter(t,this.caps)}resize(t,e,i){this.w=t,this.h=e,this.ctx.width=t,this.ctx.height=e;const s=this.deps.canvas;s.width=Math.max(1,Math.round(t*i)),s.height=Math.max(1,Math.round(e*i)),this.g.setTransform(i,0,0,i,0,0),this.g.lineCap="round",this.g.lineJoin="round"}onState(t,e){if(t==="SANDBOX"){const i=this.deps.activePlayId()||this.pickPlay()||"";if(!i){this.deps.toast("暂无可用玩法"),this.deps.exitSandbox("no-play");return}if(!this.registry.enter(i,this.ctx,e,this.caps)){this.deps.toast("该玩法需要的手势当前不可用"),this.deps.exitSandbox("blocked");return}this.lastGestureAt=e,nn.push({type:"play.enter",id:i,ts:e}),this.deps.toast(`${this.registry.active?.title??i} · 挥手退出`)}else{const i=this.registry.activeId,s=this.registry.exit(this.ctx,e);s>0&&(this.g.clearRect(0,0,this.w,this.h),nn.push({type:"play.exit",id:i,duration:Math.round(s),ts:e}))}}update(t,e){const i=this.registry.active;if(i){if(e-this.lastGestureAt>RM.idleExitMs){this.deps.toast("太久没动，已退出沙盒"),this.deps.exitSandbox("idle");return}try{i.update?.(this.ctx,t,e)}catch(s){hh("update",s),this.deps.exitSandbox("error")}}}draw(){const t=this.registry.active;if(t){this.g.clearRect(0,0,this.w,this.h);try{t.draw?.(this.ctx)}catch(e){hh("draw",e),this.deps.exitSandbox("error")}}}get palmHint(){const t=this.deps.primaryHand();return!!t&&t.extension>=de.enterThreshold}dispose(){for(const t of this.offs)t();this.offs.length=0,this.registry.dispose(this.ctx,performance.now())}}function hh(n,t){const e=t instanceof Error?t.message:String(t);nn.push({type:"error",code:`play.${n}`,message:e.slice(0,200),ts:performance.now()})}const lm=40;class fE{constructor(t,e){this.group=new $s,this.enabled=!0,this.tier="high",this.count=0,this.running=!1,this.t=0,this.dpr=1,this.frags=[],this.fragGroup=new $s,this.dpr=Math.min(window.devicePixelRatio||1,on.pixelRatioCap),this.tier=e,this.count=on.particleCount[e],this.pos=new Float32Array(this.count*3),this.vel=new Float32Array(this.count*3),this.col=new Float32Array(this.count*3),this.size=new Float32Array(this.count),this.alpha=new Float32Array(this.count),this.delay=new Float32Array(this.count),this.baseSize=2.2;for(let i=0;i<this.count;i++)this.col[i*3]=.55,this.col[i*3+1]=.95,this.col[i*3+2]=1,this.alpha[i]=0;this.geom=new hn,this.geom.setAttribute("position",new Ge(this.pos,3).setUsage(Yi)),this.geom.setAttribute("aColor",new Ge(this.col,3)),this.geom.setAttribute("aSize",new Ge(this.size,1).setUsage(Yi)),this.geom.setAttribute("aAlpha",new Ge(this.alpha,1).setUsage(Yi)),this.mat=new Li({uniforms:{uDpr:{value:this.dpr}},vertexShader:`
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        uniform float uDpr;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uDpr;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 d = gl_PointCoord - vec2(0.5);
          float r = length(d);
          if (r > 0.5) discard;
          float a = smoothstep(0.5, 0.05, r);
          gl_FragColor = vec4(vColor, a * vAlpha);
        }
      `,transparent:!0,blending:Si,depthTest:!1,depthWrite:!1}),this.points=new bM(this.geom,this.mat),this.points.frustumCulled=!1,this.points.visible=!1,this.group.add(this.points,this.fragGroup),this.fragGroup.visible=!1,this.seedCanvas=document.createElement("canvas"),this.seedCtx=this.seedCanvas.getContext("2d",{willReadFrequently:!0}),this.buildFragments()}setTier(t){this.tier=t}get isRunning(){return this.running}buildFragments(){for(let t=0;t<lm;t++){const e=document.createElement("canvas");e.width=320,e.height=72;const i=e.getContext("2d"),s=new qm(e);s.minFilter=In;const r=new js({map:s,transparent:!0,blending:Si,depthTest:!1,depthWrite:!1}),a=new Mn(new sa(1,1),r);a.visible=!1,this.fragGroup.add(a),this.frags.push({mesh:a,canvas:e,ctx:i,tex:s,w:160,h:36,vx:0,vy:0,vr:0,used:!1})}}explode(t,e,i,s){this.running=!0,this.t=0,this.points.visible=!0,this.fragGroup.visible=this.enabled&&this.tier!=="low";const r=this.enabled&&this.tier!=="low";this.points.visible=r;const a=Ra.sampleStepPx,o=Math.max(1,Math.floor(i/a)),l=Math.max(1,Math.floor(s/a));this.seedCanvas.width=o,this.seedCanvas.height=l,this.seedCtx.clearRect(0,0,o,l);let c=null;if(t){this.seedCtx.drawImage(t,0,0,o,l);try{c=this.seedCtx.getImageData(0,0,o,l).data}catch{c=null}}const h=[];if(c)for(let m=0;m<o*l;m++)c[m*4+3]>40&&h.push(m);const u=i/2,d=s*.52;for(let m=0;m<this.count;m++){let g=u+(Math.random()-.5)*i*.7,_=d+(Math.random()-.5)*s*.5,p=.55,f=.93,E=1;if(h.length){const T=h[Math.random()*h.length|0];g=T%o*a+Math.random()*a,_=(T/o|0)*a+Math.random()*a;const I=T*4;p=c[I]/255*.9+.1,f=c[I+1]/255*.6+.35,E=1}this.pos[m*3]=g,this.pos[m*3+1]=_,this.pos[m*3+2]=0;const y=g-u,A=_-d,L=Math.hypot(y,A)||1,C=60+Math.random()*260;this.vel[m*3]=y/L*C+(Math.random()-.5)*40,this.vel[m*3+1]=A/L*C-20-Math.random()*70,this.vel[m*3+2]=0,this.col[m*3]=p,this.col[m*3+1]=f,this.col[m*3+2]=E,this.size[m]=1.2+Math.random()*this.baseSize,this.delay[m]=Math.random()*.22,this.alpha[m]=1}if(this.geom.getAttribute("position").needsUpdate=!0,this.geom.getAttribute("aColor").needsUpdate=!0,this.geom.getAttribute("aSize").needsUpdate=!0,this.fragGroup.visible){const m=Math.min(Ra.fragmentCount[this.tier],lm);for(const g of this.frags)g.used=!1,g.mesh.visible=!1;for(let g=0;g<m;g++){const _=this.frags[g],p=e[Math.random()*e.length|0]??"义体适配";this.paintFragment(_,p);const f=u+(Math.random()-.5)*i*.62,E=s*.42+(Math.random()-.5)*s*.28;_.mesh.position.set(f,E,0),_.mesh.scale.set(_.w,_.h,1),_.mesh.rotation.z=(Math.random()-.5)*.5;const y=Math.atan2(E-d,f-u)+(Math.random()-.5)*.8,A=70+Math.random()*190;_.vx=Math.cos(y)*A,_.vy=Math.sin(y)*A-40,_.vr=(Math.random()-.5)*1.6,_.used=!0,_.mesh.visible=!0}}}paintFragment(t,e){const i=t.ctx;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.canvas.width,t.canvas.height),i.font="600 30px ui-monospace, SFMono-Regular, Menlo, monospace";let s=e;for(;i.measureText(s).width>t.canvas.width-16&&s.length>2;)s=s.slice(0,-1);const r=i.measureText(s).width;i.globalAlpha=1,i.fillStyle="rgba(190,250,255,0.92)",i.shadowColor="rgba(95,240,255,0.9)",i.shadowBlur=12,i.textBaseline="middle",i.fillText(s,8,t.canvas.height/2),i.shadowBlur=0,i.fillStyle="rgba(95,240,255,0.08)",i.fillRect(0,8,Math.min(t.canvas.width,r+24),t.canvas.height-16),t.w=Math.min(180,Math.max(60,(r+24)/2)),t.h=t.w*t.canvas.height/t.canvas.width,t.tex.needsUpdate=!0}update(t){if(!this.running)return;this.t+=t;const e=de.particleLifeMs,i=Math.min(1,this.t/e);if(this.points.visible){const s=Math.min(48,t)/1e3,r=Math.sin(this.t*.0016)*26;for(let a=0;a<this.count;a++){const o=this.t/e-this.delay[a];if(o<=0){this.alpha[a]=0;continue}const l=a*3;this.vel[l]+=Math.sin(this.t*.002+a*.37)*r*s,this.vel[l+1]+=12*s,this.vel[l+2]=0,this.vel[l]*=.988,this.vel[l+1]*=.988,this.pos[l]+=this.vel[l]*s,this.pos[l+1]+=this.vel[l+1]*s;const c=1-Math.min(1,o/.86);this.alpha[a]=c*c}this.geom.getAttribute("position").needsUpdate=!0,this.geom.getAttribute("aAlpha").needsUpdate=!0}if(this.fragGroup.visible){const s=Math.min(48,t)/1e3;for(const r of this.frags){if(!r.used)continue;r.mesh.position.x+=r.vx*s,r.mesh.position.y+=r.vy*s,r.vy+=30*s,r.vx*=.985,r.vy*=.99,r.mesh.rotation.z+=r.vr*s;const a=r.mesh.material;a.opacity=Math.max(0,1-i*1.15),i>=.999&&(r.mesh.visible=!1)}}i>=1&&this.stop()}stop(){this.running=!1,this.points.visible=!1,this.fragGroup.visible=!1;for(const t of this.frags)t.used=!1,t.mesh.visible=!1}reset(){this.stop(),this.t=0}}const pE={log:"log",data:"metric",quip:"sass"},mE=[{tone:"formal",layer:"log",text:"[SCAN] 手部拓扑重建中…"},{tone:"formal",layer:"log",text:"[SCAN] 关节节点校验 {nodeLit}/21"},{tone:"formal",layer:"log",text:"[DATA] 伸展度差值 {spreadDiff}"},{tone:"formal",layer:"log",text:"[DATA] 稳定时长 {holdSec}s"},{tone:"formal",layer:"log",text:"[DATA] 抖动方差 {jitter}"},{tone:"formal",layer:"log",text:"[MESH] 骨架网格对齐完成"},{tone:"formal",layer:"log",text:"[AUTH] 授权信号已接收"},{tone:"formal",layer:"data",text:"左右手差值 {spreadDiff}"},{tone:"formal",layer:"data",text:"保持 {holdSec} 秒"},{tone:"formal",layer:"data",text:"抖动 {jitter}"},{tone:"formal",layer:"data",text:"已点亮 {nodeLit} 个节点"},{tone:"formal",layer:"quip",text:"正在读取掌纹数据"},{tone:"formal",layer:"quip",text:"请勿移动手掌"},{tone:"formal",layer:"quip",text:"扫描进度 {pinchCharge}%"},{tone:"formal",layer:"quip",text:"检测到稳定握持"}],gE=[{tone:"savage",layer:"log",text:"[SCAN] 这手有点飘啊"},{tone:"savage",layer:"log",text:"[SCAN] 节点 {nodeLit}/21，剩下的在摸鱼"},{tone:"savage",layer:"log",text:"[DATA] 左右手差 {spreadDiff}，偏科明显"},{tone:"savage",layer:"log",text:"[DATA] 坚持了 {holdSec} 秒，勉强"},{tone:"savage",layer:"log",text:"[DATA] 抖动 {jitter}，紧张？"},{tone:"savage",layer:"log",text:"[MESH] 骨架勉强对上"},{tone:"savage",layer:"log",text:"[AUTH] 授权确认，勉强通过"},{tone:"savage",layer:"data",text:"差值 {spreadDiff}，左手不服"},{tone:"savage",layer:"data",text:"{holdSec} 秒，手在抖"},{tone:"savage",layer:"data",text:"抖动 {jitter}，比想象中晃"},{tone:"savage",layer:"data",text:"{nodeLit} 个节点亮了"},{tone:"savage",layer:"quip",text:"别晃，我在算"},{tone:"savage",layer:"quip",text:"手再稳一点行不行"},{tone:"savage",layer:"quip",text:"就这？再撑 {holdSec} 秒"},{tone:"savage",layer:"quip",text:"检测到你在装淡定"}],_E=[{tone:"absurd",layer:"log",text:"[SCAN] 正在连接义体中枢"},{tone:"absurd",layer:"log",text:"[SCAN] 节点 {nodeLit}/21 已唤醒，其余休眠"},{tone:"absurd",layer:"log",text:"[DATA] 灵能差值 {spreadDiff}"},{tone:"absurd",layer:"log",text:"[DATA] 能量维持 {holdSec} 秒"},{tone:"absurd",layer:"log",text:"[DATA] 气场波动 {jitter}"},{tone:"absurd",layer:"log",text:"[MESH] 全息义肢已挂载"},{tone:"absurd",layer:"log",text:"[AUTH] 血脉认证通过"},{tone:"absurd",layer:"data",text:"灵能差 {spreadDiff}"},{tone:"absurd",layer:"data",text:"气场维持 {holdSec} 秒"},{tone:"absurd",layer:"data",text:"波动 {jitter}，有东西在动"},{tone:"absurd",layer:"data",text:"{nodeLit} 个封印已开"},{tone:"absurd",layer:"quip",text:"你手上有东西别动，它在看你"},{tone:"absurd",layer:"quip",text:"第 {scanRound} 次扫描，它记住了"},{tone:"absurd",layer:"quip",text:"能量 {pinchCharge}%，快满了"}],uh=n=>({kind:pE[n.layer],text:n.text,weight:n.weight??1,layer:n.layer}),Na={plain:mE.map(uh),sassy:gE.map(uh),absurd:_E.map(uh)};function dh(n){const t={log:[],data:[],quip:[]};for(const e of n)t[e.layer].push(e);return t}const vE={plain:dh(Na.plain),sassy:dh(Na.sassy),absurd:dh(Na.absurd)};function fh(n){if(n.length===0)return null;let t=0;for(const i of n)t+=i.weight;let e=Math.random()*t;for(const i of n)if(e-=i.weight,e<=0)return i;return n[n.length-1]}const xE={plain:["正在读取掌纹数据","请勿移动手掌","检测到稳定握持"],sassy:["别晃，我在算","手再稳一点行不行","检测到你在装淡定"],absurd:["你手上有东西别动，它在看你","第 {scanRound} 次扫描，它记住了","能量 {pinchCharge}%，快满了"]},ME=8;function SE(n,t){const e=vE[n],i=fh(Na[n]);if(!i)return null;for(let s=0;s<ME;s++){const r=s<3?fh(e[i.layer]):fh(Na[n]);if(!r)continue;const a=Lr.resolve(r.text,t);if(a!==null)return{...r,text:a}}return null}const ds=96;class yE{constructor(t){this.canvas=t,this.phase="idle",this.w=375,this.h=812,this.dpr=1,this.items=[],this.tier="plain",this.values={},this.maxItems=on.danmakuMax,this.elapsed=0,this.spawnAcc=0,this.lastIdx=-1,this.dissolveT=0,this.ghost=null,this.ghostCtx=null,this.masks=[],this.ctx=t.getContext("2d",{alpha:!0});for(let e=0;e<pi.itemPoolSize;e++)this.items.push({active:!1,text:"",kind:"log",x:0,y:0,vx:0,size:12,alpha:0,alphaAim:0,highlight:!1,glow:!1,spawnT:0});this.buildMasks(),this.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio)}resize(t,e,i){this.w=t,this.h=e,this.dpr=Math.min(i,on.pixelRatioCap),this.canvas.width=Math.round(t*this.dpr),this.canvas.height=Math.round(e*this.dpr),this.canvas.style.width=`${t}px`,this.canvas.style.height=`${e}px`,this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0)}setTier(t){this.tier=t,this.lastIdx=-1}setMaxItems(t){this.maxItems=Math.max(4,Math.min(on.danmakuMax,Math.round(t)))}get liveCount(){let t=0;for(const e of this.items)e.active&&t++;return t}setValues(t){this.values=t}beginFill(){this.phase="fill",this.elapsed=0,this.spawnAcc=0,this.dissolveT=0;for(const t of this.items)t.active=!1,t.alpha=0;this.ctx.clearRect(0,0,this.w,this.h)}enterReadable(){if(this.phase!=="fill")return;this.phase="readable";for(const r of this.items)r.active&&(r.vx=0,r.highlight=!1,r.glow=!1,r.alphaAim=pi.dimAlpha);const t=xE[this.tier],e=this.items.filter(r=>r.active),i=[];for(const r of t){const a=e.find(o=>o.text.includes(r.slice(0,4))&&!i.includes(o));if(a&&i.push(a),i.length>=pi.readableCount)break}const s=e.slice().sort((r,a)=>a.size-r.size);for(const r of s){if(i.length>=pi.readableCount)break;i.includes(r)||i.push(r)}for(const r of i)r.highlight=!0,r.glow=!0,r.alphaAim=1}ignite(){this.phase="dissolve",this.dissolveT=0,this.ghost||(this.ghost=document.createElement("canvas"),this.ghost.width=this.canvas.width,this.ghost.height=this.canvas.height,this.ghostCtx=this.ghost.getContext("2d")),this.ghostCtx&&this.ghost&&(this.ghostCtx.setTransform(1,0,0,1,0,0),this.ghostCtx.clearRect(0,0,this.ghost.width,this.ghost.height),this.ghostCtx.drawImage(this.canvas,0,0));for(const t of this.items)t.active=!1}stop(){this.phase="idle",this.dissolveT=0;for(const t of this.items)t.active=!1,t.alpha=0;this.ctx.clearRect(0,0,this.w,this.h)}activeTexts(){const t=[];for(const e of this.items)e.active&&t.push(e.text);return t}get ghostCanvas(){return this.ghost}update(t){const e=this.ctx;if(this.elapsed+=t,this.phase==="idle"||this.phase==="done"){this.phase==="idle"&&e.clearRect(0,0,this.w,this.h);return}if(this.phase==="fill"||this.phase==="readable"){if(this.phase==="fill")for(this.spawnAcc+=t/1e3*pi.spawnPerSecFill;this.spawnAcc>=1&&(this.spawnAcc-=1,!(this.countActive()>=on.danmakuMax));)this.spawnItem();this.step(t),this.draw();return}this.dissolveT+=t;const i=Math.min(1,this.dissolveT/(Ra.shakeMs+1400));e.clearRect(0,0,this.w,this.h);const s=this.ghost;if(s){const r=Math.sin(i*9.4)*Ra.displacementPx*i,a=-26*.5*i,o=1+.05*i;e.save(),e.globalAlpha=1,e.drawImage(s,-this.w*(o-1)*.5+r,-this.h*(o-1)*.5+a,this.w*o,this.h*o);const l=Math.min(this.masks.length-1,Math.floor(i*this.masks.length));e.globalCompositeOperation="destination-in";const c=this.masks[l];c&&(e.imageSmoothingEnabled=!1,e.drawImage(c,0,0,this.w,this.h),e.imageSmoothingEnabled=!0),e.restore()}i>=1&&(this.phase="done",e.clearRect(0,0,this.w,this.h))}countActive(){let t=0;for(const e of this.items)e.active&&t++;return t}step(t){const e=t/1e3;for(const i of this.items)i.active&&(i.x+=i.vx*e,i.alpha+=(i.alphaAim-i.alpha)*Math.min(1,e*9),i.highlight&&(i.size+=(pi.readablePx-i.size)*Math.min(1,e*8)),i.vx<0&&i.x<-420&&(i.active=!1),i.vx>0&&i.x>this.w+420&&(i.active=!1))}draw(){const t=this.ctx;t.clearRect(0,0,this.w,this.h),t.textBaseline="middle";for(const e of this.items)!e.active||e.alpha<=.01||(t.globalAlpha=e.alpha,t.font=`${e.size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,e.highlight?(t.shadowColor="rgba(120,245,255,0.9)",t.shadowBlur=16,t.fillStyle="#ffffff"):e.kind==="metric"?(t.shadowBlur=0,t.fillStyle="rgba(130,240,255,0.9)"):e.kind==="sass"?(t.shadowBlur=0,t.fillStyle="rgba(226,240,255,0.84)"):(t.shadowBlur=0,t.fillStyle="rgba(150,185,205,0.62)"),t.fillText(e.text,e.x,e.y));t.globalAlpha=1,t.shadowBlur=0}spawnItem(){if(this.liveCount>=this.maxItems)return;const t=SE(this.tier,this.values);if(!t)return;const e=t,i=t.text;this.lastIdx=this.lastIdx+1;let s=null;for(const l of this.items)if(!l.active){s=l;break}if(!s)return;const r=e.kind==="sass"?pi.fontPx.big:e.kind==="metric"?pi.fontPx.mid:pi.fontPx.small,a=Math.random()<.72,o=this.pickLane(r);s.active=!0,s.text=i,s.kind=e.kind,s.size=r,s.highlight=!1,s.glow=!1,s.alpha=0,s.alphaAim=e.kind==="log"?.72:.95,s.vx=(pi.speedPxPerSec[e.kind]??100)*(a?-1:1),s.x=a?this.w+16:-260,s.y=o,s.spawnT=this.elapsed}pickLane(t){const i=this.h-130,s=Math.max(t+12,30),r=Math.max(3,Math.floor((i-96)/s)),a=new Array(r).fill(0);for(const c of this.items){if(!c.active)continue;const h=Math.max(0,Math.min(r-1,Math.floor((c.y-96)/s)));a[h]++}let o=0;for(let c=1;c<r;c++)a[c]<a[o]&&(o=c);const l=(Math.random()-.5)*s*.4;return 96+o*s+s*.5+l}buildMasks(){const t=new Float32Array(ds*ds);for(let i=0;i<t.length;i++){const s=i%ds,r=i/ds|0,a=Math.sin(s*12.9898+r*78.233)*43758.5453;t[i]=a-Math.floor(a)}const e=Ra.noiseMaskLevels;for(let i=0;i<e;i++){const s=i/e,r=document.createElement("canvas");r.width=ds,r.height=ds;const a=r.getContext("2d"),o=a.createImageData(ds,ds);for(let l=0;l<t.length;l++){const c=t[l]>s?255:0;o.data[l*4+3]=c,o.data[l*4]=255,o.data[l*4+1]=255,o.data[l*4+2]=255}a.putImageData(o,0,0),this.masks.push(r)}}}class EE{constructor(t,e,i,s){this.bus=t,this.danmaku=e,this.burst=i,this.fx=s,this.phase="none",this.t=0,this.readableDone=!1,this.ignited=!1,this.afterEnded=!1,this.burstWidth=375,this.burstHeight=812}onState(t,e){switch(t){case"BURST":{this.phase="fill",this.t=0,this.readableDone=!1,this.ignited=!1,this.afterEnded=!1,this.danmaku.beginFill();break}case"VOID":{this.phase="void",this.t=0,this.fx.startHum();break}case"REPORT":case"EXIT":{this.phase="none",this.fx.stopHum();break}case"IDLE":case"SCAN":{this.phase="none",this.danmaku.stop(),this.burst?.reset(),this.fx.stopHum();break}}}update(t){switch(this.burst?.update(t),this.phase){case"fill":{this.t+=t,!this.readableDone&&this.t>=de.danmakuFillMs&&(this.readableDone=!0,this.danmaku.enterReadable()),!this.ignited&&this.t>=de.danmakuFillMs+de.readableWindowMs&&(this.ignited=!0,this.ignite(),this.phase="after",this.t=0);break}case"after":{this.t+=t;const e=this.burst?!this.burst.isRunning:this.t>=de.particleLifeMs;!this.afterEnded&&e&&this.t>80&&(this.afterEnded=!0,this.phase="none",this.bus.emit("burst.end",performance.now()));break}case"void":{this.t+=t,this.t>=de.voidMs&&(this.phase="none",this.fx.stopHum(),this.bus.emit("void.end",performance.now()));break}}}ignite(){const t=this.burstWidth,e=this.burstHeight,i=this.danmaku.activeTexts(),s=this.danmaku.ghostCanvas;this.fx.impact(),this.danmaku.ignite(),this.burst?.explode(s,i,t,e),this.bus.emit("burst.ignite",performance.now())}setSize(t,e){this.burstWidth=t,this.burstHeight=e}}class bE{constructor(t,e){this.app=t,this.flashEl=e,this.reduced=!1,this.flashFrames=0,this.stopMs=0,this.audio=null,this.lastBoomAt=0,this.humGain=null,this.humOsc=null;const i=window.matchMedia("(prefers-reduced-motion: reduce)");i.matches&&(this.reduced=!0),i.addEventListener("change",s=>{s.matches&&(this.reduced=!0)})}setReduced(t){this.reduced=t,this.app.classList.toggle("reduced",t),t&&this.stopHum()}impact(){if(this.reduced){this.stopMs=de.hitStopMs*.5;return}this.flashFrames=de.whiteFlashFrames,this.flashEl.style.opacity="0.92",this.stopMs=de.hitStopMs,this.app.classList.remove("fx-split"),this.app.offsetWidth,this.app.classList.add("fx-split"),this.vibrate([18,40,26]),this.boom()}consumeDt(t){return this.flashFrames>0&&(this.flashFrames--,this.flashFrames===0&&(this.flashEl.style.transition="none",this.flashEl.style.opacity="0",this.flashEl.offsetWidth,this.flashEl.style.transition="")),this.stopMs>0?(this.stopMs-=t,0):t}vibrate(t){if(!this.reduced)try{navigator.vibrate?.(t)}catch{}}boom(){if(this.reduced)return;const t=performance.now();if(t-this.lastBoomAt<1e3)return;this.lastBoomAt=t;const e=this.ensureAudio();if(!e)return;e.state==="suspended"&&e.resume();const i=e.currentTime,s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(re.boomHzFrom,i),s.frequency.exponentialRampToValueAtTime(re.boomHzTo,i+re.boomMs/1e3),r.gain.setValueAtTime(re.gain,i),r.gain.exponentialRampToValueAtTime(1e-4,i+re.boomMs/1e3),s.connect(r).connect(e.destination),s.start(i),s.stop(i+re.boomMs/1e3+.02);const a=Math.floor(e.sampleRate*re.boomMs/1e3),o=e.createBuffer(1,a,e.sampleRate),l=o.getChannelData(0);for(let u=0;u<a;u++){const d=Math.pow(1-u/a,2.6);l[u]=(Math.random()*2-1)*d*.6}const c=e.createBufferSource();c.buffer=o;const h=e.createGain();h.gain.value=re.gain*.8,c.connect(h).connect(e.destination),c.start(i)}startHum(){if(this.reduced)return;const t=this.ensureAudio();if(!t||this.humOsc)return;const e=t.createOscillator(),i=t.createGain();e.type="sine",e.frequency.value=re.humHz,i.gain.value=0,i.gain.linearRampToValueAtTime(re.gain*.25,t.currentTime+.4),e.connect(i).connect(t.destination),e.start(),this.humOsc=e,this.humGain=i}stopHum(){if(!this.humOsc||!this.humGain||!this.audio)return;const t=this.audio.currentTime;this.humGain.gain.cancelScheduledValues(t),this.humGain.gain.linearRampToValueAtTime(0,t+.25),this.humOsc.stop(t+.3),this.humOsc=null,this.humGain=null}ensureAudio(){if(this.audio)return this.audio;const t=window.AudioContext??window.webkitAudioContext;if(!t)return null;try{this.audio=new t}catch{return null}return this.audio}}const si=96,xi=128,ko=2;class AE{constructor(t,e,i,s){this.root=t,this.statusText=i,this.video=null,this.acc=0,this.interval=1e3/on.pipFps,this.collapsed=!1,this.successUntil=0,e.width=si*ko,e.height=xi*ko,e.style.width=`${si}px`,e.style.height=`${xi}px`,this.ctx=e.getContext("2d"),this.ctx.scale(ko,ko),this.setStatus("idle"),s.addEventListener("click",()=>{this.collapsed=!this.collapsed,this.root.classList.toggle("collapsed",this.collapsed)}),this.drawPlaceholder()}attach(t){this.video=t,t||(this.drawPlaceholder(),this.setStatus("idle"))}setStatus(t,e){this.root.dataset.state=t;const i=e??(t==="idle"?"把手举起来":t==="detecting"?"识别中…":t==="success"?"已识别":"识别异常 · 可点按兜底");this.statusText.textContent=i,t==="success"&&(this.successUntil=performance.now()+900)}update(t){if(this.collapsed||(this.acc+=t,this.acc<this.interval))return;this.acc=0;const e=this.video,i=this.ctx;if(!e||e.readyState<2||!e.videoWidth){this.drawPlaceholder();return}const s=e.videoWidth,r=e.videoHeight,a=si/xi,o=s/r;let l=s,c=r,h=0,u=0;o>a?(l=r*a,h=(s-l)/2):(c=s/a,u=(r-c)*.34),i.clearRect(0,0,si,xi),i.drawImage(e,h,u,l,c,0,0,si,xi),i.strokeStyle="rgba(95,240,255,0.35)",i.lineWidth=1,i.strokeRect(10.5,26.5,si-21,xi-46),i.fillStyle="rgba(95,240,255,0.09)",i.fillRect(10.5,26.5,si-21,xi-46)}drawPlaceholder(){const t=this.ctx;t.clearRect(0,0,si,xi),t.fillStyle="rgba(10,18,26,0.9)",t.fillRect(0,0,si,xi),t.strokeStyle="rgba(95,240,255,0.22)",t.setLineDash([3,4]),t.strokeRect(12.5,26.5,si-25,xi-48),t.setLineDash([]),t.strokeStyle="rgba(95,240,255,0.5)",t.lineWidth=1.4,t.beginPath(),t.moveTo(34,104),t.lineTo(32,76),t.lineTo(33,62),t.lineTo(37,62),t.lineTo(38,70),t.lineTo(38,50),t.lineTo(42,50),t.lineTo(43,68),t.lineTo(43,46),t.lineTo(47,46),t.lineTo(48,68),t.lineTo(48,54),t.lineTo(52,54),t.lineTo(53,70),t.lineTo(57,64),t.lineTo(60,66),t.lineTo(58,82),t.lineTo(56,104),t.stroke(),t.fillStyle="rgba(95,240,255,0.42)",t.font="8px ui-monospace, monospace",t.textAlign="center",t.fillText("NO SIGNAL",si/2,118)}get isSuccessFlash(){return performance.now()<this.successUntil}}class TE{constructor(t,e,i){this.root=t,this.els=e,this.handlers=i,this.countRaf=0,this.dissolveTimer=0,this.last=null;const s=(r,a)=>{this.root.querySelector(`#${r}`)?.addEventListener("click",a)};s("reportAgain",()=>{this.hide(),this.handlers.onAgain()}),s("reportReroll",()=>this.handlers.onReroll()),s("reportSave",()=>this.handlers.onSave()),s("reportSandbox",()=>this.handlers.onSandbox())}get visible(){return!this.root.hidden}show(t,e,i,s){this.last={data:t,copy:e,runIndex:i,frames:s},this.root.hidden=!1,this.root.classList.remove("dissolving"),this.paint(t,e,i,s)}reroll(t,e,i,s){if(this.root.hidden){this.show(t,e,i,s);return}window.clearTimeout(this.dissolveTimer),this.root.classList.add("dissolving"),this.dissolveTimer=window.setTimeout(()=>{this.root.classList.remove("dissolving"),this.root.classList.add("reappearing"),this.paint(t,e,i,s),window.setTimeout(()=>this.root.classList.remove("reappearing"),320)},$c.dissolveMs)}paint(t,e,i,s){this.els.tags.innerHTML="";for(const c of e.tags){const h=document.createElement("span");h.className="tag-chip",h.textContent=c,this.els.tags.appendChild(h)}this.els.obs.textContent=e.observation,this.els.inf.textContent=e.inference,this.els.bless.textContent=e.blessing,this.els.foot.textContent=e.foot,this.els.run.textContent=`SEQ ${String(i).padStart(2,"0")} · ${s} 帧`,this.els.data.innerHTML="";for(const c of t.items){const h=document.createElement("li"),u=document.createElement("span");u.className="d-label",u.textContent=c.label;const d=document.createElement("span");d.className="d-value",d.textContent=c.value;const m=document.createElement("span");m.className="d-src",m.textContent=c.source,h.append(u,d,m),this.els.data.appendChild(h)}this.cancelCount();const r=t.rate,a=performance.now(),o=900,l=c=>{const h=Math.min(1,(c-a)/o),u=1-Math.pow(1-h,3);this.els.rate.textContent=String(Math.round(r*u)).padStart(2,"0"),h<1&&(this.countRaf=requestAnimationFrame(l))};this.countRaf=requestAnimationFrame(l)}hide(){this.cancelCount(),window.clearTimeout(this.dissolveTimer),this.root.classList.remove("dissolving","reappearing"),this.root.hidden=!0}cancelCount(){this.countRaf&&cancelAnimationFrame(this.countRaf),this.countRaf=0}async exportPng(t){const e=this.last;if(!e)return null;const i=$c.cardW,s=$c.cardH,r=document.createElement("canvas");r.width=i,r.height=s;const a=r.getContext("2d");if(!a)return null;const o=a.createLinearGradient(0,0,0,s);o.addColorStop(0,"#070c16"),o.addColorStop(.55,"#0a1424"),o.addColorStop(1,"#05070d"),a.fillStyle=o,a.fillRect(0,0,i,s),a.strokeStyle="rgba(120,220,255,0.35)",a.lineWidth=2,a.strokeRect(20,20,i-40,s-40),a.fillStyle="rgba(120,220,255,0.75)",a.font="600 22px ui-monospace, monospace",a.textAlign="left",a.fillText("义体适配报告 / PALM-01",44,72),a.textAlign="right",a.fillStyle="rgba(150,190,220,0.6)",a.font="18px ui-monospace, monospace",a.fillText(`SEQ ${String(e.runIndex).padStart(2,"0")}`,i-44,72),a.textAlign="left",a.fillStyle="#eaf8ff",a.font="700 148px ui-monospace, monospace",a.fillText(String(e.data.rate),44,240);const l=a.measureText(String(e.data.rate)).width;a.font="400 44px ui-monospace, monospace",a.fillStyle="rgba(150,220,255,0.8)",a.fillText("%",44+l+8,240),a.font="20px ui-monospace, monospace",a.fillStyle="rgba(140,180,210,0.85)",a.fillText("适配度 / 由保持时长、伸展度、抖幅三项加权",44,282);let c=44;a.font="600 22px system-ui, sans-serif";for(const g of e.copy.tags){const _=a.measureText(g).width+28;a.strokeStyle="rgba(120,220,255,0.55)",a.lineWidth=1.5,wE(a,c,306,_,40,20),a.stroke(),a.fillStyle="rgba(210,245,255,0.95)",a.fillText(g,c+14,334),c+=_+12}if(t&&t.width>0){const g={x:392,y:96,w:284,h:200};a.save(),a.globalAlpha=.42,a.strokeStyle="#7fe4ff",a.lineWidth=2;try{a.drawImage(t,g.x,g.y,g.w,g.h)}catch{}a.restore()}let h=404;const u=[["观察",e.copy.observation],["推论",e.copy.inference],["祝福",e.copy.blessing]];for(const[g,_]of u){a.fillStyle="rgba(120,220,255,0.85)",a.font="600 15px ui-monospace, monospace",a.fillText(g,44,h),h+=30,a.fillStyle="rgba(228,244,255,0.94)",a.font="21px system-ui, -apple-system, sans-serif";const p=cm(a,_,i-88);for(const f of p)a.fillText(f,44,h),h+=30;h+=14}h+=6,a.strokeStyle="rgba(120,220,255,0.18)",a.lineWidth=1,a.beginPath(),a.moveTo(44,h),a.lineTo(i-44,h),a.stroke(),h+=30,a.font="17px ui-monospace, monospace";for(const g of e.data.items){if(h>s-120)break;a.fillStyle="rgba(150,190,220,0.7)",a.fillText(g.label,44,h),a.fillStyle="rgba(235,250,255,0.95)",a.textAlign="right",a.fillText(g.value,i-44,h),a.textAlign="left",h+=30}a.fillStyle="rgba(120,160,190,0.7)",a.font="15px system-ui, sans-serif";const d=cm(a,e.copy.foot||"读数全部在本机计算，没有一帧画面离开这台设备。",i-88);let m=s-40-(d.length-1)*22;for(const g of d)a.fillText(g,44,m),m+=22;return await new Promise(g=>{if(typeof r.toBlob!="function"){g(null);return}r.toBlob(_=>g(_),"image/png")})}}function wE(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}function cm(n,t,e){const i=[];let s="";for(const r of t){if(r===`
`){i.push(s),s="";continue}const a=s+r;n.measureText(a).width>e&&s?(i.push(s),s=r):s=a}return s&&i.push(s),i}const CE=jt.bones,ph=jt.palmPolygon,sn=2,Ee=21,Aa=15,mh=2,RE=new Wt(9434879),PE=new Wt(14679551),LE=[0,.55,1.15,1.55,1.8,.62,1.2,1.6,1.85,.66,1.25,1.65,1.9,.7,1.28,1.68,1.92,.74,1.3,1.68,1.9],DE=LE.map((n,t)=>({i:t,d:n})).sort((n,t)=>n.d-t.d).map(n=>n.i),t_=new Uint8Array(Ee);DE.forEach((n,t)=>{t_[n]=t});const zs=new pe,hm=new na,zo=new N,gh=new N;function IE(){const n=new Vu(1,6);return n.rotateZ(Math.PI/6),n}function UE(){const n=new Wu(.74,1,26);return n.rotateZ(Math.PI/26),n}class NE{constructor(t){this.group=new $s,this.smooth=new Float32Array(sn*Ee*2),this.target=new Float32Array(sn*Ee*2),this.inited=new Uint8Array(sn),this.alive=[!1,!1],this.handAlpha=[0,0],this.palmPx=[.02,.02],this.width=375,this.height=812,this.state="IDLE",this.progress=0,this.time=0,this.globalAlpha=1,this.group.visible=!0,this.nodeMat=new js({color:PE,transparent:!0,opacity:.95,blending:Si,depthTest:!1,depthWrite:!1}),this.nodeMesh=new Qf(IE(),this.nodeMat,sn*Ee),this.nodeMesh.frustumCulled=!1,this.nodeMesh.instanceMatrix.setUsage(Yi),this.haloMat=new js({color:RE,transparent:!0,opacity:.22,blending:Si,depthTest:!1,depthWrite:!1}),this.haloMesh=new Qf(UE(),this.haloMat,sn*Ee),this.haloMesh.frustumCulled=!1,this.haloMesh.instanceMatrix.setUsage(Yi),this.boneGeom=new hn;const e=sn*Aa*mh,i=new Float32Array(e*3);this.boneFlow=new Float32Array(e),this.boneAlpha=new Float32Array(e);for(let a=0;a<sn;a++)for(let o=0;o<Aa;o++){const l=(a*Aa+o)*mh;this.boneFlow[l]=0,this.boneFlow[l+1]=1}this.boneGeom.setAttribute("position",new Ge(i,3).setUsage(Yi)),this.boneGeom.setAttribute("aFlow",new Ge(this.boneFlow,1)),this.boneGeom.setAttribute("aAlpha",new Ge(this.boneAlpha,1).setUsage(Yi)),this.boneMat=new Li({uniforms:{uTime:{value:0},uColor:{value:new Wt(6285567)},uAlpha:{value:.9}},vertexShader:`
        attribute float aFlow;
        attribute float aAlpha;
        varying float vFlow;
        varying float vAlpha;
        void main() {
          vFlow = aFlow;
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uTime;
        uniform float uAlpha;
        varying float vFlow;
        varying float vAlpha;
        void main() {
          float w = fract(vFlow - uTime * 0.85);
          float pulse = smoothstep(0.0, 0.05, w) * (1.0 - smoothstep(0.08, 0.30, w));
          vec3 col = uColor * (0.55 + 2.4 * pulse);
          float a = uAlpha * vAlpha * (0.40 + 1.1 * pulse);
          if (a < 0.004) discard;
          gl_FragColor = vec4(col, a);
        }
      `,transparent:!0,blending:Si,depthTest:!1,depthWrite:!1}),this.boneMesh=new sp(this.boneGeom,this.boneMat),this.boneMesh.frustumCulled=!1,this.palmGeom=new hn;const s=new Float32Array(sn*6*3),r=[];for(let a=0;a<sn;a++){const o=a*6;r.push(o,o+1,o+2,o,o+2,o+3,o,o+3,o+4,o,o+4,o+5)}this.palmGeom.setAttribute("position",new Ge(s,3).setUsage(Yi)),this.palmGeom.setIndex(r),this.palmMat=new js({color:3057864,transparent:!0,opacity:.13,blending:Si,depthTest:!1,depthWrite:!1,side:bi}),this.palmMesh=new Mn(this.palmGeom,this.palmMat),this.palmMesh.frustumCulled=!1,this.outlineGeom=new hn,this.outlineGeom.setAttribute("position",new Ge(new Float32Array(sn*6*2*3),3).setUsage(Yi)),this.outlineMesh=new sp(this.outlineGeom,new Xm({color:8384767,transparent:!0,opacity:.5,blending:Si,depthTest:!1,depthWrite:!1})),this.outlineMesh.frustumCulled=!1,this.scanTex=FE(),this.scanMesh=new Mn(new sa(1,1),new js({map:this.scanTex,transparent:!0,opacity:.55,blending:Si,depthTest:!1,depthWrite:!1})),this.scanMesh.frustumCulled=!1,this.scanMesh.visible=!1,this.group.add(this.palmMesh,this.outlineMesh,this.boneMesh,this.nodeMesh,this.haloMesh,this.scanMesh),this.group.position.set(0,0,0)}resize(t,e){this.width=t,this.height=e}setState(t){this.state!==t&&(this.state=t)}setProgress(t){this.progress=t}setHands(t){const e=t.slice(0,sn).sort((i,s)=>i.centerX-s.centerX);for(let i=0;i<sn;i++){const s=e[i];if(!s){this.alive[i]=!1;continue}this.alive[i]=!0;for(let r=0;r<Ee;r++){const a=(i*Ee+r)*2;this.target[a]=s.joints[r].x*this.width,this.target[a+1]=s.joints[r].y*this.height,this.inited[i]||(this.smooth[a]=this.target[a],this.smooth[a+1]=this.target[a+1])}this.inited[i]||(this.inited[i]=1),this.palmPx[i]=Math.max(4,s.palmSize*this.height)}}update(t){this.time+=t/1e3;const e=1e3/on.detectFps,i=1-Math.pow(1-TM,Math.min(4,Math.max(1e-4,t)/e));for(let u=0;u<sn;u++)if(this.alive[u])for(let d=u*Ee*2;d<(u+1)*Ee*2;d++)this.smooth[d]+=(this.target[d]-this.smooth[d])*i;let s=1;this.state==="BURST"&&(s=.42),this.state==="VOID"&&(s=.55),this.state==="REPORT"&&(s=.18),this.state==="EXIT"&&(s=0),this.globalAlpha+=(s-this.globalAlpha)*Math.min(1,t/180);const r=t/ri.revealFadeMs;for(let u=0;u<sn;u++){const d=this.alive[u]?1:0;this.handAlpha[u]<d?this.handAlpha[u]=Math.min(d,this.handAlpha[u]+r*2.4):this.handAlpha[u]=Math.max(d,this.handAlpha[u]-r)}const a=.5+.5*Math.sin(this.time*1e3*2*Math.PI/ri.breathePeriodMs),o=this.state==="SCAN"?Math.floor(this.progress*Ee)+1:Ee,l=1+.06*a;let c=0;for(let u=0;u<sn;u++){const d=this.handAlpha[u]*this.globalAlpha;if(d<=.001){for(let L=0;L<Ee;L++)zs.makeScale(0,0,0),this.nodeMesh.setMatrixAt(u*Ee+L,zs),this.haloMesh.setMatrixAt(u*Ee+L,zs);continue}c++;const m=this.palmPx[u],g=Math.min(ri.jointRadiusPx.max,Math.max(ri.jointRadiusPx.min,m*ri.jointRadiusRatio));for(let L=0;L<Ee;L++){const C=(u*Ee+L)*2,T=this.smooth[C],I=this.smooth[C+1],v=t_[L]<o,S=v?g*l:g*.6;gh.set(T,I,0),zo.set(S,S,1),zs.compose(gh,hm,zo),this.nodeMesh.setMatrixAt(u*Ee+L,zs);const H=v?S*ri.pulseRingScale*(.8+.35*a):1e-4;zo.set(H,H,1),zs.compose(gh,hm,zo),this.haloMesh.setMatrixAt(u*Ee+L,zs)}const p=this.boneGeom.getAttribute("position").array;for(let L=0;L<Aa;L++){const[C,T]=CE[L],I=(u*Aa+L)*mh,Z=(u*Ee+C)*2,v=(u*Ee+T)*2;p[I*3]=this.smooth[Z],p[I*3+1]=this.smooth[Z+1],p[I*3+2]=0,p[I*3+3]=this.smooth[v],p[I*3+4]=this.smooth[v+1],p[I*3+5]=0,this.boneAlpha[I]=d,this.boneAlpha[I+1]=d}this.boneGeom.getAttribute("aAlpha").needsUpdate=!0;const f=this.palmGeom.getAttribute("position"),E=f.array;for(let L=0;L<6;L++){const C=ph[L],T=(u*Ee+C)*2;E[(u*6+L)*3]=this.smooth[T],E[(u*6+L)*3+1]=this.smooth[T+1],E[(u*6+L)*3+2]=0}f.needsUpdate=!0;const y=this.outlineGeom.getAttribute("position"),A=y.array;for(let L=0;L<6;L++){const C=ph[L],T=ph[(L+1)%6],I=(u*Ee+C)*2,Z=(u*Ee+T)*2,v=(u*6+L)*6;A[v]=this.smooth[I],A[v+1]=this.smooth[I+1],A[v+2]=0,A[v+3]=this.smooth[Z],A[v+4]=this.smooth[Z+1],A[v+5]=0}y.needsUpdate=!0}this.boneGeom.getAttribute("position").needsUpdate=!0,this.nodeMesh.instanceMatrix.needsUpdate=!0,this.haloMesh.instanceMatrix.needsUpdate=!0;const h=Math.max(this.handAlpha[0],this.handAlpha[1])*this.globalAlpha;if(this.nodeMat.opacity=.92*h,this.haloMat.opacity=.2*h*(.6+.6*a),this.palmMat.opacity=.14*h,this.boneMat.uniforms.uTime.value=this.time,this.boneMat.uniforms.uAlpha.value=.85*h,this.outlineMesh.material.opacity=.5*h,this.state==="SCAN"&&c>0){const d=this.time*1e3%ri.scanLineMs/ri.scanLineMs;let m=1e9,g=-1e9,_=1e9,p=-1e9;for(let E=0;E<Ee;E++){const y=this.smooth[E*2+1],A=this.smooth[E*2];y<m&&(m=y),y>g&&(g=y),A<_&&(_=A),A>p&&(p=A)}const f=26;this.scanMesh.visible=!0,this.scanMesh.position.set((_+p)/2,m-f+(g-m+f*2)*d,0),this.scanMesh.scale.set(p-_+f*2,22,1),this.scanMesh.material.opacity=.7*h*Math.sin(d*Math.PI)}else this.scanMesh.visible=!1;this.state==="BURST"&&(this.group.position.x=0)}dispose(){this.scanTex.dispose(),this.group.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose()})}}function FE(){const n=document.createElement("canvas");n.width=8,n.height=64;const t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,64);e.addColorStop(0,"rgba(120,240,255,0)"),e.addColorStop(.5,"rgba(190,255,255,0.95)"),e.addColorStop(1,"rgba(120,240,255,0)"),t.fillStyle=e,t.fillRect(0,0,8,64);const i=new qm(n);return i.minFilter=In,i}class OE{constructor(t){this.canvas=t,this.w=1,this.h=1,this.hands=[],this.slots=[{x:new Float32Array(jt.jointCount),y:new Float32Array(jt.jointCount),active:!1,alpha:0},{x:new Float32Array(jt.jointCount),y:new Float32Array(jt.jointCount),active:!1,alpha:0}],this.state="IDLE",this.progress=0,this.t=0,this.g=t.getContext("2d")}get is2D(){return!0}resize(t,e,i=window.devicePixelRatio||1){this.w=t,this.h=e,this.canvas.width=Math.max(1,Math.round(t*i)),this.canvas.height=Math.max(1,Math.round(e*i)),this.g.setTransform(i,0,0,i,0,0)}setHands(t){this.hands=t}setState(t){this.state=t}setProgress(t){this.progress=t}update(t){this.t+=t;const e=this.g;e.clearRect(0,0,this.w,this.h);const i=this.state==="BURST"?.42:this.state==="VOID"?.55:this.state==="EXIT"?0:.9;if(this.hands.length===0)for(const s of this.slots)s.alpha=Math.max(0,s.alpha-t/ri.revealFadeMs);for(let s=0;s<this.slots.length;s++){const r=this.slots[s],a=this.hands[s];if(a){for(let o=0;o<jt.jointCount;o++){const l=a.joints[o].x*this.w,c=a.joints[o].y*this.h;r.active?(r.x[o]+=(l-r.x[o])*.35,r.y[o]+=(c-r.y[o])*.35):(r.x[o]=l,r.y[o]=c)}r.active=!0,r.alpha=Math.min(i,r.alpha+t/220)}else r.active=!1,r.alpha=Math.max(0,r.alpha-t/ri.revealFadeMs);r.alpha>.02&&this.drawHand(r)}this.progress>.01&&this.state==="SCAN"&&(e.strokeStyle="rgba(120,235,255,0.85)",e.lineWidth=3,e.beginPath(),e.arc(this.w/2,this.h-84,22,-Math.PI/2,-Math.PI/2+Math.PI*2*this.progress),e.stroke())}drawHand(t){const e=this.g;e.save(),e.globalAlpha=t.alpha,e.beginPath(),jt.palmPolygon.forEach((i,s)=>{const r=t.x[i],a=t.y[i];s===0?e.moveTo(r,a):e.lineTo(r,a)}),e.closePath(),e.fillStyle="rgba(70,180,255,0.10)",e.fill(),e.strokeStyle="rgba(120,225,255,0.45)",e.lineWidth=1.2,e.stroke(),e.strokeStyle="rgba(140,235,255,0.9)",e.lineWidth=2.2,e.beginPath();for(const[i,s]of jt.bones)e.moveTo(t.x[i],t.y[i]),e.lineTo(t.x[s],t.y[s]);e.stroke();for(let i=0;i<jt.jointCount;i++){const s=jt.tips.includes(i);e.fillStyle=s?"rgba(235,255,255,0.95)":"rgba(120,225,255,0.85)",e.beginPath(),e.arc(t.x[i],t.y[i],s?3.6:2.4,0,Math.PI*2),e.fill()}e.restore()}get silhouette(){return this.canvas}dispose(){this.g.clearRect(0,0,this.w,this.h)}}class BE{constructor(t,e,i){this.root=t,this.hot=e,this.deps=i,this.rows={},this.lastPaint=0,this.simTimer=0,this.root.innerHTML=`
      <h4>STATE</h4>
      <div class="row"><span>state / palm</span><span id="d-state">-</span></div>
      <div class="row"><span>pinch phase / dist</span><span id="d-pinch">-</span></div>
      <div class="row"><span>fist phase / charge</span><span id="d-fist">-</span></div>
      <div class="row"><span>wave rev / swing</span><span id="d-wave">-</span></div>
      <div class="row"><span>arbitration</span><span id="d-arb">-</span></div>
      <div class="row"><span>confidence / ext</span><span id="d-conf">-</span></div>
      <div class="row"><span>charge</span><span id="d-charge">-</span></div>
      <div class="row"><span>perf / fps</span><span id="d-perf">-</span></div>
      <div class="row"><span>detect ms / hands</span><span id="d-detect">-</span></div>
      <div class="row"><span>hold / jitter</span><span id="d-hold">-</span></div>
      <div class="row"><span>source / render</span><span id="d-src">-</span></div>
      <h4>DISPATCH</h4>
      <div class="btns" id="d-dispatch"></div>
      <h4>SANDBOX</h4>
      <div class="btns" id="d-play"></div>
      <h4>REPORT</h4>
      <div class="btns" id="d-report"></div>
      <h4>INPUT</h4>
      <div class="btns" id="d-input"></div>
      <h4>PERF TIER</h4>
      <div class="btns" id="d-perfbtn"></div>
      <h4>COPY TIER（语气）</h4>
      <div class="btns" id="d-copy"></div>
      <h4>TRACK / MUTE / SIM</h4>
      <div class="btns" id="d-sim"></div>
    `;const s=_=>this.root.querySelector(`#${_}`);for(const _ of["state","pinch","fist","wave","arb","conf","charge","perf","detect","hold","src"])this.rows[_]=s(`d-${_}`);const r=(_,p,f)=>{const E=document.createElement("button");return E.textContent=p,E.onclick=f,_.appendChild(E),E},a=s("d-dispatch");r(a,"pinch.tap",()=>this.deps.pinch.debugTap(performance.now())),r(a,"pinch.hold 满",()=>this.deps.pinch.debugHold(performance.now())),r(a,"fist",()=>this.deps.bus.emit("fist.start",performance.now())),r(a,"fist.end",()=>this.deps.bus.emit("fist.end",performance.now())),r(a,"wave → EXIT",()=>this.deps.wave.debugFire(performance.now()));const o=s("d-play");for(const _ of this.deps.getPlays())r(o,_.title,()=>this.deps.enterPlay(_.id));r(o,"退出沙盒",()=>this.deps.exitPlay());const l=s("d-report");r(l,"换一份（溶解）",()=>this.deps.reroll()),r(l,"保存 PNG",()=>this.deps.saveCard());const c=s("d-input");for(const[_,p]of[["摄像头","camera"],["模拟手","simulated"]])r(c,_,()=>this.deps.tracker.switchTo(p));const h=s("d-perfbtn");for(const _ of["high","mid","low"])r(h,_,()=>{this.deps.setPerf(_),this.paintTier()});const u=s("d-copy");for(const _ of Qo){const p=r(u,wM[_],()=>{this.deps.setCopyTier(_),this.paintTier()});p.dataset.tier=_}const d=s("d-sim");r(d,"导出埋点 JSON",()=>{const _=this.deps.exportTrack();navigator.clipboard?.writeText(_).catch(()=>{}),console.log(_),this.deps.fallback.toast("埋点已复制到剪贴板（仅本地）")});const m=r(d,"静音",()=>{const _=!this.deps.getMute();this.deps.setMute(_),m.textContent=_?"取消静音":"静音"});m.textContent=this.deps.getMute()?"取消静音":"静音",r(d,"模拟张手 2s",()=>{this.deps.tracker.simHand.manualCurl=.1,window.clearTimeout(this.simTimer),this.simTimer=window.setTimeout(()=>{this.deps.tracker.simHand.manualCurl=null},2e3)}),r(d,"切触摸兜底",()=>{this.deps.fallback.fallbackMode=!0,this.deps.fallback.toast("已切到触摸兜底：按住屏幕即可")}),r(d,"关闭面板",()=>this.toggle(!1)),this.paintTier();let g=0;this.hot.addEventListener("pointerdown",()=>{g=window.setTimeout(()=>this.toggle(),600)}),this.hot.addEventListener("pointerup",()=>window.clearTimeout(g)),this.hot.addEventListener("pointercancel",()=>window.clearTimeout(g)),new URLSearchParams(location.search).get("debug")==="1"&&this.toggle(!0)}get visible(){return!this.root.hidden}toggle(t){const e=t??this.root.hidden;this.root.hidden=!e}update(t){if(this.root.hidden||t-this.lastPaint<125)return;this.lastPaint=t;const{sm:e,palm:i,pinch:s,fist:r,wave:a,arbiter:o,tracker:l,metrics:c,getFps:h,getPerf:u,getHandCount:d,getWebgl:m}=this.deps;this.rows.state.textContent=`${e.state} / ${i.phase}`,this.rows.pinch.textContent=`${s.phase} / ${s.distance.toFixed(2)}`,this.rows.fist.textContent=`${r.phase} / ${(r.progress*100).toFixed(0)}%`,this.rows.wave.textContent=`${a.reversals} / ${a.lastSwing.toFixed(2)}`;const g=o.last;this.rows.arb.textContent=g.winner?`${g.winner}${g.losers.length?` (压掉 ${g.losers.length})`:""}`:"—",this.rows.conf.textContent=`${i.confidence?i.confidence.toFixed(2):"—"} / ${i.extension.toFixed(2)}`,this.rows.charge.textContent=`${(i.progress*100).toFixed(0)}%`,this.rows.perf.textContent=`${u()} / ${h().toFixed(0)}fps`,this.rows.detect.textContent=`${l.lastDetectMs.toFixed(1)}ms / ${d()}`,this.rows.hold.textContent=`${c.lastHoldSec.toFixed(1)}s / ${c.lastJitter.toFixed(3)}`,this.rows.src.textContent=`${l.status} / ${m()?"webgl":"2d"}`}paintTier(){const t=this.deps.getPerf();this.root.querySelectorAll("#d-perfbtn button").forEach(i=>{i.classList.toggle("on",i.textContent===t)});const e=this.deps.getCopyTier();this.root.querySelectorAll("#d-copy button").forEach(i=>{i.classList.toggle("on",i.dataset.tier===e)})}}class kE{constructor(t,e,i,s){this.bus=t,this.sm=e,this.recognizer=i,this.els=s,this.fallbackMode=!1,this.idleSince=performance.now(),this.holdActive=!1,this.holdStart=0,this.autoHold=!1,this.hintOn=!1,this.btnOn=!1,this.toastHideAt=0;const{app:r,guideBtn:a}=s;r.addEventListener("pointerdown",l=>{const c=l.target;if(c.closest("button")||c.closest(".debug")||this.sm.state!=="IDLE"&&this.sm.state!=="REPORT"||!this.fallbackMode&&!this.btnOn)return;const h=performance.now();if(!this.recognizer.fallbackStart(h)){this.sm.state==="REPORT"&&this.toast("冷却中，稍等一下");return}this.holdActive=!0,this.autoHold=!1,this.holdStart=h,this.hideGuide()},{passive:!0});const o=()=>{this.holdActive&&(this.holdActive=!1,this.autoHold||this.recognizer.fallbackBreak(performance.now()),this.autoHold=!1)};r.addEventListener("pointerup",o,{passive:!0}),r.addEventListener("pointercancel",o,{passive:!0}),window.addEventListener("blur",o),a.addEventListener("click",()=>{const l=performance.now();if(!this.recognizer.fallbackStart(l)){this.toast("冷却中，稍等一下");return}this.holdActive=!0,this.autoHold=!0,this.holdStart=l,this.hideGuide()}),this.bus.on("hand.found",()=>{(this.hintOn||this.btnOn)&&this.hideGuide()}),this.bus.on("palm.start",()=>this.hideGuide())}onState(t){t==="IDLE"?(this.idleSince=performance.now(),this.hintOn=!1,this.btnOn=!1,this.els.guide.classList.remove("hint","hidden"),this.els.guideBtn.hidden=!this.fallbackMode):this.hideGuide(),(t==="BURST"||t==="VOID"||t==="REPORT"||t==="EXIT")&&(this.holdActive=!1,this.autoHold=!1)}update(t){if(this.holdActive){const e=t-this.holdStart,i=Math.min(1,e/PM.holdChargeMs);this.recognizer.fallbackProgress(t,i),i>=1&&(this.holdActive=!1)}if(this.sm.state==="IDLE"){const e=t-this.idleSince;!this.hintOn&&e>=de.guideHintAtMs&&(this.hintOn=!0,this.els.guide.classList.add("hint")),!this.btnOn&&e>=de.guideBtnAtMs&&(this.btnOn=!0,this.els.guideBtn.hidden=!1)}this.toastHideAt&&t>=this.toastHideAt&&(this.toastHideAt=0,this.els.toast.classList.remove("show"))}hideGuide(){this.els.guide.classList.add("hidden"),this.els.guideBtn.hidden=!0}showGuide(){this.els.guide.classList.remove("hidden","hint"),this.els.guideBtn.hidden=!this.fallbackMode}toast(t){const e=this.els.toast;e.textContent=t,e.classList.add("show"),this.toastHideAt=performance.now()+2e3}}const Vt=n=>document.getElementById(n),Xd=new URLSearchParams(location.search),rr=Vt("app"),Qr=Vt("stage3d"),um=Vt("skeleton2d"),Ru=Vt("playLayer"),zE=Vt("danmaku"),GE=Vt("flash"),HE=Vt("guide"),VE=Vt("guideBtn"),WE=Vt("toast"),XE=Vt("report"),ll=Vt("exit"),qE=Vt("pip"),YE=Vt("pipText"),jE=Vt("pipCollapse"),$E=Vt("sandboxBar"),KE=Vt("sandboxTitle");function ZE(){if(Xd.get("webgl")==="0")return!1;try{const n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl"))}catch{return!1}}const sc=ZE();let Wn=Math.max(320,rr.clientWidth||window.innerWidth),Xn=rr.clientHeight||window.innerHeight,Ms=null,Fa=null,Yn=null,ns,qd=null;if(sc){Ms=new vM({canvas:Qr,alpha:!0,antialias:!1,powerPreference:"high-performance"}),Ms.setClearColor(0,0),Ms.setPixelRatio(Math.min(window.devicePixelRatio||1,on.pixelRatioCap)),Fa=new xM,Yn=new km(0,Wn,0,Xn,-1e3,1e3),Yn.position.z=100;const n=new NE(Yn),t=new fE(Yn,"high");Fa.add(n.group),Fa.add(t.group),ns=n,qd=t}else Qr.hidden=!0,um.hidden=!1,ns=new OE(um);const ce=new NM,Ps=new UM,Ci=new qM,Un=new kM(ce,Ci,Ps),Ri=new HM(ce,Ps),eo=new OM(ce,Ps),rc=new WM(ce,Ps);Un.setExclusion(()=>Ri.active);const be=new $M(ce),Ga=new YM;Ga.setViewport(Wn,Xn);const $n=new LM,ar=new yE(zE),ac=new bE(rr,GE),oc=new EE(ce,ar,qd,ac);oc.setSize(Wn,Xn);let e_,Pu=0;function n_(){return{spreadDiff:e_,holdSec:Ci.lastHoldSec,jitter:Ci.lastJitter,nodeLit:Pu,pinchCharge:Math.round(Ri.progress*100),scanRound:be.runCount+1,adaptRate:Ci.estimateRate()}}let Yd={},Ha=0,no=null;const Pi=new TE(XE,{rate:Vt("reportRate"),tags:Vt("reportTags"),obs:Vt("reportObs"),inf:Vt("reportInf"),bless:Vt("reportBless"),data:Vt("reportData"),foot:Vt("reportFoot"),run:Vt("reportRun")},{onAgain:()=>{Pi.hide(),be.resetToIdle(performance.now()),Jt.showGuide()},onReroll:()=>lc(),onSave:()=>void cc(),onSandbox:()=>io()}),un=new dE({bus:ce,audio:$n,canvas:Ru,primaryHand:()=>fs,values:n_,activePlayId:()=>be.activePlay,toast:n=>Jt.toast(n),exitSandbox:()=>fa()});un.registry.register(new rE);un.registry.register(new aE);un.registry.register(new oE);const Ai=new AE(qE,Vt("pipCanvas"),YE,jE),an=new Jy({onHands(n,t){JE(n,t)},onStatus(n){n==="running"?(Ai.setStatus("idle","把手举起来"),Jt.fallbackMode=!1):n==="simulated"?Ai.setStatus("detecting","模拟输入"):n==="denied"||n==="error"?(Ai.setStatus("error"),Jt.fallbackMode=!0,Jt.toast("摄像头不可用，已切到触摸兜底：按住屏幕")):n==="idle"&&Ai.setStatus("idle","摄像头已关闭")},onVideoReady(n){if(Ai.attach(n),n){const t=()=>Ga.setVideoAspect(n.videoWidth/n.videoHeight||1.3333333333333333);n.videoWidth?t():n.addEventListener("loadedmetadata",t,{once:!0})}else Ga.setVideoAspect(4/3)}}),Jt=new kE(ce,be,Un,{app:rr,guide:HE,guideBtn:VE,toast:WE});let fs=null,i_=[],s_=0,_h=0;function JE(n,t){const e=[];for(let s=0;s<n.length;s++)e.push(Ga.normalize(n[s]));s_=e.length,i_=e,fs=null;for(const s of e)(!fs||s.extension>fs.extension)&&(fs=s);e.length===0?(ce.emit("hand.lost",t),Ai.setStatus("idle"),Pu=0):(ce.emit("hand.found",t),e_=e.length>=2?Math.abs(e[0].extension-e[1].extension):void 0,Pu=Math.round((fs?.extension??0)*21),(be.state==="IDLE"||be.state==="SCAN"||be.state==="REPORT")&&Ai.setStatus((fs?.extension??0)>=de.enterThreshold?"success":"detecting")),ns.setHands(e),Ci.ingest(e,t);const i=_h?Math.min(200,t-_h):1e3/on.detectFps;_h=t,rc.update(e,t),Un.update(e,t),Ri.update(e,t,Un.phase==="ACTIVE"),eo.update(e,t,i),Ps.flush(t)}let ci=null,tr=0;ce.on("state.changed",n=>{if(!n.to)return;const t=n.to,e=n.from;ns.setState(t),oc.onState(t,n.ts),Jt.onState(t),un.onState(t,n.ts),nn.push({type:"state.change",from:e,to:t,ts:n.ts}),$E.hidden=t!=="SANDBOX",rr.classList.toggle("in-sandbox",t==="SANDBOX"),t==="BURST"?(Un.setLocked(!0),$n.scan()):(t==="VOID"||t==="REPORT")&&Un.setLocked(!1),t==="REPORT"&&(Un.beginCooldown(n.ts),Ri.reset(),eo.reset(),QE(),$n.report()),(t==="IDLE"||t==="SCAN")&&(Pi.hide(),ll.hidden=!0,e==="REPORT"&&Ci.reset(),t==="SCAN"&&(Lr.resetRound(),Ha=0,no=null)),t==="SANDBOX"?(Pi.hide(),ll.hidden=!0,Jt.hideGuide(),Ru.hidden=!1,KE.textContent=un.activeTitle||"沙盒",$n.scan()):Ru.hidden=!0,t==="EXIT"&&(Pi.hide(),ll.hidden=!1,Un.setLocked(!1),ac.stopHum())});ce.on("palm.progress",n=>{ns.setProgress(n.value)});ce.on("palm.chargeDone",()=>{ci=Ci.commit(),tr=Math.max(1,Ci.samples);const n=ci.internal;Yd={spreadDiff:n.handDiff??void 0,holdSec:n.holdSec,jitter:n.jitter,nodeLit:Math.round(n.peakExt*21),pinchCharge:0,scanRound:be.runCount+1,adaptRate:ci.rate,frames:tr}});ce.on("palm.break",()=>{ns.setProgress(0)});ce.on("palm.start",n=>{nn.push({type:"gesture.detect",gesture:"palm",confidence:Un.confidence,ts:n.ts})});ce.on("pinch.tap",n=>{nn.push({type:"gesture.detect",gesture:"pinch.tap",confidence:Ri.confidence,ts:n.ts})});ce.on("fist.start",n=>{nn.push({type:"gesture.detect",gesture:"fist",confidence:eo.confidence,ts:n.ts})});ce.on("wave",n=>{const t=Math.min(1,rc.lastSwing/.3);nn.push({type:"gesture.detect",gesture:"wave",confidence:t,ts:n.ts})});ce.on("pinch.tap",()=>{be.state==="REPORT"&&lc()});ce.on("pinch.release",n=>{be.state==="REPORT"&&n.value>=1&&cc()});ce.on("pinch.progress",()=>{be.state==="REPORT"&&$n.charge(Ri.progress)});function lc(n){if(!ci)return;Ha++;const t=be.deepScan?a_(or):or,e=Q0(t,Yd,{rate:ci.rate,frames:tr,seq:Ha,round:be.runCount});no=e,Pi.visible?Pi.reroll(ci,e,be.runCount,tr):Pi.show(ci,e,be.runCount,tr),$n.tick()}function r_(){const n=i_[0]??fs;if(!n)return null;const t=document.createElement("canvas");t.width=284,t.height=200;const e=t.getContext("2d");if(!e)return null;const i=12,s=Math.max(.001,n.maxX-n.minX),r=Math.max(.001,n.maxY-n.minY),a=Math.min((t.width-i*2)/s,(t.height-i*2)/r),o=i+(t.width-i*2-s*a)/2,l=i+(t.height-i*2-r*a)/2,c=u=>o+(n.joints[u].x-n.minX)*a,h=u=>l+(n.joints[u].y-n.minY)*a;e.strokeStyle="#8fe9ff",e.lineWidth=2.4,e.lineCap="round",e.beginPath();for(const[u,d]of jt.bones)e.moveTo(c(u),h(u)),e.lineTo(c(d),h(d));e.stroke(),e.fillStyle="#dffaff";for(let u=0;u<jt.jointCount;u++)e.beginPath(),e.arc(c(u),h(u),jt.tips.includes(u)?3.2:2.2,0,Math.PI*2),e.fill();return t}async function cc(n){if(!ci||!no)return;Jt.toast("正在生成卡片…");const t=await Pi.exportPng(r_());if(!t){Jt.toast("导出失败，请重试"),nn.push({type:"error",code:"save.png",message:"toBlob failed",ts:performance.now()});return}const e=URL.createObjectURL(t),i=document.createElement("a");i.href=e,i.download=`palm-report-${String(be.runCount).padStart(2,"0")}-${Ha}.png`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3),Jt.toast("卡片已保存到本地")}function QE(){if(!ci)return;Ha=0;const n=be.deepScan?a_(or):or,t=Q0(n,Yd,{rate:ci.rate,frames:tr,seq:0,round:be.runCount});no=t,Pi.show(ci,t,be.runCount,tr)}function io(n){const t=n??un.pickPlay();if(!t){Jt.toast("暂无可玩玩法");return}if(!un.canEnter(t)){Jt.toast("该玩法需要的手势当前不可用");return}fa(),ce.emit("play.enter",performance.now(),0,t)}function fa(n="user"){be.state==="SANDBOX"&&(nn.push({type:"gesture.detect",gesture:`exit:${n}`,confidence:1,ts:performance.now()}),ce.emit("play.exit",performance.now(),0,n))}Vt("sandboxExit").addEventListener("click",()=>fa("button"));Vt("sandboxSwitch").addEventListener("click",()=>{const n=un.options.map(e=>e.id).filter(e=>e!==un.activeId);if(n.length===0){Jt.toast("只有一个玩法");return}const t=n[Math.floor(Math.random()*n.length)];fa("switch"),setTimeout(()=>io(t),60)});Vt("exitBtn").addEventListener("click",()=>{ll.hidden=!0,be.restart(performance.now()),Ci.reset(),Jt.showGuide()});let or="plain";const a_=n=>{const t=Qo.indexOf(n);return Qo[Math.min(Qo.length-1,t+1)]};let ta="high";function Rl(n){ta=n,qd?.setTier(n),ar.setMaxItems(n==="low"?10:n==="mid"?14:on.danmakuMax);const t=n==="high"?on.pixelRatioCap:Jo.lowRatio,e=Math.min(window.devicePixelRatio||1,t)*on.renderScale[n];Ms?.setPixelRatio(e),l_()}function o_(n){or=n,ar.setTier(n),ce.emit("copy.tier",performance.now(),0,n)}function tb(n){const t=n==="plain"?"正经":n==="sassy"?"毒舌":"离谱";Jt.toast(`文案档：${t}`)}function l_(){Ms&&Yn&&(Ms.setSize(Wn,Xn,!1),Qr.style.width="100%",Qr.style.height="100%",Yn.left=0,Yn.right=Wn,Yn.top=0,Yn.bottom=Xn,Yn.updateProjectionMatrix())}function hc(){Wn=Math.max(320,rr.clientWidth||window.innerWidth),Xn=rr.clientHeight||window.innerHeight;const n=window.devicePixelRatio||1;Ga.setViewport(Wn,Xn),sc?ns.resize(Wn,Xn):ns.resize(Wn,Xn,n),ar.resize(Wn,Xn,n),un.resize(Wn,Xn,n),oc.setSize(Wn,Xn),l_()}window.addEventListener("resize",hc);window.addEventListener("orientationchange",()=>setTimeout(hc,120));hc();const vh=Vt("btnFx"),dm=Vt("btnCam"),cl=Vt("btnMute");vh.addEventListener("click",()=>{const n=vh.getAttribute("aria-pressed")!=="true";vh.setAttribute("aria-pressed",String(n)),ac.setReduced(n),$n.setReduced(n),ar.setMaxItems(n||ta==="low"?10:ta==="mid"?14:on.danmakuMax),Jt.toast(n?"已减弱特效：关闭闪烁与震动":"已恢复完整特效"),ce.emit("render.reduced",performance.now(),n?1:0)});cl.addEventListener("click",()=>{const n=cl.getAttribute("aria-pressed")!=="true";cl.setAttribute("aria-pressed",String(n)),$n.setMuted(n),Jt.toast(n?"已静音":"已开启声音")});let Dr=!1;dm.addEventListener("click",()=>{Dr=!Dr,dm.setAttribute("aria-pressed",String(Dr)),Dr?(an.stop(),Ai.attach(null),Ai.setStatus("idle","摄像头已关闭"),Jt.fallbackMode=!0,Jt.toast("摄像头已关闭，按住屏幕也能走完"),ce.emit("input.fallback",performance.now(),1)):(Jt.fallbackMode=!1,an.start("camera"),Jt.toast("正在重新打开摄像头"))});const Pl=()=>{$n.unlock(),window.removeEventListener("pointerdown",Pl),window.removeEventListener("keydown",Pl)};window.addEventListener("pointerdown",Pl,{passive:!0});window.addEventListener("keydown",Pl);function c_(n,t){nn.push({type:"error",code:n,message:t.slice(0,240),ts:performance.now()});try{Jt.toast("出了点小问题，已自动恢复")}catch{}}window.addEventListener("error",n=>c_("window.error",n.message||"unknown error"));window.addEventListener("unhandledrejection",n=>{const t=n.reason;c_("promise",t instanceof Error?t.message:String(t))});const h_=new BE(Vt("debug"),Vt("debugHot"),{bus:ce,sm:be,palm:Un,pinch:Ri,fist:eo,wave:rc,arbiter:Ps,tracker:an,metrics:Ci,fallback:Jt,getFps:()=>Lu,getPerf:()=>ta,setPerf:n=>{Rl(n),Jt.toast(`性能档：${n}`)},getCopyTier:()=>or,setCopyTier:n=>{o_(n),tb(n)},getHandCount:()=>s_,getCaps:()=>["palm","pinch","fist","wave"],getPlays:()=>un.options,getActivePlay:()=>un.activeId,enterPlay:n=>io(n),exitPlay:()=>fa("debug"),reroll:()=>lc(),saveCard:()=>void cc(),exportTrack:()=>nn.export(performance.now()),getMute:()=>$n.isMuted,setMute:n=>{$n.setMuted(n),cl.setAttribute("aria-pressed",String(n))},getWebgl:()=>sc});let wi=0,Ll=performance.now(),Lu=60,xh=0,hl=0,Go=0,Ho=0,Or=!1;const Vo=["low","mid","high"];function uc(n){if(Or)return;wi=requestAnimationFrame(uc);let t=n-Ll;Ll=n,t>120&&(t=120),t<0&&(t=0);const e=ac.consumeDt(t);if($n.beginFrame(),ar.setValues(n_()),ns.update(e),oc.update(e),ar.update(e),Ai.update(t),un.update(e,n),be.state==="SANDBOX"&&un.draw(),Jt.update(n),h_.update(n),Ps.flush(n),Ms&&Fa&&Yn&&Ms.render(Fa,Yn),xh++,n-hl>=1e3){Lu=xh*1e3/(n-hl),xh=0,hl=n,Lu<Jo.dropFps?(Go++,Ho=0):(Ho++,Go=0);const i=Vo.indexOf(ta);Go>=Jo.degradeAfterWindows&&i>0?(Rl(Vo[i-1]),Go=0):Ho>=Jo.recoverAfterWindows&&i<Vo.length-1&&(Rl(Vo[i+1]),Ho=0)}}let Wo=null;document.addEventListener("visibilitychange",()=>{document.hidden?(Or=!0,wi&&cancelAnimationFrame(wi),wi=0,Wo=an.source,an.source==="camera"&&!Dr&&an.stop()):Or&&(Or=!1,Ll=performance.now(),wi=requestAnimationFrame(uc),Wo==="camera"&&!Dr?an.start("camera"):Wo==="simulated"&&an.start("simulated"),Wo=null,hc())});Qr.addEventListener("webglcontextlost",n=>{n.preventDefault(),Or=!0,wi&&cancelAnimationFrame(wi),wi=0,Jt.toast("渲染上下文丢失，正在恢复…"),nn.push({type:"error",code:"webgl.lost",message:"context lost",ts:performance.now()})});Qr.addEventListener("webglcontextrestored",()=>{Or=!1,Ll=performance.now(),wi=requestAnimationFrame(uc),Jt.toast("渲染已恢复")});Rl("high");o_("plain");nn.push({type:"session.start",ts:performance.now()});wi=requestAnimationFrame(uc);hl=performance.now();window.__PALM__={get state(){return be.state},get phase(){return Un.phase},get extension(){return Un.extension},get progress(){return Un.progress},get pinchPhase(){return Ri.phase},get pinchDistance(){return Ri.distance},get pinchProgress(){return Ri.progress},get fistPhase(){return eo.phase},get waveReversals(){return rc.reversals},get arbitration(){const n=Ps.last;return{winner:n.winner,event:n.event,losers:n.losers.map(t=>t.event),contested:n.contested}},get play(){return un.activeId},get reportText(){return no},get trackSize(){return nn.size},get webgl(){return sc},get source(){return an.status},get tier(){return ta},get copyTier(){return or},enterSandbox:n=>io(n),exitSandbox:()=>fa("hook"),reroll:()=>lc(),save:()=>cc(),exportTrack:()=>nn.export(performance.now()),freezeSim:n=>{an.simHand.manualCurl=n?.95:null},exportCard:async()=>{const n=await Pi.exportPng(r_());return n?n.size:0},debug:()=>h_.toggle(!0)};const u_=Xd.get("source");u_==="simulated"?an.start("simulated"):an.start("camera");u_!=="simulated"&&setTimeout(()=>{an.status==="running"||an.status==="simulated"||(Jt.fallbackMode=!0,Jt.toast("检测器未就绪，已切触摸兜底：按住屏幕"),ce.emit("input.fallback",performance.now(),1))},3e3);navigator.mediaDevices?.getUserMedia||(Jt.fallbackMode=!0,Jt.toast("当前环境无摄像头能力，按住屏幕继续"),an.start("simulated"));const fm=Xd.get("play");fm&&setTimeout(()=>io(fm),400);
