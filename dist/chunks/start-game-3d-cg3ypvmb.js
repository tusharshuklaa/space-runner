import{b as CK,c as k8,f as NX,g as qX,h as EX,i as FX,j as DX,k as OX,l as RX,m as kX,n as S6,o as DK}from"./app-j2k0z1vt.js";import{s as FK}from"./app-hhe4ww6z.js";var IX=120,wK=480;function v6(J,Q){let $=null,K=null,Z=null,W=()=>{if($!==null)clearTimeout($),$=null;if(K!==null)clearTimeout(K),K=null;J.classList.remove("isCleared3d"),Z?.cancel(),Z=null};return{trigger:(Y,U,H)=>{W();let q=Math.round(Y),N=Math.round(U);if(!H)CK(J,"isCleared3d"),$=setTimeout(()=>{J.classList.remove("isCleared3d"),$=null},IX);if(typeof Q.animate==="function"){let G=H?[{transform:`translate(${q}px, ${N}px)`,opacity:1},{transform:`translate(${q}px, ${N}px)`,opacity:1}]:[{transform:`translate(${q}px, ${N}px)`,opacity:1,offset:0},{transform:`translate(${q}px, ${N-16}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${q}px, ${N-24}px)`,opacity:0,offset:1}];Z=Q.animate(G,{duration:wK,easing:H?"steps(1)":"steps(8)",fill:"none"}),K=setTimeout(()=>{Z?.cancel(),Z=null,K=null},wK)}},clear:W}}function f6(J,Q=6){let $=Array.from({length:Math.max(1,Q)},()=>{let U=document.createElement("span");return U.className="scorePop3d scorePopDebris3d",U.setAttribute("aria-hidden","true"),U.textContent="+5",J.appendChild(U),{el:U,delayTimer:null,endTimer:null,animation:null}}),K=0,Z=(U)=>{if(U.delayTimer!==null)clearTimeout(U.delayTimer),U.delayTimer=null;if(U.endTimer!==null)clearTimeout(U.endTimer),U.endTimer=null;U.animation?.cancel(),U.animation=null},W=()=>{for(let U of $)Z(U)};return{trigger:(U,H,q)=>{let N=$[K];K=(K+1)%$.length,Z(N);let G=Math.round(U),D=Math.round(H);N.delayTimer=setTimeout(()=>{if(N.delayTimer=null,typeof N.el.animate!=="function")return;let O=q?[{transform:`translate(${G}px, ${D}px)`,opacity:1},{transform:`translate(${G}px, ${D}px)`,opacity:1}]:[{transform:`translate(${G}px, ${D}px)`,opacity:1,offset:0},{transform:`translate(${G}px, ${D-11}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${G}px, ${D-16}px)`,opacity:0,offset:1}];N.animation=N.el.animate(O,{duration:400,easing:q?"steps(1)":"steps(8)",fill:"none"}),N.endTimer=setTimeout(()=>{N.animation?.cancel(),N.animation=null,N.endTimer=null},400)},70)},clear:W,dispose:()=>{W();for(let U of $)U.el.remove()}}}function b6(J){let{simulation:Q,isSettingsOpen:$,isMusicOn:K,pauseAudio:Z,resumeAudio:W,resetFrameClock:X,onPauseChange:Y}=J;return{isPaused:()=>Q.isPaused(),pause:()=>{if($()||!Q.setPaused(!0))return!1;return Z(),Y?.(!0),!0},resume:()=>{if(!Q.setPaused(!1))return!1;if(X(),Q.getState().phase==="playing"&&K())W();return Y?.(!1),!0},reset:()=>{let N=Q.setPaused(!1);if(X(),N)Y?.(!1)}}}function h6(J,Q){let $=document.createElement("section");$.className="pauseOverlay hidden",$.setAttribute("role","dialog"),$.setAttribute("aria-modal","true"),$.setAttribute("aria-label","Game paused");let K=document.createElement("div");K.className="pauseCard";let Z=document.createElement("h2");Z.className="pauseTitle",Z.textContent="Paused";let W=document.createElement("button");return W.type="button",W.className="btn btnPrimary pauseResumeBtn",W.textContent="Resume",K.append(Z,W),$.appendChild(K),J.appendChild($),W.addEventListener("click",Q),{show:()=>{$.classList.remove("hidden"),W.focus({preventScroll:!0})},hide:()=>{W.blur(),$.classList.add("hidden")},dispose:()=>{W.removeEventListener("click",Q),$.remove()}}}var UZ="188";var HZ=0,GQ=1,GZ=2;var o9=1,NZ=2,j9=3,y9=0,bJ=1,N8=2,r8=0,a9=1,NQ=2,qQ=3,EQ=4,qZ=5;var v9=100,EZ=101,FZ=102,DZ=103,OZ=104,RZ=200,kZ=201,VZ=202,LZ=203,zZ=204,MZ=205,BZ=206,IZ=207,AZ=208,wZ=209,CZ=210,PZ=211,_Z=212,TZ=213,SZ=214,jZ=0,yZ=1,vZ=2,FQ=3,fZ=4,bZ=5,hZ=6,xZ=7,gZ=0,pZ=1,mZ=2,q8=0,DQ=1,OQ=2,RQ=3,kQ=4,VQ=5,LQ=6,zQ=7;var t8=301,g8=302,r9=303,t9=304,w8=1000,o7=1001,lZ=1002,PJ=1003,a7=1004;var MQ=1005;var nJ=1006,dZ=1007;var f9=1008;var $8=1009,uZ=1010,cZ=1011,e9=1012,BQ=1013,p8=1014,E8=1015,F8=1016,IQ=1017,AQ=1018,e8=1020,nZ=35902,sZ=35899,iZ=1021,oZ=1022,C8=1023,J9=1026,P8=1027,aZ=1028,wQ=1029,Q9=1030,CQ=1031;var PQ=1033,r7=33776,t7=33777,e7=33778,J6=33779,_Q=35840,TQ=35841,SQ=35842,jQ=35843,yQ=36196,vQ=37492,fQ=37496,bQ=37488,hQ=37489,Q6=37490,xQ=37491,gQ=37808,pQ=37809,mQ=37810,lQ=37811,dQ=37812,uQ=37813,cQ=37814,nQ=37815,sQ=37816,iQ=37817,oQ=37818,aQ=37819,rQ=37820,tQ=37821,eQ=36492,J$=36494,Q$=36495,$$=36283,K$=36284,$6=36285,Z$=36286;var W$=0,rZ=1,$9="",K6="srgb",X$="srgb-linear",Y$="linear",$J="srgb";var tZ=512,eZ=513,JW=514,U$=515,QW=516,$W=517,H$=518,G$=519;var N$="300 es",q$=2000;function AX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var wX={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")wX.Float16Array=Float16Array;function CX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function _9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function KW(){let J=_9("canvas");return J.style.display="block",J}var PK={},T9=null;function s9(...J){let Q="THREE."+J.shift();if(T9)T9("log",Q,...J);else console.log(Q,...J)}function ZW(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function b0(...J){J=ZW(J);let Q="THREE."+J.shift();if(T9)T9("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function f0(...J){J=ZW(J);let Q="THREE."+J.shift();if(T9)T9("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function H8(...J){let Q=J.join(" ");if(Q in PK)return;PK[Q]=!0,b0(...J)}function WW(J,Q,$){return new Promise(function(K,Z){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:K()}}setTimeout(W,$)})}var XW={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class _8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,W=K.length;Z<W;Z++)K[Z].call(this,J);J.target=null}}}var wJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var x6=Math.PI/180,n7=180/Math.PI;function K9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(wJ[J&255]+wJ[J>>8&255]+wJ[J>>16&255]+wJ[J>>24&255]+"-"+wJ[Q&255]+wJ[Q>>8&255]+"-"+wJ[Q>>16&15|64]+wJ[Q>>24&255]+"-"+wJ[$&63|128]+wJ[$>>8&255]+"-"+wJ[$>>16&255]+wJ[$>>24&255]+wJ[K&255]+wJ[K>>8&255]+wJ[K>>16&255]+wJ[K>>24&255]).toLowerCase()}function o0(J,Q,$){return Math.max(Q,Math.min($,J))}function PX(J,Q){return(J%Q+Q)%Q}function g6(J,Q,$){return(1-$)*J+$*Q}function Z6(J){return Math.pow(2,Math.floor(Math.log2(J)))}function W6(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function YW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=W6(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function UW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=W6(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class l0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(o0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,W=this.y-J.y;return this.x=Z*$-W*K+J.x,this.y=Z*K+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class T8{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,W,X){let Y=$[K+0],U=$[K+1],H=$[K+2],q=$[K+3],N=Z[W+0],G=Z[W+1],D=Z[W+2],O=Z[W+3];if(q!==O||Y!==N||U!==G||H!==D){let M=Y*N+U*G+H*D+q*O;if(M<0)N=-N,G=-G,D=-D,O=-O,M=-M;let F=1-X;if(M<0.9995){let R=Math.acos(M),I=Math.sin(R);F=Math.sin(F*R)/I,X=Math.sin(X*R)/I,Y=Y*F+N*X,U=U*F+G*X,H=H*F+D*X,q=q*F+O*X}else{Y=Y*F+N*X,U=U*F+G*X,H=H*F+D*X,q=q*F+O*X;let R=1/Math.sqrt(Y*Y+U*U+H*H+q*q);Y*=R,U*=R,H*=R,q*=R}}J[Q]=Y,J[Q+1]=U,J[Q+2]=H,J[Q+3]=q}static multiplyQuaternionsFlat(J,Q,$,K,Z,W){let X=$[K],Y=$[K+1],U=$[K+2],H=$[K+3],q=Z[W],N=Z[W+1],G=Z[W+2],D=Z[W+3];return J[Q]=X*D+H*q+Y*G-U*N,J[Q+1]=Y*D+H*N+U*q-X*G,J[Q+2]=U*D+H*G+X*N-Y*q,J[Q+3]=H*D-X*q-Y*N-U*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:W}=J,X=Math.cos,Y=Math.sin,U=X($/2),H=X(K/2),q=X(Z/2),N=Y($/2),G=Y(K/2),D=Y(Z/2);switch(W){case"XYZ":this._x=N*H*q+U*G*D,this._y=U*G*q-N*H*D,this._z=U*H*D+N*G*q,this._w=U*H*q-N*G*D;break;case"YXZ":this._x=N*H*q+U*G*D,this._y=U*G*q-N*H*D,this._z=U*H*D-N*G*q,this._w=U*H*q+N*G*D;break;case"ZXY":this._x=N*H*q-U*G*D,this._y=U*G*q+N*H*D,this._z=U*H*D+N*G*q,this._w=U*H*q-N*G*D;break;case"ZYX":this._x=N*H*q-U*G*D,this._y=U*G*q+N*H*D,this._z=U*H*D-N*G*q,this._w=U*H*q+N*G*D;break;case"YZX":this._x=N*H*q+U*G*D,this._y=U*G*q+N*H*D,this._z=U*H*D-N*G*q,this._w=U*H*q-N*G*D;break;case"XZY":this._x=N*H*q-U*G*D,this._y=U*G*q-N*H*D,this._z=U*H*D+N*G*q,this._w=U*H*q+N*G*D;break;default:b0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],W=Q[1],X=Q[5],Y=Q[9],U=Q[2],H=Q[6],q=Q[10],N=$+X+q;if(N>0){let G=0.5/Math.sqrt(N+1);this._w=0.25/G,this._x=(H-Y)*G,this._y=(Z-U)*G,this._z=(W-K)*G}else if($>X&&$>q){let G=2*Math.sqrt(1+$-X-q);this._w=(H-Y)/G,this._x=0.25*G,this._y=(K+W)/G,this._z=(Z+U)/G}else if(X>q){let G=2*Math.sqrt(1+X-$-q);this._w=(Z-U)/G,this._x=(K+W)/G,this._y=0.25*G,this._z=(Y+H)/G}else{let G=2*Math.sqrt(1+q-$-X);this._w=(W-K)/G,this._x=(Z+U)/G,this._y=(Y+H)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(o0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:W}=J,X=Q._x,Y=Q._y,U=Q._z,H=Q._w;return this._x=$*H+W*X+K*U-Z*Y,this._y=K*H+W*Y+Z*X-$*U,this._z=Z*H+W*U+$*Y-K*X,this._w=W*H-$*X-K*Y-Z*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:W}=J,X=this.dot(J);if(X<0)$=-$,K=-K,Z=-Z,W=-W,X=-X;let Y=1-Q;if(X<0.9995){let U=Math.acos(X),H=Math.sin(U);Y=Math.sin(Y*U)/H,Q=Math.sin(Q*U)/H,this._x=this._x*Y+$*Q,this._y=this._y*Y+K*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+W*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+K*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class m{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(_K.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(_K.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,W=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*W,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*W,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,W=J.y,X=J.z,Y=J.w,U=2*(W*K-X*$),H=2*(X*Q-Z*K),q=2*(Z*$-W*Q);return this.x=Q+Y*U+W*q-X*H,this.y=$+Y*H+X*U-Z*q,this.z=K+Y*q+Z*H-W*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this.z=o0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this.z=o0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,W=Q.x,X=Q.y,Y=Q.z;return this.x=K*Y-Z*X,this.y=Z*W-$*Y,this.z=$*X-K*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return p6.copy(this).projectOnVector(J),this.sub(p6)}reflect(J){return this.sub(p6.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(o0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var p6=new m,_K=new T8;class g0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,W,X,Y,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,W,X,Y,U)}set(J,Q,$,K,Z,W,X,Y,U){let H=this.elements;return H[0]=J,H[1]=K,H[2]=X,H[3]=Q,H[4]=Z,H[5]=Y,H[6]=$,H[7]=W,H[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,W=$[0],X=$[3],Y=$[6],U=$[1],H=$[4],q=$[7],N=$[2],G=$[5],D=$[8],O=K[0],M=K[3],F=K[6],R=K[1],I=K[4],C=K[7],B=K[2],A=K[5],w=K[8];return Z[0]=W*O+X*R+Y*B,Z[3]=W*M+X*I+Y*A,Z[6]=W*F+X*C+Y*w,Z[1]=U*O+H*R+q*B,Z[4]=U*M+H*I+q*A,Z[7]=U*F+H*C+q*w,Z[2]=N*O+G*R+D*B,Z[5]=N*M+G*I+D*A,Z[8]=N*F+G*C+D*w,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8];return Q*W*H-Q*X*U-$*Z*H+$*X*Y+K*Z*U-K*W*Y}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8],q=H*W-X*U,N=X*Y-H*Z,G=U*Z-W*Y,D=Q*q+$*N+K*G;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/D;return J[0]=q*O,J[1]=(K*U-H*$)*O,J[2]=(X*$-K*W)*O,J[3]=N*O,J[4]=(H*Q-K*Y)*O,J[5]=(K*Z-X*Q)*O,J[6]=G*O,J[7]=($*Y-U*Q)*O,J[8]=(W*Q-$*Z)*O,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,W,X){let Y=Math.cos(Z),U=Math.sin(Z);return this.set($*Y,$*U,-$*(Y*W+U*X)+W+J,-K*U,K*Y,-K*(-U*W+Y*X)+X+Q,0,0,1),this}scale(J,Q){return H8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(m6.makeScale(J,Q)),this}rotate(J){return H8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(m6.makeRotation(-J)),this}translate(J,Q){return H8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(m6.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var m6=new g0,TK=new g0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),SK=new g0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function _X(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,W,X){if(this.enabled===!1||W===X||!W||!X)return Z;if(this.spaces[W].transfer==="srgb")Z.r=A8(Z.r),Z.g=A8(Z.g),Z.b=A8(Z.b);if(this.spaces[W].primaries!==this.spaces[X].primaries)Z.applyMatrix3(this.spaces[W].toXYZ),Z.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")Z.r=P9(Z.r),Z.g=P9(Z.g),Z.b=P9(Z.b);return Z},workingToColorSpace:function(Z,W){return this.convert(Z,this.workingColorSpace,W)},colorSpaceToWorking:function(Z,W){return this.convert(Z,W,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,W=this.workingColorSpace){return Z.fromArray(this.spaces[W].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,W,X){return Z.copy(this.spaces[X].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:TK,fromXYZ:SK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:TK,fromXYZ:SK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var i0=_X();function A8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function P9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var G9;class E${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(G9===void 0)G9=_9("canvas");G9.width=J.width,G9.height=J.height;let K=G9.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=G9}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=_9("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let W=0;W<Z.length;W++)Z[W]=A8(Z[W]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(A8(Q[$]/255)*255);else Q[$]=A8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return b0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var TX=0;class J7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:TX++}),this.uuid=K9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let W=0,X=K.length;W<X;W++)if(K[W].isDataTexture)Z.push(l6(K[W].image));else Z.push(l6(K[W]))}else Z=l6(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function l6(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return E$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return b0("Texture: Unable to serialize Texture."),{}}var SX=0,d6=new m;class MJ extends _8{constructor(J=MJ.DEFAULT_IMAGE,Q=MJ.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,W=1008,X=1023,Y=1009,U=MJ.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:SX++}),this.uuid=K9(),this.name="",this.source=new J7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=W,this.anisotropy=U,this.format=X,this.internalFormat=null,this.type=Y,this.offset=new l0(0,0),this.repeat=new l0(1,1),this.center=new l0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new g0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(d6).x}get height(){return this.source.getSize(d6).y}get depth(){return this.source.getSize(d6).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){b0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){b0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}MJ.DEFAULT_IMAGE=null;MJ.DEFAULT_MAPPING=300;MJ.DEFAULT_ANISOTROPY=1;class YJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*K+W[12]*Z,this.y=W[1]*Q+W[5]*$+W[9]*K+W[13]*Z,this.z=W[2]*Q+W[6]*$+W[10]*K+W[14]*Z,this.w=W[3]*Q+W[7]*$+W[11]*K+W[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=o0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,W=0.01,X=0.1,Y=J.elements,U=Y[0],H=Y[4],q=Y[8],N=Y[1],G=Y[5],D=Y[9],O=Y[2],M=Y[6],F=Y[10];if(Math.abs(H-N)<0.01&&Math.abs(q-O)<0.01&&Math.abs(D-M)<0.01){if(Math.abs(H+N)<0.1&&Math.abs(q+O)<0.1&&Math.abs(D+M)<0.1&&Math.abs(U+G+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let I=(U+1)/2,C=(G+1)/2,B=(F+1)/2,A=(H+N)/4,w=(q+O)/4,E=(D+M)/4;if(I>C&&I>B)if(I<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(I),K=A/$,Z=w/$;else if(C>B)if(C<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(C),$=A/K,Z=E/K;else if(B<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(B),$=w/Z,K=E/Z;return this.set($,K,Z,Q),this}let R=Math.sqrt((M-D)*(M-D)+(q-O)*(q-O)+(N-H)*(N-H));if(Math.abs(R)<0.001)R=1;return this.x=(M-D)/R,this.y=(q-O)/R,this.z=(N-H)/R,this.w=Math.acos((U+G+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this.z=o0(this.z,J.z,Q.z),this.w=o0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this.z=o0(this.z,J,Q),this.w=o0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F$ extends _8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new YJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new YJ(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new MJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,W=this.textures.length;Z<W;Z++){let X=this.textures[Z],Y=X.images?X.images[0]:X.image;if(Y.width=J,Y.height=Q,Y.depth=$,X.isData3DTexture!==!0)X.isArrayTexture=Y.depth>1}let K=this._depthTexture;if(this.textures.length===0&&K!==null&&K.renderTarget===this)K.image.width=J,K.image.height=Q,K.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new J7(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sJ extends F${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class X6 extends MJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class D$ extends MJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class XJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,W,X,Y,U,H,q,N,G,D,O,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,W,X,Y,U,H,q,N,G,D,O,M)}set(J,Q,$,K,Z,W,X,Y,U,H,q,N,G,D,O,M){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=K,F[1]=Z,F[5]=W,F[9]=X,F[13]=Y,F[2]=U,F[6]=H,F[10]=q,F[14]=N,F[3]=G,F[7]=D,F[11]=O,F[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new XJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/N9.setFromMatrixColumn(J,0).length(),Z=1/N9.setFromMatrixColumn(J,1).length(),W=1/N9.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,W=Math.cos($),X=Math.sin($),Y=Math.cos(K),U=Math.sin(K),H=Math.cos(Z),q=Math.sin(Z);if(J.order==="XYZ"){let N=W*H,G=W*q,D=X*H,O=X*q;Q[0]=Y*H,Q[4]=-Y*q,Q[8]=U,Q[1]=G+D*U,Q[5]=N-O*U,Q[9]=-X*Y,Q[2]=O-N*U,Q[6]=D+G*U,Q[10]=W*Y}else if(J.order==="YXZ"){let N=Y*H,G=Y*q,D=U*H,O=U*q;Q[0]=N+O*X,Q[4]=D*X-G,Q[8]=W*U,Q[1]=W*q,Q[5]=W*H,Q[9]=-X,Q[2]=G*X-D,Q[6]=O+N*X,Q[10]=W*Y}else if(J.order==="ZXY"){let N=Y*H,G=Y*q,D=U*H,O=U*q;Q[0]=N-O*X,Q[4]=-W*q,Q[8]=D+G*X,Q[1]=G+D*X,Q[5]=W*H,Q[9]=O-N*X,Q[2]=-W*U,Q[6]=X,Q[10]=W*Y}else if(J.order==="ZYX"){let N=W*H,G=W*q,D=X*H,O=X*q;Q[0]=Y*H,Q[4]=D*U-G,Q[8]=N*U+O,Q[1]=Y*q,Q[5]=O*U+N,Q[9]=G*U-D,Q[2]=-U,Q[6]=X*Y,Q[10]=W*Y}else if(J.order==="YZX"){let N=W*Y,G=W*U,D=X*Y,O=X*U;Q[0]=Y*H,Q[4]=O-N*q,Q[8]=D*q+G,Q[1]=q,Q[5]=W*H,Q[9]=-X*H,Q[2]=-U*H,Q[6]=G*q+D,Q[10]=N-O*q}else if(J.order==="XZY"){let N=W*Y,G=W*U,D=X*Y,O=X*U;Q[0]=Y*H,Q[4]=-q,Q[8]=U*H,Q[1]=N*q+O,Q[5]=W*H,Q[9]=G*q-D,Q[2]=D*q-G,Q[6]=X*H,Q[10]=O*q+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(jX,J,yX)}lookAt(J,Q,$){let K=this.elements;if(pJ.subVectors(J,Q),pJ.lengthSq()===0)pJ.z=1;if(pJ.normalize(),v8.crossVectors($,pJ),v8.lengthSq()===0){if(Math.abs($.z)===1)pJ.x+=0.0001;else pJ.z+=0.0001;pJ.normalize(),v8.crossVectors($,pJ)}return v8.normalize(),E7.crossVectors(pJ,v8),K[0]=v8.x,K[4]=E7.x,K[8]=pJ.x,K[1]=v8.y,K[5]=E7.y,K[9]=pJ.y,K[2]=v8.z,K[6]=E7.z,K[10]=pJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,W=$[0],X=$[4],Y=$[8],U=$[12],H=$[1],q=$[5],N=$[9],G=$[13],D=$[2],O=$[6],M=$[10],F=$[14],R=$[3],I=$[7],C=$[11],B=$[15],A=K[0],w=K[4],E=K[8],L=K[12],_=K[1],v=K[5],j=K[9],d=K[13],b=K[2],x=K[6],o=K[10],Q0=K[14],g=K[3],$0=K[7],n=K[11],e=K[15];return Z[0]=W*A+X*_+Y*b+U*g,Z[4]=W*w+X*v+Y*x+U*$0,Z[8]=W*E+X*j+Y*o+U*n,Z[12]=W*L+X*d+Y*Q0+U*e,Z[1]=H*A+q*_+N*b+G*g,Z[5]=H*w+q*v+N*x+G*$0,Z[9]=H*E+q*j+N*o+G*n,Z[13]=H*L+q*d+N*Q0+G*e,Z[2]=D*A+O*_+M*b+F*g,Z[6]=D*w+O*v+M*x+F*$0,Z[10]=D*E+O*j+M*o+F*n,Z[14]=D*L+O*d+M*Q0+F*e,Z[3]=R*A+I*_+C*b+B*g,Z[7]=R*w+I*v+C*x+B*$0,Z[11]=R*E+I*j+C*o+B*n,Z[15]=R*L+I*d+C*Q0+B*e,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],W=J[1],X=J[5],Y=J[9],U=J[13],H=J[2],q=J[6],N=J[10],G=J[14],D=J[3],O=J[7],M=J[11],F=J[15],R=Y*G-U*N,I=X*G-U*q,C=X*N-Y*q,B=W*G-U*H,A=W*N-Y*H,w=W*q-X*H;return Q*(O*R-M*I+F*C)-$*(D*R-M*B+F*A)+K*(D*I-O*B+F*w)-Z*(D*C-O*A+M*w)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],W=J[5],X=J[9],Y=J[2],U=J[6],H=J[10];return Q*(W*H-X*U)-$*(Z*H-X*Y)+K*(Z*U-W*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],X=J[5],Y=J[6],U=J[7],H=J[8],q=J[9],N=J[10],G=J[11],D=J[12],O=J[13],M=J[14],F=J[15],R=Q*X-$*W,I=Q*Y-K*W,C=Q*U-Z*W,B=$*Y-K*X,A=$*U-Z*X,w=K*U-Z*Y,E=H*O-q*D,L=H*M-N*D,_=H*F-G*D,v=q*M-N*O,j=q*F-G*O,d=N*F-G*M,b=R*d-I*j+C*v+B*_-A*L+w*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/b;return J[0]=(X*d-Y*j+U*v)*x,J[1]=(K*j-$*d-Z*v)*x,J[2]=(O*w-M*A+F*B)*x,J[3]=(N*A-q*w-G*B)*x,J[4]=(Y*_-W*d-U*L)*x,J[5]=(Q*d-K*_+Z*L)*x,J[6]=(M*C-D*w-F*I)*x,J[7]=(H*w-N*C+G*I)*x,J[8]=(W*j-X*_+U*E)*x,J[9]=($*_-Q*j-Z*E)*x,J[10]=(D*A-O*C+F*R)*x,J[11]=(q*C-H*A-G*R)*x,J[12]=(X*L-W*v-Y*E)*x,J[13]=(Q*v-$*L+K*E)*x,J[14]=(O*I-D*B-M*R)*x,J[15]=(H*B-q*I+N*R)*x,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,W=J.x,X=J.y,Y=J.z,U=Z*W,H=Z*X;return this.set(U*W+$,U*X-K*Y,U*Y+K*X,0,U*X+K*Y,H*X+$,H*Y-K*W,0,U*Y-K*X,H*Y+K*W,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,W){return this.set(1,$,Z,0,J,1,W,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,W=Q._y,X=Q._z,Y=Q._w,U=Z+Z,H=W+W,q=X+X,N=Z*U,G=Z*H,D=Z*q,O=W*H,M=W*q,F=X*q,R=Y*U,I=Y*H,C=Y*q,B=$.x,A=$.y,w=$.z;return K[0]=(1-(O+F))*B,K[1]=(G+C)*B,K[2]=(D-I)*B,K[3]=0,K[4]=(G-C)*A,K[5]=(1-(N+F))*A,K[6]=(M+R)*A,K[7]=0,K[8]=(D+I)*w,K[9]=(M-R)*w,K[10]=(1-(N+O))*w,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let W=N9.set(K[0],K[1],K[2]).length(),X=N9.set(K[4],K[5],K[6]).length(),Y=N9.set(K[8],K[9],K[10]).length();if(Z<0)W=-W;tJ.copy(this);let U=1/W,H=1/X,q=1/Y;return tJ.elements[0]*=U,tJ.elements[1]*=U,tJ.elements[2]*=U,tJ.elements[4]*=H,tJ.elements[5]*=H,tJ.elements[6]*=H,tJ.elements[8]*=q,tJ.elements[9]*=q,tJ.elements[10]*=q,Q.setFromRotationMatrix(tJ),$.x=W,$.y=X,$.z=Y,this}makePerspective(J,Q,$,K,Z,W,X=2000,Y=!1){let U=this.elements,H=2*Z/(Q-J),q=2*Z/($-K),N=(Q+J)/(Q-J),G=($+K)/($-K),D,O;if(Y)D=Z/(W-Z),O=W*Z/(W-Z);else if(X===2000)D=-(W+Z)/(W-Z),O=-2*W*Z/(W-Z);else if(X===2001)D=-W/(W-Z),O=-W*Z/(W-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return U[0]=H,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=q,U[9]=G,U[13]=0,U[2]=0,U[6]=0,U[10]=D,U[14]=O,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,K,Z,W,X=2000,Y=!1){let U=this.elements,H=2/(Q-J),q=2/($-K),N=-(Q+J)/(Q-J),G=-($+K)/($-K),D,O;if(Y)D=1/(W-Z),O=W/(W-Z);else if(X===2000)D=-2/(W-Z),O=-(W+Z)/(W-Z);else if(X===2001)D=-1/(W-Z),O=-Z/(W-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return U[0]=H,U[4]=0,U[8]=0,U[12]=N,U[1]=0,U[5]=q,U[9]=0,U[13]=G,U[2]=0,U[6]=0,U[10]=D,U[14]=O,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var N9=new m,tJ=new XJ,jX=new m(0,0,0),yX=new m(1,1,1),v8=new m,E7=new m,pJ=new m,jK=new XJ,yK=new T8;class x8{constructor(J=0,Q=0,$=0,K=x8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],W=K[4],X=K[8],Y=K[1],U=K[5],H=K[9],q=K[2],N=K[6],G=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(o0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-H,G),this._z=Math.atan2(-W,Z);else this._x=Math.atan2(N,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-o0(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(X,G),this._z=Math.atan2(Y,U);else this._y=Math.atan2(-q,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(o0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-q,G),this._z=Math.atan2(-W,U);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-o0(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(N,G),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-W,U);break;case"YZX":if(this._z=Math.asin(o0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-H,U),this._y=Math.atan2(-q,Z);else this._x=0,this._y=Math.atan2(X,G);break;case"XZY":if(this._z=Math.asin(-o0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(N,U),this._y=Math.atan2(X,Z);else this._x=Math.atan2(-H,G),this._y=0;break;default:b0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return jK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(jK,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return yK.setFromEuler(this),this.setFromQuaternion(yK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}x8.DEFAULT_ORDER="XYZ";class Y6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var vX=0,vK=new m,q9=new T8,V8=new XJ,F7=new m,g9=new m,fX=new m,bX=new T8,fK=new m(1,0,0),bK=new m(0,1,0),hK=new m(0,0,1),xK={type:"added"},hX={type:"removed"},E9={type:"childadded",child:null},u6={type:"childremoved",child:null},c6=!0,n6=!0;class lJ extends _8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:vX++}),this.uuid=K9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=lJ.DEFAULT_UP.clone();let J=new m,Q=new x8,$=new T8,K=new m(1,1,1);function Z(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new XJ},normalMatrix:{value:new g0}}),this.matrix=new XJ,this.matrixWorld=new XJ,this.matrixAutoUpdate=c6,this.matrixWorldAutoUpdate=n6,this.matrixWorldNeedsUpdate=!1,this.layers=new Y6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return q9.setFromAxisAngle(J,Q),this.quaternion.multiply(q9),this}rotateOnWorldAxis(J,Q){return q9.setFromAxisAngle(J,Q),this.quaternion.premultiply(q9),this}rotateX(J){return this.rotateOnAxis(fK,J)}rotateY(J){return this.rotateOnAxis(bK,J)}rotateZ(J){return this.rotateOnAxis(hK,J)}translateOnAxis(J,Q){return vK.copy(J).applyQuaternion(this.quaternion),this.position.add(vK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(fK,J)}translateY(J){return this.translateOnAxis(bK,J)}translateZ(J){return this.translateOnAxis(hK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(V8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)F7.copy(J);else F7.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),g9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)V8.lookAt(g9,F7,this.up);else V8.lookAt(F7,g9,this.up);if(this.quaternion.setFromRotationMatrix(V8),K)V8.extractRotation(K.matrixWorld),q9.setFromRotationMatrix(V8),this.quaternion.premultiply(q9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return f0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(xK),E9.child=J,this.dispatchEvent(E9),E9.child=null;else f0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(hX),u6.child=J,this.dispatchEvent(u6),u6.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),V8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),V8.multiply(J.parent.matrixWorld);return J.applyMatrix4(V8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(xK),E9.child=J,this.dispatchEvent(E9),E9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,W=K.length;Z<W;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g9,J,fX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g9,bX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null){if(K.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let W=0,X=Z.length;W<X;W++)Z[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,K.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)K.count=this.count;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)K.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((X)=>({...X})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(X,Y){if(X[Y.uuid]===void 0)X[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let Y=X.shapes;if(Array.isArray(Y))for(let U=0,H=Y.length;U<H;U++){let q=Y[U];Z(J.shapes,q)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let Y=0,U=this.material.length;Y<U;Y++)X.push(Z(J.materials,this.material[Y]));K.material=X}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let X=0;X<this.children.length;X++)K.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let X=0;X<this.animations.length;X++){let Y=this.animations[X];K.animations.push(Z(J.animations,Y))}}if(Q){let X=W(J.geometries),Y=W(J.materials),U=W(J.textures),H=W(J.images),q=W(J.shapes),N=W(J.skeletons),G=W(J.animations),D=W(J.nodes);if(X.length>0)$.geometries=X;if(Y.length>0)$.materials=Y;if(U.length>0)$.textures=U;if(H.length>0)$.images=H;if(q.length>0)$.shapes=q;if(N.length>0)$.skeletons=N;if(G.length>0)$.animations=G;if(D.length>0)$.nodes=D}return $.object=K,$;function W(X){let Y=[];for(let U in X){let H=X[U];delete H.metadata,Y.push(H)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return H8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),c6}static set DEFAULT_MATRIX_AUTO_UPDATE(J){H8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),c6=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return H8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),n6}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){H8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),n6=J}}lJ.DEFAULT_UP=new m(0,1,0);class I8 extends lJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var xX={type:"move"};class Q7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new I8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new I8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new m,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new m;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new I8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new m,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new m,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,W=null,X=this._targetRay,Y=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){W=!0;for(let O of J.hand.values()){let M=Q.getJointPose(O,$),F=this._getHandJoint(U,O);if(M!==null)F.matrix.fromArray(M.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=M.radius;F.visible=M!==null}let H=U.joints["index-finger-tip"],q=U.joints["thumb-tip"],N=H.position.distanceTo(q.position),G=0.02,D=0.005;if(U.inputState.pinching&&N>G+D)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&N<=G-D)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(xX)}}}if(X!==null)X.visible=K!==null;if(Y!==null)Y.visible=Z!==null;if(U!==null)U.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new I8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var HW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},eJ={h:0,s:0,l:0},n8={h:0,s:0,l:0};function s6(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class p0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,i0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=i0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,i0.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=i0.workingColorSpace){if(J=PX(J,1),Q=o0(Q,0,1),$=o0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-Z;this.r=s6(W,Z,J+0.3333333333333333),this.g=s6(W,Z,J),this.b=s6(W,Z,J-0.3333333333333333)}return i0.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)b0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,W=K[1],X=K[2];switch(W){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:b0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],W=Z.length;if(W===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(Z,16),Q);else b0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=HW[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else b0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=A8(J.r),this.g=A8(J.g),this.b=A8(J.b),this}copyLinearToSRGB(J){return this.r=P9(J.r),this.g=P9(J.g),this.b=P9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return i0.workingToColorSpace(CJ.copy(this),J),Math.round(o0(CJ.r*255,0,255))*65536+Math.round(o0(CJ.g*255,0,255))*256+Math.round(o0(CJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=i0.workingColorSpace){i0.workingToColorSpace(CJ.copy(this),Q);let{r:$,g:K,b:Z}=CJ,W=Math.max($,K,Z),X=Math.min($,K,Z),Y,U,H=(X+W)/2;if(X===W)Y=0,U=0;else{let q=W-X;switch(U=H<=0.5?q/(W+X):q/(2-W-X),W){case $:Y=(K-Z)/q+(K<Z?6:0);break;case K:Y=(Z-$)/q+2;break;case Z:Y=($-K)/q+4;break}Y/=6}return J.h=Y,J.s=U,J.l=H,J}getRGB(J,Q=i0.workingColorSpace){return i0.workingToColorSpace(CJ.copy(this),Q),J.r=CJ.r,J.g=CJ.g,J.b=CJ.b,J}getStyle(J="srgb"){i0.workingToColorSpace(CJ.copy(this),J);let{r:Q,g:$,b:K}=CJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(eJ),this.setHSL(eJ.h+J,eJ.s+Q,eJ.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(eJ),J.getHSL(n8),eJ.s===0)eJ.h=n8.h;if(n8.s===0)n8.h=eJ.h;let $=g6(eJ.h,n8.h,Q),K=g6(eJ.s,n8.s,Q),Z=g6(eJ.l,n8.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var CJ=new p0;p0.NAMES=HW;class U6 extends lJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new x8,this.environmentIntensity=1,this.environmentRotation=new x8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var J8=new m,L8=new m,i6=new m,z8=new m,F9=new m,D9=new m,gK=new m,o6=new m,a6=new m,r6=new m,t6=new YJ,e6=new YJ,JQ=new YJ;class U8{constructor(J=new m,Q=new m,$=new m){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),J8.subVectors(J,Q),K.cross(J8);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){J8.subVectors(K,Q),L8.subVectors($,Q),i6.subVectors(J,Q);let W=J8.dot(J8),X=J8.dot(L8),Y=J8.dot(i6),U=L8.dot(L8),H=L8.dot(i6),q=W*U-X*X;if(q===0)return Z.set(0,0,0),null;let N=1/q,G=(U*Y-X*H)*N,D=(W*H-X*Y)*N;return Z.set(1-G-D,D,G)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,z8)===null)return!1;return z8.x>=0&&z8.y>=0&&z8.x+z8.y<=1}static getInterpolation(J,Q,$,K,Z,W,X,Y){if(this.getBarycoord(J,Q,$,K,z8)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,z8.x),Y.addScaledVector(W,z8.y),Y.addScaledVector(X,z8.z),Y}static getInterpolatedAttribute(J,Q,$,K,Z,W){return t6.setScalar(0),e6.setScalar(0),JQ.setScalar(0),t6.fromBufferAttribute(J,Q),e6.fromBufferAttribute(J,$),JQ.fromBufferAttribute(J,K),W.setScalar(0),W.addScaledVector(t6,Z.x),W.addScaledVector(e6,Z.y),W.addScaledVector(JQ,Z.z),W}static isFrontFacing(J,Q,$,K){return J8.subVectors($,Q),L8.subVectors(J,Q),J8.cross(L8).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return J8.subVectors(this.c,this.b),L8.subVectors(this.a,this.b),J8.cross(L8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return U8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return U8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return U8.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return U8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return U8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,W,X;F9.subVectors(K,$),D9.subVectors(Z,$),o6.subVectors(J,$);let Y=F9.dot(o6),U=D9.dot(o6);if(Y<=0&&U<=0)return Q.copy($);a6.subVectors(J,K);let H=F9.dot(a6),q=D9.dot(a6);if(H>=0&&q<=H)return Q.copy(K);let N=Y*q-H*U;if(N<=0&&Y>=0&&H<=0&&Y-H>0)return W=Y/(Y-H),Q.copy($).addScaledVector(F9,W);r6.subVectors(J,Z);let G=F9.dot(r6),D=D9.dot(r6);if(D>=0&&G<=D)return Q.copy(Z);let O=G*U-Y*D;if(O<=0&&U>=0&&D<=0)return X=U/(U-D),Q.copy($).addScaledVector(D9,X);let M=H*D-G*q;if(M<=0&&q-H>=0&&G-D>=0)return gK.subVectors(Z,K),X=(q-H)/(q-H+(G-D)),Q.copy(K).addScaledVector(gK,X);let F=1/(M+O+N);return W=O*F,X=N*F,Q.copy($).addScaledVector(F9,W).addScaledVector(D9,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class Z9{constructor(J=new m(1/0,1/0,1/0),Q=new m(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(Q8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(Q8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=Q8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,X=Z.count;W<X;W++){if(J.isMesh===!0)J.getVertexPosition(W,Q8);else Q8.fromBufferAttribute(Z,W);Q8.applyMatrix4(J.matrixWorld),this.expandByPoint(Q8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();D7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();D7.copy($.boundingBox)}D7.applyMatrix4(J.matrixWorld),this.union(D7)}}let K=J.children;for(let Z=0,W=K.length;Z<W;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,Q8),Q8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(p9),O7.subVectors(this.max,p9),O9.subVectors(J.a,p9),R9.subVectors(J.b,p9),k9.subVectors(J.c,p9),!QQ(gX,O9,R9,k9,O7))return!1;f8.subVectors(R9,O9),b8.subVectors(k9,R9),s8.subVectors(O9,k9);let Q=[0,-f8.z,f8.y,0,-b8.z,b8.y,0,-s8.z,s8.y,f8.z,0,-f8.x,b8.z,0,-b8.x,s8.z,0,-s8.x,-f8.y,f8.x,0,-b8.y,b8.x,0,-s8.y,s8.x,0];if(!QQ(Q,O9,R9,k9,O7))return!1;return R7.crossVectors(f8,b8),Q=[R7.x,R7.y,R7.z],QQ(Q,O9,R9,k9,O7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,Q8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(Q8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return M8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),M8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),M8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),M8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),M8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),M8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),M8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),M8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(M8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var M8=[new m,new m,new m,new m,new m,new m,new m,new m],Q8=new m,D7=new Z9,O9=new m,R9=new m,k9=new m,f8=new m,b8=new m,s8=new m,p9=new m,O7=new m,R7=new m,i8=new m,gX=[1,0,0,0,1,0,0,0,1];function QQ(J,Q,$,K,Z){for(let W=0,X=J.length-3;W<=X;W+=3){i8.fromArray(J,W);let Y=Z.x*Math.abs(i8.x)+Z.y*Math.abs(i8.y)+Z.z*Math.abs(i8.z),U=Q.dot(i8),H=$.dot(i8),q=K.dot(i8);if(Math.max(-Math.max(U,H,q),Math.min(U,H,q))>Y)return!1}return!0}var FJ=new m,k7=new l0,pX=0;class G8 extends _8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pX++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?W6(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)k7.fromBufferAttribute(this,Q),k7.applyMatrix3(J),this.setXY(Q,k7.x,k7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)FJ.fromBufferAttribute(this,Q),FJ.applyMatrix3(J),this.setXYZ(Q,FJ.x,FJ.y,FJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)FJ.fromBufferAttribute(this,Q),FJ.applyMatrix4(J),this.setXYZ(Q,FJ.x,FJ.y,FJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)FJ.fromBufferAttribute(this,Q),FJ.applyNormalMatrix(J),this.setXYZ(Q,FJ.x,FJ.y,FJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)FJ.fromBufferAttribute(this,Q),FJ.transformDirection(J),this.setXYZ(Q,FJ.x,FJ.y,FJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):YW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):UW(J,this.array)}}class H6 extends G8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class G6 extends G8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class zJ extends G8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var mX=new Z9,m9=new m,$Q=new m;class W9{constructor(J=new m,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else mX.setFromPoints(J).getCenter($);let K=0;for(let Z=0,W=J.length;Z<W;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;m9.subVectors(J,this.center);let Q=m9.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(m9,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else $Q.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(m9.copy(J.center).add($Q)),this.expandByPoint(m9.copy(J.center).sub($Q));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var lX=0,cJ=new XJ,KQ=new lJ,V9=new m,mJ=new Z9,l9=new Z9,W8=new m,V7=new m,L7=new m;class jJ extends _8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lX++}),this.uuid=K9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((AX(J))?G6:H6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new g0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return cJ.makeRotationFromQuaternion(J),this.applyMatrix4(cJ),this}rotateX(J){return cJ.makeRotationX(J),this.applyMatrix4(cJ),this}rotateY(J){return cJ.makeRotationY(J),this.applyMatrix4(cJ),this}rotateZ(J){return cJ.makeRotationZ(J),this.applyMatrix4(cJ),this}translate(J,Q,$){return cJ.makeTranslation(J,Q,$),this.applyMatrix4(cJ),this}scale(J,Q,$){return cJ.makeScale(J,Q,$),this.applyMatrix4(cJ),this}lookAt(J){return KQ.lookAt(J),KQ.updateMatrix(),this.applyMatrix4(KQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(V9).negate(),this.translate(V9.x,V9.y,V9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let W=J[K];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new zJ($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)b0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Z9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){f0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new m(-1/0,-1/0,-1/0),new m(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(mJ.setFromBufferAttribute(Z),this.morphTargetsRelative)V7.addVectors(this.boundingBox.min,mJ.min),L7.addVectors(this.boundingBox.max,mJ.max),this.boundingBox.expandByPoint(V7),this.boundingBox.expandByPoint(L7);else this.boundingBox.expandByPoint(mJ.min),this.boundingBox.expandByPoint(mJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))f0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new W9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){f0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new m,1/0);return}if(J){let $=this.boundingSphere.center;if(mJ.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let X=Q[Z];if(l9.setFromBufferAttribute(X),this.morphTargetsRelative)V7.addVectors(mJ.min,l9.min),L7.addVectors(mJ.max,l9.max),mJ.expandByPoint(V7),mJ.expandByPoint(L7);else mJ.expandByPoint(l9.min),mJ.expandByPoint(l9.max)}mJ.getCenter($);let K=0;for(let Z=0,W=J.count;Z<W;Z++)W8.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(W8));if(Q)for(let Z=0,W=Q.length;Z<W;Z++){let X=Q[Z],Y=this.morphTargetsRelative;for(let U=0,H=X.count;U<H;U++){if(W8.fromBufferAttribute(X,U),Y)V9.fromBufferAttribute(J,U),W8.add(V9);K=Math.max(K,$.distanceToSquared(W8))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))f0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){f0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new G8(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let X=[],Y=[],U=new Uint8Array($.count);for(let L=0;L<$.count;L++)X[L]=new m,Y[L]=new m;let H=new m,q=new m,N=new m,G=new l0,D=new l0,O=new l0,M=new m,F=new m;function R(L,_,v){U[L]=U[_]=U[v]=1,H.fromBufferAttribute($,L),q.fromBufferAttribute($,_),N.fromBufferAttribute($,v),G.fromBufferAttribute(Z,L),D.fromBufferAttribute(Z,_),O.fromBufferAttribute(Z,v),q.sub(H),N.sub(H),D.sub(G),O.sub(G);let j=1/(D.x*O.y-O.x*D.y);if(!isFinite(j))return;M.copy(q).multiplyScalar(O.y).addScaledVector(N,-D.y).multiplyScalar(j),F.copy(N).multiplyScalar(D.x).addScaledVector(q,-O.x).multiplyScalar(j),X[L].add(M),X[_].add(M),X[v].add(M),Y[L].add(F),Y[_].add(F),Y[v].add(F)}let I=this.groups;if(I.length===0)I=[{start:0,count:J.count}];for(let L=0,_=I.length;L<_;++L){let v=I[L],j=v.start,d=v.count;for(let b=j,x=Math.min(J.count,j+d);b<x;b+=3)R(J.getX(b+0),J.getX(b+1),J.getX(b+2))}let C=new m,B=new m,A=new m,w=new m;function E(L){A.fromBufferAttribute(K,L),w.copy(A);let _=X[L];if(C.copy(_),C.sub(A.multiplyScalar(A.dot(_))).normalize(),C.lengthSq()===0){if(Math.abs(w.x)<0.9)C.set(1,0,0);else C.set(0,1,0);C.crossVectors(w,C).normalize()}B.crossVectors(w,_);let j=B.dot(Y[L])<0?-1:1;W.setXYZW(L,C.x,C.y,C.z,j)}for(let L=0,_=$.count;L<_;++L)if(U[L])E(L);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new G8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,G=$.count;N<G;N++)$.setXYZ(N,0,0,0);let K=new m,Z=new m,W=new m,X=new m,Y=new m,U=new m,H=new m,q=new m;if(J)for(let N=0,G=J.count;N<G;N+=3){let D=J.getX(N+0),O=J.getX(N+1),M=J.getX(N+2);K.fromBufferAttribute(Q,D),Z.fromBufferAttribute(Q,O),W.fromBufferAttribute(Q,M),H.subVectors(W,Z),q.subVectors(K,Z),H.cross(q),X.fromBufferAttribute($,D),Y.fromBufferAttribute($,O),U.fromBufferAttribute($,M),X.add(H),Y.add(H),U.add(H),$.setXYZ(D,X.x,X.y,X.z),$.setXYZ(O,Y.x,Y.y,Y.z),$.setXYZ(M,U.x,U.y,U.z)}else for(let N=0,G=Q.count;N<G;N+=3)K.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),W.fromBufferAttribute(Q,N+2),H.subVectors(W,Z),q.subVectors(K,Z),H.cross(q),$.setXYZ(N+0,H.x,H.y,H.z),$.setXYZ(N+1,H.x,H.y,H.z),$.setXYZ(N+2,H.x,H.y,H.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)W8.fromBufferAttribute(J,Q),W8.normalize(),J.setXYZ(Q,W8.x,W8.y,W8.z)}toNonIndexed(){function J(X,Y){let{array:U,itemSize:H,normalized:q}=X,N=new U.constructor(Y.length*H),G=0,D=0;for(let O=0,M=Y.length;O<M;O++){if(X.isInterleavedBufferAttribute)G=Y[O]*X.data.stride+X.offset;else G=Y[O]*H;for(let F=0;F<H;F++)N[D++]=U[G++]}return new G8(N,H,q)}if(this.index===null)return b0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new jJ,$=this.index.array,K=this.attributes;for(let X in K){let Y=K[X],U=J(Y,$);Q.setAttribute(X,U)}let Z=this.morphAttributes;for(let X in Z){let Y=[],U=Z[X];for(let H=0,q=U.length;H<q;H++){let N=U[H],G=J(N,$);Y.push(G)}Q.morphAttributes[X]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let X=0,Y=W.length;X<Y;X++){let U=W[X];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let U in Y)if(Y[U]!==void 0)J[U]=Y[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let U=$[Y];J.data.attributes[Y]=U.toJSON(J.data)}let K={},Z=!1;for(let Y in this.morphAttributes){let U=this.morphAttributes[Y],H=[];for(let q=0,N=U.length;q<N;q++){let G=U[q];H.push(G.toJSON(J.data))}if(H.length>0)K[Y]=H,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let U in K){let H=K[U];this.setAttribute(U,H.clone(Q))}let Z=J.morphAttributes;for(let U in Z){let H=[],q=Z[U];for(let N=0,G=q.length;N<G;N++)H.push(q[N].clone(Q));this.morphAttributes[U]=H}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let U=0,H=W.length;U<H;U++){let q=W[U];this.addGroup(q.start,q.count,q.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class O${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=K9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=pK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=pK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function pK(J){if(J.buffer._uuid===void 0)J.buffer._uuid=K9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var SJ=new m;class i9{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?W6(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)SJ.fromBufferAttribute(this,Q),SJ.applyMatrix4(J),this.setXYZ(Q,SJ.x,SJ.y,SJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)SJ.fromBufferAttribute(this,Q),SJ.applyNormalMatrix(J),this.setXYZ(Q,SJ.x,SJ.y,SJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)SJ.fromBufferAttribute(this,Q),SJ.transformDirection(J),this.setXYZ(Q,SJ.x,SJ.y,SJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){s9("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new G8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new i9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){s9("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):YW(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):UW(J,this.data.array)}}var ZQ=new m,dX=new m,uX=new g0;class Y8{constructor(J=new m(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=ZQ.subVectors($,Q).cross(dX.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(ZQ),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(K,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||uX.getNormalMatrix(J),K=this.coplanarPoint(ZQ).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var cX=0;class S8 extends _8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:cX++}),this.uuid=K9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new p0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){b0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){b0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let W=[];for(let X in Z){let Y=Z[X];delete Y.metadata,W.push(Y)}return W}if(Q){let Z=K(J.textures),W=K(J.images);if(Z.length>0)$.textures=Z;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new p0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new Y8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new l0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new l0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class D8 extends S8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new p0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var L9,d9=new m,z9=new m,M9=new m,B9=new l0,u9=new l0,GW=new XJ,z7=new m,c9=new m,M7=new m,mK=new l0,WQ=new l0,lK=new l0;class j8 extends lJ{constructor(J=new D8){super();if(this.isSprite=!0,this.type="Sprite",L9===void 0){L9=new jJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new O$(Q,5);L9.setIndex([0,1,2,0,2,3]),L9.setAttribute("position",new i9($,3,0,!1)),L9.setAttribute("uv",new i9($,2,3,!1))}this.geometry=L9,this.material=J,this.center=new l0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)f0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(z9.setFromMatrixScale(this.matrixWorld),GW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),M9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)z9.multiplyScalar(-M9.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let W=this.center;B7(z7.set(-0.5,-0.5,0),M9,W,z9,K,Z),B7(c9.set(0.5,-0.5,0),M9,W,z9,K,Z),B7(M7.set(0.5,0.5,0),M9,W,z9,K,Z),mK.set(0,0),WQ.set(1,0),lK.set(1,1);let X=J.ray.intersectTriangle(z7,c9,M7,!1,d9);if(X===null){if(B7(c9.set(-0.5,0.5,0),M9,W,z9,K,Z),WQ.set(0,1),X=J.ray.intersectTriangle(z7,M7,c9,!1,d9),X===null)return}let Y=J.ray.origin.distanceTo(d9);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:d9.clone(),uv:U8.getInterpolation(d9,z7,c9,M7,mK,WQ,lK,new l0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function B7(J,Q,$,K,Z,W){if(B9.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)u9.x=W*B9.x-Z*B9.y,u9.y=Z*B9.x+W*B9.y;else u9.copy(B9);J.copy(Q),J.x+=u9.x,J.y+=u9.y,J.applyMatrix4(GW)}var B8=new m,XQ=new m,I7=new m,A7=new m;class $7{constructor(J=new m,Q=new m(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,B8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=B8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return B8.copy(this.origin).addScaledVector(this.direction,Q),B8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){XQ.copy(J).add(Q).multiplyScalar(0.5),I7.copy(Q).sub(J).normalize(),A7.copy(this.origin).sub(XQ);let Z=J.distanceTo(Q)*0.5,W=-this.direction.dot(I7),X=A7.dot(this.direction),Y=-A7.dot(I7),U=A7.lengthSq(),H=Math.abs(1-W*W),q,N,G,D;if(H>0)if(q=W*Y-X,N=W*X-Y,D=Z*H,q>=0)if(N>=-D)if(N<=D){let O=1/H;q*=O,N*=O,G=q*(q+W*N+2*X)+N*(W*q+N+2*Y)+U}else N=Z,q=Math.max(0,-(W*N+X)),G=-q*q+N*(N+2*Y)+U;else N=-Z,q=Math.max(0,-(W*N+X)),G=-q*q+N*(N+2*Y)+U;else if(N<=-D)q=Math.max(0,-(-W*Z+X)),N=q>0?-Z:Math.min(Math.max(-Z,-Y),Z),G=-q*q+N*(N+2*Y)+U;else if(N<=D)q=0,N=Math.min(Math.max(-Z,-Y),Z),G=N*(N+2*Y)+U;else q=Math.max(0,-(W*Z+X)),N=q>0?Z:Math.min(Math.max(-Z,-Y),Z),G=-q*q+N*(N+2*Y)+U;else N=W>0?-Z:Z,q=Math.max(0,-(W*N+X)),G=-q*q+N*(N+2*Y)+U;if($)$.copy(this.origin).addScaledVector(this.direction,q);if(K)K.copy(XQ).addScaledVector(I7,N);return G}intersectSphere(J,Q){if(J.radius<0)return null;B8.subVectors(J.center,this.origin);let $=B8.dot(this.direction),K=B8.dot(B8)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let W=Math.sqrt(Z-K),X=$-W,Y=$+W;if(Y<0)return null;if(X<0)return this.at(Y,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,W,X,Y,U=1/this.direction.x,H=1/this.direction.y,q=1/this.direction.z,N=this.origin;if(U>=0)$=(J.min.x-N.x)*U,K=(J.max.x-N.x)*U;else $=(J.max.x-N.x)*U,K=(J.min.x-N.x)*U;if(H>=0)Z=(J.min.y-N.y)*H,W=(J.max.y-N.y)*H;else Z=(J.max.y-N.y)*H,W=(J.min.y-N.y)*H;if($>W||Z>K)return null;if(Z>$||isNaN($))$=Z;if(W<K||isNaN(K))K=W;if(q>=0)X=(J.min.z-N.z)*q,Y=(J.max.z-N.z)*q;else X=(J.max.z-N.z)*q,Y=(J.min.z-N.z)*q;if($>Y||X>K)return null;if(X>$||$!==$)$=X;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,B8)!==null}intersectTriangle(J,Q,$,K,Z){let W=this.origin,X=this.direction,Y=X.x,U=X.y,H=X.z,q=J.x-W.x,N=J.y-W.y,G=J.z-W.z,D=Q.x-W.x,O=Q.y-W.y,M=Q.z-W.z,F=$.x-W.x,R=$.y-W.y,I=$.z-W.z,C=Math.abs(Y),B=Math.abs(U),A=Math.abs(H),w,E,L,_,v,j,d,b,x,o,Q0,g;if(C>=B&&C>=A)if(L=Y,j=q,x=D,g=F,Y>=0)w=U,E=H,_=N,v=G,d=O,b=M,o=R,Q0=I;else w=H,E=U,_=G,v=N,d=M,b=O,o=I,Q0=R;else if(B>=A)if(L=U,j=N,x=O,g=R,U>=0)w=H,E=Y,_=G,v=q,d=M,b=D,o=I,Q0=F;else w=Y,E=H,_=q,v=G,d=D,b=M,o=F,Q0=I;else if(L=H,j=G,x=M,g=I,H>=0)w=Y,E=U,_=q,v=N,d=D,b=O,o=F,Q0=R;else w=U,E=Y,_=N,v=q,d=O,b=D,o=R,Q0=F;if(L===0)return null;let $0=w/L,n=E/L,e=1/L,M0=_-$0*j,c=v-n*j,f=d-$0*x,y=b-n*x,J0=o-$0*g,W0=Q0-n*g,Y0=J0*y-W0*f,X0=M0*W0-c*J0,S0=f*c-y*M0;if(K){if(Y0<0||X0<0||S0<0)return null}else if((Y0<0||X0<0||S0<0)&&(Y0>0||X0>0||S0>0))return null;let _0=Y0+X0+S0;if(_0===0)return null;let C0=e*(Y0*j+X0*x+S0*g);if(_0>0?C0<0:C0>0)return null;return this.at(C0/_0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hJ extends S8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new p0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new x8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var dK=new XJ,o8=new $7,w7=new W9,uK=new m,C7=new m,P7=new m,_7=new m,cK=new m,nK=new m,sK=new m,T7=new l0,S7=new l0,j7=new l0,YQ=new YJ,y7=new YJ,iK=new m,v7=new m;class HJ extends lJ{constructor(J=new jJ,Q=new hJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let X=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=Z}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let K=this.geometry,Z=K.attributes[J],W=K.morphAttributes[J],X=K.morphTargetsRelative;$.fromBufferAttribute(Z,Q);let Y=this.morphTargetInfluences;if(W&&Y){y7.setScalar(0);for(let U=0,H=W.length;U<H;U++){let q=Y[U];if(q===0)continue;if(YQ.fromBufferAttribute(W[U],Q),X)y7.addScaledVector(YQ,q);else y7.addScaledVector(YQ.sub($),q)}$.add(y7)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(w7.copy($.boundingSphere),w7.applyMatrix4(Z),o8.copy(J.ray).recast(J.near),w7.containsPoint(o8.origin)===!1){if(o8.intersectSphere(w7,uK)===null)return;if(o8.origin.distanceToSquared(uK)>(J.far-J.near)**2)return}if(dK.copy(Z).invert(),o8.copy(J.ray).applyMatrix4(dK),$.boundingBox!==null){if(o8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,o8)}_computeIntersections(J,Q,$){let K,Z=this.geometry,W=this.material,X=Z.index,Y=Z.attributes.position,U=Z.attributes.uv,H=Z.attributes.uv1,q=Z.attributes.normal,N=Z.groups,G=Z.drawRange;if(X!==null)if(Array.isArray(W))for(let D=0,O=N.length;D<O;D++){let M=N[D],F=W[M.materialIndex],R=Math.max(M.start,G.start),I=Math.min(X.count,Math.min(M.start+M.count,G.start+G.count));for(let C=R,B=I;C<B;C+=3){let A=X.getX(C),w=X.getX(C+1),E=X.getX(C+2);if(K=f7(this,F,J,$,U,H,q,A,w,E),K)K.faceIndex=Math.floor(C/3),K.face.materialIndex=M.materialIndex,Q.push(K)}}else{let D=Math.max(0,G.start),O=Math.min(X.count,G.start+G.count);for(let M=D,F=O;M<F;M+=3){let R=X.getX(M),I=X.getX(M+1),C=X.getX(M+2);if(K=f7(this,W,J,$,U,H,q,R,I,C),K)K.faceIndex=Math.floor(M/3),Q.push(K)}}else if(Y!==void 0)if(Array.isArray(W))for(let D=0,O=N.length;D<O;D++){let M=N[D],F=W[M.materialIndex],R=Math.max(M.start,G.start),I=Math.min(Y.count,Math.min(M.start+M.count,G.start+G.count));for(let C=R,B=I;C<B;C+=3){let A=C,w=C+1,E=C+2;if(K=f7(this,F,J,$,U,H,q,A,w,E),K)K.faceIndex=Math.floor(C/3),K.face.materialIndex=M.materialIndex,Q.push(K)}}else{let D=Math.max(0,G.start),O=Math.min(Y.count,G.start+G.count);for(let M=D,F=O;M<F;M+=3){let R=M,I=M+1,C=M+2;if(K=f7(this,W,J,$,U,H,q,R,I,C),K)K.faceIndex=Math.floor(M/3),Q.push(K)}}}}function nX(J,Q,$,K,Z,W,X,Y){let U;if(Q.side===1)U=K.intersectTriangle(X,W,Z,!0,Y);else U=K.intersectTriangle(Z,W,X,Q.side===0,Y);if(U===null)return null;v7.copy(Y),v7.applyMatrix4(J.matrixWorld);let H=$.ray.origin.distanceTo(v7);if(H<$.near||H>$.far)return null;return{distance:H,point:v7.clone(),object:J}}function f7(J,Q,$,K,Z,W,X,Y,U,H){J.getVertexAttribute("position",Y,C7),J.getVertexAttribute("position",U,P7),J.getVertexAttribute("position",H,_7);let q=nX(J,Q,$,K,C7,P7,_7,iK);if(q){let N=new m;if(U8.getBarycoord(iK,C7,P7,_7,N),Z)J.getVertexAttribute("uv",Y,T7),J.getVertexAttribute("uv",U,S7),J.getVertexAttribute("uv",H,j7),q.uv=new l0().addScaledVector(T7,N.x).addScaledVector(S7,N.y).addScaledVector(j7,N.z);if(W)J.getVertexAttribute("uv1",Y,T7),J.getVertexAttribute("uv1",U,S7),J.getVertexAttribute("uv1",H,j7),q.uv1=new l0().addScaledVector(T7,N.x).addScaledVector(S7,N.y).addScaledVector(j7,N.z);if(X){if(J.getVertexAttribute("normal",Y,cK),J.getVertexAttribute("normal",U,nK),J.getVertexAttribute("normal",H,sK),q.normal=new m().addScaledVector(cK,N.x).addScaledVector(nK,N.y).addScaledVector(sK,N.z),q.normal.dot(K.direction)>0)q.normal.multiplyScalar(-1)}let G={a:Y,b:U,c:H,normal:new m,materialIndex:0};U8.getNormal(C7,P7,_7,G.normal),q.face=G,q.barycoord=N}return q}class R$ extends MJ{constructor(J=null,Q=1,$=1,K,Z,W,X,Y,U=1003,H=1003,q,N){super(null,W,X,Y,U,H,K,Z,q,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var a8=new W9,sX=new l0(0.5,0.5),b7=new m;class S9{constructor(J=new Y8,Q=new Y8,$=new Y8,K=new Y8,Z=new Y8,W=new Y8){this.planes=[J,Q,$,K,Z,W]}set(J,Q,$,K,Z,W){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(K),X[4].copy(Z),X[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,W=Z[0],X=Z[1],Y=Z[2],U=Z[3],H=Z[4],q=Z[5],N=Z[6],G=Z[7],D=Z[8],O=Z[9],M=Z[10],F=Z[11],R=Z[12],I=Z[13],C=Z[14],B=Z[15];if(K[0].setComponents(U-W,G-H,F-D,B-R).normalize(),K[1].setComponents(U+W,G+H,F+D,B+R).normalize(),K[2].setComponents(U+X,G+q,F+O,B+I).normalize(),K[3].setComponents(U-X,G-q,F-O,B-I).normalize(),$)K[4].setComponents(Y,N,M,C).normalize(),K[5].setComponents(U-Y,G-N,F-M,B-C).normalize();else if(K[4].setComponents(U-Y,G-N,F-M,B-C).normalize(),Q===2000)K[5].setComponents(U+Y,G+N,F+M,B+C).normalize();else if(Q===2001)K[5].setComponents(Y,N,M,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();a8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();a8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(a8)}intersectsSprite(J){a8.center.set(0,0,0);let Q=sX.distanceTo(J.center);return a8.radius=0.7071067811865476+Q,a8.applyMatrix4(J.matrixWorld),this.intersectsSphere(a8)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(b7.x=K.normal.x>0?J.max.x:J.min.x,b7.y=K.normal.y>0?J.max.y:J.min.y,b7.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(b7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var oK=new XJ;class N6{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if(oK.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new S9;$[K].setFromProjectionMatrix(oK,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new S9;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new N6().copy(this)}}class K7 extends S8{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new p0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var s7=new m,i7=new m,aK=new XJ,n9=new $7,h7=new W9,UQ=new m,rK=new m;class k$ extends lJ{constructor(J=new jJ,Q=new K7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let K=1,Z=Q.count;K<Z;K++)s7.fromBufferAttribute(Q,K-1),i7.fromBufferAttribute(Q,K),$[K]=$[K-1],$[K]+=s7.distanceTo(i7);J.setAttribute("lineDistance",new zJ($,1))}else b0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Line.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(h7.copy($.boundingSphere),h7.applyMatrix4(K),h7.radius+=Z,J.ray.intersectsSphere(h7)===!1)return;aK.copy(K).invert(),n9.copy(J.ray).applyMatrix4(aK);let X=Z/K.getMaxScaleOnAxis(),Y=X*X,U=this.isLineSegments?2:1,H=$.index,N=$.attributes.position;if(H!==null){let G=Math.max(0,W.start),D=Math.min(H.count,W.start+W.count);for(let O=G,M=D-1;O<M;O+=U){let F=H.getX(O),R=H.getX(O+1),I=x7(this,J,n9,Y,F,R,O);if(I)Q.push(I)}if(this.isLineLoop){let O=H.getX(D-1),M=H.getX(G),F=x7(this,J,n9,Y,O,M,D-1);if(F)Q.push(F)}}else{let G=Math.max(0,W.start),D=Math.min(N.count,W.start+W.count);for(let O=G,M=D-1;O<M;O+=U){let F=x7(this,J,n9,Y,O,O+1,O);if(F)Q.push(F)}if(this.isLineLoop){let O=x7(this,J,n9,Y,D-1,G,D-1);if(O)Q.push(O)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let X=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=Z}}}}}function x7(J,Q,$,K,Z,W,X){let Y=J.geometry.attributes.position;if(s7.fromBufferAttribute(Y,Z),i7.fromBufferAttribute(Y,W),$.distanceSqToSegment(s7,i7,UQ,rK)>K)return;UQ.applyMatrix4(J.matrixWorld);let H=Q.ray.origin.distanceTo(UQ);if(H<Q.near||H>Q.far)return;return{distance:H,point:rK.clone().applyMatrix4(J.matrixWorld),index:X,face:null,faceIndex:null,barycoord:null,object:J}}var tK=new m,eK=new m;class q6 extends k${constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let K=0,Z=Q.count;K<Z;K+=2)tK.fromBufferAttribute(Q,K),eK.fromBufferAttribute(Q,K+1),$[K]=K===0?0:$[K-1],$[K+1]=$[K]+tK.distanceTo(eK);J.setAttribute("lineDistance",new zJ($,1))}else b0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Z7 extends S8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new p0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var JZ=new XJ,HQ=new $7,g7=new W9,p7=new m;class E6 extends lJ{constructor(J=new jJ,Q=new Z7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(g7.copy($.boundingSphere),g7.applyMatrix4(K),g7.radius+=Z,J.ray.intersectsSphere(g7)===!1)return;JZ.copy(K).invert(),HQ.copy(J.ray).applyMatrix4(JZ);let X=Z/K.getMaxScaleOnAxis(),Y=X*X,U=$.index,q=$.attributes.position;if(U!==null){let N=Math.max(0,W.start),G=Math.min(U.count,W.start+W.count);for(let D=N,O=G;D<O;D++){let M=U.getX(D);p7.fromBufferAttribute(q,M),QZ(p7,M,Y,K,J,Q,this)}}else{let N=Math.max(0,W.start),G=Math.min(q.count,W.start+W.count);for(let D=N,O=G;D<O;D++)p7.fromBufferAttribute(q,D),QZ(p7,D,Y,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let X=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=Z}}}}}function QZ(J,Q,$,K,Z,W,X){let Y=HQ.distanceSqToPoint(J);if(Y<$){let U=new m;HQ.closestPointToPoint(J,U),U.applyMatrix4(K);let H=Z.ray.origin.distanceTo(U);if(H<Z.near||H>Z.far)return;W.push({distance:H,distanceToRay:Math.sqrt(Y),point:U,index:Q,face:null,faceIndex:null,barycoord:null,object:X})}}class F6 extends MJ{constructor(J=[],Q=301,$,K,Z,W,X,Y,U,H){super(J,Q,$,K,Z,W,X,Y,U,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class m8 extends MJ{constructor(J,Q,$=1014,K,Z,W,X=1003,Y=1003,U,H=1026,q=1){if(H!==1026&&H!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:q};super(N,K,Z,W,X,Y,H,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new J7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class D6 extends m8{constructor(J,Q=1014,$=301,K,Z,W=1003,X=1003,Y,U=1026){let H={width:J,height:J,depth:1},q=[H,H,H,H,H,H];super(J,J,Q,$,K,Z,W,X,Y,U);this.image=q,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class O6 extends MJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class iJ extends jJ{constructor(J=1,Q=1,$=1,K=1,Z=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:W};let X=this;K=Math.floor(K),Z=Math.floor(Z),W=Math.floor(W);let Y=[],U=[],H=[],q=[],N=0,G=0;D("z","y","x",-1,-1,$,Q,J,W,Z,0),D("z","y","x",1,-1,$,Q,-J,W,Z,1),D("x","z","y",1,1,J,$,Q,K,W,2),D("x","z","y",1,-1,J,$,-Q,K,W,3),D("x","y","z",1,-1,J,Q,$,K,Z,4),D("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(Y),this.setAttribute("position",new zJ(U,3)),this.setAttribute("normal",new zJ(H,3)),this.setAttribute("uv",new zJ(q,2));function D(O,M,F,R,I,C,B,A,w,E,L){let _=C/w,v=B/E,j=C/2,d=B/2,b=A/2,x=w+1,o=E+1,Q0=0,g=0,$0=new m;for(let n=0;n<o;n++){let e=n*v-d;for(let M0=0;M0<x;M0++){let c=M0*_-j;$0[O]=c*R,$0[M]=e*I,$0[F]=b,U.push($0.x,$0.y,$0.z),$0[O]=0,$0[M]=0,$0[F]=A>0?1:-1,H.push($0.x,$0.y,$0.z),q.push(M0/w),q.push(1-n/E),Q0+=1}}for(let n=0;n<E;n++)for(let e=0;e<w;e++){let M0=N+e+x*n,c=N+e+x*(n+1),f=N+(e+1)+x*(n+1),y=N+(e+1)+x*n;Y.push(M0,c,y),Y.push(c,f,y),g+=6}X.addGroup(G,g,L),G+=g,N+=Q0}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new iJ(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class oJ extends jJ{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,W=Q/2,X=Math.floor($),Y=Math.floor(K),U=X+1,H=Y+1,q=J/X,N=Q/Y,G=[],D=[],O=[],M=[];for(let F=0;F<H;F++){let R=F*N-W;for(let I=0;I<U;I++){let C=I*q-Z;D.push(C,-R,0),O.push(0,0,1),M.push(I/X),M.push(1-F/Y)}}for(let F=0;F<Y;F++)for(let R=0;R<X;R++){let I=R+U*F,C=R+U*(F+1),B=R+1+U*(F+1),A=R+1+U*F;G.push(I,C,A),G.push(C,B,A)}this.setIndex(G),this.setAttribute("position",new zJ(D,3)),this.setAttribute("normal",new zJ(O,3)),this.setAttribute("uv",new zJ(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new oJ(J.width,J.height,J.widthSegments,J.heightSegments)}}function X9(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if($Z(Z))if(Z.isRenderTargetTexture)b0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if($Z(Z[0])){let W=[];for(let X=0,Y=Z.length;X<Y;X++)W[X]=Z[X].clone();Q[$][K]=W}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function _J(J){let Q={};for(let $=0;$<J.length;$++){let K=X9(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function $Z(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function iX(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function V$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return i0.workingColorSpace}var NW={clone:X9,merge:_J},oX=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aX=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class K8 extends S8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oX,this.fragmentShader=aX,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=X9(J.uniforms),this.uniformsGroups=iX(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let W=this.uniforms[K].value;if(W&&W.isTexture)Q.uniforms[K]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[K]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[K]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[K]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[K]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[K]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[K]={type:"m4",value:W.toArray()};else Q.uniforms[K]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new p0().setHex(K.value);break;case"v2":this.uniforms[$].value=new l0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new m().fromArray(K.value);break;case"v4":this.uniforms[$].value=new YJ().fromArray(K.value);break;case"m3":this.uniforms[$].value=new g0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new XJ().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class L$ extends K8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class z$ extends S8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class M$ extends S8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function I9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function m7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class Y9{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let W;Q:{K:if(!(J<K)){for(let X=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(Z=K,K=Q[++$],J<K)break J}W=Q.length;break Q}if(!(J>=Z)){let X=Q[1];if(J<X)$=2,Z=X;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}W=$,$=0;break Q}break $}while($<W){let X=$+W>>>1;if(J<Q[X])W=X;else $=X+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let W=0;W!==K;++W)Q[W]=$[Z+W];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class B$ extends Y9{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,W=J+1,X=K[Z],Y=K[W];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,X=2*Q-$;break;case 2402:Z=K.length-2,X=Q+K[Z]-K[Z+1];break;default:Z=J,X=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,Y=2*$-Q;break;case 2402:W=1,Y=$+K[1]-K[0];break;default:W=J-1,Y=Q}let U=($-Q)*0.5,H=this.valueSize;this._weightPrev=U/(Q-X),this._weightNext=U/(Y-$),this._offsetPrev=Z*H,this._offsetNext=W*H}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=this._offsetPrev,q=this._offsetNext,N=this._weightPrev,G=this._weightNext,D=($-Q)/(K-Q),O=D*D,M=O*D,F=-N*M+2*N*O-N*D,R=(1+N)*M+(-1.5-2*N)*O+(-0.5+N)*D+1,I=(-1-G)*M+(1.5+G)*O+0.5*D,C=G*M-G*O;for(let B=0;B!==X;++B)Z[B]=F*W[H+B]+R*W[U+B]+I*W[Y+B]+C*W[q+B];return Z}}class I$ extends Y9{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=($-Q)/(K-Q),q=1-H;for(let N=0;N!==X;++N)Z[N]=W[U+N]*q+W[Y+N]*H;return Z}}class A$ extends Y9{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class w$ extends Y9{interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,U=Y-X,H=this.inTangents,q=this.outTangents;if(!H||!q){let D=($-Q)/(K-Q),O=1-D;for(let M=0;M!==X;++M)Z[M]=W[U+M]*O+W[Y+M]*D;return Z}let N=X*2,G=J-1;for(let D=0;D!==X;++D){let O=W[U+D],M=W[Y+D],F=G*N+D*2,R=q[F],I=q[F+1],C=J*N+D*2,B=H[C],A=H[C+1],w=tX($,Q,R,B,K);Z[D]=qW(w,O,I,A,M)}return Z}}function qW(J,Q,$,K,Z){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*K+J*J*J*Z}function rX(J,Q,$,K,Z){let W=1-J;return 3*W*W*($-Q)+6*W*J*(K-$)+3*J*J*(Z-K)}function tX(J,Q,$,K,Z){let W=(J-Q)/(Z-Q);for(let X=0;X<8;X++){let Y=qW(W,Q,$,K,Z)-J;if(Math.abs(Y)<0.0000000001)break;let U=rX(W,Q,$,K,Z);if(Math.abs(U)<0.0000000001)break;W=Math.max(0,Math.min(1,W-Y/U))}return W}class aJ{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=I9(Q,this.TimeBufferType),this.values=I9($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:I9(J.times,Array),values:I9(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(m7(J.settings))$.settings={inTangents:I9(J.settings.inTangents,Array),outTangents:I9(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new A$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new I$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new B$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new w$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return b0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(m7(this.settings))KZ(this.settings.inTangents,J),KZ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(m7(this.settings))ZZ(this.settings.inTangents,J),ZZ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,W=K-1;while(Z!==K&&$[Z]<J)++Z;while(W!==-1&&$[W]>Q)--W;if(++W,Z!==0||W!==K){if(Z>=W)W=Math.max(W,1),Z=W-1;let X=this.getValueSize();this.times=$.slice(Z,W),this.values=this.values.slice(Z*X,W*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)f0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)f0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let X=0;X!==Z;X++){let Y=$[X];if(typeof Y==="number"&&isNaN(Y)){f0("KeyframeTrack: Time is not a valid number.",this,X,Y),J=!1;break}if(W!==null&&W>Y){f0("KeyframeTrack: Out of order keys.",this,X,Y,W),J=!1;break}W=Y}if(K!==void 0){if(CX(K))for(let X=0,Y=K.length;X!==Y;++X){let U=K[X];if(isNaN(U)){f0("KeyframeTrack: Value is not a valid number.",this,X,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,W=1;for(let X=1;X<Z;++X){let Y=!1,U=J[X],H=J[X+1];if(U!==H&&(X!==1||U!==J[0]))if(!K){let q=X*$,N=q-$,G=q+$;for(let D=0;D!==$;++D){let O=Q[q+D];if(O!==Q[N+D]||O!==Q[G+D]){Y=!0;break}}}else Y=!0;if(Y){if(X!==W){J[W]=J[X];let q=X*$,N=W*$;for(let G=0;G!==$;++G)Q[N+G]=Q[q+G]}++W}}if(Z>0){J[W]=J[Z];for(let X=Z*$,Y=W*$,U=0;U!==$;++U)Q[Y+U]=Q[X+U];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,m7(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function KZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function ZZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}aJ.prototype.ValueTypeName="";aJ.prototype.TimeBufferType=Float32Array;aJ.prototype.ValueBufferType=Float32Array;aJ.prototype.DefaultInterpolation=2301;class U9 extends aJ{constructor(J,Q,$){super(J,Q,$)}}U9.prototype.ValueTypeName="bool";U9.prototype.ValueBufferType=Array;U9.prototype.DefaultInterpolation=2300;U9.prototype.InterpolantFactoryMethodLinear=void 0;U9.prototype.InterpolantFactoryMethodSmooth=void 0;class C$ extends aJ{constructor(J,Q,$,K){super(J,Q,$,K)}}C$.prototype.ValueTypeName="color";class P$ extends aJ{constructor(J,Q,$,K){super(J,Q,$,K)}}P$.prototype.ValueTypeName="number";class _$ extends Y9{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=($-Q)/(K-Q),U=J*X;for(let H=U+X;U!==H;U+=4)T8.slerpFlat(Z,0,W,U-X,W,U,Y);return Z}}class R6 extends aJ{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new _$(this.times,this.values,this.getValueSize(),J)}}R6.prototype.ValueTypeName="quaternion";R6.prototype.InterpolantFactoryMethodSmooth=void 0;class H9 extends aJ{constructor(J,Q,$){super(J,Q,$)}}H9.prototype.ValueTypeName="string";H9.prototype.ValueBufferType=Array;H9.prototype.DefaultInterpolation=2300;H9.prototype.InterpolantFactoryMethodLinear=void 0;H9.prototype.InterpolantFactoryMethodSmooth=void 0;class T$ extends aJ{constructor(J,Q,$,K){super(J,Q,$,K)}}T$.prototype.ValueTypeName="vector";var c7={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(WZ(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(WZ(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function WZ(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class S${constructor(J,Q,$){let K=this,Z=!1,W=0,X=0,Y=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(H){if(X++,Z===!1){if(K.onStart!==void 0)K.onStart(H,W,X)}Z=!0},this.itemEnd=function(H){if(W++,K.onProgress!==void 0)K.onProgress(H,W,X);if(W===X){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(H){if(K.onError!==void 0)K.onError(H)},this.resolveURL=function(H){if(H=H.normalize("NFC"),Y)return Y(H);return H},this.setURLModifier=function(H){return Y=H,this},this.addHandler=function(H,q){return U.push(H,q),this},this.removeHandler=function(H){let q=U.indexOf(H);if(q!==-1)U.splice(q,2);return this},this.getHandler=function(H){for(let q=0,N=U.length;q<N;q+=2){let G=U[q],D=U[q+1];if(G.global)G.lastIndex=0;if(G.test(H))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var EW=new S$;class W7{constructor(J){if(this.manager=J!==void 0?J:EW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}W7.DEFAULT_MATERIAL_NAME="__DEFAULT";var A9=new WeakMap;class j$ extends W7{constructor(J){super(J)}load(J,Q,$,K){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,W=c7.get(`image:${J}`);if(W!==void 0){if(W.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(W);Z.manager.itemEnd(J)},0);else{let q=A9.get(W);if(q===void 0)q=[],A9.set(W,q);q.push({onLoad:Q,onError:K})}return W}let X=_9("img");function Y(){if(H(),Q)Q(this);let q=A9.get(this)||[];for(let N=0;N<q.length;N++){let G=q[N];if(G.onLoad)G.onLoad(this)}A9.delete(this),Z.manager.itemEnd(J)}function U(q){if(H(),K)K(q);c7.remove(`image:${J}`);let N=A9.get(this)||[];for(let G=0;G<N.length;G++){let D=N[G];if(D.onError)D.onError(q)}A9.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function H(){X.removeEventListener("load",Y,!1),X.removeEventListener("error",U,!1)}if(X.addEventListener("load",Y,!1),X.addEventListener("error",U,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)X.crossOrigin=this.crossOrigin}return c7.add(`image:${J}`,X),Z.manager.itemStart(J),X.fetchPriority=this.priority,X.src=J,X}}class k6 extends W7{constructor(J){super(J)}load(J,Q,$,K){let Z=new MJ,W=new j$(this.manager);return W.setPriority(this.priority),W.setCache(this.cache),W.setCrossOrigin(this.crossOrigin),W.setPath(this.path),W.load(J,function(X){if(Z.image=X,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,K),Z}}var l7=new m,d7=new T8,X8=new m;class V6 extends lJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new XJ,this.projectionMatrix=new XJ,this.projectionMatrixInverse=new XJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(l7,d7,X8),X8.x===1&&X8.y===1&&X8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(l7,d7,X8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let K=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(l7,d7,X8),X8.x===1&&X8.y===1&&X8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(l7,d7,X8.set(1,1,1)).invert();return K}clone(){return new this.constructor().copy(this)}}var h8=new m,XZ=new l0,YZ=new l0;class fJ extends V6{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=n7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(x6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return n7*2*Math.atan(Math.tan(x6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){h8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(h8.x,h8.y).multiplyScalar(-J/h8.z),h8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(h8.x,h8.y).multiplyScalar(-J/h8.z)}getViewSize(J,Q){return this.getViewBounds(J,XZ,YZ),Q.subVectors(YZ,XZ)}setViewOffset(J,Q,$,K,Z,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(x6*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:U}=W;Z+=W.offsetX*K/Y,Q-=W.offsetY*$/U,K*=W.width/Y,$*=W.height/U}let X=this.filmOffset;if(X!==0)Z+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class y$ extends V6{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,W=$+J,X=K+Q,Y=K-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=U*this.view.offsetX,W=Z+U*this.view.width,X-=H*this.view.offsetY,Y=X-H*this.view.height}this.projectionMatrix.makeOrthographic(Z,W,X,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var w9=-90,C9=1;class X7 extends lJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new fJ(w9,C9,J,Q);K.layers=this.layers,this.add(K);let Z=new fJ(w9,C9,J,Q);Z.layers=this.layers,this.add(Z);let W=new fJ(w9,C9,J,Q);W.layers=this.layers,this.add(W);let X=new fJ(w9,C9,J,Q);X.layers=this.layers,this.add(X);let Y=new fJ(w9,C9,J,Q);Y.layers=this.layers,this.add(Y);let U=new fJ(w9,C9,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,W,X,Y]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,W,X,Y,U,H]=this.children,q=J.getRenderTarget(),N=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let O=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.mipmapsAutoUpdate=O,J.setRenderTarget($,5,K),M&&J.autoClear===!1)J.clearDepth();J.render(Q,H),J.setRenderTarget(q,N,G),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class v$ extends fJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var f$="\\[\\]\\.:\\/",eX=new RegExp("["+f$+"]","g"),b$="[^"+f$+"]",JY="[^"+f$.replace("\\.","")+"]",QY=/((?:WC+[\/:])*)/.source.replace("WC",b$),$Y=/(WCOD+)?/.source.replace("WCOD",JY),KY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",b$),ZY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",b$),WY=new RegExp("^"+QY+$Y+KY+ZY+"$"),XY=["material","materials","bones","map"],u7=["__proto__","constructor","prototype"];class FW{constructor(J,Q,$){let K=$||JJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class JJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||JJ.parseTrackName(Q),this.node=JJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new JJ(J,Q,$);else return new JJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(eX,"")}static parseTrackName(J){let Q=WY.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(XY.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let W=0;W<Z.length;W++){let X=Z[W];if(X.name===Q||X.uuid===Q)return X;let Y=$(X.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=JJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){b0("PropertyBinding: No target node found for track: "+this.path+".");return}if(u7.includes($)||u7.includes(Q.objectIndex)||u7.includes(K)||u7.includes(Z)){f0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){f0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){f0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){f0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let H=0;H<J.length;H++)if(J[H].name===U){U=H;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){f0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){f0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){f0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){f0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let W=J[K];if(W===void 0){let U=Q.nodeName;f0("PropertyBinding: Trying to update property for track: "+U+"."+K+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){f0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){f0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}if(W[Z]===void 0){f0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=Z}else if(W.fromArray!==void 0&&W.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))Y=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}JJ.Composite=FW;JJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};JJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};JJ.prototype.GetterByBindingType=[JJ.prototype._getValue_direct,JJ.prototype._getValue_array,JJ.prototype._getValue_arrayElement,JJ.prototype._getValue_toArray];JJ.prototype.SetterByBindingTypeAndVersioning=[[JJ.prototype._setValue_direct,JJ.prototype._setValue_direct_setNeedsUpdate,JJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[JJ.prototype._setValue_array,JJ.prototype._setValue_array_setNeedsUpdate,JJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[JJ.prototype._setValue_arrayElement,JJ.prototype._setValue_arrayElement_setNeedsUpdate,JJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[JJ.prototype._setValue_fromArray,JJ.prototype._setValue_fromArray_setNeedsUpdate,JJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CN=new Float32Array(1);class DW{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}function h$(J,Q,$,K){let Z=YY(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function YY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)b0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function hW(){let J=null,Q=!1,$=null,K=null;function Z(W,X){K=J.requestAnimationFrame(Z),$(W,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function UY(J){let Q=new WeakMap;function $(U,H){let{array:q,usage:N}=U,G=q.byteLength,D=J.createBuffer();J.bindBuffer(H,D),J.bufferData(H,q,N),U.onUploadCallback();let O;if(q instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array<"u"&&q instanceof Float16Array)O=J.HALF_FLOAT;else if(q instanceof Uint16Array)O=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)O=J.SHORT;else if(q instanceof Uint32Array)O=J.UNSIGNED_INT;else if(q instanceof Int32Array)O=J.INT;else if(q instanceof Int8Array)O=J.BYTE;else if(q instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:D,type:O,bytesPerElement:q.BYTES_PER_ELEMENT,version:U.version,size:G}}function K(U,H,q){let{array:N,updateRanges:G}=H;if(J.bindBuffer(q,U),G.length===0)J.bufferSubData(q,0,N);else{G.sort(Z);let D=0;for(let O=1;O<G.length;O++){let M=G[D],F=G[O];if(F.start<=M.start+M.count+1)M.count=Math.max(M.count,F.start+F.count-M.start);else++D,G[D]=F}G.length=D+1;for(let O=0,M=G.length;O<M;O++){let F=G[O];J.bufferSubData(q,F.start*N.BYTES_PER_ELEMENT,N,F.start,F.count)}H.clearUpdateRanges()}H.onUploadCallback()}function Z(U,H){return U.start-H.start}function W(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function X(U){if(U.isInterleavedBufferAttribute)U=U.data;let H=Q.get(U);if(H)J.deleteBuffer(H.buffer),Q.delete(U)}function Y(U,H){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let N=Q.get(U);if(!N||N.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let q=Q.get(U);if(q===void 0)Q.set(U,$(U,H));else if(q.version<U.version){if(q.size!==U.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(q.buffer,U,H),q.version=U.version}}return{get:W,remove:X,update:Y}}var HY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GY=`#ifdef USE_ALPHAHASH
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
#endif`,NY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,EY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DY=`#ifdef USE_AOMAP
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
#endif`,OY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RY=`#ifdef USE_BATCHING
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
#endif`,kY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,LY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MY=`#ifdef USE_IRIDESCENCE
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
#endif`,BY=`#ifdef USE_BUMPMAP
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
#endif`,IY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,AY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_Y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,TY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,SY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jY=`#define PI 3.141592653589793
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
} // validated`,yY=`vec3 transformedNormal = objectNormal;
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
#endif`,vY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xY="gl_FragColor = linearToOutputTexel( gl_FragColor );",gY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pY=`#ifdef USE_ENVMAP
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
#endif`,mY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lY=`#ifdef USE_ENVMAP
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
#endif`,dY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uY=`#ifdef USE_ENVMAP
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
#endif`,cY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oY=`#ifdef USE_GRADIENTMAP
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
}`,aY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eY=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,JU=`#ifdef USE_ANISOTROPY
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
#endif`,QU=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$U=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,KU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ZU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WU=`PhysicalMaterial material;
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
#endif`,XU=`uniform sampler2D dfgLUT;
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
}`,YU=`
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
#endif`,UU=`#if defined( RE_IndirectDiffuse )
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
#endif`,HU=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GU=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kU=`#if defined( USE_POINTS_UV )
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
#endif`,VU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MU=`#if defined( USE_MORPHCOLORS )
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
#endif`,BU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IU=`#ifdef USE_MORPHTARGETS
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
#endif`,AU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,CU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,PU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_U=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,SU=`#ifdef USE_NORMALMAP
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
#endif`,jU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sU=`float getShadowMask() {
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
}`,iU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oU=`#ifdef USE_SKINNING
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
#endif`,aU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rU=`#ifdef USE_SKINNING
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
#endif`,tU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,JH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$H=`#ifdef USE_TRANSMISSION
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
#endif`,KH=`#ifdef USE_TRANSMISSION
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
#endif`,ZH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,UH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HH=`uniform sampler2D t2D;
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
}`,GH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NH=`uniform float backgroundBlurriness;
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
}`,qH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FH=`#include <common>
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
}`,DH=`#if DEPTH_PACKING == 3200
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
}`,OH=`#define DISTANCE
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
}`,RH=`#define DISTANCE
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
}`,kH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LH=`uniform float scale;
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
}`,zH=`uniform vec3 diffuse;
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
}`,MH=`#include <common>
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
}`,BH=`uniform vec3 diffuse;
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
}`,IH=`#define LAMBERT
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
}`,AH=`#define LAMBERT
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
}`,wH=`#define MATCAP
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
}`,CH=`#define MATCAP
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
}`,PH=`#define NORMAL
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
}`,_H=`#define NORMAL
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
}`,TH=`#define PHONG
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
}`,SH=`#define PHONG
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
}`,jH=`#define STANDARD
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
}`,yH=`#define STANDARD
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
}`,vH=`#define TOON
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
}`,fH=`#define TOON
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
}`,bH=`uniform float size;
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
}`,hH=`uniform vec3 diffuse;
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
}`,xH=`#include <common>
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
}`,gH=`uniform vec3 color;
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
}`,pH=`uniform float rotation;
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
}`,mH=`uniform vec3 diffuse;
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
}`,d0={alphahash_fragment:HY,alphahash_pars_fragment:GY,alphamap_fragment:NY,alphamap_pars_fragment:qY,alphatest_fragment:EY,alphatest_pars_fragment:FY,aomap_fragment:DY,aomap_pars_fragment:OY,batching_pars_vertex:RY,batching_vertex:kY,begin_vertex:VY,beginnormal_vertex:LY,bsdfs:zY,iridescence_fragment:MY,bumpmap_pars_fragment:BY,clipping_planes_fragment:IY,clipping_planes_pars_fragment:AY,clipping_planes_pars_vertex:wY,clipping_planes_vertex:CY,color_fragment:PY,color_pars_fragment:_Y,color_pars_vertex:TY,color_vertex:SY,common:jY,defaultnormal_vertex:yY,displacementmap_pars_vertex:vY,displacementmap_vertex:fY,emissivemap_fragment:bY,emissivemap_pars_fragment:hY,colorspace_fragment:xY,colorspace_pars_fragment:gY,envmap_fragment:pY,envmap_common_pars_fragment:mY,envmap_pars_fragment:lY,envmap_pars_vertex:dY,envmap_physical_pars_fragment:JU,envmap_vertex:uY,fog_vertex:cY,fog_pars_vertex:nY,fog_fragment:sY,fog_pars_fragment:iY,gradientmap_pars_fragment:oY,lightmap_pars_fragment:aY,lights_lambert_fragment:rY,lights_lambert_pars_fragment:tY,lights_pars_begin:eY,lights_toon_fragment:QU,lights_toon_pars_fragment:$U,lights_phong_fragment:KU,lights_phong_pars_fragment:ZU,lights_physical_fragment:WU,lights_physical_pars_fragment:XU,lights_fragment_begin:YU,lights_fragment_maps:UU,lights_fragment_end:HU,lightprobes_pars_fragment:GU,logdepthbuf_fragment:NU,logdepthbuf_pars_fragment:qU,logdepthbuf_pars_vertex:EU,logdepthbuf_vertex:FU,map_fragment:DU,map_pars_fragment:OU,map_particle_fragment:RU,map_particle_pars_fragment:kU,metalnessmap_fragment:VU,metalnessmap_pars_fragment:LU,morphinstance_vertex:zU,morphcolor_vertex:MU,morphnormal_vertex:BU,morphtarget_pars_vertex:IU,morphtarget_vertex:AU,normal_fragment_begin:wU,normal_fragment_maps:CU,normal_pars_fragment:PU,normal_pars_vertex:_U,normal_vertex:TU,normalmap_pars_fragment:SU,clearcoat_normal_fragment_begin:jU,clearcoat_normal_fragment_maps:yU,clearcoat_pars_fragment:vU,iridescence_pars_fragment:fU,opaque_fragment:bU,packing:hU,premultiplied_alpha_fragment:xU,project_vertex:gU,dithering_fragment:pU,dithering_pars_fragment:mU,roughnessmap_fragment:lU,roughnessmap_pars_fragment:dU,shadowmap_pars_fragment:uU,shadowmap_pars_vertex:cU,shadowmap_vertex:nU,shadowmask_pars_fragment:sU,skinbase_vertex:iU,skinning_pars_vertex:oU,skinning_vertex:aU,skinnormal_vertex:rU,specularmap_fragment:tU,specularmap_pars_fragment:eU,tonemapping_fragment:JH,tonemapping_pars_fragment:QH,transmission_fragment:$H,transmission_pars_fragment:KH,uv_pars_fragment:ZH,uv_pars_vertex:WH,uv_vertex:XH,worldpos_vertex:YH,background_vert:UH,background_frag:HH,backgroundCube_vert:GH,backgroundCube_frag:NH,cube_vert:qH,cube_frag:EH,depth_vert:FH,depth_frag:DH,distance_vert:OH,distance_frag:RH,equirect_vert:kH,equirect_frag:VH,linedashed_vert:LH,linedashed_frag:zH,meshbasic_vert:MH,meshbasic_frag:BH,meshlambert_vert:IH,meshlambert_frag:AH,meshmatcap_vert:wH,meshmatcap_frag:CH,meshnormal_vert:PH,meshnormal_frag:_H,meshphong_vert:TH,meshphong_frag:SH,meshphysical_vert:jH,meshphysical_frag:yH,meshtoon_vert:vH,meshtoon_frag:fH,points_vert:bH,points_frag:hH,shadow_vert:xH,shadow_frag:gH,sprite_vert:pH,sprite_frag:mH};class I6 extends sJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new F6(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new iJ(5,5,5),Z=new K8({name:"CubemapFromEquirect",uniforms:X9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:bJ,blending:r8});Z.uniforms.tEquirect.value=Q;let W=new HJ(K,Z),X=Q.minFilter;if(Q.minFilter===f9)Q.minFilter=nJ;return new X7(1,10,this).update(J,W),Q.minFilter=X,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,K);J.setRenderTarget(Z)}}class m${constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new X7(1,10,null),this._boxMesh=new HJ(new iJ(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===t8||J.mapping===g8){if(this._cubemapMaterial===null)this._cubemapMaterial=RW(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=OW(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=RW(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=OW(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function M6(J,Q,$){return new I6(J,{minFilter:f9,generateMipmaps:Q,type:F8,colorSpace:X$,depthBuffer:$})}function b9(J,Q,$){return new K8({name:J,uniforms:Q,vertexShader:d0.cube_vert,fragmentShader:$,side:bJ,blending:r8,depthTest:!1,depthWrite:!1})}function OW(J){return b9(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function RW(J){return b9(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lH=256,kW=256,dH=512;class xW{constructor(J){this._cubeMapGenerator=new m$(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let K=Q*9-1,Z=(K<0?Math.max(K+1,0):Math.pow(2,K))/64,W=Math.min(Math.max(Z6(6/Z),16),lH),X=Math.min(2*W,kW),Y=2/X,U=2/W,H=Math.max(Math.sqrt(Math.max(Z*Z-U*U/3-Y*Y/6,0)),0.25*U);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=M6(W,!1,!1),$.texture.minFilter=nJ;let q=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=uH();let N=this._blurMaterial.uniforms;return N.envMap.value=q.texture,N.falloff.value=-0.5/(H*H),N.level.value=Math.log2(q.width/X),N.sourceSize.value=X,N.radius.value=W>16?Math.ceil(4*H/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,K=J.mapping===t8||J.mapping===g8?Q[0].width||Q[0].image.width:Q.width/8,Z=Math.min(Math.max(Z6(K),kW),dH);if(this._sourceTarget!==null&&this._sourceTarget.width!==Z)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=M6(Z,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function uH(){return b9("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var k0={common:{diffuse:{value:new p0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new g0},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new g0}},envmap:{envMap:{value:null},envMapRotation:{value:new g0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new g0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new g0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new g0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new g0},normalScale:{value:new l0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new g0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new g0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new g0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new g0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new p0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new p0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0},uvTransform:{value:new g0}},sprite:{diffuse:{value:new p0(16777215)},opacity:{value:1},center:{value:new l0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new g0},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0}}},R8={basic:{uniforms:_J([k0.common,k0.specularmap,k0.envmap,k0.aomap,k0.lightmap,k0.fog]),vertexShader:d0.meshbasic_vert,fragmentShader:d0.meshbasic_frag},lambert:{uniforms:_J([k0.common,k0.specularmap,k0.envmap,k0.aomap,k0.lightmap,k0.emissivemap,k0.bumpmap,k0.normalmap,k0.displacementmap,k0.fog,k0.lights,{emissive:{value:new p0(0)},envMapIntensity:{value:1}}]),vertexShader:d0.meshlambert_vert,fragmentShader:d0.meshlambert_frag},phong:{uniforms:_J([k0.common,k0.specularmap,k0.envmap,k0.aomap,k0.lightmap,k0.emissivemap,k0.bumpmap,k0.normalmap,k0.displacementmap,k0.fog,k0.lights,{emissive:{value:new p0(0)},specular:{value:new p0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:d0.meshphong_vert,fragmentShader:d0.meshphong_frag},standard:{uniforms:_J([k0.common,k0.envmap,k0.aomap,k0.lightmap,k0.emissivemap,k0.bumpmap,k0.normalmap,k0.displacementmap,k0.roughnessmap,k0.metalnessmap,k0.fog,k0.lights,{emissive:{value:new p0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:d0.meshphysical_vert,fragmentShader:d0.meshphysical_frag},toon:{uniforms:_J([k0.common,k0.aomap,k0.lightmap,k0.emissivemap,k0.bumpmap,k0.normalmap,k0.displacementmap,k0.gradientmap,k0.fog,k0.lights,{emissive:{value:new p0(0)}}]),vertexShader:d0.meshtoon_vert,fragmentShader:d0.meshtoon_frag},matcap:{uniforms:_J([k0.common,k0.bumpmap,k0.normalmap,k0.displacementmap,k0.fog,{matcap:{value:null}}]),vertexShader:d0.meshmatcap_vert,fragmentShader:d0.meshmatcap_frag},points:{uniforms:_J([k0.points,k0.fog]),vertexShader:d0.points_vert,fragmentShader:d0.points_frag},dashed:{uniforms:_J([k0.common,k0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:d0.linedashed_vert,fragmentShader:d0.linedashed_frag},depth:{uniforms:_J([k0.common,k0.displacementmap]),vertexShader:d0.depth_vert,fragmentShader:d0.depth_frag},normal:{uniforms:_J([k0.common,k0.bumpmap,k0.normalmap,k0.displacementmap,{opacity:{value:1}}]),vertexShader:d0.meshnormal_vert,fragmentShader:d0.meshnormal_frag},sprite:{uniforms:_J([k0.sprite,k0.fog]),vertexShader:d0.sprite_vert,fragmentShader:d0.sprite_frag},background:{uniforms:{uvTransform:{value:new g0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:d0.background_vert,fragmentShader:d0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new g0}},vertexShader:d0.backgroundCube_vert,fragmentShader:d0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:d0.cube_vert,fragmentShader:d0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:d0.equirect_vert,fragmentShader:d0.equirect_frag},distance:{uniforms:_J([k0.common,k0.displacementmap,{referencePosition:{value:new m},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:d0.distance_vert,fragmentShader:d0.distance_frag},shadow:{uniforms:_J([k0.lights,k0.fog,{color:{value:new p0(0)},opacity:{value:1}}]),vertexShader:d0.shadow_vert,fragmentShader:d0.shadow_frag}};R8.physical={uniforms:_J([R8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new g0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new g0},clearcoatNormalScale:{value:new l0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new g0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new g0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new g0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new g0},sheen:{value:0},sheenColor:{value:new p0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new g0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new g0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new g0},transmissionSamplerSize:{value:new l0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new g0},attenuationDistance:{value:0},attenuationColor:{value:new p0(0)},specularColor:{value:new p0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new g0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new g0},anisotropyVector:{value:new l0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new g0}}]),vertexShader:d0.meshphysical_vert,fragmentShader:d0.meshphysical_frag};var L6={r:0,b:0,g:0},cH=new XJ,gW=new g0;gW.set(-1,0,0,0,1,0,0,0,1);function nH(J,Q,$,K,Z,W){let X=new p0(0),Y=Z===!0?0:1,U,H,q=null,N=0,G=null,D=new WeakMap,O=null;function M(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let E=w.mapping;if((E===t8||E===g8||E===r9||E===t9)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=F(A);else w=Q.get(w)}return w}function F(A){let w=A.background,E=D.get(A);if(E===void 0)E={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){E.texture.removeEventListener("dispose",E.onTextureDispose),E.texture=null,E.renderTarget.dispose(),E.renderTarget=null}},D.set(A,E);let L=A.backgroundBlurriness;if(E.texture!==w||E.version!==w.pmremVersion||E.blurriness!==L){let _=w.image;if(!(_&&(w.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;if(O===null)O=new xW(J);if(E.renderTarget=O.fromTexture(w,L,E.renderTarget),E.texture!==w){if(E.texture!==null)E.texture.removeEventListener("dispose",E.onTextureDispose);w.addEventListener("dispose",E.onTextureDispose),E.texture=w}E.version=w.pmremVersion,E.blurriness=L}return E.renderTarget.texture}function R(A){let w=!1,E=M(A);if(E===null)C(X,Y);else if(E&&E.isColor)C(E,1),w=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(L==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||w)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function I(A,w){let E=M(w);if(E&&E.isCubeTexture){if(H===void 0)H=new HJ(new iJ(1,1,1),new K8({name:"BackgroundCubeMaterial",uniforms:X9(R8.backgroundCube.uniforms),vertexShader:R8.backgroundCube.vertexShader,fragmentShader:R8.backgroundCube.fragmentShader,side:bJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),H.geometry.deleteAttribute("uv"),H.onBeforeRender=function(L,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(H.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(H);if(H.material.uniforms.envMap.value=E,H.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,H.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,H.material.uniforms.backgroundRotation.value.setFromMatrix4(cH.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1)H.material.uniforms.backgroundRotation.value.premultiply(gW);if(H.material.toneMapped=i0.getTransfer(E.colorSpace)!==$J,q!==E||N!==E.version||G!==J.toneMapping)H.material.needsUpdate=!0,q=E,N=E.version,G=J.toneMapping;H.layers.enableAll(),A.unshift(H,H.geometry,H.material,0,0,null)}else if(E&&E.isTexture){if(U===void 0)U=new HJ(new oJ(2,2),new K8({name:"BackgroundMaterial",uniforms:X9(R8.background.uniforms),vertexShader:R8.background.vertexShader,fragmentShader:R8.background.fragmentShader,side:y9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(U);if(U.material.uniforms.t2D.value=E,U.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,U.material.toneMapped=i0.getTransfer(E.colorSpace)!==$J,E.matrixAutoUpdate===!0)E.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(E.matrix),q!==E||N!==E.version||G!==J.toneMapping)U.material.needsUpdate=!0,q=E,N=E.version,G=J.toneMapping;U.layers.enableAll(),A.unshift(U,U.geometry,U.material,0,0,null)}}function C(A,w){A.getRGB(L6,V$(J)),$.buffers.color.setClear(L6.r,L6.g,L6.b,w,W)}function B(){if(H!==void 0)H.geometry.dispose(),H.material.dispose(),H=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(D=new WeakMap,O!==null)O.dispose(),O=null}return{getClearColor:function(){return X},setClearColor:function(A,w=1){X.set(A),Y=w,C(X,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(A){Y=A,C(X,Y)},render:R,addToRenderList:I,dispose:B}}function sH(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=G(null),W=Z,X=!1;function Y(j,d,b,x,o){let Q0=!1,g=N(j,x,b,d);if(W!==g)W=g,H(W.object);if(Q0=D(j,x,b,o),Q0)O(j,x,b,o);if(o!==null)Q.update(o,J.ELEMENT_ARRAY_BUFFER);if(Q0||X){if(X=!1,B(j,d,b,x),o!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(o).buffer)}}function U(){return J.createVertexArray()}function H(j){return J.bindVertexArray(j)}function q(j){return J.deleteVertexArray(j)}function N(j,d,b,x){let o=x.wireframe===!0,Q0=K[d.id];if(Q0===void 0)Q0={},K[d.id]=Q0;let g=j.isInstancedMesh===!0?j.id:0,$0=Q0[g];if($0===void 0)$0={},Q0[g]=$0;let n=$0[b.id];if(n===void 0)n={},$0[b.id]=n;let e=n[o];if(e===void 0)e=G(U()),n[o]=e;return e}function G(j){let d=[],b=[],x=[];for(let o=0;o<$;o++)d[o]=0,b[o]=0,x[o]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:d,enabledAttributes:b,attributeDivisors:x,object:j,attributes:{},index:null}}function D(j,d,b,x){let o=W.attributes,Q0=d.attributes,g=0,$0=b.getAttributes();for(let n in $0)if($0[n].location>=0){let M0=o[n],c=Q0[n];if(c===void 0){if(n==="instanceMatrix"&&j.instanceMatrix)c=j.instanceMatrix;if(n==="instanceColor"&&j.instanceColor)c=j.instanceColor}if(M0===void 0)return!0;if(M0.attribute!==c)return!0;if(c&&M0.data!==c.data)return!0;g++}if(W.attributesNum!==g)return!0;if(W.index!==x)return!0;return!1}function O(j,d,b,x){let o={},Q0=d.attributes,g=0,$0=b.getAttributes();for(let n in $0)if($0[n].location>=0){let M0=Q0[n];if(M0===void 0){if(n==="instanceMatrix"&&j.instanceMatrix)M0=j.instanceMatrix;if(n==="instanceColor"&&j.instanceColor)M0=j.instanceColor}let c={};if(c.attribute=M0,M0&&M0.data)c.data=M0.data;o[n]=c,g++}W.attributes=o,W.attributesNum=g,W.index=x}function M(){let j=W.newAttributes;for(let d=0,b=j.length;d<b;d++)j[d]=0}function F(j){R(j,0)}function R(j,d){let{newAttributes:b,enabledAttributes:x,attributeDivisors:o}=W;if(b[j]=1,x[j]===0)J.enableVertexAttribArray(j),x[j]=1;if(o[j]!==d)J.vertexAttribDivisor(j,d),o[j]=d}function I(){let{newAttributes:j,enabledAttributes:d}=W;for(let b=0,x=d.length;b<x;b++)if(d[b]!==j[b])J.disableVertexAttribArray(b),d[b]=0}function C(j,d,b,x,o,Q0,g){if(g===!0)J.vertexAttribIPointer(j,d,b,o,Q0);else J.vertexAttribPointer(j,d,b,x,o,Q0)}function B(j,d,b,x){M();let o=x.attributes,Q0=b.getAttributes(),g=d.defaultAttributeValues;for(let $0 in Q0){let n=Q0[$0];if(n.location>=0){let e=o[$0];if(e===void 0){if($0==="instanceMatrix"&&j.instanceMatrix)e=j.instanceMatrix;if($0==="instanceColor"&&j.instanceColor)e=j.instanceColor}if(e!==void 0){let{normalized:M0,itemSize:c}=e,f=Q.get(e);if(f===void 0)continue;let{buffer:y,type:J0,bytesPerElement:W0}=f,Y0=J0===J.INT||J0===J.UNSIGNED_INT||e.gpuType===BQ;if(e.isInterleavedBufferAttribute){let X0=e.data,S0=X0.isInterleavedBuffer===!0?X0.stride:X0.itemSize,_0=e.offset;if(X0.isInstancedInterleavedBuffer||X0.isInstancedBufferAttribute){for(let C0=0;C0<n.locationSize;C0++)R(n.location+C0,X0.meshPerAttribute);if(j.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=X0.meshPerAttribute*X0.count}else for(let C0=0;C0<n.locationSize;C0++)F(n.location+C0);J.bindBuffer(J.ARRAY_BUFFER,y);for(let C0=0;C0<n.locationSize;C0++)C(n.location+C0,c/n.locationSize,J0,M0,S0*W0,(_0+c/n.locationSize*C0)*W0,Y0)}else{if(e.isInstancedBufferAttribute){for(let X0=0;X0<n.locationSize;X0++)R(n.location+X0,e.meshPerAttribute);if(j.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=e.meshPerAttribute*e.count}else for(let X0=0;X0<n.locationSize;X0++)F(n.location+X0);J.bindBuffer(J.ARRAY_BUFFER,y);for(let X0=0;X0<n.locationSize;X0++)C(n.location+X0,c/n.locationSize,J0,M0,c*W0,c/n.locationSize*X0*W0,Y0)}}else if(g!==void 0){let M0=g[$0];if(M0!==void 0)switch(M0.length){case 2:J.vertexAttrib2fv(n.location,M0);break;case 3:J.vertexAttrib3fv(n.location,M0);break;case 4:J.vertexAttrib4fv(n.location,M0);break;default:J.vertexAttrib1fv(n.location,M0)}}}}I()}function A(){_();for(let j in K){let d=K[j];for(let b in d){let x=d[b];for(let o in x){let Q0=x[o];for(let g in Q0)q(Q0[g].object),delete Q0[g];delete x[o]}}delete K[j]}}function w(j){if(K[j.id]===void 0)return;let d=K[j.id];for(let b in d){let x=d[b];for(let o in x){let Q0=x[o];for(let g in Q0)q(Q0[g].object),delete Q0[g];delete x[o]}}delete K[j.id]}function E(j){for(let d in K){let b=K[d];for(let x in b){let o=b[x];if(o[j.id]===void 0)continue;let Q0=o[j.id];for(let g in Q0)q(Q0[g].object),delete Q0[g];delete o[j.id]}}}function L(j){for(let d in K){let b=K[d],x=j.isInstancedMesh===!0?j.id:0,o=b[x];if(o===void 0)continue;for(let Q0 in o){let g=o[Q0];for(let $0 in g)q(g[$0].object),delete g[$0];delete o[Q0]}if(delete b[x],Object.keys(b).length===0)delete K[d]}}function _(){if(v(),X=!0,W===Z)return;W=Z,H(W.object)}function v(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:_,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:L,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:F,disableUnusedAttributes:I}}function iH(J,Q,$){let K;function Z(U){K=U}function W(U,H){J.drawArrays(K,U,H),$.update(H,K,1)}function X(U,H,q){if(q===0)return;J.drawArraysInstanced(K,U,H,q),$.update(H,K,q)}function Y(U,H,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,U,0,H,0,q);let G=0;for(let D=0;D<q;D++)G+=H[D];$.update(G,K,1)}this.setMode=Z,this.render=W,this.renderInstances=X,this.renderMultiDraw=Y}function oH(J,Q,$,K){let Z;function W(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let E=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function X(E){if(E!==C8&&K.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(E){let L=E===F8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(E!==$8&&E!==E8&&!L&&K.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(E){if(E==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";E="mediump"}if(E==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=$.precision!==void 0?$.precision:"highp",q=U(H);if(q!==H)b0("WebGLRenderer:",H,"not supported, using",q,"instead."),H=q;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)b0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)b0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),I=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),C=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=J.getParameter(J.MAX_SAMPLES),w=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:U,textureFormatReadable:X,textureTypeReadable:Y,precision:H,logarithmicDepthBuffer:G,reversedDepthBuffer:N,maxTextures:D,maxVertexTextures:O,maxTextureSize:M,maxCubemapSize:F,maxAttributes:R,maxVertexUniforms:I,maxVaryings:C,maxFragmentUniforms:B,maxSamples:A,samples:w}}function aH(J){let Q=this,$=null,K=0,Z=!1,W=!1,X=new Y8,Y=new g0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(N,G){let D=N.length!==0||G||K!==0||Z;return Z=G,K=N.length,D},this.beginShadows=function(){W=!0,q(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(N,G){$=q(N,G,0)},this.setState=function(N,G,D){let{clippingPlanes:O,clipIntersection:M,clipShadows:F}=N,R=J.get(N);if(!Z||O===null||O.length===0||W&&!F)if(W)q(null);else H();else{let I=W?0:K,C=I*4,B=R.clippingState||null;U.value=B,B=q(O,G,C,D);for(let A=0;A!==C;++A)B[A]=$[A];R.clippingState=B,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=I}};function H(){if(U.value!==$)U.value=$,U.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function q(N,G,D,O){let M=N!==null?N.length:0,F=null;if(M!==0){if(F=U.value,O!==!0||F===null){let R=D+M*4,I=G.matrixWorldInverse;if(Y.getNormalMatrix(I),F===null||F.length<R)F=new Float32Array(R);for(let C=0,B=D;C!==M;++C,B+=4)X.copy(N[C]).applyMatrix4(I,Y),X.normal.toArray(F,B),F[B+3]=X.constant}U.value=F,U.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,F}}var VW=256,rH=3,tH=20,pW=256,mW=16,eH=3,J5=new m,Q5=new p0;class B6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new m$(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:W=256,position:X=J5}=Z,Y=this._renderer;this._setSize(W);let U=this._allocateTarget(),H=this._getSourceTarget(!0);if(Q>0)H.texture.mipmapsAutoUpdate=!1;let{autoClear:q,autoClearColor:N,autoClearDepth:G,autoClearStencil:D}=Y,O=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,O===null)J.background=Y.getClearColor(Q5);let M=new X7($,K,H);if(M.position.copy(X),M.update(Y,J),Y.autoClear=q,Y.autoClearColor=N,Y.autoClearDepth=G,Y.autoClearStencil=D,J.background=O,Q>0)H.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(VW,Z6(J))}_fromTexture(J,Q){if(J.mapping===t8||J.mapping===g8)this._setSize(J.image.length===0?VW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=M6(J,!1,!1),$=Math.log2(J)-rH;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=M6(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=$5(),this._integrationMaterial=K5();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/mW);for(let W=0;W<=$;W++){let X=B6.lodToRoughness(W,$);if(W>$-eH)Z.roughness.value=X,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let Y=X>0?Math.log2(Q)+0.5*Math.log2(6/(pW*Math.pow(X,4)))+0.5:0;K.roughness.value=X,K.lodBias.value=Y,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=Z5();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._cubeMapGenerator.render(J,0,$),K.envMap.value=J.texture,this._cubeMapGenerator.render(Z,0,$)}}function $5(){return b9("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pW}u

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
	`)}function K5(){return b9("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mW}},`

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
	`)}function Z5(){return b9("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tH}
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
	`)}function W5(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(G,D=!1){if(G===null||G===void 0)return null;if(D)return X(G);return W(G)}function W(G){if(G&&G.isTexture){let D=G.mapping;if(D===r9||D===t9)if(Q.has(G)){let O=Q.get(G).texture;return Y(O,G.mapping)}else{let O=G.image;if(O&&O.height>0){let M=new I6(O.height);return M.fromEquirectangularTexture(J,G),Q.set(G,M),G.addEventListener("dispose",H),Y(M.texture,G.mapping)}else return null}}return G}function X(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let D=G.mapping,O=D===r9||D===t9,M=D===t8||D===g8;if(O||M){let F=$.get(G),R=F!==void 0?F.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==R){if(K===null)K=new B6(J);return F=O?K.fromEquirectangular(G,F):K.fromCubemap(G,F),F.texture.pmremVersion=G.pmremVersion,$.set(G,F),F.texture}else if(F!==void 0)return F.texture;else{let I=G.image;if(O&&I&&I.height>0||M&&I&&U(I)){if(K===null)K=new B6(J);return F=O?K.fromEquirectangular(G):K.fromCubemap(G),F.texture.pmremVersion=G.pmremVersion,$.set(G,F),G.addEventListener("dispose",q),F.texture}else return null}}}return G}function Y(G,D){if(D===r9)G.mapping=t8;else if(D===t9)G.mapping=g8;return G}function U(G){let D=0,O=6;for(let M=0;M<O;M++)if(G[M]!==void 0)D++;return D===O}function H(G){let D=G.target;D.removeEventListener("dispose",H);let O=Q.get(D);if(O!==void 0)Q.delete(D),O.dispose()}function q(G){let D=G.target;D.removeEventListener("dispose",q);let O=$.get(D);if(O!==void 0)$.delete(D),O.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:N}}function X5(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)H8("WebGLRenderer: "+K+" extension not supported.");return Z}}}function Y5(J,Q,$,K){let Z={},W=new WeakMap,X=new FinalizationRegistry((O)=>delete Z[O]);function Y(O){U(O.target)}function U(O){if(O.index!==null)Q.remove(O.index);for(let F in O.attributes)Q.remove(O.attributes[F]);O.removeEventListener("dispose",Y),delete Z[O.id],X.unregister(O);let M=W.get(O);if(M)Q.remove(M),W.delete(O);if(K.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;$.memory.geometries--}function H(O,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Z[M.id]=new WeakRef(M),X.register(M,M.id,M),$.memory.geometries++,M}function q(O){let M=O.attributes;for(let F in M)Q.update(M[F],J.ARRAY_BUFFER)}function N(O){let M=O.index,F=O.attributes.position,R=0;if(F===void 0)return;let I=M!==null?M.count:F.count-1,B=new(F.count>=65535?G6:H6)(Math.ceil(I/3)*6,1),A=B.array;if(M!==null){let E=M.array;R=M.version;for(let L=0,_=0;L<I;L+=3){let v=E[L+0],j=E[L+1],d=E[L+2];A[_++]=v,A[_++]=j,A[_++]=j,A[_++]=d,A[_++]=d,A[_++]=v}}else{R=F.version;for(let E=0,L=0;E<I;E+=3){let _=E+0,v=E+1,j=E+2;A[L++]=_,A[L++]=v,A[L++]=v,A[L++]=j,A[L++]=j,A[L++]=_}}B.version=R;let w=W.get(O);if(w)Q.remove(w);W.set(O,B)}function G(O){let M=W.get(O);if(M){let F=O.index;if(F!==null){if(M.version<F.version)N(O)}}else N(O);return W.get(O)}function D(){for(let O in Z){let M=Z[O].deref();if(M!==void 0)U(M)}}return{get:H,update:q,getWireframeAttribute:G,dispose:D}}function U5(J,Q,$){let K;function Z(N){K=N}let W,X;function Y(N){W=N.type,X=N.bytesPerElement}function U(N,G){J.drawElements(K,G,W,N*X),$.update(G,K,1)}function H(N,G,D){if(D===0)return;J.drawElementsInstanced(K,G,W,N*X,D),$.update(G,K,D)}function q(N,G,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,G,0,W,N,0,D);let M=0;for(let F=0;F<D;F++)M+=G[F];$.update(M,K,1)}this.setMode=Z,this.setIndex=Y,this.render=U,this.renderInstances=H,this.renderMultiDraw=q}function H5(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(W,X,Y){switch($.calls++,X){case J.TRIANGLES:$.triangles+=Y*(W/3);break;case J.LINES:$.lines+=Y*(W/2);break;case J.LINE_STRIP:$.lines+=Y*(W-1);break;case J.LINE_LOOP:$.lines+=Y*W;break;case J.POINTS:$.points+=Y*W;break;default:f0("WebGLInfo: Unknown draw mode:",X);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function G5(J,Q,$){let K=new WeakMap,Z=new YJ;function W(X,Y,U){let H=X.morphTargetInfluences,q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=q!==void 0?q.length:0,G=K.get(Y);if(G===void 0||G.count!==N){let _=function(){E.dispose(),K.delete(Y),Y.removeEventListener("dispose",_)};if(G!==void 0)G.texture.dispose();let D=Y.morphAttributes.position!==void 0,O=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,F=Y.morphAttributes.position||[],R=Y.morphAttributes.normal||[],I=Y.morphAttributes.color||[],C=0;if(D===!0)C=1;if(O===!0)C=2;if(M===!0)C=3;let B=Y.attributes.position.count*C,A=1;if(B>Q.maxTextureSize)A=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let w=new Float32Array(B*A*4*N),E=new X6(w,B,A,N);E.type=E8,E.needsUpdate=!0;let L=C*4;for(let v=0;v<N;v++){let j=F[v],d=R[v],b=I[v],x=B*A*4*v;for(let o=0;o<j.count;o++){let Q0=o*L;if(D===!0)Z.fromBufferAttribute(j,o),w[x+Q0+0]=Z.x,w[x+Q0+1]=Z.y,w[x+Q0+2]=Z.z,w[x+Q0+3]=0;if(O===!0)Z.fromBufferAttribute(d,o),w[x+Q0+4]=Z.x,w[x+Q0+5]=Z.y,w[x+Q0+6]=Z.z,w[x+Q0+7]=0;if(M===!0)Z.fromBufferAttribute(b,o),w[x+Q0+8]=Z.x,w[x+Q0+9]=Z.y,w[x+Q0+10]=Z.z,w[x+Q0+11]=b.itemSize===4?Z.w:1}}G={count:N,texture:E,size:new l0(B,A)},K.set(Y,G),Y.addEventListener("dispose",_)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let D=0;for(let M=0;M<H.length;M++)D+=H[M];let O=Y.morphTargetsRelative?1:1-D;U.getUniforms().setValue(J,"morphTargetBaseInfluence",O),U.getUniforms().setValue(J,"morphTargetInfluences",H)}U.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:W}}function N5(J,Q,$,K,Z){let W=new WeakMap;function X(H){let q=Z.render.frame,N=H.geometry,G=Q.get(H,N);if(W.get(G)!==q)Q.update(G),W.set(G,q);if(H.isInstancedMesh){if(H.hasEventListener("dispose",U)===!1)H.addEventListener("dispose",U);if(W.get(H)!==q){if($.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)$.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,q)}}if(H.isSkinnedMesh){let D=H.skeleton;if(W.get(D)!==q)D.update(),W.set(D,q)}return G}function Y(){W=new WeakMap}function U(H){let q=H.target;if(q.removeEventListener("dispose",U),K.releaseStatesOfObject(q),$.remove(q.instanceMatrix),q.instanceColor!==null)$.remove(q.instanceColor)}return{update:X,dispose:Y}}var q5={[DQ]:"LINEAR_TONE_MAPPING",[OQ]:"REINHARD_TONE_MAPPING",[RQ]:"CINEON_TONE_MAPPING",[kQ]:"ACES_FILMIC_TONE_MAPPING",[LQ]:"AGX_TONE_MAPPING",[zQ]:"NEUTRAL_TONE_MAPPING",[VQ]:"CUSTOM_TONE_MAPPING"};function E5(J,Q,$,K,Z,W){let X=new sJ(Q,$,{type:J,depthBuffer:Z,stencilBuffer:W,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,U=null,H=null,q=new jJ;q.setAttribute("position",new zJ([-1,3,0,-1,-1,0,3,-1,0],3)),q.setAttribute("uv",new zJ([0,2,0,0,2,0],2));let N=new L$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new HJ(q,N),D=new y$(-1,1,1,-1,0,1),O=null,M=null,F=!1,R,I=null,C=[],B=!1,A=performance.now();this.setSize=function(w,E){if(X.setSize(w,E),Y!==null)Y.setSize(w,E);if(U!==null)U.setSize(w,E);for(let L=0;L<C.length;L++){let _=C[L];if(_.setSize)_.setSize(w,E)}},this.setEffects=function(w){C=w,B=C.length>0&&C[0].isRenderPass===!0;let{width:E,height:L}=X;if(C.length>0&&Y===null)Y=new sJ(E,L,{type:F8,depthBuffer:!1,stencilBuffer:!1}),U=new sJ(E,L,{type:F8,depthBuffer:!1,stencilBuffer:!1});let _=Z===!0&&C.some((v)=>v.needsDepthTexture===!0);if(_!==(X.depthTexture!==null)){if(_===!0&&H===null){if(H=new m8(E,L),W===!0)H.format=P8,H.type=e8}X.dispose(),X.depthTexture=_?H:null,X.resolveDepthBuffer=_,X.storeMultisampledDepthBuffer=_}for(let v=0;v<C.length;v++){let j=C[v];if(j.setSize)j.setSize(E,L);if(_&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(H)}},this.begin=function(w,E){if(F)return!1;if(w.toneMapping===q8&&C.length===0)return!1;if(I=E,E!==null){let{width:L,height:_}=E;if(X.width!==L||X.height!==_)this.setSize(L,_)}if(B===!1)w.setRenderTarget(X);return R=w.toneMapping,w.toneMapping=q8,!0},this.hasRenderPass=function(){return B},this.end=function(w){w.toneMapping=R,F=!0;let E=performance.now(),L=(E-A)/1000;A=E;let _=X,v=Y;for(let j=0;j<C.length;j++){let d=C[j];if(d.enabled===!1)continue;if(d.render(w,v,_,L),d.needsSwap!==!1)_=v,v=v===Y?U:Y}if(O!==w.outputColorSpace||M!==w.toneMapping){if(O=w.outputColorSpace,M=w.toneMapping,N.defines={},i0.getTransfer(O)===$J)N.defines.SRGB_TRANSFER="";let j=q5[M];if(j)N.defines[j]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(I),w.render(G,D),I=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(X.dispose(),Y!==null)Y.dispose();if(U!==null)U.dispose();if(H!==null)H.dispose();q.dispose(),N.dispose()}}var lW=new MJ,dW=new m8(1,1),uW=new D6(1),cW=new X6,nW=new D$,sW=new F6,LW=[],zW=[],MW=new Float32Array(16),BW=new Float32Array(9),IW=new Float32Array(4);function h9(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,W=LW[Z];if(W===void 0)W=new Float32Array(Z),LW[Z]=W;if(Q!==0){K.toArray(W,0);for(let X=1,Y=0;X!==Q;++X)Y+=$,J[X].toArray(W,Y)}return W}function RJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function kJ(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function A6(J,Q){let $=zW[Q];if($===void 0)$=new Int32Array(Q),zW[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function F5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function D5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(RJ($,Q))return;J.uniform2fv(this.addr,Q),kJ($,Q)}}function O5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(RJ($,Q))return;J.uniform3fv(this.addr,Q),kJ($,Q)}}function R5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(RJ($,Q))return;J.uniform4fv(this.addr,Q),kJ($,Q)}}function k5(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(RJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),kJ($,Q)}else{if(RJ($,K))return;IW.set(K),J.uniformMatrix2fv(this.addr,!1,IW),kJ($,K)}}function V5(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(RJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),kJ($,Q)}else{if(RJ($,K))return;BW.set(K),J.uniformMatrix3fv(this.addr,!1,BW),kJ($,K)}}function L5(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(RJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),kJ($,Q)}else{if(RJ($,K))return;MW.set(K),J.uniformMatrix4fv(this.addr,!1,MW),kJ($,K)}}function z5(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function M5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(RJ($,Q))return;J.uniform2iv(this.addr,Q),kJ($,Q)}}function B5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(RJ($,Q))return;J.uniform3iv(this.addr,Q),kJ($,Q)}}function I5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(RJ($,Q))return;J.uniform4iv(this.addr,Q),kJ($,Q)}}function A5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function w5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(RJ($,Q))return;J.uniform2uiv(this.addr,Q),kJ($,Q)}}function C5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(RJ($,Q))return;J.uniform3uiv(this.addr,Q),kJ($,Q)}}function P5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(RJ($,Q))return;J.uniform4uiv(this.addr,Q),kJ($,Q)}}function w6(J){if(J.version===0)J.compareFunction=G$,J.needsUpdate=!0;return J}function _5(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=w6(dW);else W=lW;$.setTexture2D(Q||W,Z)}function T5(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||nW,Z)}function S5(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=w6(uW);else W=sW;$.setTextureCube(Q||W,Z)}function j5(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||cW,Z)}function y5(J){switch(J){case 5126:return F5;case 35664:return D5;case 35665:return O5;case 35666:return R5;case 35674:return k5;case 35675:return V5;case 35676:return L5;case 5124:case 35670:return z5;case 35667:case 35671:return M5;case 35668:case 35672:return B5;case 35669:case 35673:return I5;case 5125:return A5;case 36294:return w5;case 36295:return C5;case 36296:return P5;case 35678:case 36198:case 36298:case 36306:case 35682:return _5;case 35679:case 36299:case 36307:return T5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return j5}}function v5(J,Q){J.uniform1fv(this.addr,Q)}function f5(J,Q){let $=h9(Q,this.size,2);J.uniform2fv(this.addr,$)}function b5(J,Q){let $=h9(Q,this.size,3);J.uniform3fv(this.addr,$)}function h5(J,Q){let $=h9(Q,this.size,4);J.uniform4fv(this.addr,$)}function x5(J,Q){let $=h9(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function g5(J,Q){let $=h9(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function p5(J,Q){let $=h9(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function m5(J,Q){J.uniform1iv(this.addr,Q)}function l5(J,Q){J.uniform2iv(this.addr,Q)}function d5(J,Q){J.uniform3iv(this.addr,Q)}function u5(J,Q){J.uniform4iv(this.addr,Q)}function c5(J,Q){J.uniform1uiv(this.addr,Q)}function n5(J,Q){J.uniform2uiv(this.addr,Q)}function s5(J,Q){J.uniform3uiv(this.addr,Q)}function i5(J,Q){J.uniform4uiv(this.addr,Q)}function o5(J,Q,$){let K=this.cache,Z=Q.length,W=A6($,Z);if(!RJ(K,W))J.uniform1iv(this.addr,W),kJ(K,W);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=w6(dW);else X=lW;for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||X,W[Y])}function a5(J,Q,$){let K=this.cache,Z=Q.length,W=A6($,Z);if(!RJ(K,W))J.uniform1iv(this.addr,W),kJ(K,W);for(let X=0;X!==Z;++X)$.setTexture3D(Q[X]||nW,W[X])}function r5(J,Q,$){let K=this.cache,Z=Q.length,W=A6($,Z);if(!RJ(K,W))J.uniform1iv(this.addr,W),kJ(K,W);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=w6(uW);else X=sW;for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||X,W[Y])}function t5(J,Q,$){let K=this.cache,Z=Q.length,W=A6($,Z);if(!RJ(K,W))J.uniform1iv(this.addr,W),kJ(K,W);for(let X=0;X!==Z;++X)$.setTexture2DArray(Q[X]||cW,W[X])}function e5(J){switch(J){case 5126:return v5;case 35664:return f5;case 35665:return b5;case 35666:return h5;case 35674:return x5;case 35675:return g5;case 35676:return p5;case 5124:case 35670:return m5;case 35667:case 35671:return l5;case 35668:case 35672:return d5;case 35669:case 35673:return u5;case 5125:return c5;case 36294:return n5;case 36295:return s5;case 36296:return i5;case 35678:case 36198:case 36298:case 36306:case 35682:return o5;case 35679:case 36299:case 36307:return a5;case 35680:case 36300:case 36308:case 36293:return r5;case 36289:case 36303:case 36311:case 36292:return t5}}class iW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=y5(Q.type)}}class oW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=e5(Q.type)}}class aW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,W=K.length;Z!==W;++Z){let X=K[Z];X.setValue(J,Q[X.id],$)}}}var x$=/(\w+)(\])?(\[|\.)?/g;function AW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function JG(J,Q,$){let K=J.name,Z=K.length;x$.lastIndex=0;while(!0){let W=x$.exec(K),X=x$.lastIndex,Y=W[1],U=W[2]==="]",H=W[3];if(U)Y=Y|0;if(H===void 0||H==="["&&X+2===Z){AW($,H===void 0?new iW(Y,J,Q):new oW(Y,J,Q));break}else{let N=$.map[Y];if(N===void 0)N=new aW(Y),AW($,N);$=N}}}class H7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let X=J.getActiveUniform(Q,W),Y=J.getUniformLocation(Q,X.name);JG(X,Y,this)}let K=[],Z=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(W);else Z.push(W);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,W=Q.length;Z!==W;++Z){let X=Q[Z],Y=$[X.id];if(Y.needsUpdate!==!1)X.setValue(J,Y.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let W=J[K];if(W.id in Q)$.push(W)}return $}}function wW(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var QG=37297,$G=0;function KG(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let X=Z;X<W;X++){let Y=X+1;K.push(`${Y===Q?">":" "} ${Y}: ${$[X]}`)}return K.join(`
`)}var CW=new g0;function ZG(J){i0._getMatrix(CW,i0.workingColorSpace,J);let Q=`mat3( ${CW.elements.map(($)=>$.toFixed(4))} )`;switch(i0.getTransfer(J)){case Y$:return[Q,"LinearTransferOETF"];case $J:return[Q,"sRGBTransferOETF"];default:return b0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function PW(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(K&&W==="")return"";let X=/ERROR: 0:(\d+)/.exec(W);if(X){let Y=parseInt(X[1]);return $.toUpperCase()+`

`+W+`

`+KG(J.getShaderSource(Q),Y)}else return W}function WG(J,Q){let $=ZG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XG={[DQ]:"Linear",[OQ]:"Reinhard",[RQ]:"Cineon",[kQ]:"ACESFilmic",[LQ]:"AgX",[zQ]:"Neutral",[VQ]:"Custom"};function YG(J,Q){let $=XG[Q];if($===void 0)return b0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var z6=new m;function UG(){i0.getLuminanceCoefficients(z6);let J=z6.x.toFixed(4),Q=z6.y.toFixed(4),$=z6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function HG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(U7).join(`
`)}function GG(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function NG(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let W=J.getActiveAttrib(Q,Z),X=W.name,Y=1;if(W.type===J.FLOAT_MAT2)Y=2;if(W.type===J.FLOAT_MAT3)Y=3;if(W.type===J.FLOAT_MAT4)Y=4;$[X]={type:W.type,location:J.getAttribLocation(Q,X),locationSize:Y}}return $}function U7(J){return J!==""}function _W(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function TW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var qG=/^[ \t]*#include +<([\w\d./]+)>/gm;function p$(J){return J.replace(qG,EG)}function EG(J,Q){let $=d0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return p$($)}var FG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function SW(J){return J.replace(FG,DG)}function DG(J,Q,$,K){let Z="";for(let W=parseInt(Q);W<parseInt($);W++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return Z}function jW(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var OG={[o9]:"SHADOWMAP_TYPE_PCF",[j9]:"SHADOWMAP_TYPE_VSM"};function RG(J){return OG[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kG={[g8]:"ENVMAP_MODE_REFRACTION"};function VG(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return kG[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LG={[gZ]:"ENVMAP_BLENDING_MULTIPLY",[pZ]:"ENVMAP_BLENDING_MIX",[mZ]:"ENVMAP_BLENDING_ADD"};function zG(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return LG[J.combine]||"ENVMAP_BLENDING_NONE"}function MG(J,Q,$,K){let Z=J.getContext(),W=$.defines,X=$.vertexShader,Y=$.fragmentShader,U=RG($),H=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",q=VG($),N=zG($),G=HG($),D=GG(W),O=Z.createProgram(),M,F,R=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(U7).join(`
`),M.length>0)M+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(U7).join(`
`),F.length>0)F+=`
`}else M=[jW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(U7).join(`
`),F=[jW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+H:"",$.envMap?"#define "+q:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==q8?"#define TONE_MAPPING":"",$.toneMapping!==q8?d0.tonemapping_pars_fragment:"",$.toneMapping!==q8?YG("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",d0.colorspace_pars_fragment,WG("linearToOutputTexel",$.outputColorSpace),UG(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(U7).join(`
`);if(X=p$(X),X=_W(X,$),X=TW(X,$),Y=p$(Y),Y=_W(Y,$),Y=TW(Y,$),X=SW(X),Y=SW(Y),$.isRawShaderMaterial!==!0)R=`#version 300 es
`,M=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,F=["#define varying in",$.glslVersion===N$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===N$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let I=R+M+X,C=R+F+Y,B=wW(Z,Z.VERTEX_SHADER,I),A=wW(Z,Z.FRAGMENT_SHADER,C);if(Z.attachShader(O,B),Z.attachShader(O,A),$.index0AttributeName!==void 0)Z.bindAttribLocation(O,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(O,0,"position");Z.linkProgram(O);function w(v){if(J.debug.checkShaderErrors){let j=Z.getProgramInfoLog(O)||"",d=Z.getShaderInfoLog(B)||"",b=Z.getShaderInfoLog(A)||"",x=j.trim(),o=d.trim(),Q0=b.trim(),g=!0,$0=!0;if(Z.getProgramParameter(O,Z.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,O,B,A);else{let n=PW(Z,B,"vertex"),e=PW(Z,A,"fragment");f0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(O,Z.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+x+`
`+n+`
`+e)}else if(x!=="")b0("WebGLProgram: Program Info Log:",x);else if(o===""||Q0==="")$0=!1;if($0)v.diagnostics={runnable:g,programLog:x,vertexShader:{log:o,prefix:M},fragmentShader:{log:Q0,prefix:F}}}Z.deleteShader(B),Z.deleteShader(A),E=new H7(Z,O),L=NG(Z,O)}let E;this.getUniforms=function(){if(E===void 0)w(this);return E};let L;this.getAttributes=function(){if(L===void 0)w(this);return L};let _=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=Z.getProgramParameter(O,QG);return _},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(O),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=$G++,this.cacheKey=Q,this.usedTimes=1,this.program=O,this.vertexShader=B,this.fragmentShader=A,this}var BG=0;class rW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new tW(J),Q.set(J,$);return $}}class tW{constructor(J){this.id=BG++,this.code=J,this.usedTimes=0}}function IG(J){return J===Q9||J===Q6||J===$6}function AG(J,Q,$,K,Z,W){let X=new Y6,Y=new rW,U=new Set,H=[],q=new Map,N=K.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(E){if(U.add(E),E===0)return"uv";return`uv${E}`}function O(E,L,_,v,j,d){let b=v.fog,x=j.geometry,o=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?v.environment:null,Q0=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,g=Q.get(E.envMap||o,Q0),$0=G[E.type],n=K.precision;if(E.precision!==null){if(n=K.getMaxPrecision(E.precision),n!==E.precision)b0("WebGLProgram.getParameters:",E.precision,"not supported, using",n,"instead.")}let e=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,M0=e!==void 0?e.length:0,c=0;if(x.morphAttributes.position!==void 0)c=1;if(x.morphAttributes.normal!==void 0)c=2;if(x.morphAttributes.color!==void 0)c=3;let f,y,J0,W0;if($0){let R0=R8[$0];f=R0.vertexShader,y=R0.fragmentShader}else{f=E.vertexShader,y=E.fragmentShader;let R0=Y.getVertexShaderStage(E),u0=Y.getFragmentShaderStage(E);Y.update(E,R0,u0),J0=R0.id,W0=u0.id}let Y0=J.getRenderTarget(),X0=J.state.buffers.depth.getReversed(),S0=j.isInstancedMesh===!0,_0=j.isBatchedMesh===!0,C0=!!E.map,j0=!!E.matcap,h0=!!g,e0=h0&&g.isPMREMTexture===!0,KJ=!!E.aoMap,GJ=!!E.lightMap,xJ=!!E.bumpMap&&E.wireframe===!1,UJ=!!E.normalMap,qJ=!!E.displacementMap,BJ=!!E.emissiveMap,VJ=!!E.metalnessMap,vJ=!!E.roughnessMap,S=E.anisotropy>0,gJ=E.clearcoat>0,r0=E.diffuseRoughness>0,DJ=E.dispersion>0,a=E.retroreflectivity>0,I0=E.iridescence>0,D0=E.sheen>0,z0=E.transmission>0,n0=S&&!!E.anisotropyMap,z=gJ&&!!E.clearcoatMap,k=gJ&&!!E.clearcoatNormalMap,h=gJ&&!!E.clearcoatRoughnessMap,Z0=r0&&!!E.diffuseRoughnessMap,t=I0&&!!E.iridescenceMap,U0=I0&&!!E.iridescenceThicknessMap,G0=D0&&!!E.sheenColorMap,s=D0&&!!E.sheenRoughnessMap,r=!!E.specularMap,q0=!!E.specularColorMap,y0=!!E.specularIntensityMap,P=z0&&!!E.transmissionMap,i=z0&&!!E.thicknessMap,K0=!!E.gradientMap,H0=!!E.alphaMap,O0=E.alphaTest>0,V0=!!E.alphaHash,B0=!!E.extensions,N0=q8;if(E.toneMapped){if(Y0===null||Y0.isXRRenderTarget===!0)N0=J.toneMapping}let m0=e0?g.isCompressedCubeTexture?g.image[0].mipmaps:g.mipmaps:null,T0={shaderID:$0,shaderType:E.type,shaderName:E.name,vertexShader:f,fragmentShader:y,defines:E.defines,customVertexShaderID:J0,customFragmentShaderID:W0,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:n,batching:_0,batchingColor:_0&&j._colorsTexture!==null,instancing:S0,instancingColor:S0&&j.instanceColor!==null,instancingMorph:S0&&j.morphTexture!==null,outputColorSpace:Y0===null?J.outputColorSpace:Y0.isXRRenderTarget===!0?Y0.texture.colorSpace:i0.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:C0,matcap:j0,envMap:h0,envMapMode:h0&&g.mapping,envMapPMREM:e0,envMapMaxLod:e0?m0.length-1:null,envMapSize:e0?m0[0].width:null,aoMap:KJ,lightMap:GJ,bumpMap:xJ,normalMap:UJ,displacementMap:qJ,emissiveMap:BJ,normalMapObjectSpace:UJ&&E.normalMapType===rZ,normalMapTangentSpace:UJ&&E.normalMapType===W$,packedNormalMap:UJ&&E.normalMapType===W$&&IG(E.normalMap.format),metalnessMap:VJ,roughnessMap:vJ,anisotropy:S,anisotropyMap:n0,clearcoat:gJ,clearcoatMap:z,clearcoatNormalMap:k,clearcoatRoughnessMap:h,diffuseRoughness:r0,diffuseRoughnessMap:Z0,dispersion:DJ,retroreflection:a,iridescence:I0,iridescenceMap:t,iridescenceThicknessMap:U0,sheen:D0,sheenColorMap:G0,sheenRoughnessMap:s,specularMap:r,specularColorMap:q0,specularIntensityMap:y0,transmission:z0,transmissionMap:P,thicknessMap:i,gradientMap:K0,opaque:E.transparent===!1&&E.blending===a9&&E.alphaToCoverage===!1,alphaMap:H0,alphaTest:O0,alphaHash:V0,combine:E.combine,mapUv:C0&&D(E.map.channel),aoMapUv:KJ&&D(E.aoMap.channel),lightMapUv:GJ&&D(E.lightMap.channel),bumpMapUv:xJ&&D(E.bumpMap.channel),normalMapUv:UJ&&D(E.normalMap.channel),displacementMapUv:qJ&&D(E.displacementMap.channel),emissiveMapUv:BJ&&D(E.emissiveMap.channel),metalnessMapUv:VJ&&D(E.metalnessMap.channel),roughnessMapUv:vJ&&D(E.roughnessMap.channel),anisotropyMapUv:n0&&D(E.anisotropyMap.channel),clearcoatMapUv:z&&D(E.clearcoatMap.channel),clearcoatNormalMapUv:k&&D(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:h&&D(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z0&&D(E.diffuseRoughnessMap.channel),iridescenceMapUv:t&&D(E.iridescenceMap.channel),iridescenceThicknessMapUv:U0&&D(E.iridescenceThicknessMap.channel),sheenColorMapUv:G0&&D(E.sheenColorMap.channel),sheenRoughnessMapUv:s&&D(E.sheenRoughnessMap.channel),specularMapUv:r&&D(E.specularMap.channel),specularColorMapUv:q0&&D(E.specularColorMap.channel),specularIntensityMapUv:y0&&D(E.specularIntensityMap.channel),transmissionMapUv:P&&D(E.transmissionMap.channel),thicknessMapUv:i&&D(E.thicknessMap.channel),alphaMapUv:H0&&D(E.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(UJ||S),vertexNormals:!!x.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!x.attributes.uv&&(C0||H0),fog:!!b,useFog:E.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||x.attributes.normal===void 0&&UJ===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:X0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:M0,morphTextureStride:c,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbeGrids:d.filter((R0)=>R0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:E.dithering,shadowMapEnabled:J.shadowMap.enabled&&_.length>0,shadowMapType:J.shadowMap.type,toneMapping:N0,decodeVideoTexture:C0&&E.map.isVideoTexture===!0&&i0.getTransfer(E.map.colorSpace)===$J,decodeVideoTextureEmissive:BJ&&E.emissiveMap.isVideoTexture===!0&&i0.getTransfer(E.emissiveMap.colorSpace)===$J,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===N8,flipSided:E.side===bJ,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:B0&&E.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B0&&E.extensions.multiDraw===!0||_0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return T0.vertexUv1s=U.has(1),T0.vertexUv2s=U.has(2),T0.vertexUv3s=U.has(3),U.clear(),T0}function M(E){let L=[];if(E.shaderID)L.push(E.shaderID);else L.push(E.customVertexShaderID),L.push(E.customFragmentShaderID);if(E.defines!==void 0)for(let _ in E.defines)L.push(_),L.push(E.defines[_]);if(E.isRawShaderMaterial===!1)F(L,E),R(L,E);return L.push(E.customProgramCacheKey),L.join()}function F(E,L){E.push(L.precision),E.push(L.outputColorSpace),E.push(L.envMapMode),E.push(L.envMapPMREM),E.push(L.envMapMaxLod),E.push(L.envMapSize),E.push(L.mapUv),E.push(L.alphaMapUv),E.push(L.lightMapUv),E.push(L.aoMapUv),E.push(L.bumpMapUv),E.push(L.normalMapUv),E.push(L.displacementMapUv),E.push(L.emissiveMapUv),E.push(L.metalnessMapUv),E.push(L.roughnessMapUv),E.push(L.anisotropyMapUv),E.push(L.clearcoatMapUv),E.push(L.clearcoatNormalMapUv),E.push(L.clearcoatRoughnessMapUv),E.push(L.diffuseRoughnessMapUv),E.push(L.iridescenceMapUv),E.push(L.iridescenceThicknessMapUv),E.push(L.sheenColorMapUv),E.push(L.sheenRoughnessMapUv),E.push(L.specularMapUv),E.push(L.specularColorMapUv),E.push(L.specularIntensityMapUv),E.push(L.transmissionMapUv),E.push(L.thicknessMapUv),E.push(L.combine),E.push(L.fogExp2),E.push(L.sizeAttenuation),E.push(L.morphTargetsCount),E.push(L.numSunLights),E.push(L.numDirLights),E.push(L.numPointLights),E.push(L.numSpotLights),E.push(L.numSpotLightMaps),E.push(L.numHemiLights),E.push(L.numRectAreaLights),E.push(L.numSunLightShadows),E.push(L.numDirLightShadows),E.push(L.numPointLightShadows),E.push(L.numSpotLightShadows),E.push(L.numSpotLightShadowsWithMaps),E.push(L.numLightProbeGrids),E.push(L.shadowMapType),E.push(L.toneMapping),E.push(L.numClippingPlanes),E.push(L.numClipIntersection),E.push(L.depthPacking)}function R(E,L){if(X.disableAll(),L.instancing)X.enable(0);if(L.instancingColor)X.enable(1);if(L.instancingMorph)X.enable(2);if(L.matcap)X.enable(3);if(L.envMap)X.enable(4);if(L.normalMapObjectSpace)X.enable(5);if(L.normalMapTangentSpace)X.enable(6);if(L.clearcoat)X.enable(7);if(L.iridescence)X.enable(8);if(L.alphaTest)X.enable(9);if(L.vertexColors)X.enable(10);if(L.vertexAlphas)X.enable(11);if(L.vertexUv1s)X.enable(12);if(L.vertexUv2s)X.enable(13);if(L.vertexUv3s)X.enable(14);if(L.vertexTangents)X.enable(15);if(L.anisotropy)X.enable(16);if(L.alphaHash)X.enable(17);if(L.batching)X.enable(18);if(L.dispersion)X.enable(19);if(L.retroreflection)X.enable(24);if(L.diffuseRoughness)X.enable(25);if(L.batchingColor)X.enable(20);if(L.gradientMap)X.enable(21);if(L.packedNormalMap)X.enable(22);if(L.vertexNormals)X.enable(23);if(E.push(X.mask),X.disableAll(),L.fog)X.enable(0);if(L.useFog)X.enable(1);if(L.flatShading)X.enable(2);if(L.logarithmicDepthBuffer)X.enable(3);if(L.reversedDepthBuffer)X.enable(4);if(L.skinning)X.enable(5);if(L.morphTargets)X.enable(6);if(L.morphNormals)X.enable(7);if(L.morphColors)X.enable(8);if(L.premultipliedAlpha)X.enable(9);if(L.shadowMapEnabled)X.enable(10);if(L.doubleSided)X.enable(11);if(L.flipSided)X.enable(12);if(L.useDepthPacking)X.enable(13);if(L.dithering)X.enable(14);if(L.transmission)X.enable(15);if(L.sheen)X.enable(16);if(L.opaque)X.enable(17);if(L.pointsUvs)X.enable(18);if(L.decodeVideoTexture)X.enable(19);if(L.decodeVideoTextureEmissive)X.enable(20);if(L.alphaToCoverage)X.enable(21);if(L.numLightProbeGrids>0)X.enable(22);if(L.hasPositionAttribute)X.enable(23);E.push(X.mask)}function I(E){let L=G[E.type],_;if(L){let v=R8[L];_=NW.clone(v.uniforms)}else _=E.uniforms;return _}function C(E,L){let _=q.get(L);if(_!==void 0)++_.usedTimes;else _=new MG(J,L,E,Z),H.push(_),q.set(L,_);return _}function B(E){if(--E.usedTimes===0){let L=H.indexOf(E);H[L]=H[H.length-1],H.pop(),q.delete(E.cacheKey),E.destroy()}}function A(E){Y.remove(E)}function w(){Y.dispose()}return{getParameters:O,getProgramCacheKey:M,getUniforms:I,acquireProgram:C,releaseProgram:B,releaseShaderCache:A,programs:H,dispose:w}}function wG(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let Y=J.get(X);if(Y===void 0)Y={},J.set(X,Y);return Y}function K(X){J.delete(X)}function Z(X,Y,U){J.get(X)[Y]=U}function W(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:W}}function CG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function yW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function vW(){let J=[],Q=0,$=[],K=[],Z=[];function W(){Q=0,$.length=0,K.length=0,Z.length=0}function X(G){let D=0;if(G.isInstancedMesh)D+=2;if(G.isSkinnedMesh)D+=1;return D}function Y(G,D,O,M,F,R){let I=J[Q];if(I===void 0)I={id:G.id,object:G,geometry:D,material:O,materialVariant:X(G),groupOrder:M,renderOrder:G.renderOrder,z:F,group:R},J[Q]=I;else I.id=G.id,I.object=G,I.geometry=D,I.material=O,I.materialVariant=X(G),I.groupOrder=M,I.renderOrder=G.renderOrder,I.z=F,I.group=R;return Q++,I}function U(G,D,O,M,F,R,I){if(I.reversedDepth===!0)F=-F;let C=Y(G,D,O,M,F,R);if(O.transmission>0)K.push(C);else if(O.transparent===!0)Z.push(C);else $.push(C)}function H(G,D,O,M,F,R){let I=Y(G,D,O,M,F,R);if(O.transmission>0)K.unshift(I);else if(O.transparent===!0)Z.unshift(I);else $.unshift(I)}function q(G,D){if($.length>1)$.sort(G||CG);if(K.length>1)K.sort(D||yW);if(Z.length>1)Z.sort(D||yW)}function N(){for(let G=Q,D=J.length;G<D;G++){let O=J[G];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:W,push:U,unshift:H,finish:N,sort:q}}function PG(){let J=new WeakMap;function Q(K,Z){let W=J.get(K),X;if(W===void 0)X=new vW,J.set(K,[X]);else if(Z>=W.length)X=new vW,W.push(X);else X=W[Z];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function _G(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new m,color:new p0};break;case"SpotLight":$={position:new m,direction:new m,color:new p0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new m,color:new p0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new m,skyColor:new p0,groundColor:new p0};break;case"RectAreaLight":$={color:new p0,position:new m,halfWidth:new m,halfHeight:new m};break}return J[Q.id]=$,$}}}function TG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var SG=0;function jG(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function yG(J){let Q=new _G,$=TG(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Z=new m,W=new XJ,X=new XJ;function Y(H){let q=0,N=0,G=0,D=0,O=0,M=0,F=0,R=0,I=0,C=0,B=0,A=0,w=0,E=0,L=0,_=0;H.sort(jG);for(let j=0,d=H.length;j<d;j++){let b=H[j],x=b.color,o=b.intensity,Q0=b.distance,g=null;if(b.shadow&&b.shadow.map)if(b.shadow.map.texture.format===Q9)g=b.shadow.map.texture;else g=b.shadow.map.depthTexture||b.shadow.map.texture;if(b.isAmbientLight)q+=x.r*o,N+=x.g*o,G+=x.b*o;else if(b.isSunLight){let $0=Q.get(b);if($0.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let n=b.shadow,e=$.get(b);e.shadowIntensity=n.intensity,e.shadowBias=n.bias,e.shadowNormalBias=n.normalBias,e.shadowRadius=n.radius,e.shadowMapSize.copy(n.mapSize).multiply(n.getFrameExtents()),K.sunShadow[O]=e,K.sunShadowMap[O]=g;let M0=n.getViewportCount();for(let c=0;c<M0;c++)K.sunShadowMatrix[M+c]=n.getMatrix(c),K.sunShadowCascade[M+c]=n._cascadeData[c];M+=M0,O++}K.sun[D]=$0,D++}else if(b.isDirectionalLight){let $0=Q.get(b);if($0.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let n=b.shadow,e=$.get(b);e.shadowIntensity=n.intensity,e.shadowBias=n.bias,e.shadowNormalBias=n.normalBias,e.shadowRadius=n.radius,e.shadowMapSize=n.mapSize,K.directionalShadow[F]=e,K.directionalShadowMap[F]=g,K.directionalShadowMatrix[F]=b.shadow.matrix,A++}K.directional[F]=$0,F++}else if(b.isSpotLight){let $0=Q.get(b);$0.position.setFromMatrixPosition(b.matrixWorld),$0.color.copy(x).multiplyScalar(o),$0.distance=Q0,$0.coneCos=Math.cos(b.angle),$0.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),$0.decay=b.decay,K.spot[I]=$0;let n=b.shadow;if(b.map){if(K.spotLightMap[L]=b.map,L++,n.updateMatrices(b),b.castShadow)_++}if(K.spotLightMatrix[I]=n.matrix,b.castShadow){let e=$.get(b);e.shadowIntensity=n.intensity,e.shadowBias=n.bias,e.shadowNormalBias=n.normalBias,e.shadowRadius=n.radius,e.shadowMapSize=n.mapSize,K.spotShadow[I]=e,K.spotShadowMap[I]=g,E++}I++}else if(b.isRectAreaLight){let $0=Q.get(b);$0.color.copy(x).multiplyScalar(o),$0.halfWidth.set(b.width*0.5,0,0),$0.halfHeight.set(0,b.height*0.5,0),K.rectArea[C]=$0,C++}else if(b.isPointLight){let $0=Q.get(b);if($0.color.copy(b.color).multiplyScalar(b.intensity),$0.distance=b.distance,$0.decay=b.decay,b.castShadow){let n=b.shadow,e=$.get(b);e.shadowIntensity=n.intensity,e.shadowBias=n.bias,e.shadowNormalBias=n.normalBias,e.shadowRadius=n.radius,e.shadowMapSize=n.mapSize,e.shadowCameraNear=n.camera.near,e.shadowCameraFar=n.camera.far,K.pointShadow[R]=e,K.pointShadowMap[R]=g,K.pointShadowMatrix[R]=b.shadow.matrix,w++}K.point[R]=$0,R++}else if(b.isHemisphereLight){let $0=Q.get(b);$0.skyColor.copy(b.color).multiplyScalar(o),$0.groundColor.copy(b.groundColor).multiplyScalar(o),K.hemi[B]=$0,B++}}if(C>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=k0.LTC_FLOAT_1,K.rectAreaLTC2=k0.LTC_FLOAT_2;else K.rectAreaLTC1=k0.LTC_HALF_1,K.rectAreaLTC2=k0.LTC_HALF_2;K.ambient[0]=q,K.ambient[1]=N,K.ambient[2]=G;let v=K.hash;if(v.sunLength!==D||v.directionalLength!==F||v.pointLength!==R||v.spotLength!==I||v.rectAreaLength!==C||v.hemiLength!==B||v.numSunShadows!==O||v.numDirectionalShadows!==A||v.numPointShadows!==w||v.numSpotShadows!==E||v.numSpotMaps!==L)K.sun.length=D,K.directional.length=F,K.spot.length=I,K.rectArea.length=C,K.point.length=R,K.hemi.length=B,K.sunShadow.length=O,K.sunShadowMap.length=O,K.sunShadowMatrix.length=M,K.sunShadowCascade.length=M,K.directionalShadow.length=A,K.directionalShadowMap.length=A,K.directionalShadowMatrix.length=A,K.pointShadow.length=w,K.pointShadowMap.length=w,K.pointShadowMatrix.length=w,K.spotShadow.length=E,K.spotShadowMap.length=E,K.spotLightMatrix.length=E+L-_,K.spotLightMap.length=L,K.numSpotLightShadowsWithMaps=_,v.sunLength=D,v.directionalLength=F,v.pointLength=R,v.spotLength=I,v.rectAreaLength=C,v.hemiLength=B,v.numSunShadows=O,v.numDirectionalShadows=A,v.numPointShadows=w,v.numSpotShadows=E,v.numSpotMaps=L,K.version=SG++}function U(H,q){let N=0,G=0,D=0,O=0,M=0,F=0,R=q.matrixWorldInverse;for(let I=0,C=H.length;I<C;I++){let B=H[I];if(B.isSunLight){let A=K.sun[N];A.direction.setFromMatrixPosition(B.matrixWorld),A.direction.transformDirection(R),N++}else if(B.isDirectionalLight){let A=K.directional[G];A.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),A.direction.sub(Z),A.direction.transformDirection(R),G++}else if(B.isSpotLight){let A=K.spot[O];A.position.setFromMatrixPosition(B.matrixWorld),A.position.applyMatrix4(R),A.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),A.direction.sub(Z),A.direction.transformDirection(R),O++}else if(B.isRectAreaLight){let A=K.rectArea[M];A.position.setFromMatrixPosition(B.matrixWorld),A.position.applyMatrix4(R),X.identity(),W.copy(B.matrixWorld),W.premultiply(R),X.extractRotation(W),A.halfWidth.set(B.width*0.5,0,0),A.halfHeight.set(0,B.height*0.5,0),A.halfWidth.applyMatrix4(X),A.halfHeight.applyMatrix4(X),M++}else if(B.isPointLight){let A=K.point[D];A.position.setFromMatrixPosition(B.matrixWorld),A.position.applyMatrix4(R),D++}else if(B.isHemisphereLight){let A=K.hemi[F];A.direction.setFromMatrixPosition(B.matrixWorld),A.direction.transformDirection(R),F++}}}return{setup:Y,setupView:U,state:K}}function fW(J){let Q=new yG(J),$=[],K=[],Z=[];function W(N){q.camera=N,$.length=0,K.length=0,Z.length=0}function X(N){if(N.isLightProbeGrid)Z.push(N);else $.push(N)}function Y(N){K.push(N)}function U(){Q.setup($),Z.sort((N,G)=>N.priority-G.priority||N.id-G.id)}function H(N){Q.setupView($,N)}let q={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:q,setupLights:U,setupLightsView:H,pushLight:X,pushShadow:Y}}function vG(J){let Q=new WeakMap;function $(Z,W=0){let X=Q.get(Z),Y;if(X===void 0)Y=new fW(J),Q.set(Z,[Y]);else if(W>=X.length)Y=new fW(J),X.push(Y);else Y=X[W];return Y}function K(){Q=new WeakMap}return{get:$,dispose:K}}var fG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bG=`uniform sampler2D shadow_pass;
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
}`,hG=[new m(1,0,0),new m(-1,0,0),new m(0,1,0),new m(0,-1,0),new m(0,0,1),new m(0,0,-1)],xG=[new m(0,-1,0),new m(0,-1,0),new m(0,0,1),new m(0,0,-1),new m(0,-1,0),new m(0,-1,0)],bW=new XJ,Y7=new m,g$=new m;function gG(J,Q,$){let K=new S9,Z=new l0,W=new l0,X=new YJ,Y=new z$,U=new M$,H={},q=$.maxTextureSize,N={[y9]:bJ,[bJ]:y9,[N8]:N8},G=new K8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new l0},radius:{value:4}},vertexShader:fG,fragmentShader:bG}),D=G.clone();D.defines.HORIZONTAL_PASS=1;let O=new jJ;O.setAttribute("position",new G8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new HJ(O,G),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=o9;let R=this.type;this.render=function(w,E,L){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(w.length===0)return;if(this.type===NZ)b0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=o9;let _=J.getRenderTarget(),v=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),d=J.state;if(d.setBlending(r8),d.buffers.depth.getReversed()===!0)d.buffers.color.setClear(0,0,0,0);else d.buffers.color.setClear(1,1,1,1);d.buffers.depth.setTest(!0),d.setScissorTest(!1);let b=R!==this.type;if(b)E.traverse(function(x){if(x.material)if(Array.isArray(x.material))x.material.forEach((o)=>o.needsUpdate=!0);else x.material.needsUpdate=!0});for(let x=0,o=w.length;x<o;x++){let Q0=w[x],g=Q0.shadow;if(g===void 0){b0("WebGLShadowMap:",Q0,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;Z.copy(g.mapSize);let $0=g.getFrameExtents();if(Z.multiply($0),W.copy(g.mapSize),Z.x>q||Z.y>q){if(Z.x>q)W.x=Math.floor(q/$0.x),Z.x=W.x*$0.x,g.mapSize.x=W.x;if(Z.y>q)W.y=Math.floor(q/$0.y),Z.y=W.y*$0.y,g.mapSize.y=W.y}let n=J.state.buffers.depth.getReversed();if(g.camera._reversedDepth=n,g.map===null||b===!0){if(g.map!==null){if(g.map.depthTexture!==null)g.map.depthTexture.dispose(),g.map.depthTexture=null;g.map.dispose()}if(this.type===j9){if(Q0.isPointLight){b0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}g.map=new sJ(Z.x,Z.y,{format:Q9,type:F8,minFilter:nJ,magFilter:nJ,generateMipmaps:!1}),g.map.texture.name=Q0.name+".shadowMap",g.map.depthTexture=new m8(Z.x,Z.y,E8),g.map.depthTexture.name=Q0.name+".shadowMapDepth",g.map.depthTexture.format=J9,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=PJ,g.map.depthTexture.magFilter=PJ}else{if(Q0.isPointLight)g.map=new I6(Z.x),g.map.depthTexture=new D6(Z.x,p8);else g.map=new sJ(Z.x,Z.y),g.map.depthTexture=new m8(Z.x,Z.y,p8);if(g.map.depthTexture.name=Q0.name+".shadowMap",g.map.depthTexture.format=J9,this.type===o9)g.map.depthTexture.compareFunction=n?H$:U$,g.map.depthTexture.minFilter=nJ,g.map.depthTexture.magFilter=nJ;else g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=PJ,g.map.depthTexture.magFilter=PJ}g.camera.updateProjectionMatrix()}if(g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==Z.x||g.map.height!==Z.y))g.map.setSize(Z.x,Z.y);let e=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();if(Q0.isPointLight!==!0)g.updateMatrices(Q0,L);let M0=(g.camera.layers.mask&4294967294)!==0?g.camera.layers:L.layers;for(let c=0;c<e;c++){let f=g.getCamera(c);if(Q0.isPointLight){let{camera:y,matrix:J0}=g,W0=Q0.distance||y.far;if(W0!==y.far)y.far=W0,y.updateProjectionMatrix();Y7.setFromMatrixPosition(Q0.matrixWorld),y.position.copy(Y7),g$.copy(y.position),g$.add(hG[c]),y.up.copy(xG[c]),y.lookAt(g$),y.updateMatrixWorld(),J0.makeTranslation(-Y7.x,-Y7.y,-Y7.z),bW.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),g._frustum.setFromProjectionMatrix(bW,y.coordinateSystem,y.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)J.setRenderTarget(g.map,c),J.clear();else{if(c===0)J.setRenderTarget(g.map),J.clear();let y=g.getViewport(c);X.set(W.x*y.x,W.y*y.y,W.x*y.z,W.y*y.w),d.viewport(X)}K=g.getFrustum(c),B(E,L,f,Q0,M0,this.type)}if(g.isPointLightShadow!==!0&&this.type===j9)I(g,L);g.needsUpdate=!1}R=this.type,F.needsUpdate=!1,J.setRenderTarget(_,v,j)};function I(w,E){let L=Q.update(M);if(G.defines.VSM_SAMPLES!==w.blurSamples)G.defines.VSM_SAMPLES=w.blurSamples,D.defines.VSM_SAMPLES=w.blurSamples,G.needsUpdate=!0,D.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new sJ(Z.x,Z.y,{format:Q9,type:F8});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);G.uniforms.shadow_pass.value=w.map.depthTexture,G.uniforms.resolution.value.set(w.map.width,w.map.height),G.uniforms.radius.value=w.radius,J.setRenderTarget(w.mapPass),J.clear(),J.renderBufferDirect(E,null,L,G,M,null),D.uniforms.shadow_pass.value=w.mapPass.texture,D.uniforms.resolution.value.set(w.map.width,w.map.height),D.uniforms.radius.value=w.radius,J.setRenderTarget(w.map),J.clear(),J.renderBufferDirect(E,null,L,D,M,null)}function C(w,E,L,_){let v=null,j=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(j!==void 0)v=j;else if(v=L.isPointLight===!0?U:Y,J.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let d=v.uuid,b=E.uuid,x=H[d];if(x===void 0)x={},H[d]=x;let o=x[b];if(o===void 0)o=v.clone(),x[b]=o,E.addEventListener("dispose",A);v=o}if(v.visible=E.visible,v.wireframe=E.wireframe,_===j9)v.side=E.shadowSide!==null?E.shadowSide:E.side;else v.side=E.shadowSide!==null?E.shadowSide:N[E.side];if(v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?0.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let d=J.properties.get(v);d.light=L}return v}function B(w,E,L,_,v,j){if(w.visible===!1)return;if(w.layers.test(v)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&j===j9)&&(!w.frustumCulled||w.intersectsFrustum(K))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let x=Q.update(w),o=w.material;if(Array.isArray(o)){let Q0=x.groups;for(let g=0,$0=Q0.length;g<$0;g++){let n=Q0[g],e=o[n.materialIndex];if(e&&e.visible){let M0=C(w,e,_,j);w.onBeforeShadow(J,w,E,L,x,M0,n),J.renderBufferDirect(L,null,x,M0,w,n),w.onAfterShadow(J,w,E,L,x,M0,n)}}}else if(o.visible){let Q0=C(w,o,_,j);w.onBeforeShadow(J,w,E,L,x,Q0,null),J.renderBufferDirect(L,null,x,Q0,w,null),w.onAfterShadow(J,w,E,L,x,Q0,null)}}}let b=w.children;for(let x=0,o=b.length;x<o;x++)B(b[x],E,L,_,v,j)}function A(w){w.target.removeEventListener("dispose",A);for(let L in H){let _=H[L],v=w.target.uuid;if(v in _)_[v].dispose(),delete _[v]}}}function pG(J,Q){function $(){let P=!1,i=new YJ,K0=null,H0=new YJ(0,0,0,0);return{setMask:function(O0){if(K0!==O0&&!P)J.colorMask(O0,O0,O0,O0),K0=O0},setLocked:function(O0){P=O0},setClear:function(O0,V0,B0,N0,m0){if(m0===!0)O0*=N0,V0*=N0,B0*=N0;if(i.set(O0,V0,B0,N0),H0.equals(i)===!1)J.clearColor(O0,V0,B0,N0),H0.copy(i)},reset:function(){P=!1,K0=null,H0.set(-1,0,0,0)}}}function K(){let P=!1,i=!1,K0=null,H0=null,O0=null;return{setReversed:function(V0){if(i!==V0){let B0=Q.get("EXT_clip_control");if(V0)B0.clipControlEXT(B0.LOWER_LEFT_EXT,B0.ZERO_TO_ONE_EXT);else B0.clipControlEXT(B0.LOWER_LEFT_EXT,B0.NEGATIVE_ONE_TO_ONE_EXT);i=V0;let N0=O0;O0=null,this.setClear(N0)}},getReversed:function(){return i},setTest:function(V0){if(V0)X0(J.DEPTH_TEST);else S0(J.DEPTH_TEST)},setMask:function(V0){if(K0!==V0&&!P)J.depthMask(V0),K0=V0},setFunc:function(V0){if(i)V0=XW[V0];if(H0!==V0){switch(V0){case jZ:J.depthFunc(J.NEVER);break;case yZ:J.depthFunc(J.ALWAYS);break;case vZ:J.depthFunc(J.LESS);break;case FQ:J.depthFunc(J.LEQUAL);break;case fZ:J.depthFunc(J.EQUAL);break;case bZ:J.depthFunc(J.GEQUAL);break;case hZ:J.depthFunc(J.GREATER);break;case xZ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}H0=V0}},setLocked:function(V0){P=V0},setClear:function(V0){if(O0!==V0){if(O0=V0,i)V0=1-V0;J.clearDepth(V0)}},reset:function(){P=!1,K0=null,H0=null,O0=null,i=!1}}}function Z(){let P=!1,i=null,K0=null,H0=null,O0=null,V0=null,B0=null,N0=null,m0=null;return{setTest:function(T0){if(!P)if(T0)X0(J.STENCIL_TEST);else S0(J.STENCIL_TEST)},setMask:function(T0){if(i!==T0&&!P)J.stencilMask(T0),i=T0},setFunc:function(T0,R0,u0){if(K0!==T0||H0!==R0||O0!==u0)J.stencilFunc(T0,R0,u0),K0=T0,H0=R0,O0=u0},setOp:function(T0,R0,u0){if(V0!==T0||B0!==R0||N0!==u0)J.stencilOp(T0,R0,u0),V0=T0,B0=R0,N0=u0},setLocked:function(T0){P=T0},setClear:function(T0){if(m0!==T0)J.clearStencil(T0),m0=T0},reset:function(){P=!1,i=null,K0=null,H0=null,O0=null,V0=null,B0=null,N0=null,m0=null}}}let W=new $,X=new K,Y=new Z,U={},H=new WeakMap,q={},N={},G={},D=new WeakMap,O=[],M=null,F=!1,R=null,I=null,C=null,B=null,A=null,w=null,E=null,L=new p0(0,0,0),_=0,v=!1,j=null,d=null,b=null,x=null,o=null,Q0=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,$0=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)$0=parseFloat(/^WebGL (\d)/.exec(n)[1]),g=$0>=1;else if(n.indexOf("OpenGL ES")!==-1)$0=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),g=$0>=2;let e=null,M0={},c=J.getParameter(J.SCISSOR_BOX),f=J.getParameter(J.VIEWPORT),y=new YJ().fromArray(c),J0=new YJ().fromArray(f);function W0(P,i,K0,H0){let O0=new Uint8Array(4),V0=J.createTexture();J.bindTexture(P,V0),J.texParameteri(P,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(P,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let B0=0;B0<K0;B0++)if(P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texImage3D(i,0,J.RGBA,1,1,H0,0,J.RGBA,J.UNSIGNED_BYTE,O0);else J.texImage2D(i+B0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,O0);return V0}let Y0={};Y0[J.TEXTURE_2D]=W0(J.TEXTURE_2D,J.TEXTURE_2D,1),Y0[J.TEXTURE_CUBE_MAP]=W0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y0[J.TEXTURE_2D_ARRAY]=W0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),Y0[J.TEXTURE_3D]=W0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),X.setClear(1),Y.setClear(0),X0(J.DEPTH_TEST),X.setFunc(FQ),UJ(!1),qJ(GQ),X0(J.CULL_FACE),GJ(r8);function X0(P){if(q[P]!==!0)J.enable(P),q[P]=!0}function S0(P){if(q[P]!==!1)J.disable(P),q[P]=!1}function _0(P,i){if(P===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===i&&G[J.READ_FRAMEBUFFER]===i)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,i),G[J.DRAW_FRAMEBUFFER]=i,G[J.READ_FRAMEBUFFER]=i,!0}if(G[P]===i)return!1;return J.bindFramebuffer(P,i),G[P]=i,!0}function C0(P){if(P===J.FRAMEBUFFER)P=J.DRAW_FRAMEBUFFER;return G[P]||null}function j0(P,i){let K0=O,H0=!1;if(P){if(K0=D.get(i),K0===void 0)K0=[],D.set(i,K0);let O0=P.textures;if(K0.length!==O0.length||K0[0]!==J.COLOR_ATTACHMENT0){for(let V0=0,B0=O0.length;V0<B0;V0++)K0[V0]=J.COLOR_ATTACHMENT0+V0;K0.length=O0.length,H0=!0}}else if(K0[0]!==J.BACK)K0[0]=J.BACK,H0=!0;if(H0)J.drawBuffers(K0)}function h0(P){if(M!==P)return J.useProgram(P),M=P,!0;return!1}let e0={[v9]:J.FUNC_ADD,[EZ]:J.FUNC_SUBTRACT,[FZ]:J.FUNC_REVERSE_SUBTRACT};e0[DZ]=J.MIN,e0[OZ]=J.MAX;let KJ={[RZ]:J.ZERO,[kZ]:J.ONE,[VZ]:J.SRC_COLOR,[zZ]:J.SRC_ALPHA,[CZ]:J.SRC_ALPHA_SATURATE,[AZ]:J.DST_COLOR,[BZ]:J.DST_ALPHA,[LZ]:J.ONE_MINUS_SRC_COLOR,[MZ]:J.ONE_MINUS_SRC_ALPHA,[wZ]:J.ONE_MINUS_DST_COLOR,[IZ]:J.ONE_MINUS_DST_ALPHA,[PZ]:J.CONSTANT_COLOR,[_Z]:J.ONE_MINUS_CONSTANT_COLOR,[TZ]:J.CONSTANT_ALPHA,[SZ]:J.ONE_MINUS_CONSTANT_ALPHA};function GJ(P,i,K0,H0,O0,V0,B0,N0,m0,T0){if(P===r8){if(F===!0)S0(J.BLEND),F=!1;return}if(F===!1)X0(J.BLEND),F=!0;if(P!==qZ){if(P!==R||T0!==v){if(I!==v9||A!==v9)J.blendEquation(J.FUNC_ADD),I=v9,A=v9;if(T0)switch(P){case a9:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case NQ:J.blendFunc(J.ONE,J.ONE);break;case qQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case EQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:f0("WebGLState: Invalid blending: ",P);break}else switch(P){case a9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case NQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case qQ:f0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case EQ:f0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:f0("WebGLState: Invalid blending: ",P);break}C=null,B=null,w=null,E=null,L.set(0,0,0),_=0,R=P,v=T0}return}if(O0=O0||i,V0=V0||K0,B0=B0||H0,i!==I||O0!==A)J.blendEquationSeparate(e0[i],e0[O0]),I=i,A=O0;if(K0!==C||H0!==B||V0!==w||B0!==E)J.blendFuncSeparate(KJ[K0],KJ[H0],KJ[V0],KJ[B0]),C=K0,B=H0,w=V0,E=B0;if(N0.equals(L)===!1||m0!==_)J.blendColor(N0.r,N0.g,N0.b,m0),L.copy(N0),_=m0;R=P,v=!1}function xJ(P,i){P.side===N8?S0(J.CULL_FACE):X0(J.CULL_FACE);let K0=P.side===bJ;if(i)K0=!K0;UJ(K0),P.blending===a9&&P.transparent===!1?GJ(r8):GJ(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),X.setFunc(P.depthFunc),X.setTest(P.depthTest),X.setMask(P.depthWrite),W.setMask(P.colorWrite);let H0=P.stencilWrite;if(Y.setTest(H0),H0)Y.setMask(P.stencilWriteMask),Y.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),Y.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);VJ(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?X0(J.SAMPLE_ALPHA_TO_COVERAGE):S0(J.SAMPLE_ALPHA_TO_COVERAGE)}function UJ(P){if(j!==P){if(P)J.frontFace(J.CW);else J.frontFace(J.CCW);j=P}}function qJ(P){if(P!==HZ){if(X0(J.CULL_FACE),P!==d)if(P===GQ)J.cullFace(J.BACK);else if(P===GZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else S0(J.CULL_FACE);d=P}function BJ(P){if(P!==b){if(g)J.lineWidth(P);b=P}}function VJ(P,i,K0){if(P){if(X0(J.POLYGON_OFFSET_FILL),x!==i||o!==K0){if(x=i,o=K0,X.getReversed())i=-i,K0=-K0;J.polygonOffset(i,K0)}}else S0(J.POLYGON_OFFSET_FILL)}function vJ(P){if(P)X0(J.SCISSOR_TEST);else S0(J.SCISSOR_TEST)}function S(P){if(P===void 0)P=J.TEXTURE0+Q0-1;if(e!==P)J.activeTexture(P),e=P}function gJ(P,i,K0){if(K0===void 0)if(e===null)K0=J.TEXTURE0+Q0-1;else K0=e;let H0=M0[K0];if(H0===void 0)H0={type:void 0,texture:void 0},M0[K0]=H0;if(H0.type!==P||H0.texture!==i){if(e!==K0)J.activeTexture(K0),e=K0;J.bindTexture(P,i||Y0[P]),H0.type=P,H0.texture=i}}function r0(){let P=M0[e];if(P!==void 0&&P.type!==void 0)J.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function DJ(){try{J.compressedTexImage2D(...arguments)}catch(P){f0("WebGLState:",P)}}function a(){try{J.compressedTexImage3D(...arguments)}catch(P){f0("WebGLState:",P)}}function I0(){try{J.texSubImage2D(...arguments)}catch(P){f0("WebGLState:",P)}}function D0(){try{J.texSubImage3D(...arguments)}catch(P){f0("WebGLState:",P)}}function z0(){try{J.compressedTexSubImage2D(...arguments)}catch(P){f0("WebGLState:",P)}}function n0(){try{J.compressedTexSubImage3D(...arguments)}catch(P){f0("WebGLState:",P)}}function z(){try{J.texStorage2D(...arguments)}catch(P){f0("WebGLState:",P)}}function k(){try{J.texStorage3D(...arguments)}catch(P){f0("WebGLState:",P)}}function h(){try{J.texImage2D(...arguments)}catch(P){f0("WebGLState:",P)}}function Z0(){try{J.texImage3D(...arguments)}catch(P){f0("WebGLState:",P)}}function t(P){if(N[P]!==void 0)return N[P];else return J.getParameter(P)}function U0(P,i){if(N[P]!==i)J.pixelStorei(P,i),N[P]=i}function G0(P){if(y.equals(P)===!1)J.scissor(P.x,P.y,P.z,P.w),y.copy(P)}function s(P){if(J0.equals(P)===!1)J.viewport(P.x,P.y,P.z,P.w),J0.copy(P)}function r(P,i){let K0=H.get(i);if(K0===void 0)K0=new WeakMap,H.set(i,K0);let H0=K0.get(P);if(H0===void 0)H0=J.getUniformBlockIndex(i,P.name),J.uniformBlockBinding(i,H0,H0),K0.set(P,H0)}function q0(P,i,K0){let O0=H.get(i).get(P);if(U[O0]!==K0)J.bindBufferBase(J.UNIFORM_BUFFER,O0,K0),U[O0]=K0}function y0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),q={},N={},e=null,M0={},G={},U={},D=new WeakMap,O=[],M=null,F=!1,R=null,I=null,C=null,B=null,A=null,w=null,E=null,L=new p0(0,0,0),_=0,v=!1,j=null,d=null,b=null,x=null,o=null,y.set(0,0,J.canvas.width,J.canvas.height),J0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),X.reset(),Y.reset()}return{buffers:{color:W,depth:X,stencil:Y},enable:X0,disable:S0,bindFramebuffer:_0,getBoundFramebuffer:C0,drawBuffers:j0,useProgram:h0,setBlending:GJ,setMaterial:xJ,setFlipSided:UJ,setCullFace:qJ,setLineWidth:BJ,setPolygonOffset:VJ,setScissorTest:vJ,activeTexture:S,bindTexture:gJ,unbindTexture:r0,compressedTexImage2D:DJ,compressedTexImage3D:a,texImage2D:h,texImage3D:Z0,pixelStorei:U0,getParameter:t,updateUBOMapping:r,uniformBlockBinding:q0,texStorage2D:z,texStorage3D:k,texSubImage2D:I0,texSubImage3D:D0,compressedTexSubImage2D:z0,compressedTexSubImage3D:n0,scissor:G0,viewport:s,reset:y0}}function mG(J,Q,$,K,Z,W,X){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new l0,q=new WeakMap,N=new Set,G,D=new WeakMap,O=new Set,M=new FinalizationRegistry((z)=>O.delete(z)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(z){}function R(z,k){return F?new OffscreenCanvas(z,k):_9("canvas")}function I(z,k,h){let Z0=1,t=n0(z);if(t.width>h||t.height>h)Z0=h/Math.max(t.width,t.height);if(Z0<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let U0=Math.floor(Z0*t.width),G0=Math.floor(Z0*t.height);if(G===void 0)G=R(U0,G0);let s=k?R(U0,G0):G;return s.width=U0,s.height=G0,s.getContext("2d").drawImage(z,0,0,U0,G0),b0("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+U0+"x"+G0+")."),s}else{if("data"in z)b0("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return z}return z}function C(z){if(z.type===E8&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return z.generateMipmaps}function B(z){J.generateMipmap(z)}function A(z){if(z.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(z.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function w(z,k,h,Z0,t,U0=!1){if(z!==null){if(J[z]!==void 0)return J[z];b0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let G0;if(Z0){if(G0=Q.get("EXT_texture_norm16"),!G0)b0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let s=k;if(k===J.RED){if(h===J.FLOAT)s=J.R32F;if(h===J.HALF_FLOAT)s=J.R16F;if(h===J.UNSIGNED_BYTE)s=J.R8;if(h===J.UNSIGNED_SHORT&&G0)s=G0.R16_EXT;if(h===J.SHORT&&G0)s=G0.R16_SNORM_EXT}if(k===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)s=J.R8UI;if(h===J.UNSIGNED_SHORT)s=J.R16UI;if(h===J.UNSIGNED_INT)s=J.R32UI;if(h===J.BYTE)s=J.R8I;if(h===J.SHORT)s=J.R16I;if(h===J.INT)s=J.R32I}if(k===J.RG){if(h===J.FLOAT)s=J.RG32F;if(h===J.HALF_FLOAT)s=J.RG16F;if(h===J.UNSIGNED_BYTE)s=J.RG8;if(h===J.UNSIGNED_SHORT&&G0)s=G0.RG16_EXT;if(h===J.SHORT&&G0)s=G0.RG16_SNORM_EXT}if(k===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)s=J.RG8UI;if(h===J.UNSIGNED_SHORT)s=J.RG16UI;if(h===J.UNSIGNED_INT)s=J.RG32UI;if(h===J.BYTE)s=J.RG8I;if(h===J.SHORT)s=J.RG16I;if(h===J.INT)s=J.RG32I}if(k===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)s=J.RGB8UI;if(h===J.UNSIGNED_SHORT)s=J.RGB16UI;if(h===J.UNSIGNED_INT)s=J.RGB32UI;if(h===J.BYTE)s=J.RGB8I;if(h===J.SHORT)s=J.RGB16I;if(h===J.INT)s=J.RGB32I}if(k===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)s=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)s=J.RGBA16UI;if(h===J.UNSIGNED_INT)s=J.RGBA32UI;if(h===J.BYTE)s=J.RGBA8I;if(h===J.SHORT)s=J.RGBA16I;if(h===J.INT)s=J.RGBA32I}if(k===J.RGB){if(h===J.UNSIGNED_SHORT&&G0)s=G0.RGB16_EXT;if(h===J.SHORT&&G0)s=G0.RGB16_SNORM_EXT;if(h===J.UNSIGNED_INT_5_9_9_9_REV)s=J.RGB9_E5;if(h===J.UNSIGNED_INT_10F_11F_11F_REV)s=J.R11F_G11F_B10F}if(k===J.RGBA){let r=U0?Y$:i0.getTransfer(t);if(h===J.FLOAT)s=J.RGBA32F;if(h===J.HALF_FLOAT)s=J.RGBA16F;if(h===J.UNSIGNED_BYTE)s=r===$J?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT&&G0)s=G0.RGBA16_EXT;if(h===J.SHORT&&G0)s=G0.RGBA16_SNORM_EXT;if(h===J.UNSIGNED_SHORT_4_4_4_4)s=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)s=J.RGB5_A1}if(s===J.R16F||s===J.R32F||s===J.RG16F||s===J.RG32F||s===J.RGBA16F||s===J.RGBA32F)Q.get("EXT_color_buffer_float");return s}function E(z,k){let h;if(z){if(k===null||k===p8||k===e8)h=J.DEPTH24_STENCIL8;else if(k===E8)h=J.DEPTH32F_STENCIL8;else if(k===e9)h=J.DEPTH24_STENCIL8,b0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===p8||k===e8)h=J.DEPTH_COMPONENT24;else if(k===E8)h=J.DEPTH_COMPONENT32F;else if(k===e9)h=J.DEPTH_COMPONENT16;return h}function L(z,k){if(C(z)===!0||z.isFramebufferTexture&&z.minFilter!==PJ&&z.minFilter!==nJ)return Math.log2(Math.max(k.width,k.height))+1;else if(z.mipmaps.length>0)return z.mipmaps.length;else if(z.isCompressedTexture&&Array.isArray(z.image))return k.mipmaps.length;else return 1}function _(z){let k=new WeakRef(z);K.get(z).__ref=k,O.add(k),M.register(z,k,k)}function v(z){let k=K.get(z).__ref;if(k===void 0)return;O.delete(k),M.unregister(k)}function j(z){b(z.target)}function d(z){x(z.target)}function b(z){if(z.removeEventListener("dispose",j),v(z),Q0(z),z.isVideoTexture)q.delete(z);if(z.isHTMLTexture)N.delete(z)}function x(z){z.removeEventListener("dispose",d),v(z),$0(z)}function o(){for(let z of O){let k=z.deref();if(k===void 0)continue;if(k.isRenderTarget===!0)x(k);else b(k)}O.clear(),N.clear()}function Q0(z){let k=K.get(z);if(k.__webglInit===void 0)return;let h=z.source,Z0=D.get(h);if(Z0){let t=Z0[k.__cacheKey];if(t.usedTimes--,t.usedTimes===0)g(z);if(Object.keys(Z0).length===0)D.delete(h)}K.remove(z)}function g(z){let k=K.get(z);J.deleteTexture(k.__webglTexture);let h=z.source,Z0=D.get(h);delete Z0[k.__cacheKey],X.memory.textures--}function $0(z){let k=K.get(z);if(k.__depthDisposeCallback)k.__depthDisposeCallback();let h=z.depthTexture;if(h&&h.renderTarget===z)b(h);if(z.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(k.__webglFramebuffer[t]))for(let U0=0;U0<k.__webglFramebuffer[t].length;U0++)J.deleteFramebuffer(k.__webglFramebuffer[t][U0]);else J.deleteFramebuffer(k.__webglFramebuffer[t]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[t])}else{if(Array.isArray(k.__webglFramebuffer))for(let t=0;t<k.__webglFramebuffer.length;t++)J.deleteFramebuffer(k.__webglFramebuffer[t]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let t=0;t<k.__webglColorRenderbuffer.length;t++)if(k.__webglColorRenderbuffer[t])J.deleteRenderbuffer(k.__webglColorRenderbuffer[t])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let Z0=z.textures;for(let t=0,U0=Z0.length;t<U0;t++){let G0=K.get(Z0[t]);if(G0.__webglTexture)J.deleteTexture(G0.__webglTexture),X.memory.textures--;K.remove(Z0[t])}K.remove(z)}let n=0;function e(){n=0}function M0(){return n}function c(z){n=z}function f(){let z=n;if(z>=Z.maxTextures)b0("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+Z.maxTextures);return n+=1,z}function y(z){let k=[];return k.push(z.wrapS),k.push(z.wrapT),k.push(z.wrapR||0),k.push(z.magFilter),k.push(z.minFilter),k.push(z.anisotropy),k.push(z.internalFormat),k.push(z.format),k.push(z.type),k.push(z.generateMipmaps),k.push(z.mipmapsAutoUpdate),k.push(z.premultiplyAlpha),k.push(z.flipY),k.push(z.unpackAlignment),k.push(z.colorSpace),k.join()}function J0(z,k){let h=K.get(z);if(z.isVideoTexture)D0(z);if(z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&h.__version!==z.version){let Z0=z.image;if(Z0===null)b0("WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)b0("WebGLRenderer: Texture marked for update but image is incomplete");else{GJ(h,z,k);return}}else if(z.isExternalTexture)h.__webglTexture=z.sourceTexture?z.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+k)}function W0(z,k){let h=K.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&h.__version!==z.version){GJ(h,z,k);return}else if(z.isExternalTexture)h.__webglTexture=z.sourceTexture?z.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+k)}function Y0(z,k){let h=K.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&h.__version!==z.version){GJ(h,z,k);return}$.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+k)}function X0(z,k){let h=K.get(z);if(z.version>0&&h.__version!==z.version){xJ(h,z,k);return}$.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+k)}let S0={[w8]:J.REPEAT,[o7]:J.CLAMP_TO_EDGE,[lZ]:J.MIRRORED_REPEAT},_0={[PJ]:J.NEAREST,[a7]:J.NEAREST_MIPMAP_NEAREST,[MQ]:J.NEAREST_MIPMAP_LINEAR,[nJ]:J.LINEAR,[dZ]:J.LINEAR_MIPMAP_NEAREST,[f9]:J.LINEAR_MIPMAP_LINEAR},C0={[tZ]:J.NEVER,[G$]:J.ALWAYS,[eZ]:J.LESS,[U$]:J.LEQUAL,[JW]:J.EQUAL,[H$]:J.GEQUAL,[QW]:J.GREATER,[$W]:J.NOTEQUAL};function j0(z,k){let{magFilter:h,minFilter:Z0}=k;if(k.type===E8&&k.format!==J9&&k.format!==P8&&Q.has("OES_texture_float_linear")===!1){if(h!==PJ||Z0!==PJ&&Z0!==a7)H8("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");h=PJ,Z0=Z0!==PJ&&Z0!==nJ&&k.mipmaps.length>0?a7:PJ}if(J.texParameteri(z,J.TEXTURE_WRAP_S,S0[k.wrapS]),J.texParameteri(z,J.TEXTURE_WRAP_T,S0[k.wrapT]),z===J.TEXTURE_3D||z===J.TEXTURE_2D_ARRAY)J.texParameteri(z,J.TEXTURE_WRAP_R,S0[k.wrapR]);if(J.texParameteri(z,J.TEXTURE_MAG_FILTER,_0[h]),J.texParameteri(z,J.TEXTURE_MIN_FILTER,_0[Z0]),k.compareFunction)J.texParameteri(z,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(z,J.TEXTURE_COMPARE_FUNC,C0[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===PJ)return;if(k.minFilter!==MQ&&k.minFilter!==f9)return;if(k.type===E8&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||K.get(k).__currentAnisotropy){let t=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(z,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,Z.getMaxAnisotropy())),K.get(k).__currentAnisotropy=k.anisotropy}}}function h0(z,k){let h=!1;if(z.__webglInit===void 0)z.__webglInit=!0,k.addEventListener("dispose",j),_(k);let Z0=k.source,t=D.get(Z0);if(t===void 0)t={},D.set(Z0,t);let U0=y(k);if(U0!==z.__cacheKey){if(t[U0]===void 0)t[U0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,h=!0;t[U0].usedTimes++;let G0=t[z.__cacheKey];if(G0!==void 0){if(t[z.__cacheKey].usedTimes--,G0.usedTimes===0)g(k)}z.__cacheKey=U0,z.__webglTexture=t[U0].texture}return h}function e0(z,k,h){return Math.floor(Math.floor(z/h)/k)}function KJ(z,k,h,Z0){let U0=z.updateRanges;if(U0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,k.width,k.height,h,Z0,k.data);else{U0.sort((y0,P)=>y0.start-P.start);let G0=0;for(let y0=1;y0<U0.length;y0++){let P=U0[G0],i=U0[y0],K0=P.start+P.count,H0=e0(i.start,k.width,4),O0=e0(P.start,k.width,4);if(i.start<=K0+1&&H0===O0&&e0(i.start+i.count-1,k.width,4)===H0)P.count=Math.max(P.count,i.start+i.count-P.start);else++G0,U0[G0]=i}U0.length=G0+1;let s=$.getParameter(J.UNPACK_ROW_LENGTH),r=$.getParameter(J.UNPACK_SKIP_PIXELS),q0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,k.width);for(let y0=0,P=U0.length;y0<P;y0++){let i=U0[y0],K0=Math.floor(i.start/4),H0=Math.ceil(i.count/4),O0=K0%k.width,V0=Math.floor(K0/k.width),B0=H0,N0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,O0),$.pixelStorei(J.UNPACK_SKIP_ROWS,V0),$.texSubImage2D(J.TEXTURE_2D,0,O0,V0,B0,1,h,Z0,k.data)}z.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,s),$.pixelStorei(J.UNPACK_SKIP_PIXELS,r),$.pixelStorei(J.UNPACK_SKIP_ROWS,q0)}}function GJ(z,k,h){let Z0=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)Z0=J.TEXTURE_3D;let t=h0(z,k),U0=k.source;$.bindTexture(Z0,z.__webglTexture,J.TEXTURE0+h);let G0=K.get(U0);if(U0.version!==G0.__version||t===!0){if($.activeTexture(J.TEXTURE0+h),(typeof ImageBitmap<"u"&&k.image instanceof ImageBitmap)===!1){let N0=i0.getPrimaries(i0.workingColorSpace),m0=k.colorSpace===$9?null:i0.getPrimaries(k.colorSpace),T0=k.colorSpace===$9||N0===m0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,T0)}$.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment);let r=I(k.image,!1,Z.maxTextureSize);r=z0(k,r);let q0=W.convert(k.format,k.colorSpace),y0=W.convert(k.type),P=w(k.internalFormat,q0,y0,k.normalized,k.colorSpace,k.isVideoTexture);j0(Z0,k);let i,K0=k.mipmaps,H0=k.isVideoTexture!==!0,O0=G0.__version===void 0||t===!0,V0=U0.dataReady,B0=L(k,r);if(k.isDepthTexture){if(P=E(k.format===P8,k.type),O0)if(H0)$.texStorage2D(J.TEXTURE_2D,1,P,r.width,r.height);else $.texImage2D(J.TEXTURE_2D,0,P,r.width,r.height,0,q0,y0,null)}else if(k.isDataTexture)if(K0.length>0){if(H0&&O0)$.texStorage2D(J.TEXTURE_2D,B0,P,K0[0].width,K0[0].height);for(let N0=0,m0=K0.length;N0<m0;N0++)if(i=K0[N0],H0){if(V0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,i.width,i.height,q0,y0,i.data)}else $.texImage2D(J.TEXTURE_2D,N0,P,i.width,i.height,0,q0,y0,i.data);k.generateMipmaps=!1}else if(H0){if(O0)$.texStorage2D(J.TEXTURE_2D,B0,P,r.width,r.height);if(V0)KJ(k,r,q0,y0)}else $.texImage2D(J.TEXTURE_2D,0,P,r.width,r.height,0,q0,y0,r.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(H0&&O0)$.texStorage3D(J.TEXTURE_2D_ARRAY,B0,P,K0[0].width,K0[0].height,r.depth);for(let N0=0,m0=K0.length;N0<m0;N0++)if(i=K0[N0],k.format!==C8)if(q0!==null)if(H0){if(V0)if(k.layerUpdates.size>0){let T0=h$(i.width,i.height,k.format,k.type);for(let R0 of k.layerUpdates){let u0=i.data.subarray(R0*T0/i.data.BYTES_PER_ELEMENT,(R0+1)*T0/i.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,R0,i.width,i.height,1,q0,u0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,i.width,i.height,r.depth,q0,i.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,N0,P,i.width,i.height,r.depth,0,i.data,0,0);else b0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(V0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,i.width,i.height,r.depth,q0,y0,i.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,N0,P,i.width,i.height,r.depth,0,q0,y0,i.data);if(k.layerUpdates.size>0)k.clearLayerUpdates()}else{if(H0&&O0)$.texStorage2D(J.TEXTURE_2D,B0,P,K0[0].width,K0[0].height);for(let N0=0,m0=K0.length;N0<m0;N0++)if(i=K0[N0],k.format!==C8)if(q0!==null)if(H0){if(V0)$.compressedTexSubImage2D(J.TEXTURE_2D,N0,0,0,i.width,i.height,q0,i.data)}else $.compressedTexImage2D(J.TEXTURE_2D,N0,P,i.width,i.height,0,i.data);else b0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(V0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,i.width,i.height,q0,y0,i.data)}else $.texImage2D(J.TEXTURE_2D,N0,P,i.width,i.height,0,q0,y0,i.data)}else if(k.isDataArrayTexture)if(H0){if(O0)$.texStorage3D(J.TEXTURE_2D_ARRAY,B0,P,r.width,r.height,r.depth);if(V0)if(k.layerUpdates.size>0){let N0=h$(r.width,r.height,k.format,k.type);for(let m0 of k.layerUpdates){let T0=r.data.subarray(m0*N0/r.data.BYTES_PER_ELEMENT,(m0+1)*N0/r.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,m0,r.width,r.height,1,q0,y0,T0)}k.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,q0,y0,r.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,P,r.width,r.height,r.depth,0,q0,y0,r.data);else if(k.isData3DTexture)if(H0){if(O0)$.texStorage3D(J.TEXTURE_3D,B0,P,r.width,r.height,r.depth);if(V0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,q0,y0,r.data)}else $.texImage3D(J.TEXTURE_3D,0,P,r.width,r.height,r.depth,0,q0,y0,r.data);else if(k.isFramebufferTexture){if(O0)if(H0)$.texStorage2D(J.TEXTURE_2D,B0,P,r.width,r.height);else{let{width:N0,height:m0}=r;for(let T0=0;T0<B0;T0++)$.texImage2D(J.TEXTURE_2D,T0,P,N0,m0,0,q0,y0,null),N0>>=1,m0>>=1}}else if(k.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let N0=J.canvas;if(N0.getAttribute("content")!=="drawable")N0.setAttribute("content","drawable");if(!r.hasAttribute("drawable"))r.setAttribute("drawable","");if(r.parentNode!==N0){N0.appendChild(r),N.add(k),N0.onpaint=(u0)=>{let EJ=u0.changedElements;for(let uJ of N)if(EJ.includes(uJ.image))uJ.needsUpdate=!0},N0.requestPaint();return}let m0;try{m0=N0.getElementImageDefaultSize(r)}catch(u0){if(u0.name!=="InvalidStateError")throw u0;N0.requestPaint();return}let T0=Math.ceil(m0.width),R0=Math.ceil(m0.height);if(T0===0||R0===0)return;if(O0||z.__width!==T0||z.__height!==R0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,T0,R0,0,J.RGBA,J.UNSIGNED_BYTE,null),z.__width=T0,z.__height=R0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,r,{width:T0,height:R0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(K0.length>0){if(H0&&O0){let N0=n0(K0[0]);$.texStorage2D(J.TEXTURE_2D,B0,P,N0.width,N0.height)}for(let N0=0,m0=K0.length;N0<m0;N0++)if(i=K0[N0],H0){if(V0)$.texSubImage2D(J.TEXTURE_2D,N0,0,0,q0,y0,i)}else $.texImage2D(J.TEXTURE_2D,N0,P,q0,y0,i);k.generateMipmaps=!1}else if(H0){if(O0){let N0=n0(r);$.texStorage2D(J.TEXTURE_2D,B0,P,N0.width,N0.height)}if(V0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,q0,y0,r)}else $.texImage2D(J.TEXTURE_2D,0,P,q0,y0,r);if(C(k)&&k.mipmapsAutoUpdate===!0)B(Z0);if(G0.__version=U0.version,k.onUpdate)k.onUpdate(k)}z.__version=k.version}function xJ(z,k,h){if(k.image.length!==6)return;let Z0=h0(z,k),t=k.source;$.bindTexture(J.TEXTURE_CUBE_MAP,z.__webglTexture,J.TEXTURE0+h);let U0=K.get(t);if(t.version!==U0.__version||Z0===!0){$.activeTexture(J.TEXTURE0+h);let G0=i0.getPrimaries(i0.workingColorSpace),s=k.colorSpace===$9?null:i0.getPrimaries(k.colorSpace),r=k.colorSpace===$9||G0===s?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,r);let q0=k.isCompressedTexture||k.image[0].isCompressedTexture,y0=k.image[0]&&k.image[0].isDataTexture,P=[];for(let R0=0;R0<6;R0++){if(!q0&&!y0)P[R0]=I(k.image[R0],!0,Z.maxCubemapSize);else P[R0]=y0?k.image[R0].image:k.image[R0];P[R0]=z0(k,P[R0])}let i=P[0],K0=W.convert(k.format,k.colorSpace),H0=W.convert(k.type),O0=w(k.internalFormat,K0,H0,k.normalized,k.colorSpace),V0=k.isVideoTexture!==!0,B0=U0.__version===void 0||Z0===!0,N0=t.dataReady,m0=L(k,i);j0(J.TEXTURE_CUBE_MAP,k);let T0;if(k.isDepthTexture){if(O0=E(k.format===P8,k.type),B0)if(V0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,O0,i.width,i.height);else for(let R0=0;R0<6;R0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,O0,i.width,i.height,0,K0,H0,null)}else if(q0){if(V0&&B0)$.texStorage2D(J.TEXTURE_CUBE_MAP,m0,O0,i.width,i.height);for(let R0=0;R0<6;R0++){T0=P[R0].mipmaps;for(let u0=0;u0<T0.length;u0++){let EJ=T0[u0];if(k.format!==C8)if(K0!==null)if(V0){if(N0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,u0,0,0,EJ.width,EJ.height,K0,EJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,u0,O0,EJ.width,EJ.height,0,EJ.data);else b0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(V0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,u0,0,0,EJ.width,EJ.height,K0,H0,EJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,u0,O0,EJ.width,EJ.height,0,K0,H0,EJ.data)}}}else{if(T0=k.mipmaps,V0&&B0){if(T0.length>0)m0++;let R0=n0(P[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,m0,O0,R0.width,R0.height)}for(let R0=0;R0<6;R0++)if(y0){if(V0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,0,0,P[R0].width,P[R0].height,K0,H0,P[R0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,O0,P[R0].width,P[R0].height,0,K0,H0,P[R0].data);for(let u0=0;u0<T0.length;u0++){let uJ=T0[u0].image[R0].image;if(V0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,u0+1,0,0,uJ.width,uJ.height,K0,H0,uJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,u0+1,O0,uJ.width,uJ.height,0,K0,H0,uJ.data)}}else{if(V0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,0,0,K0,H0,P[R0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0,O0,K0,H0,P[R0]);for(let u0=0;u0<T0.length;u0++){let EJ=T0[u0];if(V0){if(N0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,u0+1,0,0,K0,H0,EJ.image[R0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,u0+1,O0,K0,H0,EJ.image[R0])}}}if(C(k)&&k.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(U0.__version=t.version,k.onUpdate)k.onUpdate(k)}z.__version=k.version}function UJ(z,k,h,Z0,t,U0){let G0=W.convert(h.format,h.colorSpace),s=W.convert(h.type),r=w(h.internalFormat,G0,s,h.normalized,h.colorSpace),q0=K.get(k),y0=K.get(h);if(y0.__renderTarget=k,!q0.__hasExternalTextures){let P=Math.max(1,k.width>>U0),i=Math.max(1,k.height>>U0);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)$.texImage3D(t,U0,r,P,i,k.depth,0,G0,s,null);else $.texImage2D(t,U0,r,P,i,0,G0,s,null)}if($.bindFramebuffer(J.FRAMEBUFFER,z),I0(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,t,y0.__webglTexture,0,a(k));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,t,y0.__webglTexture,U0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function qJ(z,k,h){if(J.bindRenderbuffer(J.RENDERBUFFER,z),k.depthBuffer){let Z0=k.depthTexture,t=Z0&&Z0.isDepthTexture?Z0.type:null,U0=E(k.stencilBuffer,t),G0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I0(k))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a(k),U0,k.width,k.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,a(k),U0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,U0,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,G0,J.RENDERBUFFER,z)}else{let Z0=k.textures;for(let t=0;t<Z0.length;t++){let U0=Z0[t],G0=W.convert(U0.format,U0.colorSpace),s=W.convert(U0.type),r=w(U0.internalFormat,G0,s,U0.normalized,U0.colorSpace);if(I0(k))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a(k),r,k.width,k.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,a(k),r,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,r,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function BJ(z,k,h){let Z0=k.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,z),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let t=K.get(k.depthTexture);t.__renderTarget=k;let U0=Z0?k.depthTexture.image[0]:k.depthTexture.image;if(!t.__webglTexture||U0.width!==k.width||U0.height!==k.height)U0.width=k.width,U0.height=k.height,k.depthTexture.needsUpdate=!0;if(Z0)X0(k.depthTexture,0);else J0(k.depthTexture,0);let G0=t.__webglTexture,s=a(k),r=Z0?J.TEXTURE_CUBE_MAP_POSITIVE_X+h:J.TEXTURE_2D,q0=k.depthTexture.format===P8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(k.depthTexture.format===J9)if(I0(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,q0,r,G0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,q0,r,G0,0);else if(k.depthTexture.format===P8)if(I0(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,q0,r,G0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,q0,r,G0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function VJ(z){let k=K.get(z),h=z.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==z.depthTexture){let Z0=z.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(Z0){let t=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,Z0.removeEventListener("dispose",t)};Z0.addEventListener("dispose",t),k.__depthDisposeCallback=t}k.__boundDepthTexture=Z0}if(z.depthTexture&&!k.__autoAllocateDepthBuffer)if(h)for(let Z0=0;Z0<6;Z0++)BJ(k.__webglFramebuffer[Z0],z,Z0);else if(z.texture.mipmaps.length>0)BJ(k.__webglFramebuffer[0],z,0);else BJ(k.__webglFramebuffer,z,0);else if(h){k.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if($.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[Z0]),k.__webglDepthbuffer[Z0]===void 0)k.__webglDepthbuffer[Z0]=J.createRenderbuffer(),qJ(k.__webglDepthbuffer[Z0],z,!1);else{let t=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=k.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,U0)}}else{if(z.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer);if(k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),qJ(k.__webglDepthbuffer,z,!1);else{let t=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,U0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function vJ(z,k,h){let Z0=K.get(z);if(k!==void 0)UJ(Z0.__webglFramebuffer,z,z.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)VJ(z)}function S(z){let k=z.texture,h=K.get(z),Z0=K.get(k);z.addEventListener("dispose",d),_(z);let t=z.textures,U0=z.isWebGLCubeRenderTarget===!0,G0=t.length>1;if(!G0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=k.version,X.memory.textures++}if(U0){h.__webglFramebuffer=[];for(let s=0;s<6;s++)if(k.mipmaps.length>0){h.__webglFramebuffer[s]=[];for(let r=0;r<k.mipmaps.length;r++)h.__webglFramebuffer[s][r]=J.createFramebuffer()}else h.__webglFramebuffer[s]=J.createFramebuffer()}else{if(k.mipmaps.length>0){h.__webglFramebuffer=[];for(let s=0;s<k.mipmaps.length;s++)h.__webglFramebuffer[s]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(G0)for(let s=0,r=t.length;s<r;s++){let q0=K.get(t[s]);if(q0.__webglTexture===void 0)q0.__webglTexture=J.createTexture(),X.memory.textures++}if(z.samples>0&&I0(z)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let s=0;s<t.length;s++){let r=t[s];h.__webglColorRenderbuffer[s]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[s]);let q0=W.convert(r.format,r.colorSpace),y0=W.convert(r.type),P=w(r.internalFormat,q0,y0,r.normalized,r.colorSpace,z.isXRRenderTarget===!0),i=a(z);J.renderbufferStorageMultisample(J.RENDERBUFFER,i,P,z.width,z.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+s,J.RENDERBUFFER,h.__webglColorRenderbuffer[s])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),z.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),qJ(h.__webglDepthRenderbuffer,z,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(U0){$.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),j0(J.TEXTURE_CUBE_MAP,k);for(let s=0;s<6;s++)if(k.mipmaps.length>0)for(let r=0;r<k.mipmaps.length;r++)UJ(h.__webglFramebuffer[s][r],z,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,r);else UJ(h.__webglFramebuffer[s],z,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0);if(C(k))B(J.TEXTURE_CUBE_MAP);else if(k.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,k.mipmaps.length-1);$.unbindTexture()}else if(G0){for(let s=0,r=t.length;s<r;s++){let q0=t[s],y0=K.get(q0),P=J.TEXTURE_2D;if(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)P=z.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(P,y0.__webglTexture),j0(P,q0),UJ(h.__webglFramebuffer,z,q0,J.COLOR_ATTACHMENT0+s,P,0),C(q0))B(P)}$.unbindTexture()}else{let s=J.TEXTURE_2D;if(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)s=z.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,Z0.__webglTexture),j0(s,k),k.mipmaps.length>0)for(let r=0;r<k.mipmaps.length;r++)UJ(h.__webglFramebuffer[r],z,k,J.COLOR_ATTACHMENT0,s,r);else UJ(h.__webglFramebuffer,z,k,J.COLOR_ATTACHMENT0,s,0);if(C(k))B(s);else if(k.mipmaps.length>0)J.texParameteri(s,J.TEXTURE_MAX_LEVEL,k.mipmaps.length-1);$.unbindTexture()}if(z.depthBuffer)VJ(z)}function gJ(z){let k=z.textures;for(let h=0,Z0=k.length;h<Z0;h++){let t=k[h];if(C(t)&&t.mipmapsAutoUpdate===!0){let U0=A(z),G0=K.get(t).__webglTexture;$.bindTexture(U0,G0),B(U0),$.unbindTexture()}}}let r0=[];function DJ(z){if(z.samples>0){if(I0(z)===!1){let{textures:k,width:h,height:Z0}=z,t=J.COLOR_BUFFER_BIT,U0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,G0=K.get(z),s=k.length>1;if(s)for(let q0=0;q0<k.length;q0++)$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,G0.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer);for(let q0=0;q0<k.length;q0++){if(z.resolveDepthBuffer){if(z.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(z.stencilBuffer&&z.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(s){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[q0]);let y0=K.get(k[q0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,y0,0)}if(J.blitFramebuffer(0,0,h,Z0,0,0,h,Z0,t,J.NEAREST),U===!0){if(r0.length=0,r0.push(J.COLOR_ATTACHMENT0+q0),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1)r0.push(U0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,r0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),s)for(let q0=0;q0<k.length;q0++){$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[q0]);let y0=K.get(k[q0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+q0,J.TEXTURE_2D,y0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&U){let k=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function a(z){return Math.min(Z.maxSamples,z.samples)}function I0(z){let k=K.get(z);return z.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function D0(z){let k=X.render.frame;if(q.get(z)!==k)q.set(z,k),z.update()}function z0(z,k){let{colorSpace:h,format:Z0,type:t}=z;if(z.isCompressedTexture===!0||z.isVideoTexture===!0)return k;if(h!==X$&&h!==$9)if(i0.getTransfer(h)===$J){if(Z0!==C8||t!==$8)b0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else f0("WebGLTextures: Unsupported texture color space:",h);return k}function n0(z){if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement)H.width=z.naturalWidth||z.width,H.height=z.naturalHeight||z.height;else if(typeof VideoFrame<"u"&&z instanceof VideoFrame)H.width=z.displayWidth,H.height=z.displayHeight;else H.width=z.width,H.height=z.height;return H}this.allocateTextureUnit=f,this.resetTextureUnits=e,this.getTextureUnits=M0,this.setTextureUnits=c,this.setTexture2D=J0,this.setTexture2DArray=W0,this.setTexture3D=Y0,this.setTextureCube=X0,this.rebindTextures=vJ,this.setupRenderTarget=S,this.updateRenderTargetMipmap=gJ,this.updateMultisampleRenderTarget=DJ,this.setupDepthRenderbuffer=VJ,this.setupFrameBufferTexture=UJ,this.useMultisampledRTT=I0,this.dispose=o}function lG(J,Q){function $(K,Z=$9){let W,X=i0.getTransfer(Z);if(K===$8)return J.UNSIGNED_BYTE;if(K===IQ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===AQ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===nZ)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===sZ)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===uZ)return J.BYTE;if(K===cZ)return J.SHORT;if(K===e9)return J.UNSIGNED_SHORT;if(K===BQ)return J.INT;if(K===p8)return J.UNSIGNED_INT;if(K===E8)return J.FLOAT;if(K===F8)return J.HALF_FLOAT;if(K===iZ)return J.ALPHA;if(K===oZ)return J.RGB;if(K===C8)return J.RGBA;if(K===J9)return J.DEPTH_COMPONENT;if(K===P8)return J.DEPTH_STENCIL;if(K===aZ)return J.RED;if(K===wQ)return J.RED_INTEGER;if(K===Q9)return J.RG;if(K===CQ)return J.RG_INTEGER;if(K===PQ)return J.RGBA_INTEGER;if(K===r7||K===t7||K===e7||K===J6)if(X===$J)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(K===r7)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===t7)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===e7)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===J6)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(K===r7)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===t7)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===e7)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===J6)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===_Q||K===TQ||K===SQ||K===jQ)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(K===_Q)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===TQ)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===SQ)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===jQ)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===yQ||K===vQ||K===fQ||K===bQ||K===hQ||K===Q6||K===xQ)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(K===yQ||K===vQ)return X===$J?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(K===fQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(K===bQ)return W.COMPRESSED_R11_EAC;if(K===hQ)return W.COMPRESSED_SIGNED_R11_EAC;if(K===Q6)return W.COMPRESSED_RG11_EAC;if(K===xQ)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===gQ||K===pQ||K===mQ||K===lQ||K===dQ||K===uQ||K===cQ||K===nQ||K===sQ||K===iQ||K===oQ||K===aQ||K===rQ||K===tQ)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(K===gQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===pQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===mQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===lQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===dQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===uQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===cQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===nQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===sQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===iQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===oQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===aQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===rQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===tQ)return X===$J?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===eQ||K===J$||K===Q$)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(K===eQ)return X===$J?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===J$)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===Q$)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===$$||K===K$||K===$6||K===Z$)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(K===$$)return W.COMPRESSED_RED_RGTC1_EXT;if(K===K$)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===$6)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===Z$)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===e8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var dG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uG=`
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

}`;class eW{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new O6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new K8({vertexShader:dG,fragmentShader:uG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new HJ(new oJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JX extends _8{constructor(J,Q){super();let $=this,K=null,Z=1,W=null,X="local-floor",Y=1,U=null,H=null,q=null,N=null,G=null,D=null,O=typeof XRWebGLBinding<"u",M=new eW,F={},R=Q.getContextAttributes(),I=null,C=null,B=[],A=[],w=new l0,E=null,L=null,_=new fJ;_.viewport=new YJ;let v=new fJ;v.viewport=new YJ;let j=[_,v],d=new v$,b=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(f){let y=B[f];if(y===void 0)y=new Q7,B[f]=y;return y.getTargetRaySpace()},this.getControllerGrip=function(f){let y=B[f];if(y===void 0)y=new Q7,B[f]=y;return y.getGripSpace()},this.getHand=function(f){let y=B[f];if(y===void 0)y=new Q7,B[f]=y;return y.getHandSpace()};function o(f){let y=A.indexOf(f.inputSource);if(y===-1)return;let J0=B[y];if(J0!==void 0)J0.update(f.inputSource,f.frame,U||W),J0.dispatchEvent({type:f.type,data:f.inputSource})}function Q0(){K.removeEventListener("select",o),K.removeEventListener("selectstart",o),K.removeEventListener("selectend",o),K.removeEventListener("squeeze",o),K.removeEventListener("squeezestart",o),K.removeEventListener("squeezeend",o),K.removeEventListener("end",Q0),K.removeEventListener("inputsourceschange",g);for(let f=0;f<B.length;f++){let y=A[f];if(y===null)continue;A[f]=null,B[f].disconnect(y)}b=null,x=null,M.reset();for(let f in F)delete F[f];if(J.setRenderTarget(I),G=null,N=null,q=null,K=null,C=null,c.stop(),$.isPresenting=!1,J.setPixelRatio(E),J.setSize(w.width,w.height,!1),L!==null){let f=L.camera;f.fov=L.fov,f.zoom=L.zoom,f.updateProjectionMatrix(),L=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(f){if(Z=f,$.isPresenting===!0)b0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(f){if(X=f,$.isPresenting===!0)b0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||W},this.setReferenceSpace=function(f){U=f},this.getBaseLayer=function(){return N!==null?N:G},this.getBinding=function(){if(q===null&&O)q=new XRWebGLBinding(K,Q);return q},this.getFrame=function(){return D},this.getSession=function(){return K},this.setSession=async function(f){if(K=f,K!==null){if(I=J.getRenderTarget(),K.addEventListener("select",o),K.addEventListener("selectstart",o),K.addEventListener("selectend",o),K.addEventListener("squeeze",o),K.addEventListener("squeezestart",o),K.addEventListener("squeezeend",o),K.addEventListener("end",Q0),K.addEventListener("inputsourceschange",g),R.xrCompatible!==!0)await Q.makeXRCompatible();if(E=J.getPixelRatio(),J.getSize(w),!(O&&("createProjectionLayer"in XRWebGLBinding.prototype))){let J0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:Z};G=new XRWebGLLayer(K,Q,J0),K.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),C=new sJ(G.framebufferWidth,G.framebufferHeight,{format:C8,type:$8,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let J0=null,W0=null,Y0=null;if(R.depth)Y0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,J0=R.stencil?P8:J9,W0=R.stencil?e8:p8;let X0={colorFormat:Q.RGBA8,depthFormat:Y0,scaleFactor:Z};q=this.getBinding(),N=q.createProjectionLayer(X0),K.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),C=new sJ(N.textureWidth,N.textureHeight,{format:C8,type:$8,depthTexture:new m8(N.textureWidth,N.textureHeight,W0,void 0,void 0,void 0,void 0,void 0,void 0,J0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(Y),U=null,W=await K.requestReferenceSpace(X),c.setContext(K),c.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function g(f){for(let y=0;y<f.removed.length;y++){let J0=f.removed[y],W0=A.indexOf(J0);if(W0>=0)A[W0]=null,B[W0].disconnect(J0)}for(let y=0;y<f.added.length;y++){let J0=f.added[y],W0=A.indexOf(J0);if(W0===-1){for(let X0=0;X0<B.length;X0++)if(X0>=A.length){A.push(J0),W0=X0;break}else if(A[X0]===null){A[X0]=J0,W0=X0;break}if(W0===-1)break}let Y0=B[W0];if(Y0)Y0.connect(J0)}}function $0(f,y){if(y===null)f.matrixWorld.copy(f.matrix);else f.matrixWorld.multiplyMatrices(y.matrixWorld,f.matrix);f.matrixWorldInverse.copy(f.matrixWorld).invert()}this.updateCamera=function(f){if(K===null)return;let{near:y,far:J0}=f;if(M.texture!==null){if(M.depthNear>0)y=M.depthNear;if(M.depthFar>0)J0=M.depthFar}if(d.near=v.near=_.near=y,d.far=v.far=_.far=J0,b!==d.near||x!==d.far)K.updateRenderState({depthNear:d.near,depthFar:d.far}),b=d.near,x=d.far;d.layers.mask=f.layers.mask|6,_.layers.mask=d.layers.mask&-5,v.layers.mask=d.layers.mask&-3;let W0=f.parent,Y0=d.cameras;$0(d,W0);for(let X0=0;X0<Y0.length;X0++)$0(Y0[X0],W0);if(d.projectionMatrix.copy(_.projectionMatrix),d.projectionMatrixInverse.copy(_.projectionMatrixInverse),L===null&&f.isPerspectiveCamera)L={camera:f,fov:f.fov,zoom:f.zoom};n(f,d,W0)};function n(f,y,J0){if(J0===null)f.matrix.copy(y.matrixWorld);else f.matrix.copy(J0.matrixWorld),f.matrix.invert(),f.matrix.multiply(y.matrixWorld);if(f.matrix.decompose(f.position,f.quaternion,f.scale),f.updateMatrixWorld(!0),f.projectionMatrix.copy(y.projectionMatrix),f.projectionMatrixInverse.copy(y.projectionMatrixInverse),f.isPerspectiveCamera)f.fov=n7*2*Math.atan(1/f.projectionMatrix.elements[5]),f.zoom=1}this.getCamera=function(){return d},this.getFoveation=function(){if(N===null&&G===null)return;return Y},this.setFoveation=function(f){if(Y=f,N!==null)N.fixedFoveation=f;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=f},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(d)},this.getCameraTexture=function(f){return F[f]};let e=null;function M0(f,y){if(H=y.getViewerPose(U||W),D=y,H!==null){let J0=H.views;if(G!==null)J.setRenderTargetFramebuffer(C,G.framebuffer),J.setRenderTarget(C);let W0=!1;if(J0.length!==d.cameras.length)d.cameras.length=0,W0=!0;for(let _0=0;_0<J0.length;_0++){let C0=J0[_0],j0=null;if(G!==null)j0=G.getViewport(C0);else{let e0=q.getViewSubImage(N,C0);if(j0=e0.viewport,_0===0)J.setRenderTargetTextures(C,e0.colorTexture,e0.depthStencilTexture),J.setRenderTarget(C)}let h0=j[_0];if(h0===void 0)h0=new fJ,h0.layers.enable(_0),h0.viewport=new YJ,j[_0]=h0;if(h0.matrix.fromArray(C0.transform.matrix),h0.matrix.decompose(h0.position,h0.quaternion,h0.scale),h0.projectionMatrix.fromArray(C0.projectionMatrix),h0.projectionMatrixInverse.copy(h0.projectionMatrix).invert(),h0.viewport.set(j0.x,j0.y,j0.width,j0.height),_0===0)d.matrix.copy(h0.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale);if(W0===!0)d.cameras.push(h0)}let Y0=K.enabledFeatures;if(Y0&&Y0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&O){q=$.getBinding();let _0=q.getDepthInformation(J0[0]);if(_0&&_0.isValid&&_0.texture)M.init(_0,K.renderState)}if(Y0&&Y0.includes("camera-access")&&O){J.state.unbindTexture(),q=$.getBinding();for(let _0=0;_0<J0.length;_0++){let C0=J0[_0].camera;if(C0){let j0=F[C0];if(!j0)j0=new O6,F[C0]=j0;let h0=q.getCameraImage(C0);j0.sourceTexture=h0}}}}for(let J0=0;J0<B.length;J0++){let W0=A[J0],Y0=B[J0];if(W0!==null&&Y0!==void 0)Y0.update(W0,y,U||W)}if(e)e(f,y);if(y.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:y});D=null}let c=new hW;c.setAnimationLoop(M0),this.setAnimationLoop=function(f){e=f},this.dispose=function(){}}}var cG=new XJ,QX=new g0;QX.set(-1,0,0,0,1,0,0,0,1);function nG(J,Q){function $(F,R){if(F.matrixAutoUpdate===!0)F.updateMatrix();R.value.copy(F.matrix)}function K(F,R){if(R.color.getRGB(F.fogColor.value,V$(J)),R.isFog)F.fogNear.value=R.near,F.fogFar.value=R.far;else if(R.isFogExp2)F.fogDensity.value=R.density}function Z(F,R,I,C,B){if(R.isNodeMaterial)R.uniformsNeedUpdate=!1;else if(R.isMeshBasicMaterial)W(F,R);else if(R.isMeshLambertMaterial){if(W(F,R),R.envMap)F.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshToonMaterial)W(F,R),N(F,R);else if(R.isMeshPhongMaterial){if(W(F,R),q(F,R),R.envMap)F.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshStandardMaterial){if(W(F,R),G(F,R),R.isMeshPhysicalMaterial)D(F,R,B)}else if(R.isMeshMatcapMaterial)W(F,R),O(F,R);else if(R.isMeshDepthMaterial)W(F,R);else if(R.isMeshDistanceMaterial)W(F,R),M(F,R);else if(R.isMeshNormalMaterial)W(F,R);else if(R.isLineBasicMaterial){if(X(F,R),R.isLineDashedMaterial)Y(F,R)}else if(R.isPointsMaterial)U(F,R,I,C);else if(R.isSpriteMaterial)H(F,R);else if(R.isShadowMaterial)F.color.value.copy(R.color),F.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function W(F,R){if(F.opacity.value=R.opacity,R.color)F.diffuse.value.copy(R.color);if(R.emissive)F.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)F.map.value=R.map,$(R.map,F.mapTransform);if(R.alphaMap)F.alphaMap.value=R.alphaMap,$(R.alphaMap,F.alphaMapTransform);if(R.bumpMap){if(F.bumpMap.value=R.bumpMap,$(R.bumpMap,F.bumpMapTransform),F.bumpScale.value=R.bumpScale,R.side===bJ)F.bumpScale.value*=-1}if(R.normalMap){if(F.normalMap.value=R.normalMap,$(R.normalMap,F.normalMapTransform),F.normalScale.value.copy(R.normalScale),R.side===bJ)F.normalScale.value.negate()}if(R.displacementMap)F.displacementMap.value=R.displacementMap,$(R.displacementMap,F.displacementMapTransform),F.displacementScale.value=R.displacementScale,F.displacementBias.value=R.displacementBias;if(R.emissiveMap)F.emissiveMap.value=R.emissiveMap,$(R.emissiveMap,F.emissiveMapTransform);if(R.specularMap)F.specularMap.value=R.specularMap,$(R.specularMap,F.specularMapTransform);if(R.alphaTest>0)F.alphaTest.value=R.alphaTest;let I=Q.get(R),C=I.envMap,B=I.envMapRotation;if(C){if(F.envMap.value=C,F.envMapRotation.value.setFromMatrix4(cG.makeRotationFromEuler(B)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(QX);F.reflectivity.value=R.reflectivity,F.ior.value=R.ior,F.refractionRatio.value=R.refractionRatio}if(R.lightMap)F.lightMap.value=R.lightMap,F.lightMapIntensity.value=R.lightMapIntensity,$(R.lightMap,F.lightMapTransform);if(R.aoMap)F.aoMap.value=R.aoMap,F.aoMapIntensity.value=R.aoMapIntensity,$(R.aoMap,F.aoMapTransform)}function X(F,R){if(F.diffuse.value.copy(R.color),F.opacity.value=R.opacity,R.map)F.map.value=R.map,$(R.map,F.mapTransform)}function Y(F,R){F.dashSize.value=R.dashSize,F.totalSize.value=R.dashSize+R.gapSize,F.scale.value=R.scale}function U(F,R,I,C){if(F.diffuse.value.copy(R.color),F.opacity.value=R.opacity,F.size.value=R.size*I,F.scale.value=C*0.5,R.map)F.map.value=R.map,$(R.map,F.uvTransform);if(R.alphaMap)F.alphaMap.value=R.alphaMap,$(R.alphaMap,F.alphaMapTransform);if(R.alphaTest>0)F.alphaTest.value=R.alphaTest}function H(F,R){if(F.diffuse.value.copy(R.color),F.opacity.value=R.opacity,F.rotation.value=R.rotation,R.map)F.map.value=R.map,$(R.map,F.mapTransform);if(R.alphaMap)F.alphaMap.value=R.alphaMap,$(R.alphaMap,F.alphaMapTransform);if(R.alphaTest>0)F.alphaTest.value=R.alphaTest}function q(F,R){F.specular.value.copy(R.specular),F.shininess.value=Math.max(R.shininess,0.0001)}function N(F,R){if(R.gradientMap)F.gradientMap.value=R.gradientMap}function G(F,R){if(F.metalness.value=R.metalness,R.metalnessMap)F.metalnessMap.value=R.metalnessMap,$(R.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=R.roughness,R.roughnessMap)F.roughnessMap.value=R.roughnessMap,$(R.roughnessMap,F.roughnessMapTransform);if(R.envMap)F.envMapIntensity.value=R.envMapIntensity}function D(F,R,I){if(F.ior.value=R.ior,R.diffuseRoughness>0){if(F.diffuseRoughness.value=R.diffuseRoughness,R.diffuseRoughnessMap)F.diffuseRoughnessMap.value=R.diffuseRoughnessMap,$(R.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(R.sheen>0){if(F.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),F.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)F.sheenColorMap.value=R.sheenColorMap,$(R.sheenColorMap,F.sheenColorMapTransform);if(R.sheenRoughnessMap)F.sheenRoughnessMap.value=R.sheenRoughnessMap,$(R.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(F.clearcoat.value=R.clearcoat,F.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)F.clearcoatMap.value=R.clearcoatMap,$(R.clearcoatMap,F.clearcoatMapTransform);if(R.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,$(R.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(F.clearcoatNormalMap.value=R.clearcoatNormalMap,$(R.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===bJ)F.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)F.dispersion.value=R.dispersion;if(R.retroreflectivity>0)F.retroreflectivity.value=R.retroreflectivity;if(R.iridescence>0){if(F.iridescence.value=R.iridescence,F.iridescenceIOR.value=R.iridescenceIOR,F.iridescenceThicknessMinimum.value=R.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=R.iridescenceThicknessMaximum,R.iridescenceMap)F.iridescenceMap.value=R.iridescenceMap,$(R.iridescenceMap,F.iridescenceMapTransform);if(R.iridescenceThicknessMap)F.iridescenceThicknessMap.value=R.iridescenceThicknessMap,$(R.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(R.transmission>0){if(F.transmission.value=R.transmission,F.transmissionSamplerMap.value=I.texture,F.transmissionSamplerSize.value.set(I.width,I.height),R.transmissionMap)F.transmissionMap.value=R.transmissionMap,$(R.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=R.thickness,R.thicknessMap)F.thicknessMap.value=R.thicknessMap,$(R.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=R.attenuationDistance,F.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(F.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)F.anisotropyMap.value=R.anisotropyMap,$(R.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=R.specularIntensity,F.specularColor.value.copy(R.specularColor),R.specularColorMap)F.specularColorMap.value=R.specularColorMap,$(R.specularColorMap,F.specularColorMapTransform);if(R.specularIntensityMap)F.specularIntensityMap.value=R.specularIntensityMap,$(R.specularIntensityMap,F.specularIntensityMapTransform)}function O(F,R){if(R.matcap)F.matcap.value=R.matcap}function M(F,R){let I=Q.get(R).light;F.referencePosition.value.setFromMatrixPosition(I.matrixWorld),F.nearDistance.value=I.shadow.camera.near,F.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function sG(J,Q,$,K){let Z={},W={};function X(I,C){let B=C.program;K.uniformBlockBinding(I,B,Z[I.id])}function Y(I,C){let B=Z[I.id];if(B===void 0)O(I),B=U(I),Z[I.id]=B,I.addEventListener("dispose",F);let A=C.program;K.updateUBOMapping(I,A);let w=Q.render.frame;if(W[I.id]!==w)H(I),W[I.id]=w}function U(I){let C=J.createBuffer(),B=I.__size,A=I.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,B,A),J.bindBuffer(J.UNIFORM_BUFFER,null),C}function H(I){let C=Z[I.id],B=I.uniforms,A=I.__cache;J.bindBuffer(J.UNIFORM_BUFFER,C);for(let w=0,E=B.length;w<E;w++){let L=B[w];if(Array.isArray(L))for(let _=0,v=L.length;_<v;_++)q(L[_],w,_,A);else q(L,w,0,A)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(I,C,B,A){if(G(I,C,B,A)===!0){let{__offset:w,value:E}=I;if(Array.isArray(E)){let L=0;for(let _=0;_<E.length;_++){let v=E[_],j=M(v,!0);N(v,I.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else N(E,I.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,w,I.__data)}}function N(I,C,B){if(typeof I==="number"||typeof I==="boolean")C[B]=I;else if(I.isMatrix3)C[B]=I.elements[0],C[B+1]=I.elements[1],C[B+2]=I.elements[2],C[B+3]=0,C[B+4]=I.elements[3],C[B+5]=I.elements[4],C[B+6]=I.elements[5],C[B+7]=0,C[B+8]=I.elements[6],C[B+9]=I.elements[7],C[B+10]=I.elements[8],C[B+11]=0;else if(ArrayBuffer.isView(I))C.set(I.subarray(0,C.length-B),B);else I.toArray(C,B)}function G(I,C,B,A){let w=I.value,E=C+"_"+B;if(Array.isArray(w)){if(A[E]===void 0)A[E]=[];let L=A[E],_=!1;for(let v=0;v<w.length;v++)if(D(w[v],L,v)===!0)_=!0;return _}return D(w,A,E)}function D(I,C,B){if(C[B]===void 0){if(typeof I==="number"||typeof I==="boolean")C[B]=I;else if(ArrayBuffer.isView(I))C[B]=I.slice();else C[B]=I.clone();return!0}else{let A=C[B];if(typeof I==="number"||typeof I==="boolean"){if(A!==I)return C[B]=I,!0}else if(ArrayBuffer.isView(I))return!0;else if(A.equals(I)===!1)return A.copy(I),!0}return!1}function O(I){let C=I.uniforms,B=0,A=16;for(let E=0,L=C.length;E<L;E++){let _=Array.isArray(C[E])?C[E]:[C[E]];for(let v=0,j=_.length;v<j;v++){let d=_[v],b=Array.isArray(d.value)?d.value:[d.value],x=Array.isArray(C[E])||Array.isArray(d.value),o=B;for(let g=0,$0=b.length;g<$0;g++){let n=b[g],e=M(n,x),M0=B%A,c=M0%e.boundary,f=M0+c;if(B+=c,f!==0&&A-f<e.storage)B+=A-f;if(g===0)o=B;B+=e.storage}let Q0=d.type==="int"?Int32Array:d.type==="uint"?Uint32Array:Float32Array;d.__data=new Q0((B-o)/Float32Array.BYTES_PER_ELEMENT),d.__offset=o}}let w=B%A;if(w>0)B+=A-w;return I.__size=B,I.__cache={},this}function M(I,C){let B={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")B.boundary=4,B.storage=4;else if(I.isVector2)B.boundary=8,B.storage=8;else if(I.isVector3||I.isColor)B.boundary=16,B.storage=12;else if(I.isVector4)B.boundary=16,B.storage=16;else if(I.isMatrix3)B.boundary=16,B.storage=48;else if(I.isMatrix4)B.boundary=16,B.storage=64;else if(I.isTexture)b0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(I))B.boundary=16,B.storage=I.byteLength;else b0("WebGLRenderer: Unsupported uniform value type.",I);if(C===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function F(I){let C=I.target;C.removeEventListener("dispose",F),J.deleteBuffer(Z[C.id]),delete Z[C.id],delete W[C.id]}function R(){for(let I in Z)J.deleteBuffer(Z[I]);Z={},W={}}return{bind:X,update:Y,dispose:R}}var iG=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),O8=null;function oG(){if(O8===null)O8=new R$(iG,16,16,Q9,F8),O8.name="DFG_LUT",O8.minFilter=nJ,O8.magFilter=nJ,O8.wrapS=o7,O8.wrapT=o7,O8.generateMipmaps=!1,O8.needsUpdate=!0;return O8}class l${constructor(J={}){let{canvas:Q=KW(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:W=!1,antialias:X=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:U=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:q=!1,reversedDepthBuffer:N=!1,outputBufferType:G=$8}=J;this.isWebGLRenderer=!0;let D;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=$.getContextAttributes().alpha}else D=W;let O=G,M=new Set([PQ,CQ,wQ]),F=new Set([$8,p8,e9,e8,IQ,AQ]),R=new Uint32Array(4),I=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,A=null,w=[],E=[],L=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=q8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,v=!1,j=null,d=null,b=null,x=null;this._outputColorSpace=K6;let o=0,Q0=0,g=null,$0=-1,n=null,e=new YJ,M0=new YJ,c=null,f=new p0(0),y=0,J0=Q.width,W0=Q.height,Y0=1,X0=null,S0=null,_0=new YJ(0,0,J0,W0),C0=new YJ(0,0,J0,W0),j0=!1,h0=new S9,e0=new N6,KJ=!1,GJ=!1,xJ=new XJ,UJ=new m,qJ=new YJ,BJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},VJ=!1;function vJ(){return g===null?Y0:1}let S=$;function gJ(V,T){return Q.getContext(V,T)}let r0,DJ,a,I0,D0,z0,n0,z,k,h,Z0,t,U0,G0,s,r,q0,y0,P,i,K0,H0,O0;try{let V={alpha:!0,depth:K,stencil:Z,antialias:X,premultipliedAlpha:Y,preserveDrawingBuffer:U,powerPreference:H,failIfMajorPerformanceCaveat:q};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${UZ}`);if(Q.addEventListener("webglcontextlost",N0,!1),Q.addEventListener("webglcontextrestored",m0,!1),Q.addEventListener("webglcontextcreationerror",T0,!1),S===null){if(S=gJ("webgl2",V),S===null)if(gJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}V0()}catch(V){throw Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",m0,!1),Q.removeEventListener("webglcontextcreationerror",T0,!1),f0("WebGLRenderer: "+V.message),V}function V0(){if(r0=new X5(S),r0.init(),K0=new lG(S,r0),DJ=new oH(S,r0,J,K0),a=new pG(S,r0),DJ.reversedDepthBuffer&&N)a.buffers.depth.setReversed(!0);d=S.createFramebuffer(),b=S.createFramebuffer(),x=S.createFramebuffer(),I0=new H5(S),D0=new wG,z0=new mG(S,r0,a,D0,DJ,K0,I0),n0=new W5(_),z=new UY(S),H0=new sH(S,z),k=new Y5(S,z,I0,H0),h=new N5(S,k,z,H0,I0),y0=new G5(S,DJ,z0),s=new aH(D0),Z0=new AG(_,n0,r0,DJ,H0,s),t=new nG(_,D0),U0=new PG,G0=new vG(r0),q0=new nH(_,n0,a,h,D,Y),r=new gG(_,h,DJ),O0=new sG(S,I0,DJ,a),P=new iH(S,r0,I0),i=new U5(S,r0,I0),I0.programs=Z0.programs,_.capabilities=DJ,_.extensions=r0,_.properties=D0,_.renderLists=U0,_.shadowMap=r,_.state=a,_.info=I0}if(O!==$8)L=new E5(O,Q.width,Q.height,X,K,Z);let B0=new JX(_,S);this.xr=B0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let V=r0.get("WEBGL_lose_context");if(V)V.loseContext()},this.forceContextRestore=function(){let V=r0.get("WEBGL_lose_context");if(V)V.restoreContext()},this.getPixelRatio=function(){return Y0},this.setPixelRatio=function(V){if(V===void 0||V===Y0)return;Y0=V,this.setSize(J0,W0,!1)},this.getSize=function(V){return V.set(J0,W0)},this.setSize=function(V,T,u=!0){if(B0.isPresenting){b0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(J0=V,W0=T,Q.width=Math.floor(V*Y0),Q.height=Math.floor(T*Y0),u===!0)Q.style.width=V+"px",Q.style.height=T+"px";if(L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,V,T)},this.getDrawingBufferSize=function(V){return V.set(J0*Y0,W0*Y0).floor()},this.setDrawingBufferSize=function(V,T,u){if(J0=V,W0=T,Y0=u,Q.width=Math.floor(V*u),Q.height=Math.floor(T*u),L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,V,T)},this.setEffects=function(V){if(O===$8){f0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let T=0;T<V.length;T++)if(V[T].isOutputPass===!0){b0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(e)},this.getViewport=function(V){return V.copy(_0)},this.setViewport=function(V,T,u,p){if(V.isVector4)_0.set(V.x,V.y,V.z,V.w);else _0.set(V,T,u,p);a.viewport(e.copy(_0).multiplyScalar(vJ()).round())},this.getScissor=function(V){return V.copy(C0)},this.setScissor=function(V,T,u,p){if(V.isVector4)C0.set(V.x,V.y,V.z,V.w);else C0.set(V,T,u,p);a.scissor(M0.copy(C0).multiplyScalar(vJ()).round())},this.getScissorTest=function(){return j0},this.setScissorTest=function(V){a.setScissorTest(j0=V)},this.setOpaqueSort=function(V){X0=V},this.setTransparentSort=function(V){S0=V},this.getClearColor=function(V){return V.copy(q0.getClearColor())},this.setClearColor=function(){q0.setClearColor(...arguments)},this.getClearAlpha=function(){return q0.getClearAlpha()},this.setClearAlpha=function(){q0.setClearAlpha(...arguments)},this.clear=function(V=!0,T=!0,u=!0){let p=0;if(V){let l=!1;if(g!==null){let E0=g.texture.format;l=M.has(E0)}if(l){let E0=g.texture.type,A0=F.has(E0),F0=q0.getClearColor(),L0=q0.getClearAlpha(),v0=F0.r,x0=F0.g,s0=F0.b;if(A0)R[0]=v0,R[1]=x0,R[2]=s0,R[3]=L0,S.clearBufferuiv(S.COLOR,0,R);else I[0]=v0,I[1]=x0,I[2]=s0,I[3]=L0,S.clearBufferiv(S.COLOR,0,I)}else p|=S.COLOR_BUFFER_BIT}if(T)p|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(u)p|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(p!==0)S.clear(p)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),j=V},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",m0,!1),Q.removeEventListener("webglcontextcreationerror",T0,!1),L!==null)L.dispose();q0.dispose(),U0.dispose(),G0.dispose(),z0.dispose(),D0.dispose(),n0.dispose(),h.dispose(),k.dispose(),H0.dispose(),O0.dispose(),Z0.dispose(),B0.dispose(),B0.removeEventListener("sessionstart",OK),B0.removeEventListener("sessionend",RK),d8.stop()};function N0(V){V.preventDefault(),s9("WebGLRenderer: Context Lost."),v=!0}function m0(){s9("WebGLRenderer: Context Restored."),v=!1;let V=I0.autoReset,T=r.enabled,u=r.autoUpdate,p=r.needsUpdate,l=r.type;V0(),I0.autoReset=V,r.enabled=T,r.autoUpdate=u,r.needsUpdate=p,r.type=l}function T0(V){f0("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function R0(V){let T=V.target;T.removeEventListener("dispose",R0),u0(T)}function u0(V){EJ(V),D0.remove(V)}function EJ(V){let T=D0.get(V).programs;if(T!==void 0){if(T.forEach(function(u){Z0.releaseProgram(u)}),V.isShaderMaterial||V.isNodeMaterial)Z0.releaseShaderCache(V)}}this.renderBufferDirect=function(V,T,u,p,l,E0){if(T===null)T=BJ;let A0=l.isMesh&&l.matrixWorld.determinantAffine()<0,F0=zX(V,T,u,p,l);a.setMaterial(p,A0);let L0=u.index,v0=1;if(p.wireframe===!0){if(L0=k.getWireframeAttribute(u),L0===void 0)return;v0=2}let x0=u.drawRange,s0=u.attributes.position,P0=x0.start*v0,c0=(x0.start+x0.count)*v0;if(E0!==null)P0=Math.max(P0,E0.start*v0),c0=Math.min(c0,(E0.start+E0.count)*v0);if(L0!==null)P0=Math.max(P0,0),c0=Math.min(c0,L0.count);else if(s0!==void 0&&s0!==null)P0=Math.max(P0,0),c0=Math.min(c0,s0.count);let NJ=c0-P0;if(NJ<0||NJ===1/0)return;H0.setup(l,p,F0,u,L0);let ZJ,QJ=P;if(L0!==null)ZJ=z.get(L0),QJ=i,QJ.setIndex(ZJ);if(l.isMesh)if(p.wireframe===!0)a.setLineWidth(p.wireframeLinewidth*vJ()),QJ.setMode(S.LINES);else QJ.setMode(S.TRIANGLES);else if(l.isLine){let IJ=p.linewidth;if(IJ===void 0)IJ=1;if(a.setLineWidth(IJ*vJ()),l.isLineSegments)QJ.setMode(S.LINES);else if(l.isLineLoop)QJ.setMode(S.LINE_LOOP);else QJ.setMode(S.LINE_STRIP)}else if(l.isPoints)QJ.setMode(S.POINTS);else if(l.isSprite)QJ.setMode(S.TRIANGLES);if(l.isBatchedMesh)if(!r0.get("WEBGL_multi_draw")){let{_multiDrawStarts:IJ,_multiDrawCounts:w0,_multiDrawCount:TJ}=l,t0=L0?z.get(L0).bytesPerElement:1,u8=D0.get(p).currentProgram.getUniforms();for(let AJ=0;AJ<TJ;AJ++)u8.setValue(S,"_gl_DrawID",AJ),QJ.render(IJ[AJ]/t0,w0[AJ])}else QJ.renderMultiDraw(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount);else if(l.isInstancedMesh)QJ.renderInstances(P0,NJ,l.count);else if(u.isInstancedBufferGeometry){let IJ=u._maxInstanceCount!==void 0?u._maxInstanceCount:1/0,w0=Math.min(u.instanceCount,IJ);QJ.renderInstances(P0,NJ,w0)}else QJ.render(P0,NJ)};function uJ(V,T,u,p){if(j!==null&&V.isNodeMaterial)j.setObject(p,V);if(KJ===!0)s.setState(V,u,!1);if(V.transparent===!0&&V.side===N8&&V.forceSinglePass===!1)V.side=bJ,V.needsUpdate=!0,x9(V,T,p),V.side=y9,V.needsUpdate=!0,x9(V,T,p),V.side=N8;else x9(V,T,p)}this.compile=function(V,T,u=null){if(u===null)u=V;if(j!==null)j.renderStart(V,T,u);if(A=G0.get(u),A.init(T),E.push(A),u.traverseVisible(function(l){if(l.isLight&&l.layers.test(T.layers)){if(A.pushLight(l),l.castShadow)A.pushShadow(l)}}),V!==u)V.traverseVisible(function(l){if(l.isLight&&l.layers.test(T.layers)){if(A.pushLight(l),l.castShadow)A.pushShadow(l)}});if(A.setupLights(),j!==null)j.updateLights(A.state.lightsArray);if(GJ=this.localClippingEnabled,KJ=s.init(this.clippingPlanes,GJ),KJ===!0)s.setGlobalState(this.clippingPlanes,T);if(j!==null)r.render(A.state.shadowsArray,u,T);let p=new Set;if(V.traverse(function(l){if(!(l.isMesh||l.isPoints||l.isLine||l.isSprite))return;let E0=l.material;if(E0)if(Array.isArray(E0))for(let A0=0;A0<E0.length;A0++){let F0=E0[A0];uJ(F0,u,T,l),p.add(F0)}else uJ(E0,u,T,l),p.add(E0)}),A=E.pop(),j!==null)j.renderEnd();return p},this.compileAsync=function(V,T,u=null){let p=this.compile(V,T,u);return new Promise((l)=>{function E0(){if(p.forEach(function(A0){let L0=D0.get(A0).currentProgram;if(L0===void 0||L0.isReady())p.delete(A0)}),p.size===0){l(V);return}setTimeout(E0,10)}if(r0.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let j6=null;function VX(V){if(j6)j6(V)}function OK(){d8.stop()}function RK(){d8.start()}let d8=new hW;if(d8.setAnimationLoop(VX),typeof self<"u")d8.setContext(self);this.setAnimationLoop=function(V){j6=V,B0.setAnimationLoop(V),V===null?d8.stop():d8.start()},B0.addEventListener("sessionstart",OK),B0.addEventListener("sessionend",RK),this.render=function(V,T){if(T!==void 0&&T.isCamera!==!0){f0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(j!==null)j.renderStart(V,T);let u=B0.enabled===!0&&B0.isPresenting===!0,p=L!==null&&(g===null||u)&&L.begin(_,g);if(V.matrixWorldAutoUpdate===!0)V.updateMatrixWorld();if(T.parent===null&&T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(B0.enabled===!0&&B0.isPresenting===!0&&(L===null||L.isCompositing()===!1)){if(B0.cameraAutoUpdate===!0)B0.updateCamera(T);T=B0.getCamera()}if(V.isScene===!0)V.onBeforeRender(_,V,T,g);if(A=G0.get(V,E.length),A.init(T),A.state.textureUnits=z0.getTextureUnits(),E.push(A),xJ.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera)e0.setFromArrayCamera(T);else h0.setFromProjectionMatrix(xJ,q$,T.reversedDepth);if(GJ=this.localClippingEnabled,KJ=s.init(this.clippingPlanes,GJ),B=U0.get(V,w.length),B.init(),w.push(B),this.info.render.frame++,B0.enabled===!0&&B0.isPresenting===!0){let A0=_.xr.getDepthSensingMesh();if(A0!==null)y6(A0,T,-1/0,_.sortObjects)}if(y6(V,T,0,_.sortObjects),B.finish(),j!==null)j.updateLights(A.state.lightsArray);if(_.sortObjects===!0)B.sort(X0,S0);if(VJ=B0.enabled===!1||B0.isPresenting===!1||B0.hasDepthSensing()===!1,VJ)q0.addToRenderList(B,V);if(this.info.autoReset===!0)this.info.reset();if(KJ===!0)s.beginShadows();let l=A.state.shadowsArray;if(r.render(l,V,T),KJ===!0)s.endShadows();if((p&&L.hasRenderPass())===!1){let{opaque:A0,transmissive:F0}=B;if(A.setupLights(),T.isArrayCamera){let L0=T.cameras;if(F0.length>0)for(let v0=0,x0=L0.length;v0<x0;v0++){let s0=L0[v0];VK(A0,F0,V,s0)}if(VJ)q0.render(V);for(let v0=0,x0=L0.length;v0<x0;v0++){let s0=L0[v0];kK(B,V,s0,s0.viewport)}}else{if(F0.length>0)VK(A0,F0,V,T);if(VJ)q0.render(V);kK(B,V,T)}}if(g!==null&&Q0===0)z0.updateMultisampleRenderTarget(g),z0.updateRenderTargetMipmap(g);if(p)L.end(_);if(V.isScene===!0)V.onAfterRender(_,V,T);if(H0.resetDefaultState(),$0=-1,n=null,E.pop(),E.length>0){if(A=E[E.length-1],z0.setTextureUnits(A.state.textureUnits),KJ===!0)s.setGlobalState(_.clippingPlanes,A.state.camera)}else A=null;if(w.pop(),w.length>0)B=w[w.length-1];else B=null;if(j!==null)j.renderEnd()};function y6(V,T,u,p){if(V.visible===!1)return;if(V.layers.test(T.layers)){if(V.isGroup)u=V.renderOrder;else if(V.isLOD){if(V.autoUpdate===!0)V.update(T)}else if(V.isLight){if(A.pushLight(V),V.castShadow)A.pushShadow(V)}else if(V.isSprite){let A0=T.isArrayCamera?e0:h0;if(!V.frustumCulled||V.intersectsFrustum(A0)){if(p)qJ.setFromMatrixPosition(V.matrixWorld).applyMatrix4(xJ);let F0=h.update(V),L0=V.material;if(L0.visible)B.push(V,F0,L0,u,qJ.z,null,T)}}else if(V.isMesh||V.isLine||V.isPoints){let A0=T.isArrayCamera?e0:h0;if(!V.frustumCulled||V.intersectsFrustum(A0)){let F0=h.update(V),L0=V.material;if(p){if(V.boundingSphere!==void 0){if(V.boundingSphere===null)V.computeBoundingSphere();qJ.copy(V.boundingSphere.center)}else{if(F0.boundingSphere===null)F0.computeBoundingSphere();qJ.copy(F0.boundingSphere.center)}qJ.applyMatrix4(V.matrixWorld).applyMatrix4(xJ)}if(Array.isArray(L0)){let v0=F0.groups;for(let x0=0,s0=v0.length;x0<s0;x0++){let P0=v0[x0],c0=L0[P0.materialIndex];if(c0&&c0.visible)B.push(V,F0,c0,u,qJ.z,P0,T)}}else if(L0.visible)B.push(V,F0,L0,u,qJ.z,null,T)}}}let E0=V.children;for(let A0=0,F0=E0.length;A0<F0;A0++)y6(E0[A0],T,u,p)}function kK(V,T,u,p){let{opaque:l,transmissive:E0,transparent:A0}=V;if(A.setupLightsView(u),KJ===!0)s.setGlobalState(_.clippingPlanes,u);if(p)a.viewport(e.copy(p));if(l.length>0)N7(l,T,u);if(E0.length>0)N7(E0,T,u);if(A0.length>0)N7(A0,T,u);a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),a.setPolygonOffset(!1)}function VK(V,T,u,p){if((u.isScene===!0?u.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[p.id]===void 0){let P0=r0.has("EXT_color_buffer_half_float")||r0.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[p.id]=new sJ(1,1,{generateMipmaps:!0,type:P0?F8:$8,minFilter:f9,samples:Math.max(4,DJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i0.workingColorSpace})}let E0=A.state.transmissionRenderTarget[p.id],A0=p.viewport||e;E0.setSize(A0.z*_.transmissionResolutionScale,A0.w*_.transmissionResolutionScale);let F0=_.getRenderTarget(),L0=_.getActiveCubeFace(),v0=_.getActiveMipmapLevel();if(_.setRenderTarget(E0),_.getClearColor(f),y=_.getClearAlpha(),y<1)_.setClearColor(16777215,0.5);if(_.clear(),VJ)q0.render(u);let x0=_.toneMapping;_.toneMapping=q8;let s0=p.viewport;if(p.viewport!==void 0)p.viewport=void 0;if(A.setupLightsView(p),KJ===!0)s.setGlobalState(_.clippingPlanes,p);if(N7(V,u,p),z0.updateMultisampleRenderTarget(E0),z0.updateRenderTargetMipmap(E0),r0.has("WEBGL_multisampled_render_to_texture")===!1){let P0=!1;for(let c0=0,NJ=T.length;c0<NJ;c0++){let ZJ=T[c0],{object:QJ,geometry:IJ,material:w0,group:TJ}=ZJ;if(w0.side===N8&&QJ.layers.test(p.layers)){let t0=w0.side;w0.side=bJ,w0.needsUpdate=!0,LK(QJ,u,p,IJ,w0,TJ),w0.side=t0,w0.needsUpdate=!0,P0=!0}}if(P0===!0)z0.updateMultisampleRenderTarget(E0),z0.updateRenderTargetMipmap(E0)}if(_.setRenderTarget(F0,L0,v0),_.setClearColor(f,y),s0!==void 0)p.viewport=s0;_.toneMapping=x0}function N7(V,T,u){let p=T.isScene===!0?T.overrideMaterial:null;for(let l=0,E0=V.length;l<E0;l++){let A0=V[l],{object:F0,geometry:L0,group:v0}=A0,x0=A0.material;if(x0.allowOverride===!0&&p!==null)x0=p;if(F0.layers.test(u.layers))LK(F0,T,u,L0,x0,v0)}}function LK(V,T,u,p,l,E0){if(j!==null&&l.isNodeMaterial)j.setObject(V,l);if(V.onBeforeRender(_,T,u,p,l,E0),V.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),l.onBeforeRender(_,T,u,p,V,E0),l.transparent===!0&&l.side===N8&&l.forceSinglePass===!1)l.side=bJ,l.needsUpdate=!0,_.renderBufferDirect(u,T,p,l,V,E0),l.side=y9,l.needsUpdate=!0,_.renderBufferDirect(u,T,p,l,V,E0),l.side=N8;else _.renderBufferDirect(u,T,p,l,V,E0);V.onAfterRender(_,T,u,p,l,E0)}function zK(V){let T=0;for(let u of V)if(u.texture!==null)T++;return T}function x9(V,T,u){if(T.isScene!==!0)T=BJ;let p=D0.get(V),l=A.state.lights,E0=A.state.shadowsArray,A0=l.state.version,F0=Z0.getParameters(V,l.state,E0,T,u,A.state.lightProbeGridArray),L0=Z0.getProgramCacheKey(F0),v0=p.programs;p.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?T.environment:null,p.fog=T.fog;let x0=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;if(p.envMap=n0.get(V.envMap||p.environment,x0),p.envMapRotation=p.environment!==null&&V.envMap===null?T.environmentRotation:V.envMapRotation,v0===void 0)V.addEventListener("dispose",R0),v0=new Map,p.programs=v0,p.programVariants=new Map;let s0=v0.get(L0);if(s0!==void 0){if(p.currentProgram===s0&&p.lightsStateVersion===A0)return BK(V,F0),s0}else{if(F0.uniforms=Z0.getUniforms(V),j!==null&&V.isNodeMaterial)j.build(V,u,F0);V.onBeforeCompile(F0,_),s0=Z0.acquireProgram(F0,L0),v0.set(L0,s0),p.uniforms=F0.uniforms}let P0=p.uniforms;if(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)P0.clippingPlanes=s.uniform;if(BK(V,F0),p.needsLights=BX(V),p.lightsStateVersion=A0,p.needsLights)P0.ambientLightColor.value=l.state.ambient,P0.sunLights.value=l.state.sun,P0.sunLightShadows.value=l.state.sunShadow,P0.directionalLights.value=l.state.directional,P0.directionalLightShadows.value=l.state.directionalShadow,P0.spotLights.value=l.state.spot,P0.spotLightShadows.value=l.state.spotShadow,P0.rectAreaLights.value=l.state.rectArea,P0.ltc_1.value=l.state.rectAreaLTC1,P0.ltc_2.value=l.state.rectAreaLTC2,P0.pointLights.value=l.state.point,P0.pointLightShadows.value=l.state.pointShadow,P0.hemisphereLights.value=l.state.hemi,P0.sunShadowMatrix.value=l.state.sunShadowMatrix,P0.sunShadowCascade.value=l.state.sunShadowCascade,P0.directionalShadowMatrix.value=l.state.directionalShadowMatrix,P0.spotLightMatrix.value=l.state.spotLightMatrix,P0.spotLightMap.value=l.state.spotLightMap,P0.pointShadowMatrix.value=l.state.pointShadowMatrix;return p.numLightProbeGrids=zK(A.state.lightProbeGridArray),p.currentProgram=s0,p.uniformsList=null,s0}function LX(V,T,u,p,l){let E0=D0.get(V),A0=E0.currentProgram.id+","+p+","+l,F0=E0.programVariants.get(A0);if(F0===void 0)F0=x9(V,T,u),E0.programVariants.set(A0,F0);else E0.currentProgram=F0,E0.uniformsList=null,E0.outputColorSpace=p,E0.toneMapping=l;return F0}function MK(V){if(V.uniformsList===null){let T=V.currentProgram.getUniforms();V.uniformsList=H7.seqWithValue(T.seq,V.uniforms)}return V.uniformsList}function BK(V,T){let u=D0.get(V);u.outputColorSpace=T.outputColorSpace,u.batching=T.batching,u.batchingColor=T.batchingColor,u.instancing=T.instancing,u.instancingColor=T.instancingColor,u.instancingMorph=T.instancingMorph,u.skinning=T.skinning,u.morphTargets=T.morphTargets,u.morphNormals=T.morphNormals,u.morphColors=T.morphColors,u.morphTargetsCount=T.morphTargetsCount,u.numClippingPlanes=T.numClippingPlanes,u.numIntersection=T.numClipIntersection,u.vertexAlphas=T.vertexAlphas,u.vertexTangents=T.vertexTangents,u.toneMapping=T.toneMapping}function zX(V,T,u,p,l){if(T.isScene!==!0)T=BJ;z0.resetTextureUnits();let E0=T.fog,A0=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,F0=g===null?_.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:i0.workingColorSpace,L0=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,v0=n0.get(p.envMap||A0,L0),x0=p.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,s0=!!u.attributes.tangent&&(!!p.normalMap||p.anisotropy>0),P0=!!u.morphAttributes.position,c0=!!u.morphAttributes.normal,NJ=!!u.morphAttributes.color,ZJ=q8;if(p.toneMapped){if(g===null||g.isXRRenderTarget===!0)ZJ=_.toneMapping}let QJ=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,IJ=QJ!==void 0?QJ.length:0,w0=D0.get(p),TJ=A.state.lights;if(KJ===!0){if(GJ===!0||V!==n){let WJ=V===n&&p.id===$0;s.setState(p,V,WJ)}}let t0=!1,u8=!1;if(p.version===w0.__version){if(w0.needsLights&&w0.lightsStateVersion!==TJ.state.version)t0=!0;else if(l.isBatchedMesh&&w0.batching===!1)t0=!0;else if(!l.isBatchedMesh&&w0.batching===!0)t0=!0;else if(l.isBatchedMesh&&w0.batchingColor===!0&&l._colorsTexture===null)t0=!0;else if(l.isBatchedMesh&&w0.batchingColor===!1&&l._colorsTexture!==null)t0=!0;else if(l.isInstancedMesh&&w0.instancing===!1)t0=!0;else if(!l.isInstancedMesh&&w0.instancing===!0)t0=!0;else if(l.isSkinnedMesh&&w0.skinning===!1)t0=!0;else if(!l.isSkinnedMesh&&w0.skinning===!0)t0=!0;else if(l.isInstancedMesh&&w0.instancingColor===!0&&l.instanceColor===null)t0=!0;else if(l.isInstancedMesh&&w0.instancingColor===!1&&l.instanceColor!==null)t0=!0;else if(l.isInstancedMesh&&w0.instancingMorph===!0&&l.morphTexture===null)t0=!0;else if(l.isInstancedMesh&&w0.instancingMorph===!1&&l.morphTexture!==null)t0=!0;else if(w0.envMap!==v0)t0=!0;else if(p.fog===!0&&w0.fog!==E0)t0=!0;else if(w0.numClippingPlanes!==void 0&&(w0.numClippingPlanes!==s.numPlanes||w0.numIntersection!==s.numIntersection))t0=!0;else if(w0.vertexAlphas!==x0)t0=!0;else if(w0.vertexTangents!==s0)t0=!0;else if(w0.morphTargets!==P0)t0=!0;else if(w0.morphNormals!==c0)t0=!0;else if(w0.morphColors!==NJ)t0=!0;else if(w0.morphTargetsCount!==IJ)t0=!0;else if(w0.numLightProbeGrids!==zK(A.state.lightProbeGridArray))t0=!0;else if(w0.outputColorSpace!==F0||w0.toneMapping!==ZJ)u8=!0}else t0=!0,w0.__version=p.version;let AJ=w0.currentProgram;if(t0===!0||u8===!0){if(AJ=u8===!0?LX(p,T,l,F0,ZJ):x9(p,T,l),j&&p.isNodeMaterial)j.onUpdateProgram(p,AJ,w0)}let q7=!1,y8=!1,c8=!1,a0=AJ.getUniforms(),LJ=w0.uniforms;if(a.useProgram(AJ.program))q7=!0,y8=!0,c8=!0;if(p.id!==$0)$0=p.id,y8=!0;if(q7||n!==V){if(a.buffers.depth.getReversed()&&V.reversedDepth!==!0)V._reversedDepth=!0,V.updateProjectionMatrix();a0.setValue(S,"projectionMatrix",V.projectionMatrix),a0.setValue(S,"viewMatrix",V.matrixWorldInverse);let OJ=a0.map.cameraPosition;if(OJ!==void 0)OJ.setValue(S,UJ.setFromMatrixPosition(V.matrixWorld));if(DJ.logarithmicDepthBuffer)a0.setValue(S,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2));if(p.isMeshPhongMaterial||p.isMeshToonMaterial||p.isMeshLambertMaterial||p.isMeshBasicMaterial||p.isMeshStandardMaterial||p.isShaderMaterial)a0.setValue(S,"isOrthographic",V.isOrthographicCamera===!0);if(n!==V)n=V,y8=!0,c8=!0}if(w0.needsLights){if(TJ.state.sunShadowMap.length>0)a0.setValue(S,"sunShadowMap",TJ.state.sunShadowMap,z0);if(TJ.state.directionalShadowMap.length>0)a0.setValue(S,"directionalShadowMap",TJ.state.directionalShadowMap,z0);if(TJ.state.spotShadowMap.length>0)a0.setValue(S,"spotShadowMap",TJ.state.spotShadowMap,z0);if(TJ.state.pointShadowMap.length>0)a0.setValue(S,"pointShadowMap",TJ.state.pointShadowMap,z0)}if(l.isSkinnedMesh){a0.setOptional(S,l,"bindMatrix"),a0.setOptional(S,l,"bindMatrixInverse");let WJ=l.skeleton;if(WJ){if(WJ.boneTexture===null)WJ.computeBoneTexture();a0.setValue(S,"boneTexture",WJ.boneTexture,z0)}}if(l.isBatchedMesh){if(a0.setOptional(S,l,"batchingTexture"),a0.setValue(S,"batchingTexture",l._matricesTexture,z0),a0.setOptional(S,l,"batchingIdTexture"),a0.setValue(S,"batchingIdTexture",l._indirectTexture,z0),a0.setOptional(S,l,"batchingColorTexture"),l._colorsTexture!==null)a0.setValue(S,"batchingColorTexture",l._colorsTexture,z0)}let rJ=u.morphAttributes;if(rJ.position!==void 0||rJ.normal!==void 0||rJ.color!==void 0)y0.update(l,u,AJ);if(y8||w0.receiveShadow!==l.receiveShadow)w0.receiveShadow=l.receiveShadow,a0.setValue(S,"receiveShadow",l.receiveShadow);if((p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial)&&p.envMap===null&&T.environment!==null)LJ.envMapIntensity.value=T.environmentIntensity;if(LJ.dfgLUT!==void 0)LJ.dfgLUT.value=oG();if(y8){if(a0.setValue(S,"toneMappingExposure",_.toneMappingExposure),w0.needsLights)MX(LJ,c8);if(E0&&p.fog===!0)t.refreshFogUniforms(LJ,E0);if(t.refreshMaterialUniforms(LJ,p,Y0,W0,A.state.transmissionRenderTarget[V.id]),w0.needsLights&&w0.numLightProbeGrids>0){let WJ=C,OJ=0;for(let Z8 of A.state.lightProbeGridArray){if(Z8.texture===null)continue;WJ.textures[OJ]=Z8.texture,WJ.min[OJ]=Z8.boundingBox.min,WJ.max[OJ]=Z8.boundingBox.max,WJ.resolution[OJ]=Z8.resolution,WJ.intensity[OJ]=Z8.intensity,OJ++}for(let Z8 in WJ)WJ[Z8].length=OJ;LJ.probesSH.value=WJ.textures,LJ.probesMin.value=WJ.min,LJ.probesMax.value=WJ.max,LJ.probesResolution.value=WJ.resolution,LJ.probesIntensity.value=WJ.intensity}H7.upload(S,MK(w0),LJ,z0)}if(p.isShaderMaterial&&p.uniformsNeedUpdate===!0)H7.upload(S,MK(w0),LJ,z0),p.uniformsNeedUpdate=!1;if(p.isSpriteMaterial)a0.setValue(S,"center",l.center);if(a0.setValue(S,"modelViewMatrix",l.modelViewMatrix),a0.setValue(S,"normalMatrix",l.normalMatrix),a0.setValue(S,"modelMatrix",l.matrixWorld),p.uniformsGroups!==void 0){let WJ=p.uniformsGroups;for(let OJ=0,Z8=WJ.length;OJ<Z8;OJ++){let AK=WJ[OJ];O0.update(AK,AJ),O0.bind(AK,AJ)}}return AJ}function MX(V,T){V.ambientLightColor.needsUpdate=T,V.sunLights.needsUpdate=T,V.sunLightShadows.needsUpdate=T,V.directionalLights.needsUpdate=T,V.directionalLightShadows.needsUpdate=T,V.pointLights.needsUpdate=T,V.pointLightShadows.needsUpdate=T,V.spotLights.needsUpdate=T,V.spotLightShadows.needsUpdate=T,V.rectAreaLights.needsUpdate=T,V.hemisphereLights.needsUpdate=T}function BX(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return o},this.getActiveMipmapLevel=function(){return Q0},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(V,T,u){let p=D0.get(V);if(p.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,p.__autoAllocateDepthBuffer===!1)p.__useRenderToTexture=!1;D0.get(V.texture).__webglTexture=T,D0.get(V.depthTexture).__webglTexture=p.__autoAllocateDepthBuffer?void 0:u,p.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,T){let u=D0.get(V);u.__webglFramebuffer=T,u.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(V,T=0,u=0){g=V,o=T,Q0=u;let p=null,l=!1,E0=!1;if(V){let F0=D0.get(V);if(F0.__useDefaultFramebuffer!==void 0){a.bindFramebuffer(S.FRAMEBUFFER,F0.__webglFramebuffer),e.copy(V.viewport),M0.copy(V.scissor),c=V.scissorTest,a.viewport(e),a.scissor(M0),a.setScissorTest(c),$0=-1;return}else if(F0.__webglFramebuffer===void 0)z0.setupRenderTarget(V);else if(F0.__hasExternalTextures)z0.rebindTextures(V,D0.get(V.texture).__webglTexture,D0.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let x0=V.depthTexture;if(F0.__boundDepthTexture!==x0){if(x0!==null&&D0.has(x0)&&(V.width!==x0.image.width||V.height!==x0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z0.setupDepthRenderbuffer(V)}}let L0=V.texture;if(L0.isData3DTexture||L0.isDataArrayTexture||L0.isCompressedArrayTexture)E0=!0;let v0=D0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget){if(Array.isArray(v0[T]))p=v0[T][u];else p=v0[T];l=!0}else if(V.samples>0&&z0.useMultisampledRTT(V)===!1)p=D0.get(V).__webglMultisampledFramebuffer;else if(Array.isArray(v0))p=v0[u];else p=v0;e.copy(V.viewport),M0.copy(V.scissor),c=V.scissorTest}else e.copy(_0).multiplyScalar(Y0).round(),M0.copy(C0).multiplyScalar(Y0).round(),c=j0;if(u!==0)p=d;if(a.bindFramebuffer(S.FRAMEBUFFER,p))a.drawBuffers(V,p);if(a.viewport(e),a.scissor(M0),a.setScissorTest(c),l){let F0=D0.get(V.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+T,F0.__webglTexture,u)}else if(E0){let F0=T;for(let L0=0;L0<V.textures.length;L0++){let v0=D0.get(V.textures[L0]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+L0,v0.__webglTexture,u,F0)}}else if(V!==null&&u!==0){let F0=D0.get(V.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,F0.__webglTexture,u)}$0=-1};function IK(V){let T=D0.get(V);if(T.__readFormat!==V.format||T.__readType!==V.type)T.__readFormat=V.format,T.__readType=V.type,T.__formatReadable=DJ.textureFormatReadable(V.format),T.__typeReadable=DJ.textureTypeReadable(V.type);return T}if(this.readRenderTargetPixels=function(V,T,u,p,l,E0,A0,F0=0){if(!(V&&V.isWebGLRenderTarget)){f0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L0=D0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&A0!==void 0)L0=L0[A0];if(Array.isArray(L0))L0=L0[0];if(L0){let v0=a.getBoundFramebuffer(S.READ_FRAMEBUFFER);a.bindFramebuffer(S.READ_FRAMEBUFFER,L0);try{let x0=V.textures[F0],s0=x0.format,P0=x0.type;if(V.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+F0);let c0=IK(x0);if(c0.__formatReadable===!1){f0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(c0.__typeReadable===!1){f0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(T>=0&&T<=V.width-p&&(u>=0&&u<=V.height-l))S.readPixels(T,u,p,l,K0.convert(s0),K0.convert(P0),E0)}finally{a.bindFramebuffer(S.READ_FRAMEBUFFER,v0)}}},this.readRenderTargetPixelsAsync=async function(V,T,u,p,l,E0,A0,F0=0){if(!(V&&V.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L0=D0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&A0!==void 0)L0=L0[A0];if(Array.isArray(L0))L0=L0[0];if(L0)if(T>=0&&T<=V.width-p&&(u>=0&&u<=V.height-l)){let v0=a.getBoundFramebuffer(S.READ_FRAMEBUFFER);a.bindFramebuffer(S.READ_FRAMEBUFFER,L0);let x0=V.textures[F0],s0=x0.format,P0=x0.type;if(V.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+F0);let c0=IK(x0);if(c0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(c0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let NJ=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,NJ),S.bufferData(S.PIXEL_PACK_BUFFER,E0.byteLength,S.STREAM_READ),S.readPixels(T,u,p,l,K0.convert(s0),K0.convert(P0),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(S.READ_FRAMEBUFFER,v0);let ZJ=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await WW(S,ZJ,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,NJ),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,E0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(NJ),S.deleteSync(ZJ),E0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,T=null,u=0){let p=Math.pow(2,-u),l=Math.floor(V.image.width*p),E0=Math.floor(V.image.height*p),A0=T!==null?T.x:0,F0=T!==null?T.y:0;z0.setTexture2D(V,0),a.activeTexture(S.TEXTURE0),S.copyTexSubImage2D(S.TEXTURE_2D,u,0,0,A0,F0,l,E0),a.unbindTexture()},this.copyTextureToTexture=function(V,T,u=null,p=null,l=0,E0=0){let A0,F0,L0,v0,x0,s0,P0,c0,NJ,ZJ=V.isCompressedTexture?V.mipmaps[E0]:V.image;if(u!==null)A0=u.max.x-u.min.x,F0=u.max.y-u.min.y,L0=u.isBox3?u.max.z-u.min.z:1,v0=u.min.x,x0=u.min.y,s0=u.isBox3?u.min.z:0;else{let a0=Math.pow(2,-l);if(A0=Math.floor(V.width*a0),F0=Math.floor(V.height*a0),V.isDataArrayTexture)L0=ZJ.depth;else if(V.isData3DTexture)L0=Math.floor(ZJ.depth*a0);else L0=1;v0=0,x0=0,s0=0}if(p!==null)P0=p.x,c0=p.y,NJ=p.z;else P0=0,c0=0,NJ=0;let QJ=K0.convert(T.format),IJ=K0.convert(T.type),w0;if(T.isData3DTexture)z0.setTexture3D(T,0),w0=S.TEXTURE_3D;else if(T.isDataArrayTexture||T.isCompressedArrayTexture)z0.setTexture2DArray(T,0),w0=S.TEXTURE_2D_ARRAY;else z0.setTexture2D(T,0),w0=S.TEXTURE_2D;a.activeTexture(S.TEXTURE0),a.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(S.UNPACK_ALIGNMENT,T.unpackAlignment);let TJ=a.getParameter(S.UNPACK_ROW_LENGTH),t0=a.getParameter(S.UNPACK_IMAGE_HEIGHT),u8=a.getParameter(S.UNPACK_SKIP_PIXELS),AJ=a.getParameter(S.UNPACK_SKIP_ROWS),q7=a.getParameter(S.UNPACK_SKIP_IMAGES);a.pixelStorei(S.UNPACK_ROW_LENGTH,ZJ.width),a.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ZJ.height),a.pixelStorei(S.UNPACK_SKIP_PIXELS,v0),a.pixelStorei(S.UNPACK_SKIP_ROWS,x0),a.pixelStorei(S.UNPACK_SKIP_IMAGES,s0);let y8=V.isDataArrayTexture||V.isData3DTexture,c8=T.isDataArrayTexture||T.isData3DTexture;if(V.isDepthTexture){let a0=D0.get(V),LJ=D0.get(T),rJ=D0.get(a0.__renderTarget),WJ=D0.get(LJ.__renderTarget);a.bindFramebuffer(S.READ_FRAMEBUFFER,rJ.__webglFramebuffer),a.bindFramebuffer(S.DRAW_FRAMEBUFFER,WJ.__webglFramebuffer);for(let OJ=0;OJ<L0;OJ++){if(y8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,D0.get(V).__webglTexture,l,s0+OJ),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,D0.get(T).__webglTexture,E0,NJ+OJ);S.blitFramebuffer(v0,x0,v0+A0,x0+F0,P0,c0,P0+A0,c0+F0,S.DEPTH_BUFFER_BIT,S.NEAREST)}a.bindFramebuffer(S.READ_FRAMEBUFFER,null),a.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(l!==0||V.isRenderTargetTexture||D0.has(V)){let a0=D0.get(V),LJ=D0.get(T);a.bindFramebuffer(S.READ_FRAMEBUFFER,b),a.bindFramebuffer(S.DRAW_FRAMEBUFFER,x);for(let rJ=0;rJ<L0;rJ++){if(y8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,a0.__webglTexture,l,s0+rJ);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,a0.__webglTexture,l);if(c8)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,LJ.__webglTexture,E0,NJ+rJ);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,LJ.__webglTexture,E0);if(l!==0)S.blitFramebuffer(v0,x0,v0+A0,x0+F0,P0,c0,P0+A0,c0+F0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(c8)S.copyTexSubImage3D(w0,E0,P0,c0,NJ+rJ,v0,x0,A0,F0);else S.copyTexSubImage2D(w0,E0,P0,c0,v0,x0,A0,F0)}a.bindFramebuffer(S.READ_FRAMEBUFFER,null),a.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(c8)if(V.isDataTexture||V.isData3DTexture)S.texSubImage3D(w0,E0,P0,c0,NJ,A0,F0,L0,QJ,IJ,ZJ.data);else if(T.isCompressedArrayTexture)S.compressedTexSubImage3D(w0,E0,P0,c0,NJ,ZJ.width,ZJ.height,L0,QJ,ZJ.data);else S.texSubImage3D(w0,E0,P0,c0,NJ,A0,F0,L0,QJ,IJ,ZJ);else if(V.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,E0,P0,c0,A0,F0,QJ,IJ,ZJ.data);else if(V.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,E0,P0,c0,ZJ.width,ZJ.height,QJ,ZJ.data);else S.texSubImage2D(S.TEXTURE_2D,E0,P0,c0,A0,F0,QJ,IJ,ZJ);if(a.pixelStorei(S.UNPACK_ROW_LENGTH,TJ),a.pixelStorei(S.UNPACK_IMAGE_HEIGHT,t0),a.pixelStorei(S.UNPACK_SKIP_PIXELS,u8),a.pixelStorei(S.UNPACK_SKIP_ROWS,AJ),a.pixelStorei(S.UNPACK_SKIP_IMAGES,q7),E0===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0)S.generateMipmap(w0);a.unbindTexture()},this.initRenderTarget=function(V){if(D0.get(V).__webglFramebuffer===void 0)z0.setupRenderTarget(V)},this.initTexture=function(V){if(V.isCubeTexture)z0.setTextureCube(V,0);else if(V.isData3DTexture)z0.setTexture3D(V,0);else if(V.isDataArrayTexture||V.isCompressedArrayTexture)z0.setTexture2DArray(V,0);else z0.setTexture2D(V,0);a.unbindTexture()},this.resetState=function(){o=0,Q0=0,g=null,a.reset(),H0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return q$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=i0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=i0._getUnpackColorSpace()}}function C6(J,Q,$,K){if(K||Q<=0||$===0)return 0;if(J<0||J>=Q)return 0;return Math.floor(J/30)%2===0?-$:$}function dJ(J,Q=1){if(J.magFilter=PJ,J.minFilter=PJ,J.generateMipmaps=!1,J.colorSpace=K6,Q>1)J.repeat.set(1/Q,1),J.offset.set(0,0);return J.needsUpdate=!0,J}var aG=3114697,rG=16775400,u$=0.15,d$=8*u$,tG=4*u$,P6=u$,eG=(J,Q,$)=>{let K=Q/d$,Z=$/d$;J.repeat.set(K,Z),J.offset.set(0.5-K%1/2,0)},JN=(J,Q,$)=>{let K=Q/d$;J.repeat.set(K,$?-1:1),J.offset.set(0.5-K%1/2,$?1:0)};function c$(J,Q,$){let K=dJ(Q.load("./dist/assets/images/beam-tile.png"));K.wrapS=w8,K.wrapT=w8;let Z=dJ(Q.load("./dist/assets/images/gap-cap.png"));Z.wrapS=w8,Z.wrapT=w8;let W=new iJ(1,1,1),X=new iJ(1,1,1),Y=new oJ(1,1),U=new hJ({color:aG}),H=new hJ({color:rG}),q=[U,H],N=(F)=>{let R=new I8,I=K.clone();I.needsUpdate=!0;let C=new hJ({map:I}),B=new HJ(W,C);R.add(B);let A=new HJ(X,U),w=new HJ(X,U);R.add(A,w);let E=Z.clone();E.needsUpdate=!0;let L=new hJ({map:E}),_=new HJ(Y,L);_.rotation.y=Math.PI,R.add(_);let v=new HJ(Y,H);return v.rotation.x=F?Math.PI/2:-Math.PI/2,R.add(v),q.push(I,C,E,L),{group:R,body:B,bodyTex:I,leftRail:A,rightRail:w,cap:_,capTex:E,innerLip:v}},G=Array.from({length:$},()=>{let F=new I8;F.visible=!1;let R=N(!0),I=N(!1);return F.add(R.group,I.group),J.add(F),{root:F,upper:R,lower:I,lastWidth:-1,lastDepth:-1,lastGapBottom:-1,lastGapTop:-1}}),D=(F,R,I,C,B,A)=>{if(F.group.visible=B>0.01,!F.group.visible)return;F.group.position.set(0,A,0),F.body.scale.set(I,B,C),eG(F.bodyTex,I,B);let w=I/2-P6/2;F.leftRail.position.set(-w,0,0),F.leftRail.scale.set(P6,B,C+0.02),F.rightRail.position.set(w,0,0),F.rightRail.scale.set(P6,B,C+0.02);let E=Math.max(0.01,I-P6*2),L=Math.min(tG,B),_=R?-B/2+L/2:B/2-L/2;F.cap.position.set(0,_,-(C/2+0.015)),F.cap.scale.set(E,L,1),JN(F.capTex,E,R);let v=R?-B/2-0.01:B/2+0.01;F.innerLip.position.set(0,v,0),F.innerLip.scale.set(E,C,1)};return{sync:(F,R,I)=>{for(let C=0;C<G.length;C++){let B=G[C],A=F[C];if(!A?.active){B.root.visible=!1;continue}if(B.root.visible=!0,B.root.position.set(0,0,A.z),B.lastWidth!==A.width||B.lastDepth!==A.depth||B.lastGapBottom!==A.gapBottom||B.lastGapTop!==A.gapTop){let w=Math.max(0,A.gapBottom-R),E=Math.max(0,I-A.gapTop);D(B.lower,!1,A.width,A.depth,w,R+w/2),D(B.upper,!0,A.width,A.depth,E,A.gapTop+E/2),B.lastWidth=A.width,B.lastDepth=A.depth,B.lastGapBottom=A.gapBottom,B.lastGapTop=A.gapTop}}},dispose:()=>{for(let F of G)J.remove(F.root);for(let F of q)F.dispose();K.dispose(),Z.dispose(),W.dispose(),X.dispose(),Y.dispose()}}}var _6=6,$X=50,n$=70,QN=n$+_6*$X,$N=2;function s$(J,Q,$=6){let K=dJ(Q.load("./dist/assets/images/debris-disintegrate.png"),_6),Z=Array.from({length:Math.max(1,$)},()=>{let q=K.clone();q.needsUpdate=!0;let N=new D8({map:q,transparent:!0,depthWrite:!1}),G=new j8(N);return G.visible=!1,J.add(G),{sprite:G,texture:q,material:N,elapsedMs:0,active:!1}}),W=0;return{trigger:(q,N,G,D,O)=>{if(O)return;let M=Z[W];W=(W+1)%Z.length,M.active=!0,M.elapsedMs=0;let F=D*$N;M.sprite.position.set(q,N,G),M.sprite.scale.set(F,F,1),M.sprite.visible=!1,M.texture.offset.x=0},update:(q)=>{for(let N of Z){if(!N.active)continue;if(N.elapsedMs+=q,N.elapsedMs<n$){N.sprite.visible=!1;continue}if(N.elapsedMs>=QN){N.active=!1,N.sprite.visible=!1;continue}let G=Math.min(_6-1,Math.floor((N.elapsedMs-n$)/$X));N.texture.offset.x=G/_6,N.sprite.visible=!0}},clear:()=>{for(let q of Z)q.active=!1,q.elapsedMs=0,q.sprite.visible=!1},dispose:()=>{for(let q of Z)J.remove(q.sprite),q.texture.dispose(),q.material.dispose();K.dispose()}}}var KN=70,i$=4,ZN=16775400;function o$(J,Q,$=6){let K=new oJ(1,1),Z=new p0(ZN),W=Array.from({length:Math.max(1,$)},()=>{let N=new K8({uniforms:{uMap:{value:Q},uColor:{value:Z},uFrameOffset:{value:0},uFrameScale:{value:1/i$}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform vec3 uColor;
        uniform float uFrameOffset;
        uniform float uFrameScale;
        varying vec2 vUv;
        void main() {
          vec2 frameUv = vec2(uFrameOffset + vUv.x * uFrameScale, vUv.y);
          vec4 texel = texture2D(uMap, frameUv);
          if (texel.a < 0.5) discard;
          gl_FragColor = vec4(uColor, 1.0);
        }
      `,transparent:!0,depthWrite:!1}),G=new HJ(K,N);return G.rotation.y=Math.PI,G.visible=!1,J.add(G),{mesh:G,elapsedMs:0,active:!1}}),X=0;return{trigger:(N)=>{let G=W[X];X=(X+1)%W.length,G.active=!0,G.elapsedMs=0,G.mesh.visible=!0,G.mesh.position.set(N.x,N.y,N.z),G.mesh.scale.set(N.scale,N.scale,1);let D=N.reducedMotion?0:Math.abs(Math.floor(N.frame))%i$;G.mesh.material.uniforms.uFrameOffset.value=D/i$},update:(N)=>{for(let G of W){if(!G.active)continue;if(G.elapsedMs+=N,G.elapsedMs>=KN)G.active=!1,G.mesh.visible=!1}},clear:()=>{for(let N of W)N.active=!1,N.elapsedMs=0,N.mesh.visible=!1},dispose:()=>{for(let N of W)J.remove(N.mesh),N.mesh.material.dispose();K.dispose()}}}var a$=4,WN=125,XN=3.6;function r$(J,Q,$){let K=dJ(Q.load("./dist/assets/images/debris.png"),a$),Z=new D8({map:K,transparent:!0,depthWrite:!1}),W=Array.from({length:Math.max(0,$)},()=>{let U=new j8(Z);return U.visible=!1,J.add(U),U});return{baseTexture:K,sync:(U,H,q)=>{let N=q?0:Math.floor(H/WN)%a$;K.offset.x=N/a$;for(let G=0;G<W.length;G++){let D=W[G],O=U[G];if(!O?.active){D.visible=!1;continue}let M=O.radius*XN;D.visible=!0,D.position.set(O.x,O.y,O.z),D.scale.set(M,M,1)}},dispose:()=>{for(let U of W)J.remove(U);Z.dispose(),K.dispose()}}}function t$(J=0.1){let Q=null;return{tick($){if(Q===null)return Q=$,0;let K=($-Q)/1000;return Q=$,Math.min(J,Math.max(0,K))},reset(){Q=null}}}var YN=16770692,UN=16775400;function e$(J,Q){let $=new iJ(0.24,0.24,1.1),K=new iJ(0.12,0.12,0.85),Z=new hJ({color:YN}),W=new hJ({color:UN}),X=Array.from({length:Math.max(0,Q)},()=>{let H=new HJ($,Z),q=new HJ(K,W);return H.add(q),H.visible=!1,J.add(H),H});return{sync:(H)=>{for(let q=0;q<X.length;q++){let N=X[q],G=H[q];if(!G?.active){N.visible=!1;continue}N.visible=!0,N.position.set(G.x,G.y,G.z)}},dispose:()=>{for(let H of X)J.remove(H);$.dispose(),K.dispose(),Z.dispose(),W.dispose()}}}var JK={panel:new p0(3286122),beam:new p0(3114697),text:new p0(16775400)},QK=260,T6=(J)=>{return J.value=J.value*1664525+1013904223>>>0,J.value/4294967296};function $K(J){let Q=new Float32Array(QK*3),$=new Float32Array(QK*3),K={value:5350647};for(let Y=0;Y<QK;Y++){let U=Y*3;Q[U]=(T6(K)-0.5)*140,Q[U+1]=(T6(K)-0.4)*90,Q[U+2]=65+T6(K)*45;let H=T6(K),q=H<0.7?JK.panel:H<0.94?JK.beam:JK.text;$[U]=q.r,$[U+1]=q.g,$[U+2]=q.b}let Z=new jJ;Z.setAttribute("position",new zJ(Q,3)),Z.setAttribute("color",new zJ($,3));let W=new Z7({size:Math.max(1,Math.round(J)),sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1}),X=new E6(Z,W);return X.frustumCulled=!1,{points:X,setPixelSize:(Y)=>{W.size=Math.max(1,Math.round(Y))},dispose:()=>{Z.dispose(),W.dispose()}}}var HN={corridorWidth:10,corridorHeight:12,eventHorizonY:0,ceilingY:12,shipStartY:4.5,shipRadius:0.55,forwardSpeed:14,gravity:-24,boostVelocity:9.5,boostDurationMs:180,boostReducedDurationMs:100,eventHorizonDeathMs:280,crashDeathMs:600,reducedDeathMs:190,skipDeathFromMs:190,beamPoolSize:8,beamWidth:10,beamDepth:1.2,beamGapHeight:3,beamGapMargin:1.2,beamInitialSpawnDistance:56,beamSpawnDistance:70,beamSpawnIntervalMs:2500,beamClearOffsetZ:1.5,beamDespawnOffsetZ:16,beamClearScore:10,debrisPoolSize:12,debrisRadius:0.75,debrisVerticalMargin:1.4,debrisBeamClearanceZ:5,debrisInitialSpawnDistance:44,debrisSpawnDistance:72,debrisSpawnIntervalMs:1800,debrisDespawnOffsetZ:16,debrisDestroyScore:5,projectilePoolSize:8,projectileSpeed:65,projectileRadius:0.35,projectileMaxDistanceZ:90,fireCooldownMs:360},yJ=HN;var KX=460303,GN=3286122,NN=0.1,KK=3,ZK=3,WK=6,qN=4,EN=125,ZX=yJ.debrisRadius*3.6,l8=2.4,WX=12*Math.PI/180,YK=4,FN=28,XX=[0,0.006,0.026,0.064,0.124,0.214,0.35,0.565],DN=(J)=>{let Q=Math.max(0,Math.min(1,J));if(Q>=1)return 1;return XX[Math.floor(Q*XX.length)]},YX=(J)=>{return 1-(1-Math.max(0,Math.min(1,J)))**3},G7=(J,Q)=>Math.min(1,Math.floor(Math.max(0,Math.min(1,J))*Q)/Q),XK=(J)=>Math.max(1,Math.ceil(J*0.05/16)),ON=(J,Q)=>{let $=[];for(let X=0;X<FN;X++){let Y=(X-2)*YK,U=Y+1.5;$.push(-J,Q,Y,-J,Q,U),$.push(J,Q,Y,J,Q,U)}let K=new jJ;K.setAttribute("position",new zJ($,3));let Z=new K7({color:GN}),W=new q6(K,Z);return W.frustumCulled=!1,W};function UK(J,Q,$){let K=new l$({canvas:J,antialias:!1,powerPreference:"high-performance"});K.setClearColor(new p0(KX),1);let Z=new U6;Z.background=new p0(KX);let W=new fJ(60,1,0.1,200),X=new k6,Y=dJ(X.load("./dist/assets/images/ship.png"),KK),U=dJ(X.load("./dist/assets/images/thruster-puff.png"),ZK),H=dJ(X.load("./dist/assets/images/black-hole-vortex.png"),WK),q=dJ(X.load("./dist/assets/images/event-horizon-rim.png"));q.wrapS=w8;let N=yJ.corridorWidth*1.6;q.repeat.set(N/1.2,1);let G=new D8({map:Y,transparent:!0,depthWrite:!1}),D=new j8(G);D.scale.set(l8,l8,1),Z.add(D);let O=new D8({map:U,transparent:!0,depthWrite:!1}),M=new j8(O);M.position.set(0,-0.8125,-0.01),M.visible=!1,D.add(M);let F=new oJ(18,9),R=new hJ({map:H,transparent:!0,depthWrite:!1}),I=new HJ(F,R);I.rotation.x=-Math.PI/2,I.position.set(0,yJ.eventHorizonY-0.12,2),Z.add(I);let C=new oJ(N,0.45),B=new hJ({map:q,transparent:!0,depthWrite:!1}),A=new HJ(C,B);A.rotation.x=-Math.PI/2,A.position.set(0,yJ.eventHorizonY,0),Z.add(A);let w=ON(yJ.corridorWidth/2,yJ.eventHorizonY+0.02);Z.add(w);let E=$K(XK(Q.clientHeight||800));Z.add(E.points);let L=c$(Z,X,yJ.beamPoolSize),_=r$(Z,X,yJ.debrisPoolSize),v=e$(Z,yJ.projectilePoolSize),j=o$(Z,_.baseTexture),d=s$(Z,X),b=new m,x=new Set,o=t$(NN),Q0=null,g=null,$0=null,n=null,e=$.getState().lastBeamClear,M0=$.getState().lastDebrisDestroyed,c=$.getState().phase,f=0,y=0,J0=0,W0=0,Y0=0,X0=0,S0=!1,_0=matchMedia("(prefers-reduced-motion: reduce)"),C0=_0.matches;$.setReducedMotion(C0);let j0=(a)=>{C0=a.matches,$.setReducedMotion(C0)};_0.addEventListener("change",j0);let h0=()=>{if(S0)return;let a=Math.max(1,Q.clientWidth),I0=Math.max(1,Q.clientHeight);W.aspect=a/I0,W.updateProjectionMatrix(),K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize(a,I0,!1),E.setPixelSize(XK(I0))};window.addEventListener("resize",h0);let e0=(a)=>{a.preventDefault(),r0()};J.addEventListener("webglcontextlost",e0),h0();let KJ=(a)=>{let{ship:I0,deathElapsedMs:D0}=a;if(a.deathCause==="crash")Y.offset.x=2/KK;if(C0){D.position.set(I0.x,I0.y,I0.z),G.opacity=D0<70?1:1-G7((D0-70)/120,3);return}let z0=a.deathCause==="crash"?190:0,n0=a.deathCause==="crash"?290:160,z=z0+n0,k=120,h=yJ.eventHorizonY;if(D0<z0){D.position.set(I0.x,a.deathStartY,I0.z);return}if(D0<z){let G0=DN((D0-z0)/n0);D.position.set(I0.x,a.deathStartY+(h-a.deathStartY)*G0,I0.z),D.scale.set(l8*(1-0.5*G0),l8*(1+0.75*G0),1);return}let Z0=G7((D0-z)/k,3);D.position.set(I0.x,h,I0.z),D.scale.set(l8*0.5*(1-Z0),l8*1.75*(1-Z0),1);let t=(D0-z)/(k/2),U0=t<1?1+0.15*G7(t,2):1.15-0.15*G7(t-1,2);I.scale.set(U0,U0,1)},GJ=(a)=>{if(M.visible=!0,C0){U.offset.x=0,M.position.y=-0.8125;return}let I0=a<60?WX*YX(a/60):WX*(1-YX((a-60)/120));G.rotation=I0;let D0=Math.min(ZK-1,Math.floor(a/60));U.offset.x=D0/ZK,M.position.y=-0.8125-0.25*G7(a/180,4)},xJ=(a)=>{let{phase:I0,ship:D0}=a;if(D.visible=I0!=="gameover",G.opacity=1,G.rotation=0,D.scale.set(l8,l8,1),M.visible=!1,I.scale.set(1,1,1),I0==="gameover")return;let z0=C0?0:Math.floor(X0/250)%2;if(Y.offset.x=z0/KK,I0==="dying"){KJ(a);return}if(D.position.set(D0.x,D0.y,D0.z),a.boostActive)GJ(a.boostElapsedMs)},UJ=(a)=>{return 30*Math.tan(W.fov*Math.PI/360)/Math.max(1,a)*XK(a)},qJ=(a)=>{let I0=$.getState(),{z:D0}=I0.ship,z0=I0.phase==="dying"&&I0.deathCause==="crash"?C6(I0.deathElapsedMs-70,120,2,C0):0,n0=y>0?C6(W0-J0,y,f,C0):0,z=(z0+n0)*UJ(Q.clientHeight||800);W.position.set(0,12+z,D0-15),W.lookAt(0,5.2+z,D0+1),W.updateMatrixWorld();let k=C0?0:Math.floor(X0/125)%WK;H.offset.x=k/WK,I.position.z=D0+2,A.position.z=D0,w.position.z=Math.floor(D0/YK)*YK,E.points.position.set(0,0,D0-15),L.sync(I0.beams,yJ.eventHorizonY,yJ.ceilingY),_.sync(I0.debris,X0,C0),v.sync(I0.projectiles),xJ(I0);for(let h of x)h(I0,a);K.render(Z,W)},BJ=(a,I0,D0)=>{let z0=Math.max(1,Q.clientWidth),n0=Math.max(1,Q.clientHeight);return b.set(a,I0,D0).project(W),{x:(b.x*0.5+0.5)*z0,y:(-b.y*0.5+0.5)*n0}},VJ=(a,I0=120,D0=0)=>{if(C0||a===0||I0<=0)return;f=a,y=I0,J0=Math.max(0,D0),W0=0},vJ=(a)=>{if(S0)return;if(Y0=requestAnimationFrame(vJ),$.getState().paused){o.reset(),qJ(0);return}let I0=o.tick(a),D0=I0*1000;if(X0+=D0,y>0){if(W0+=D0,W0>=J0+y)y=0,J0=0,f=0}j.update(D0),d.update(D0),$.step(I0);let z0=$.getState();if(c!=="playing"&&z0.phase==="playing")j.clear(),d.clear(),M0=z0.lastDebrisDestroyed,e=z0.lastBeamClear;if(c!=="dying"&&z0.phase==="dying"&&z0.deathCause)Q0?.(z0.deathCause);if(c=z0.phase,qJ(I0),z0.lastBeamClear!==e){if(e=z0.lastBeamClear,z0.lastBeamClear&&g)g(z0.lastBeamClear,BJ(z0.ship.x,z0.ship.y,z0.ship.z))}if(z0.lastDebrisDestroyed!==M0){M0=z0.lastDebrisDestroyed;let n0=z0.lastDebrisDestroyed;if(n0){let z=C0?0:Math.floor(X0/EN)%qN,k={id:n0.id,x:n0.x,y:n0.y,z:n0.z,frame:z,scale:ZX,reducedMotion:C0};if(n)n(k);else j.trigger(k);VJ(1,120,70),d.trigger(n0.x,n0.y,n0.z,ZX,C0),$0?.(n0,BJ(n0.x,n0.y,n0.z))}}},S=()=>{o.reset()},gJ=()=>{if(S0||Y0!==0)return;o.reset(),Y0=requestAnimationFrame(vJ)},r0=()=>{if(Y0!==0)cancelAnimationFrame(Y0),Y0=0};return{scene:Z,camera:W,start:gJ,stop:r0,resetClock:S,resize:h0,dispose:()=>{S0=!0,r0(),window.removeEventListener("resize",h0),_0.removeEventListener("change",j0),J.removeEventListener("webglcontextlost",e0),Y.dispose(),U.dispose(),H.dispose(),q.dispose(),G.dispose(),O.dispose(),F.dispose(),R.dispose(),C.dispose(),B.dispose(),w.geometry.dispose(),w.material.dispose(),L.dispose(),j.dispose(),d.dispose(),_.dispose(),v.dispose(),E.dispose(),K.dispose()},setOnDeath:(a)=>{Q0=a},setOnBeamClear:(a)=>{g=a},setOnDebrisDestroyed:(a)=>{$0=a},setDebrisHitFlashHandler:(a)=>{n=a},triggerCameraShake:VJ,registerUpdater:(a)=>{return x.add(a),()=>{x.delete(a)}}}}function HK(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,z:0,width:0,depth:0,gapBottom:0,gapTop:0,cleared:!1})),K=1;return{items:$,acquire:(Y,U,H,q,N)=>{for(let G of $){if(G.active)continue;return G.id=K++,G.active=!0,G.z=Y,G.width=U,G.depth=H,G.gapBottom=q,G.gapTop=N,G.cleared=!1,G}return null},release:(Y)=>{Y.active=!1,Y.cleared=!1},reset:()=>{for(let Y of $)Y.id=0,Y.active=!1,Y.z=0,Y.cleared=!1;K=1}}}function GK(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,radius:0})),K=1;return{items:$,acquire:(Y,U,H,q)=>{for(let N of $){if(N.active)continue;return N.id=K++,N.active=!0,N.x=Y,N.y=U,N.z=H,N.radius=q,N}return null},release:(Y)=>{Y.active=!1},reset:()=>{for(let Y of $)Y.id=0,Y.active=!1,Y.x=0,Y.y=0,Y.z=0,Y.radius=0;K=1}}}function NK(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,speed:0,radius:0})),K=1;return{items:$,acquire:(Y,U,H,q,N)=>{for(let G of $){if(G.active)continue;return G.id=K++,G.active=!0,G.x=Y,G.y=U,G.z=H,G.speed=q,G.radius=N,G}return null},release:(Y)=>{Y.active=!1},reset:()=>{for(let Y of $)Y.id=0,Y.active=!1,Y.x=0,Y.y=0,Y.z=0,Y.speed=0,Y.radius=0;K=1}}}var qK=(J,Q,$,K,Z)=>({phase:"idle",paused:!1,ship:{x:0,y:J.shipStartY,z:0,vy:0},score:0,forwardSpeed:J.forwardSpeed,beams:$,debris:K,projectiles:Z,lastBeamClear:null,lastDebrisDestroyed:null,deathCause:null,deathStartY:J.shipStartY,deathElapsedMs:0,boostActive:!1,boostElapsedMs:0,reducedMotion:Q,elapsedMs:0});function EK(J={},Q={}){let $={...yJ,...J},K=Q.rng??Math.random,Z=HK($.beamPoolSize),W=GK($.debrisPoolSize),X=NK($.projectilePoolSize),Y=Q.reducedMotion??!1,U=$.beamGapHeight,H=$.beamSpawnIntervalMs,q=0,N=$.debrisSpawnIntervalMs,G=0,D=0,O=qK($,Y,Z.items,W.items,X.items),M=(c)=>{let f=c;for(let y=0;y<=Z.items.length;y++){let J0=!1;for(let W0 of Z.items){if(!W0.active)continue;let Y0=W0.depth/2+$.debrisRadius+$.debrisBeamClearanceZ;if(Math.abs(f-W0.z)<Y0)f=W0.z+Y0,J0=!0}if(!J0)return f}return null},F=(c)=>{if(W.items.length===0)return;let f=M(O.ship.z+c);if(f===null)return;let y=$.eventHorizonY+$.debrisVerticalMargin,J0=Math.max(y,$.ceilingY-$.debrisVerticalMargin),W0=Math.min(0.999999999,Math.max(0,K())),Y0=y+W0*(J0-y);W.acquire(0,Y0,f,$.debrisRadius)},R=(c)=>{let f=$.eventHorizonY+$.beamGapMargin,y=Math.max(f,$.ceilingY-$.beamGapMargin-U),J0=Math.min(0.999999999,Math.max(0,K())),W0=f+J0*(y-f);Z.acquire(O.ship.z+c,$.beamWidth,$.beamDepth,W0,W0+U)},I=()=>{Z.reset(),W.reset(),X.reset(),q=0,G=0,D=0,O=qK($,Y,Z.items,W.items,X.items)},C=()=>{Z.reset(),W.reset(),X.reset(),q=0,G=0,D=0,O=qK($,Y,Z.items,W.items,X.items),O.phase="playing",R($.beamInitialSpawnDistance),F($.debrisInitialSpawnDistance)},B=(c)=>{if(c){if(O.phase!=="playing"||O.paused)return!1;return O.paused=!0,!0}if(!O.paused)return!1;return O.paused=!1,!0},A=()=>{if(O.phase!=="playing"||O.paused)return!1;return O.ship.vy=$.boostVelocity,O.boostActive=!0,O.boostElapsedMs=0,!0},w=()=>{if(O.phase!=="playing"||O.paused)return!1;if(D>0.000001)return!1;let c=Math.max($.projectileSpeed,O.forwardSpeed+1);if(!X.acquire(O.ship.x,O.ship.y,O.ship.z+$.shipRadius,c,$.projectileRadius))return!1;return D=$.fireCooldownMs,!0},E=(c)=>{Y=c,O.reducedMotion=c},L=(c)=>{if(c.gapHeight!==void 0&&Number.isFinite(c.gapHeight)){let f=Math.max($.shipRadius*2,$.ceilingY-$.eventHorizonY-$.beamGapMargin*2);U=Math.min(f,Math.max($.shipRadius*2,c.gapHeight))}if(c.spawnIntervalMs!==void 0&&Number.isFinite(c.spawnIntervalMs))H=Math.max(200,c.spawnIntervalMs)},_=(c)=>{if(c.spawnIntervalMs!==void 0&&Number.isFinite(c.spawnIntervalMs))N=Math.max(200,c.spawnIntervalMs)},v=()=>{if(O.phase!=="dying")return!1;if(O.deathElapsedMs+0.000001<$.skipDeathFromMs)return!1;return O.phase="gameover",!0},j=()=>{if(O.reducedMotion)return $.reducedDeathMs;return O.deathCause==="crash"?$.crashDeathMs:$.eventHorizonDeathMs},d=(c)=>{if(O.deathElapsedMs+=c,O.deathElapsedMs+0.000001>=j())O.phase="gameover"},b=(c,f,y)=>Math.min($.ceilingY,c+f*y+0.5*$.gravity*y*y),x=(c)=>{let{ship:f}=O,y=f.y-$.eventHorizonY;if(f.y+f.vy*c+0.5*$.gravity*c*c>$.eventHorizonY+0.000000001)return null;let W0=f.vy*f.vy-2*$.gravity*y;return $.gravity<0&&W0>=0&&y>0?Math.min(c,Math.max(0,(-f.vy-Math.sqrt(W0))/$.gravity)):0},o=(c)=>{let{ship:f}=O,y=O.forwardSpeed,J0=$.shipRadius;if(y<=0)return null;let W0=null;for(let Y0 of Z.items){if(!Y0.active)continue;let X0=Y0.depth/2,S0=Math.max(0,(Y0.z-X0-J0-f.z)/y),_0=Math.min(c,(Y0.z+X0+J0-f.z)/y);if(S0>=_0)continue;let C0=Y0.gapBottom+J0,j0=Y0.gapTop-J0,h0=$.gravity<0?-f.vy/$.gravity:-1,e0=h0>S0&&h0<_0?[S0,h0,_0]:[S0,_0];for(let KJ of e0){let GJ=b(f.y,f.vy,KJ);if(GJ<C0-0.000000001||GJ>j0+0.000000001){if(W0===null||KJ<W0)W0=KJ;break}}}return W0},Q0=(c,f,y)=>{let J0=c.radius+f.radius;if(Math.abs(c.x-f.x)>J0+0.000000001)return null;if(Math.abs(c.y-f.y)>J0+0.000000001)return null;let W0=(f.z-J0-c.z)/c.speed;if((f.z+J0-c.z)/c.speed<-0.000000001||W0>y+0.000000001)return null;return Math.max(0,W0)},g=(c,f)=>{let y=null;for(let J0 of X.items){if(!J0.active)continue;let W0=Q0(J0,c,f);if(W0!==null&&(y===null||W0<y))y=W0}return y},$0=(c)=>{let{ship:f}=O,y=O.forwardSpeed;if(y<=0)return null;let J0=null;for(let W0 of W.items){if(!W0.active)continue;let Y0=$.shipRadius+W0.radius;if(Math.abs(f.x-W0.x)>Y0+0.000000001)continue;let X0=Math.max(0,(W0.z-Y0-f.z)/y),S0=Math.min(c,(W0.z+Y0-f.z)/y);if(X0>S0+0.000000001)continue;let _0=$.gravity<0?-f.vy/$.gravity:-1,C0=_0>X0&&_0<S0?[X0,_0,S0]:[X0,S0],j0=null;for(let e0 of C0)if(Math.abs(b(f.y,f.vy,e0)-W0.y)<=Y0+0.000000001){j0=e0;break}if(j0===null)continue;let h0=g(W0,c);if(h0!==null&&h0<=j0+0.000000001)continue;if(J0===null||j0<J0)J0=j0}return J0},n=(c,f,y)=>{let{ship:J0}=O;for(let W0 of X.items){if(!W0.active)continue;let Y0=null,X0=1/0;for(let S0 of W.items){if(!S0.active)continue;let _0=Q0(W0,S0,c);if(_0!==null&&_0<=f+0.000000001&&_0<X0)X0=_0,Y0=S0}if(Y0){O.score+=$.debrisDestroyScore;let S0={id:Y0.id,x:Y0.x,y:Y0.y,z:Y0.z,score:O.score,elapsedMs:O.elapsedMs+X0*1000};W.release(Y0),X.release(W0),O.lastDebrisDestroyed=S0,Q.onDebrisDestroyed?.(S0);continue}if(y){if(W0.z+=W0.speed*c,W0.z>J0.z+$.projectileMaxDistanceZ)X.release(W0)}}},e=(c,f,y)=>{let{ship:J0}=O,W0=Math.max(0,(y-f)*1000);if(J0.z+=O.forwardSpeed*f,J0.y=c==="eventHorizon"?$.eventHorizonY:Math.max($.eventHorizonY,b(J0.y,J0.vy,f)),J0.vy=0,O.elapsedMs+=f*1000,O.boostActive=!1,O.phase="dying",O.deathCause=c,O.deathStartY=J0.y,O.deathElapsedMs=0,W0>0)d(W0)};return{getState:()=>O,isPaused:()=>O.paused,setPaused:B,start:C,reset:I,boost:A,fire:w,setReducedMotion:E,setBeamParams:L,setDebrisParams:_,skipDeath:v,step:(c)=>{if(!Number.isFinite(c)||c<=0||O.paused)return;let f=c*1000;if(O.phase==="dying"){d(f);return}if(O.phase!=="playing")return;let y=x(c),J0=o(c),W0=$0(c),Y0=J0!==null&&W0!==null?Math.min(J0,W0):J0??W0;if(y!==null||Y0!==null){let j0=Y0!==null&&(y===null||Y0<=y),h0=j0?Y0:y;n(c,h0,!1),e(j0?"crash":"eventHorizon",h0,c);return}n(c,c,!0);let{ship:X0}=O,S0=X0.y+X0.vy*c+0.5*$.gravity*c*c,_0=X0.vy+$.gravity*c,C0=X0.z+O.forwardSpeed*c;if(S0>$.ceilingY)X0.y=$.ceilingY,X0.vy=Math.min(_0,0);else X0.y=S0,X0.vy=_0;X0.z=C0,O.elapsedMs+=f;for(let j0 of Z.items){if(!j0.active)continue;if(!j0.cleared&&j0.z+0.000000001<X0.z-$.beamClearOffsetZ){j0.cleared=!0,O.score+=$.beamClearScore;let h0={beamId:j0.id,z:j0.z,score:O.score,elapsedMs:O.elapsedMs};O.lastBeamClear=h0,Q.onBeamClear?.(h0)}if(j0.z<X0.z-$.beamDespawnOffsetZ)Z.release(j0)}for(let j0 of W.items)if(j0.active&&j0.z<X0.z-$.debrisDespawnOffsetZ)W.release(j0);D=Math.max(0,D-f),q+=f;while(q+0.000001>=H)q-=H,R($.beamSpawnDistance);G+=f;while(G+0.000001>=N)G-=N,F($.debrisSpawnDistance);if(O.boostActive){O.boostElapsedMs+=f;let j0=O.reducedMotion?$.boostReducedDurationMs:$.boostDurationMs;if(O.boostElapsedMs>=j0)O.boostActive=!1}}}}var RN=(J)=>!J.repeat&&(J.key==="ArrowUp"||J.key==="w"||J.key==="W"),UX=RN;var kN=(J)=>!J.repeat&&(J.key===" "||J.key==="f"||J.key==="F"),HX=kN;var GX="button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay, .pauseOverlay, .fireBtn3d",VN="input, textarea, select, [contenteditable='true']",LN=(J)=>EX().then((Q)=>Q?.savePersonalBest(J)).catch((Q)=>console.warn("Cloud sync failed; scores stay on this device.",Q));function zN(){let J=k8("#startGameBtn"),Q=k8("#overlay"),$=k8("#toggleMusic"),K=k8("#musicLabel"),Z=k8("#toggleSettings"),W=k8("#resetScores"),X=k8("#cScore"),Y=k8(".gameContainer");document.body.classList.add("isMode3d");let U=document.createElement("canvas");U.className="game3dCanvas",U.setAttribute("aria-hidden","true"),Y.appendChild(U);let H=document.createElement("div");H.className="clearStrip3d",H.setAttribute("aria-hidden","true"),Y.appendChild(H);let q=document.createElement("span");q.className="scorePop3d",q.setAttribute("aria-hidden","true"),q.textContent="+10",Y.appendChild(q);let N=v6(Y,q),G=f6(Y),D=document.createElement("button");D.type="button",D.className="btn btnPrimary fireBtn3d hidden",D.setAttribute("aria-label","Fire"),D.textContent="Fire",(Y.parentElement??document.body).appendChild(D);let O=new S6("./dist/assets/audio/bgMusic.ogg"),M=new S6("./dist/assets/audio/hit.mp3"),F=new S6("./dist/assets/audio/fire.wav"),R=new OX,I=EK(),C=UK(U,Y,I),B=(localStorage.getItem(FK)||"false")==="true",A=()=>{$.setAttribute("aria-pressed",`${B}`),K.textContent=B?"Music on":"Music off"},w=()=>{B=!B,A(),localStorage.setItem(FK,B.toString())},E=()=>{if(B)O.loopOn(),O.play()},L=()=>Z.getAttribute("aria-expanded")==="true",_=()=>!Q.classList.contains("hidden")||L()||d.isPaused(),v=()=>{D.classList.toggle("hidden",_()||I.getState().phase!=="playing")},j,d=b6({simulation:I,isSettingsOpen:L,isMusicOn:()=>B,pauseAudio:()=>{O.stop()},resumeAudio:E,resetFrameClock:()=>{C.resetClock()},onPauseChange:(y)=>{if(y)j.show();else j.hide();v()}});j=h6(Y.parentElement??document.body,()=>{d.resume()});let b=()=>{if(_()||!I.fire())return!1;if(B)F.sound.currentTime=0,F.play();return!0},x=()=>{X.textContent="0",N.clear(),G.clear(),Y.classList.remove("isSwallowed","isCrashing","isSwallowing"),I.start(),d.reset(),Q.classList.add("hidden"),J.blur(),v(),E()},o=()=>{if(I.getState().phase==="dying"&&!I.skipDeath())I.step(1);Q.classList.add("isGameOver"),Q.classList.remove("hidden"),v(),qX(k8(".screen")),J.focus(),FX().catch((y)=>console.warn("Sign-in hint unavailable.",y))},Q0=(y)=>{if(N.clear(),G.clear(),v(),B)O.stop(),M.play();let J0=I.getState().score;NX(Y,y,()=>{try{DX(R,J0)}catch(Y0){console.warn("Could not persist score locally.",Y0)}RX(LN(J0))},o)},g=(y)=>{if(y.key==="Escape"&&L()){DK(),v();return}if(d.isPaused()){if(y.key==="Escape"&&!y.repeat)y.preventDefault(),d.resume();return}if(_())return;if(y.target instanceof Element&&y.target.closest(VN))return;if(HX(y)){if(y.key===" ")y.preventDefault();if(b()&&y.key!==" ")y.preventDefault();return}if(UX(y)&&I.boost())y.preventDefault()},$0=()=>{if(document.hidden)d.pause()},n=()=>{d.pause()},e=(y)=>{if(_())return;if(y.target instanceof Element&&y.target.closest(GX))return;y.preventDefault()},M0=(y)=>{if(_())return;if(y.target instanceof Element&&y.target.closest(GX))return;if(y.pointerType==="mouse"&&y.button===2){y.preventDefault(),b();return}if(y.pointerType==="mouse"&&y.button!==0)return;I.boost()},c=(y)=>{y.stopPropagation(),y.preventDefault(),b()},f=(y)=>{if(y.stopPropagation(),y.detail===0)b()};C.setOnDeath(Q0),C.setOnBeamClear((y,J0)=>{X.textContent=`${y.score}`,N.trigger(J0.x,J0.y,I.getState().reducedMotion)}),C.setOnDebrisDestroyed((y,J0)=>{X.textContent=`${y.score}`,G.trigger(J0.x,J0.y,I.getState().reducedMotion)}),A(),R.updateLeaderboard(),J.addEventListener("click",x),$.addEventListener("click",w),W.addEventListener("click",()=>{R.resetLeaderBoard()}),Z.addEventListener("click",()=>{DK(),v()}),D.addEventListener("pointerdown",c),D.addEventListener("click",f),Y.addEventListener("contextmenu",e),document.addEventListener("keydown",g),document.addEventListener("pointerdown",M0),document.addEventListener("visibilitychange",$0),window.addEventListener("blur",n),C.start(),kX().catch((y)=>console.warn("Sign-in unavailable.",y))}export{zN as default};
