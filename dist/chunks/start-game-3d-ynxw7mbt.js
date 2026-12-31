import{b as OZ,c as F9,f as aW,g as rW,h as tW,i as eW,j as JX,k as QX,l as $X,m as ZX,n as ZZ,o as KZ}from"./app-j2k0z1vt.js";import{s as $Z}from"./app-hhe4ww6z.js";var UX=120,DZ=480;function j6(J,Q){let $=null,Z=null,K=null,W=()=>{if($!==null)clearTimeout($),$=null;if(Z!==null)clearTimeout(Z),Z=null;J.classList.remove("isCleared3d"),K?.cancel(),K=null};return{trigger:(Y,H,U)=>{W();let q=Math.round(Y),F=Math.round(H);if(!U)OZ(J,"isCleared3d"),$=setTimeout(()=>{J.classList.remove("isCleared3d"),$=null},UX);if(typeof Q.animate==="function"){let N=U?[{transform:`translate(${q}px, ${F}px)`,opacity:1},{transform:`translate(${q}px, ${F}px)`,opacity:1}]:[{transform:`translate(${q}px, ${F}px)`,opacity:1,offset:0},{transform:`translate(${q}px, ${F-16}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${q}px, ${F-24}px)`,opacity:0,offset:1}];K=Q.animate(N,{duration:DZ,easing:U?"steps(1)":"steps(8)",fill:"none"}),Z=setTimeout(()=>{K?.cancel(),K=null,Z=null},DZ)}},clear:W}}function y6(J){let{simulation:Q,isSettingsOpen:$,isMusicOn:Z,pauseAudio:K,resumeAudio:W,resetFrameClock:X,onPauseChange:Y}=J;return{isPaused:()=>Q.isPaused(),pause:()=>{if($()||!Q.setPaused(!0))return!1;return K(),Y?.(!0),!0},resume:()=>{if(!Q.setPaused(!1))return!1;if(X(),Q.getState().phase==="playing"&&Z())W();return Y?.(!1),!0},reset:()=>{let F=Q.setPaused(!1);if(X(),F)Y?.(!1)}}}function v6(J,Q){let $=document.createElement("section");$.className="pauseOverlay hidden",$.setAttribute("role","dialog"),$.setAttribute("aria-modal","true"),$.setAttribute("aria-label","Game paused");let Z=document.createElement("div");Z.className="pauseCard";let K=document.createElement("h2");K.className="pauseTitle",K.textContent="Paused";let W=document.createElement("button");return W.type="button",W.className="btn btnPrimary pauseResumeBtn",W.textContent="Resume",Z.append(K,W),$.appendChild(Z),J.appendChild($),W.addEventListener("click",Q),{show:()=>{$.classList.remove("hidden"),W.focus({preventScroll:!0})},hide:()=>{W.blur(),$.classList.add("hidden")},dispose:()=>{W.removeEventListener("click",Q),$.remove()}}}var rZ="188";var tZ=0,YQ=1,eZ=2;var i8=1,JK=2,T8=3,S8=0,bJ=1,Y9=2,o9=0,o8=1,HQ=2,UQ=3,GQ=4,QK=5;var j8=100,$K=101,ZK=102,KK=103,WK=104,XK=200,YK=201,HK=202,UK=203,GK=204,NK=205,qK=206,EK=207,FK=208,DK=209,OK=210,RK=211,kK=212,VK=213,LK=214,MK=0,BK=1,zK=2,NQ=3,IK=4,AK=5,wK=6,CK=7,PK=0,_K=1,TK=2,H9=0,qQ=1,EQ=2,FQ=3,DQ=4,OQ=5,RQ=6,kQ=7;var a9=301,h9=302,a8=303,r8=304,B9=1000,o7=1001,SK=1002,TJ=1003,a7=1004;var VQ=1005;var dJ=1006,jK=1007;var y8=1008;var tJ=1009,yK=1010,vK=1011,t8=1012,LQ=1013,x9=1014,U9=1015,G9=1016,MQ=1017,BQ=1018,r9=1020,fK=35902,bK=35899,hK=1021,xK=1022,z9=1023,t9=1026,I9=1027,gK=1028,zQ=1029,e9=1030,IQ=1031;var AQ=1033,r7=33776,t7=33777,e7=33778,J6=33779,wQ=35840,CQ=35841,PQ=35842,_Q=35843,TQ=36196,SQ=37492,jQ=37496,yQ=37488,vQ=37489,Q6=37490,fQ=37491,bQ=37808,hQ=37809,xQ=37810,gQ=37811,pQ=37812,mQ=37813,lQ=37814,dQ=37815,uQ=37816,cQ=37817,nQ=37818,sQ=37819,iQ=37820,oQ=37821,aQ=36492,rQ=36494,tQ=36495,eQ=36283,J$=36284,$6=36285,Q$=36286;var $$=0,pK=1,J8="",Z6="srgb",Z$="srgb-linear",K$="linear",KJ="srgb";var mK=512,lK=513,dK=514,W$=515,uK=516,cK=517,X$=518,Y$=519;var H$="300 es",U$=2000;function GX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var NX={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")NX.Float16Array=Float16Array;function qX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function C8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function nK(){let J=C8("canvas");return J.style.display="block",J}var RZ={},P8=null;function n8(...J){let Q="THREE."+J.shift();if(P8)P8("log",Q,...J);else console.log(Q,...J)}function sK(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function j0(...J){J=sK(J);let Q="THREE."+J.shift();if(P8)P8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function S0(...J){J=sK(J);let Q="THREE."+J.shift();if(P8)P8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function W9(...J){let Q=J.join(" ");if(Q in RZ)return;RZ[Q]=!0,j0(...J)}function iK(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var oK={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class A9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var PJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var f6=Math.PI/180,n7=180/Math.PI;function Q8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(PJ[J&255]+PJ[J>>8&255]+PJ[J>>16&255]+PJ[J>>24&255]+"-"+PJ[Q&255]+PJ[Q>>8&255]+"-"+PJ[Q>>16&15|64]+PJ[Q>>24&255]+"-"+PJ[$&63|128]+PJ[$>>8&255]+"-"+PJ[$>>16&255]+PJ[$>>24&255]+PJ[Z&255]+PJ[Z>>8&255]+PJ[Z>>16&255]+PJ[Z>>24&255]).toLowerCase()}function s0(J,Q,$){return Math.max(Q,Math.min($,J))}function EX(J,Q){return(J%Q+Q)%Q}function b6(J,Q,$){return(1-$)*J+$*Q}function K6(J){return Math.pow(2,Math.floor(Math.log2(J)))}function W6(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=W6(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function rK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=W6(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class g0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(s0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class w9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,X){let Y=$[Z+0],H=$[Z+1],U=$[Z+2],q=$[Z+3],F=K[W+0],N=K[W+1],O=K[W+2],V=K[W+3];if(q!==V||Y!==F||H!==N||U!==O){let M=Y*F+H*N+U*O+q*V;if(M<0)F=-F,N=-N,O=-O,V=-V,M=-M;let E=1-X;if(M<0.9995){let D=Math.acos(M),I=Math.sin(D);E=Math.sin(E*D)/I,X=Math.sin(X*D)/I,Y=Y*E+F*X,H=H*E+N*X,U=U*E+O*X,q=q*E+V*X}else{Y=Y*E+F*X,H=H*E+N*X,U=U*E+O*X,q=q*E+V*X;let D=1/Math.sqrt(Y*Y+H*H+U*U+q*q);Y*=D,H*=D,U*=D,q*=D}}J[Q]=Y,J[Q+1]=H,J[Q+2]=U,J[Q+3]=q}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let X=$[Z],Y=$[Z+1],H=$[Z+2],U=$[Z+3],q=K[W],F=K[W+1],N=K[W+2],O=K[W+3];return J[Q]=X*O+U*q+Y*N-H*F,J[Q+1]=Y*O+U*F+H*q-X*N,J[Q+2]=H*O+U*N+X*F-Y*q,J[Q+3]=U*O-X*q-Y*F-H*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,X=Math.cos,Y=Math.sin,H=X($/2),U=X(Z/2),q=X(K/2),F=Y($/2),N=Y(Z/2),O=Y(K/2);switch(W){case"XYZ":this._x=F*U*q+H*N*O,this._y=H*N*q-F*U*O,this._z=H*U*O+F*N*q,this._w=H*U*q-F*N*O;break;case"YXZ":this._x=F*U*q+H*N*O,this._y=H*N*q-F*U*O,this._z=H*U*O-F*N*q,this._w=H*U*q+F*N*O;break;case"ZXY":this._x=F*U*q-H*N*O,this._y=H*N*q+F*U*O,this._z=H*U*O+F*N*q,this._w=H*U*q-F*N*O;break;case"ZYX":this._x=F*U*q-H*N*O,this._y=H*N*q+F*U*O,this._z=H*U*O-F*N*q,this._w=H*U*q+F*N*O;break;case"YZX":this._x=F*U*q+H*N*O,this._y=H*N*q+F*U*O,this._z=H*U*O-F*N*q,this._w=H*U*q-F*N*O;break;case"XZY":this._x=F*U*q-H*N*O,this._y=H*N*q-F*U*O,this._z=H*U*O+F*N*q,this._w=H*U*q+F*N*O;break;default:j0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],X=Q[5],Y=Q[9],H=Q[2],U=Q[6],q=Q[10],F=$+X+q;if(F>0){let N=0.5/Math.sqrt(F+1);this._w=0.25/N,this._x=(U-Y)*N,this._y=(K-H)*N,this._z=(W-Z)*N}else if($>X&&$>q){let N=2*Math.sqrt(1+$-X-q);this._w=(U-Y)/N,this._x=0.25*N,this._y=(Z+W)/N,this._z=(K+H)/N}else if(X>q){let N=2*Math.sqrt(1+X-$-q);this._w=(K-H)/N,this._x=(Z+W)/N,this._y=0.25*N,this._z=(Y+U)/N}else{let N=2*Math.sqrt(1+q-$-X);this._w=(W-Z)/N,this._x=(K+H)/N,this._y=(Y+U)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(s0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=Q._x,Y=Q._y,H=Q._z,U=Q._w;return this._x=$*U+W*X+Z*H-K*Y,this._y=Z*U+W*Y+K*X-$*H,this._z=K*U+W*H+$*Y-Z*X,this._w=W*U-$*X-Z*Y-K*H,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,X=this.dot(J);if(X<0)$=-$,Z=-Z,K=-K,W=-W,X=-X;let Y=1-Q;if(X<0.9995){let H=Math.acos(X),U=Math.sin(H);Y=Math.sin(Y*H)/U,Q=Math.sin(Q*H)/U,this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+K*Q,this._w=this._w*Y+W*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+K*Q,this._w=this._w*Y+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class p{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(kZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(kZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,X=J.z,Y=J.w,H=2*(W*Z-X*$),U=2*(X*Q-K*Z),q=2*(K*$-W*Q);return this.x=Q+Y*H+W*q-X*U,this.y=$+Y*U+X*H-K*q,this.z=Z+Y*q+K*U-W*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,X=Q.y,Y=Q.z;return this.x=Z*Y-K*X,this.y=K*W-$*Y,this.z=$*X-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return h6.copy(this).projectOnVector(J),this.sub(h6)}reflect(J){return this.sub(h6.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(s0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var h6=new p,kZ=new w9;class v0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,X,Y,H){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,Y,H)}set(J,Q,$,Z,K,W,X,Y,H){let U=this.elements;return U[0]=J,U[1]=Z,U[2]=X,U[3]=Q,U[4]=K,U[5]=Y,U[6]=$,U[7]=W,U[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[3],Y=$[6],H=$[1],U=$[4],q=$[7],F=$[2],N=$[5],O=$[8],V=Z[0],M=Z[3],E=Z[6],D=Z[1],I=Z[4],P=Z[7],z=Z[2],A=Z[5],w=Z[8];return K[0]=W*V+X*D+Y*z,K[3]=W*M+X*I+Y*A,K[6]=W*E+X*P+Y*w,K[1]=H*V+U*D+q*z,K[4]=H*M+U*I+q*A,K[7]=H*E+U*P+q*w,K[2]=F*V+N*D+O*z,K[5]=F*M+N*I+O*A,K[8]=F*E+N*P+O*w,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],H=J[7],U=J[8];return Q*W*U-Q*X*H-$*K*U+$*X*Y+Z*K*H-Z*W*Y}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],H=J[7],U=J[8],q=U*W-X*H,F=X*Y-U*K,N=H*K-W*Y,O=Q*q+$*F+Z*N;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/O;return J[0]=q*V,J[1]=(Z*H-U*$)*V,J[2]=(X*$-Z*W)*V,J[3]=F*V,J[4]=(U*Q-Z*Y)*V,J[5]=(Z*K-X*Q)*V,J[6]=N*V,J[7]=($*Y-H*Q)*V,J[8]=(W*Q-$*K)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,X){let Y=Math.cos(K),H=Math.sin(K);return this.set($*Y,$*H,-$*(Y*W+H*X)+W+J,-Z*H,Z*Y,-Z*(-H*W+Y*X)+X+Q,0,0,1),this}scale(J,Q){return W9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(x6.makeScale(J,Q)),this}rotate(J){return W9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(x6.makeRotation(-J)),this}translate(J,Q){return W9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(x6.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var x6=new v0,VZ=new v0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),LZ=new v0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function FX(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,X){if(this.enabled===!1||W===X||!W||!X)return K;if(this.spaces[W].transfer==="srgb")K.r=M9(K.r),K.g=M9(K.g),K.b=M9(K.b);if(this.spaces[W].primaries!==this.spaces[X].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")K.r=w8(K.r),K.g=w8(K.g),K.b=w8(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,X){return K.copy(this.spaces[X].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:VZ,fromXYZ:LZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:VZ,fromXYZ:LZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var n0=FX();function M9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function w8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var H8;class G${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(H8===void 0)H8=C8("canvas");H8.width=J.width,H8.height=J.height;let Z=H8.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=H8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=C8("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=M9(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(M9(Q[$]/255)*255);else Q[$]=M9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return j0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var DX=0;class e8{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DX++}),this.uuid=Q8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,X=Z.length;W<X;W++)if(Z[W].isDataTexture)K.push(g6(Z[W].image));else K.push(g6(Z[W]))}else K=g6(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function g6(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return G$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return j0("Texture: Unable to serialize Texture."),{}}var OX=0,p6=new p;class BJ extends A9{constructor(J=BJ.DEFAULT_IMAGE,Q=BJ.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,X=1023,Y=1009,H=BJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:OX++}),this.uuid=Q8(),this.name="",this.source=new e8(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=H,this.format=X,this.internalFormat=null,this.type=Y,this.offset=new g0(0,0),this.repeat=new g0(1,1),this.center=new g0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new v0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(p6).x}get height(){return this.source.getSize(p6).y}get depth(){return this.source.getSize(p6).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){j0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){j0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}BJ.DEFAULT_IMAGE=null;BJ.DEFAULT_MAPPING=300;BJ.DEFAULT_ANISOTROPY=1;class HJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=s0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,X=0.1,Y=J.elements,H=Y[0],U=Y[4],q=Y[8],F=Y[1],N=Y[5],O=Y[9],V=Y[2],M=Y[6],E=Y[10];if(Math.abs(U-F)<0.01&&Math.abs(q-V)<0.01&&Math.abs(O-M)<0.01){if(Math.abs(U+F)<0.1&&Math.abs(q+V)<0.1&&Math.abs(O+M)<0.1&&Math.abs(H+N+E-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let I=(H+1)/2,P=(N+1)/2,z=(E+1)/2,A=(U+F)/4,w=(q+V)/4,G=(O+M)/4;if(I>P&&I>z)if(I<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(I),Z=A/$,K=w/$;else if(P>z)if(P<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(P),$=A/Z,K=G/Z;else if(z<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(z),$=w/K,Z=G/K;return this.set($,Z,K,Q),this}let D=Math.sqrt((M-O)*(M-O)+(q-V)*(q-V)+(F-U)*(F-U));if(Math.abs(D)<0.001)D=1;return this.x=(M-O)/D,this.y=(q-V)/D,this.z=(F-U)/D,this.w=Math.acos((H+N+E-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this.w=s0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this.w=s0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class N$ extends A9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new HJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new HJ(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new BJ({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,W=this.textures.length;K<W;K++){let X=this.textures[K],Y=X.images?X.images[0]:X.image;if(Y.width=J,Y.height=Q,Y.depth=$,X.isData3DTexture!==!0)X.isArrayTexture=Y.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new e8(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class uJ extends N${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class X6 extends BJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class q$ extends BJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class YJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,X,Y,H,U,q,F,N,O,V,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,X,Y,H,U,q,F,N,O,V,M)}set(J,Q,$,Z,K,W,X,Y,H,U,q,F,N,O,V,M){let E=this.elements;return E[0]=J,E[4]=Q,E[8]=$,E[12]=Z,E[1]=K,E[5]=W,E[9]=X,E[13]=Y,E[2]=H,E[6]=U,E[10]=q,E[14]=F,E[3]=N,E[7]=O,E[11]=V,E[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new YJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/U8.setFromMatrixColumn(J,0).length(),K=1/U8.setFromMatrixColumn(J,1).length(),W=1/U8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),X=Math.sin($),Y=Math.cos(Z),H=Math.sin(Z),U=Math.cos(K),q=Math.sin(K);if(J.order==="XYZ"){let F=W*U,N=W*q,O=X*U,V=X*q;Q[0]=Y*U,Q[4]=-Y*q,Q[8]=H,Q[1]=N+O*H,Q[5]=F-V*H,Q[9]=-X*Y,Q[2]=V-F*H,Q[6]=O+N*H,Q[10]=W*Y}else if(J.order==="YXZ"){let F=Y*U,N=Y*q,O=H*U,V=H*q;Q[0]=F+V*X,Q[4]=O*X-N,Q[8]=W*H,Q[1]=W*q,Q[5]=W*U,Q[9]=-X,Q[2]=N*X-O,Q[6]=V+F*X,Q[10]=W*Y}else if(J.order==="ZXY"){let F=Y*U,N=Y*q,O=H*U,V=H*q;Q[0]=F-V*X,Q[4]=-W*q,Q[8]=O+N*X,Q[1]=N+O*X,Q[5]=W*U,Q[9]=V-F*X,Q[2]=-W*H,Q[6]=X,Q[10]=W*Y}else if(J.order==="ZYX"){let F=W*U,N=W*q,O=X*U,V=X*q;Q[0]=Y*U,Q[4]=O*H-N,Q[8]=F*H+V,Q[1]=Y*q,Q[5]=V*H+F,Q[9]=N*H-O,Q[2]=-H,Q[6]=X*Y,Q[10]=W*Y}else if(J.order==="YZX"){let F=W*Y,N=W*H,O=X*Y,V=X*H;Q[0]=Y*U,Q[4]=V-F*q,Q[8]=O*q+N,Q[1]=q,Q[5]=W*U,Q[9]=-X*U,Q[2]=-H*U,Q[6]=N*q+O,Q[10]=F-V*q}else if(J.order==="XZY"){let F=W*Y,N=W*H,O=X*Y,V=X*H;Q[0]=Y*U,Q[4]=-q,Q[8]=H*U,Q[1]=F*q+V,Q[5]=W*U,Q[9]=N*q-O,Q[2]=O*q-N,Q[6]=X*U,Q[10]=V*q+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(RX,J,kX)}lookAt(J,Q,$){let Z=this.elements;if(hJ.subVectors(J,Q),hJ.lengthSq()===0)hJ.z=1;if(hJ.normalize(),j9.crossVectors($,hJ),j9.lengthSq()===0){if(Math.abs($.z)===1)hJ.x+=0.0001;else hJ.z+=0.0001;hJ.normalize(),j9.crossVectors($,hJ)}return j9.normalize(),E7.crossVectors(hJ,j9),Z[0]=j9.x,Z[4]=E7.x,Z[8]=hJ.x,Z[1]=j9.y,Z[5]=E7.y,Z[9]=hJ.y,Z[2]=j9.z,Z[6]=E7.z,Z[10]=hJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],X=$[4],Y=$[8],H=$[12],U=$[1],q=$[5],F=$[9],N=$[13],O=$[2],V=$[6],M=$[10],E=$[14],D=$[3],I=$[7],P=$[11],z=$[15],A=Z[0],w=Z[4],G=Z[8],L=Z[12],C=Z[1],j=Z[5],S=Z[9],x=Z[13],v=Z[2],b=Z[6],n=Z[10],u=Z[14],f=Z[3],r=Z[7],d=Z[11],a=Z[15];return K[0]=W*A+X*C+Y*v+H*f,K[4]=W*w+X*j+Y*b+H*r,K[8]=W*G+X*S+Y*n+H*d,K[12]=W*L+X*x+Y*u+H*a,K[1]=U*A+q*C+F*v+N*f,K[5]=U*w+q*j+F*b+N*r,K[9]=U*G+q*S+F*n+N*d,K[13]=U*L+q*x+F*u+N*a,K[2]=O*A+V*C+M*v+E*f,K[6]=O*w+V*j+M*b+E*r,K[10]=O*G+V*S+M*n+E*d,K[14]=O*L+V*x+M*u+E*a,K[3]=D*A+I*C+P*v+z*f,K[7]=D*w+I*j+P*b+z*r,K[11]=D*G+I*S+P*n+z*d,K[15]=D*L+I*x+P*u+z*a,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],X=J[5],Y=J[9],H=J[13],U=J[2],q=J[6],F=J[10],N=J[14],O=J[3],V=J[7],M=J[11],E=J[15],D=Y*N-H*F,I=X*N-H*q,P=X*F-Y*q,z=W*N-H*U,A=W*F-Y*U,w=W*q-X*U;return Q*(V*D-M*I+E*P)-$*(O*D-M*z+E*A)+Z*(O*I-V*z+E*w)-K*(O*P-V*A+M*w)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],X=J[9],Y=J[2],H=J[6],U=J[10];return Q*(W*U-X*H)-$*(K*U-X*Y)+Z*(K*H-W*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],X=J[5],Y=J[6],H=J[7],U=J[8],q=J[9],F=J[10],N=J[11],O=J[12],V=J[13],M=J[14],E=J[15],D=Q*X-$*W,I=Q*Y-Z*W,P=Q*H-K*W,z=$*Y-Z*X,A=$*H-K*X,w=Z*H-K*Y,G=U*V-q*O,L=U*M-F*O,C=U*E-N*O,j=q*M-F*V,S=q*E-N*V,x=F*E-N*M,v=D*x-I*S+P*j+z*C-A*L+w*G;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/v;return J[0]=(X*x-Y*S+H*j)*b,J[1]=(Z*S-$*x-K*j)*b,J[2]=(V*w-M*A+E*z)*b,J[3]=(F*A-q*w-N*z)*b,J[4]=(Y*C-W*x-H*L)*b,J[5]=(Q*x-Z*C+K*L)*b,J[6]=(M*P-O*w-E*I)*b,J[7]=(U*w-F*P+N*I)*b,J[8]=(W*S-X*C+H*G)*b,J[9]=($*C-Q*S-K*G)*b,J[10]=(O*A-V*P+E*D)*b,J[11]=(q*P-U*A-N*D)*b,J[12]=(X*L-W*j-Y*G)*b,J[13]=(Q*j-$*L+Z*G)*b,J[14]=(V*I-O*z-M*D)*b,J[15]=(U*z-q*I+F*D)*b,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,X=J.y,Y=J.z,H=K*W,U=K*X;return this.set(H*W+$,H*X-Z*Y,H*Y+Z*X,0,H*X+Z*Y,U*X+$,U*Y-Z*W,0,H*Y-Z*X,U*Y+Z*W,K*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,X=Q._z,Y=Q._w,H=K+K,U=W+W,q=X+X,F=K*H,N=K*U,O=K*q,V=W*U,M=W*q,E=X*q,D=Y*H,I=Y*U,P=Y*q,z=$.x,A=$.y,w=$.z;return Z[0]=(1-(V+E))*z,Z[1]=(N+P)*z,Z[2]=(O-I)*z,Z[3]=0,Z[4]=(N-P)*A,Z[5]=(1-(F+E))*A,Z[6]=(M+D)*A,Z[7]=0,Z[8]=(O+I)*w,Z[9]=(M-D)*w,Z[10]=(1-(F+V))*w,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=U8.set(Z[0],Z[1],Z[2]).length(),X=U8.set(Z[4],Z[5],Z[6]).length(),Y=U8.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;iJ.copy(this);let H=1/W,U=1/X,q=1/Y;return iJ.elements[0]*=H,iJ.elements[1]*=H,iJ.elements[2]*=H,iJ.elements[4]*=U,iJ.elements[5]*=U,iJ.elements[6]*=U,iJ.elements[8]*=q,iJ.elements[9]*=q,iJ.elements[10]*=q,Q.setFromRotationMatrix(iJ),$.x=W,$.y=X,$.z=Y,this}makePerspective(J,Q,$,Z,K,W,X=2000,Y=!1){let H=this.elements,U=2*K/(Q-J),q=2*K/($-Z),F=(Q+J)/(Q-J),N=($+Z)/($-Z),O,V;if(Y)O=K/(W-K),V=W*K/(W-K);else if(X===2000)O=-(W+K)/(W-K),V=-2*W*K/(W-K);else if(X===2001)O=-W/(W-K),V=-W*K/(W-K);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return H[0]=U,H[4]=0,H[8]=F,H[12]=0,H[1]=0,H[5]=q,H[9]=N,H[13]=0,H[2]=0,H[6]=0,H[10]=O,H[14]=V,H[3]=0,H[7]=0,H[11]=-1,H[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,X=2000,Y=!1){let H=this.elements,U=2/(Q-J),q=2/($-Z),F=-(Q+J)/(Q-J),N=-($+Z)/($-Z),O,V;if(Y)O=1/(W-K),V=W/(W-K);else if(X===2000)O=-2/(W-K),V=-(W+K)/(W-K);else if(X===2001)O=-1/(W-K),V=-K/(W-K);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return H[0]=U,H[4]=0,H[8]=0,H[12]=F,H[1]=0,H[5]=q,H[9]=0,H[13]=N,H[2]=0,H[6]=0,H[10]=O,H[14]=V,H[3]=0,H[7]=0,H[11]=0,H[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var U8=new p,iJ=new YJ,RX=new p(0,0,0),kX=new p(1,1,1),j9=new p,E7=new p,hJ=new p,MZ=new YJ,BZ=new w9;class b9{constructor(J=0,Q=0,$=0,Z=b9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],X=Z[8],Y=Z[1],H=Z[5],U=Z[9],q=Z[2],F=Z[6],N=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(s0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,N),this._z=Math.atan2(-W,K);else this._x=Math.atan2(F,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-s0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(X,N),this._z=Math.atan2(Y,H);else this._y=Math.atan2(-q,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(s0(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-q,N),this._z=Math.atan2(-W,H);else this._y=0,this._z=Math.atan2(Y,K);break;case"ZYX":if(this._y=Math.asin(-s0(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(F,N),this._z=Math.atan2(Y,K);else this._x=0,this._z=Math.atan2(-W,H);break;case"YZX":if(this._z=Math.asin(s0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,H),this._y=Math.atan2(-q,K);else this._x=0,this._y=Math.atan2(X,N);break;case"XZY":if(this._z=Math.asin(-s0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(F,H),this._y=Math.atan2(X,K);else this._x=Math.atan2(-U,N),this._y=0;break;default:j0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return MZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(MZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return BZ.setFromEuler(this),this.setFromQuaternion(BZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}b9.DEFAULT_ORDER="XYZ";class Y6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var VX=0,zZ=new p,G8=new w9,D9=new YJ,F7=new p,x8=new p,LX=new p,MX=new w9,IZ=new p(1,0,0),AZ=new p(0,1,0),wZ=new p(0,0,1),CZ={type:"added"},BX={type:"removed"},N8={type:"childadded",child:null},m6={type:"childremoved",child:null},l6=!0,d6=!0;class gJ extends A9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:VX++}),this.uuid=Q8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gJ.DEFAULT_UP.clone();let J=new p,Q=new b9,$=new w9,Z=new p(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new YJ},normalMatrix:{value:new v0}}),this.matrix=new YJ,this.matrixWorld=new YJ,this.matrixAutoUpdate=l6,this.matrixWorldAutoUpdate=d6,this.matrixWorldNeedsUpdate=!1,this.layers=new Y6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return G8.setFromAxisAngle(J,Q),this.quaternion.multiply(G8),this}rotateOnWorldAxis(J,Q){return G8.setFromAxisAngle(J,Q),this.quaternion.premultiply(G8),this}rotateX(J){return this.rotateOnAxis(IZ,J)}rotateY(J){return this.rotateOnAxis(AZ,J)}rotateZ(J){return this.rotateOnAxis(wZ,J)}translateOnAxis(J,Q){return zZ.copy(J).applyQuaternion(this.quaternion),this.position.add(zZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(IZ,J)}translateY(J){return this.translateOnAxis(AZ,J)}translateZ(J){return this.translateOnAxis(wZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(D9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)F7.copy(J);else F7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),x8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)D9.lookAt(x8,F7,this.up);else D9.lookAt(F7,x8,this.up);if(this.quaternion.setFromRotationMatrix(D9),Z)D9.extractRotation(Z.matrixWorld),G8.setFromRotationMatrix(D9),this.quaternion.premultiply(G8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return S0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(CZ),N8.child=J,this.dispatchEvent(N8),N8.child=null;else S0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(BX),m6.child=J,this.dispatchEvent(m6),m6.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),D9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),D9.multiply(J.parent.matrixWorld);return J.applyMatrix4(D9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(CZ),N8.child=J,this.dispatchEvent(N8),N8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x8,J,LX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x8,MX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,X=K.length;W<X;W++)K[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((X)=>({...X})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(X,Y){if(X[Y.uuid]===void 0)X[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let Y=X.shapes;if(Array.isArray(Y))for(let H=0,U=Y.length;H<U;H++){let q=Y[H];K(J.shapes,q)}else K(J.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let Y=0,H=this.material.length;Y<H;Y++)X.push(K(J.materials,this.material[Y]));Z.material=X}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let X=0;X<this.children.length;X++)Z.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let X=0;X<this.animations.length;X++){let Y=this.animations[X];Z.animations.push(K(J.animations,Y))}}if(Q){let X=W(J.geometries),Y=W(J.materials),H=W(J.textures),U=W(J.images),q=W(J.shapes),F=W(J.skeletons),N=W(J.animations),O=W(J.nodes);if(X.length>0)$.geometries=X;if(Y.length>0)$.materials=Y;if(H.length>0)$.textures=H;if(U.length>0)$.images=U;if(q.length>0)$.shapes=q;if(F.length>0)$.skeletons=F;if(N.length>0)$.animations=N;if(O.length>0)$.nodes=O}return $.object=Z,$;function W(X){let Y=[];for(let H in X){let U=X[H];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return W9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),l6}static set DEFAULT_MATRIX_AUTO_UPDATE(J){W9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),l6=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return W9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),d6}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){W9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),d6=J}}gJ.DEFAULT_UP=new p(0,1,0);class L9 extends gJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var zX={type:"move"};class J7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new L9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new L9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new p,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new p;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new L9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new p,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new p,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,X=this._targetRay,Y=this._grip,H=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(H&&J.hand){W=!0;for(let V of J.hand.values()){let M=Q.getJointPose(V,$),E=this._getHandJoint(H,V);if(M!==null)E.matrix.fromArray(M.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=M.radius;E.visible=M!==null}let U=H.joints["index-finger-tip"],q=H.joints["thumb-tip"],F=U.position.distanceTo(q.position),N=0.02,O=0.005;if(H.inputState.pinching&&F>N+O)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&F<=N-O)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(X!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(zX)}}}if(X!==null)X.visible=Z!==null;if(Y!==null)Y.visible=K!==null;if(H!==null)H.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new L9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var tK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oJ={h:0,s:0,l:0},u9={h:0,s:0,l:0};function u6(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class h0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,n0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=n0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,n0.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=n0.workingColorSpace){if(J=EX(J,1),Q=s0(Q,0,1),$=s0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=u6(W,K,J+0.3333333333333333),this.g=u6(W,K,J),this.b=u6(W,K,J-0.3333333333333333)}return n0.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)j0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],X=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(X))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:j0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else j0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=tK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else j0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=M9(J.r),this.g=M9(J.g),this.b=M9(J.b),this}copyLinearToSRGB(J){return this.r=w8(J.r),this.g=w8(J.g),this.b=w8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return n0.workingToColorSpace(_J.copy(this),J),Math.round(s0(_J.r*255,0,255))*65536+Math.round(s0(_J.g*255,0,255))*256+Math.round(s0(_J.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=n0.workingColorSpace){n0.workingToColorSpace(_J.copy(this),Q);let{r:$,g:Z,b:K}=_J,W=Math.max($,Z,K),X=Math.min($,Z,K),Y,H,U=(X+W)/2;if(X===W)Y=0,H=0;else{let q=W-X;switch(H=U<=0.5?q/(W+X):q/(2-W-X),W){case $:Y=(Z-K)/q+(Z<K?6:0);break;case Z:Y=(K-$)/q+2;break;case K:Y=($-Z)/q+4;break}Y/=6}return J.h=Y,J.s=H,J.l=U,J}getRGB(J,Q=n0.workingColorSpace){return n0.workingToColorSpace(_J.copy(this),Q),J.r=_J.r,J.g=_J.g,J.b=_J.b,J}getStyle(J="srgb"){n0.workingToColorSpace(_J.copy(this),J);let{r:Q,g:$,b:Z}=_J;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(oJ),this.setHSL(oJ.h+J,oJ.s+Q,oJ.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(oJ),J.getHSL(u9),oJ.s===0)oJ.h=u9.h;if(u9.s===0)u9.h=oJ.h;let $=b6(oJ.h,u9.h,Q),Z=b6(oJ.s,u9.s,Q),K=b6(oJ.l,u9.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var _J=new h0;h0.NAMES=tK;class H6 extends gJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new b9,this.environmentIntensity=1,this.environmentRotation=new b9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var aJ=new p,O9=new p,c6=new p,R9=new p,q8=new p,E8=new p,PZ=new p,n6=new p,s6=new p,i6=new p,o6=new HJ,a6=new HJ,r6=new HJ;class K9{constructor(J=new p,Q=new p,$=new p){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),aJ.subVectors(J,Q),Z.cross(aJ);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){aJ.subVectors(Z,Q),O9.subVectors($,Q),c6.subVectors(J,Q);let W=aJ.dot(aJ),X=aJ.dot(O9),Y=aJ.dot(c6),H=O9.dot(O9),U=O9.dot(c6),q=W*H-X*X;if(q===0)return K.set(0,0,0),null;let F=1/q,N=(H*Y-X*U)*F,O=(W*U-X*Y)*F;return K.set(1-N-O,O,N)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,R9)===null)return!1;return R9.x>=0&&R9.y>=0&&R9.x+R9.y<=1}static getInterpolation(J,Q,$,Z,K,W,X,Y){if(this.getBarycoord(J,Q,$,Z,R9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(K,R9.x),Y.addScaledVector(W,R9.y),Y.addScaledVector(X,R9.z),Y}static getInterpolatedAttribute(J,Q,$,Z,K,W){return o6.setScalar(0),a6.setScalar(0),r6.setScalar(0),o6.fromBufferAttribute(J,Q),a6.fromBufferAttribute(J,$),r6.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(o6,K.x),W.addScaledVector(a6,K.y),W.addScaledVector(r6,K.z),W}static isFrontFacing(J,Q,$,Z){return aJ.subVectors($,Q),O9.subVectors(J,Q),aJ.cross(O9).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return aJ.subVectors(this.c,this.b),O9.subVectors(this.a,this.b),aJ.cross(O9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return K9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return K9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return K9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return K9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return K9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,X;q8.subVectors(Z,$),E8.subVectors(K,$),n6.subVectors(J,$);let Y=q8.dot(n6),H=E8.dot(n6);if(Y<=0&&H<=0)return Q.copy($);s6.subVectors(J,Z);let U=q8.dot(s6),q=E8.dot(s6);if(U>=0&&q<=U)return Q.copy(Z);let F=Y*q-U*H;if(F<=0&&Y>=0&&U<=0&&Y-U>0)return W=Y/(Y-U),Q.copy($).addScaledVector(q8,W);i6.subVectors(J,K);let N=q8.dot(i6),O=E8.dot(i6);if(O>=0&&N<=O)return Q.copy(K);let V=N*H-Y*O;if(V<=0&&H>=0&&O<=0)return X=H/(H-O),Q.copy($).addScaledVector(E8,X);let M=U*O-N*q;if(M<=0&&q-U>=0&&N-O>=0)return PZ.subVectors(K,Z),X=(q-U)/(q-U+(N-O)),Q.copy(Z).addScaledVector(PZ,X);let E=1/(M+V+F);return W=V*E,X=F*E,Q.copy($).addScaledVector(q8,W).addScaledVector(E8,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class $8{constructor(J=new p(1/0,1/0,1/0),Q=new p(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(rJ.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(rJ.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=rJ.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,X=K.count;W<X;W++){if(J.isMesh===!0)J.getVertexPosition(W,rJ);else rJ.fromBufferAttribute(K,W);rJ.applyMatrix4(J.matrixWorld),this.expandByPoint(rJ)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();D7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();D7.copy($.boundingBox)}D7.applyMatrix4(J.matrixWorld),this.union(D7)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,rJ),rJ.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(g8),O7.subVectors(this.max,g8),F8.subVectors(J.a,g8),D8.subVectors(J.b,g8),O8.subVectors(J.c,g8),!t6(IX,F8,D8,O8,O7))return!1;y9.subVectors(D8,F8),v9.subVectors(O8,D8),c9.subVectors(F8,O8);let Q=[0,-y9.z,y9.y,0,-v9.z,v9.y,0,-c9.z,c9.y,y9.z,0,-y9.x,v9.z,0,-v9.x,c9.z,0,-c9.x,-y9.y,y9.x,0,-v9.y,v9.x,0,-c9.y,c9.x,0];if(!t6(Q,F8,D8,O8,O7))return!1;return R7.crossVectors(y9,v9),Q=[R7.x,R7.y,R7.z],t6(Q,F8,D8,O8,O7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,rJ).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(rJ).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return k9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),k9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),k9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),k9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),k9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),k9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),k9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),k9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(k9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var k9=[new p,new p,new p,new p,new p,new p,new p,new p],rJ=new p,D7=new $8,F8=new p,D8=new p,O8=new p,y9=new p,v9=new p,c9=new p,g8=new p,O7=new p,R7=new p,n9=new p,IX=[1,0,0,0,1,0,0,0,1];function t6(J,Q,$,Z,K){for(let W=0,X=J.length-3;W<=X;W+=3){n9.fromArray(J,W);let Y=K.x*Math.abs(n9.x)+K.y*Math.abs(n9.y)+K.z*Math.abs(n9.z),H=Q.dot(n9),U=$.dot(n9),q=Z.dot(n9);if(Math.max(-Math.max(H,U,q),Math.min(H,U,q))>Y)return!1}return!0}var DJ=new p,k7=new g0,AX=0;class X9 extends A9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:AX++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?W6(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)k7.fromBufferAttribute(this,Q),k7.applyMatrix3(J),this.setXY(Q,k7.x,k7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)DJ.fromBufferAttribute(this,Q),DJ.applyMatrix3(J),this.setXYZ(Q,DJ.x,DJ.y,DJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)DJ.fromBufferAttribute(this,Q),DJ.applyMatrix4(J),this.setXYZ(Q,DJ.x,DJ.y,DJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)DJ.fromBufferAttribute(this,Q),DJ.applyNormalMatrix(J),this.setXYZ(Q,DJ.x,DJ.y,DJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)DJ.fromBufferAttribute(this,Q),DJ.transformDirection(J),this.setXYZ(Q,DJ.x,DJ.y,DJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):aK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):rK(J,this.array)}}class U6 extends X9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class G6 extends X9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class LJ extends X9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var wX=new $8,p8=new p,e6=new p;class Z8{constructor(J=new p,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else wX.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;p8.subVectors(J,this.center);let Q=p8.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(p8,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else e6.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(p8.copy(J.center).add(e6)),this.expandByPoint(p8.copy(J.center).sub(e6));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var CX=0,lJ=new YJ,JQ=new gJ,R8=new p,xJ=new $8,m8=new $8,Q9=new p,V7=new p,L7=new p;class vJ extends A9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CX++}),this.uuid=Q8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((GX(J))?G6:U6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new v0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return lJ.makeRotationFromQuaternion(J),this.applyMatrix4(lJ),this}rotateX(J){return lJ.makeRotationX(J),this.applyMatrix4(lJ),this}rotateY(J){return lJ.makeRotationY(J),this.applyMatrix4(lJ),this}rotateZ(J){return lJ.makeRotationZ(J),this.applyMatrix4(lJ),this}translate(J,Q,$){return lJ.makeTranslation(J,Q,$),this.applyMatrix4(lJ),this}scale(J,Q,$){return lJ.makeScale(J,Q,$),this.applyMatrix4(lJ),this}lookAt(J){return JQ.lookAt(J),JQ.updateMatrix(),this.applyMatrix4(JQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(R8).negate(),this.translate(R8.x,R8.y,R8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new LJ($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)j0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new $8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){S0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new p(-1/0,-1/0,-1/0),new p(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(xJ.setFromBufferAttribute(K),this.morphTargetsRelative)V7.addVectors(this.boundingBox.min,xJ.min),L7.addVectors(this.boundingBox.max,xJ.max),this.boundingBox.expandByPoint(V7),this.boundingBox.expandByPoint(L7);else this.boundingBox.expandByPoint(xJ.min),this.boundingBox.expandByPoint(xJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))S0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Z8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){S0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new p,1/0);return}if(J){let $=this.boundingSphere.center;if(xJ.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K];if(m8.setFromBufferAttribute(X),this.morphTargetsRelative)V7.addVectors(xJ.min,m8.min),L7.addVectors(xJ.max,m8.max),xJ.expandByPoint(V7),xJ.expandByPoint(L7);else xJ.expandByPoint(m8.min),xJ.expandByPoint(m8.max)}xJ.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)Q9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(Q9));if(Q)for(let K=0,W=Q.length;K<W;K++){let X=Q[K],Y=this.morphTargetsRelative;for(let H=0,U=X.count;H<U;H++){if(Q9.fromBufferAttribute(X,H),Y)R8.fromBufferAttribute(J,H),Q9.add(R8);Z=Math.max(Z,$.distanceToSquared(Q9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))S0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){S0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new X9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let X=[],Y=[],H=new Uint8Array($.count);for(let L=0;L<$.count;L++)X[L]=new p,Y[L]=new p;let U=new p,q=new p,F=new p,N=new g0,O=new g0,V=new g0,M=new p,E=new p;function D(L,C,j){H[L]=H[C]=H[j]=1,U.fromBufferAttribute($,L),q.fromBufferAttribute($,C),F.fromBufferAttribute($,j),N.fromBufferAttribute(K,L),O.fromBufferAttribute(K,C),V.fromBufferAttribute(K,j),q.sub(U),F.sub(U),O.sub(N),V.sub(N);let S=1/(O.x*V.y-V.x*O.y);if(!isFinite(S))return;M.copy(q).multiplyScalar(V.y).addScaledVector(F,-O.y).multiplyScalar(S),E.copy(F).multiplyScalar(O.x).addScaledVector(q,-V.x).multiplyScalar(S),X[L].add(M),X[C].add(M),X[j].add(M),Y[L].add(E),Y[C].add(E),Y[j].add(E)}let I=this.groups;if(I.length===0)I=[{start:0,count:J.count}];for(let L=0,C=I.length;L<C;++L){let j=I[L],S=j.start,x=j.count;for(let v=S,b=Math.min(J.count,S+x);v<b;v+=3)D(J.getX(v+0),J.getX(v+1),J.getX(v+2))}let P=new p,z=new p,A=new p,w=new p;function G(L){A.fromBufferAttribute(Z,L),w.copy(A);let C=X[L];if(P.copy(C),P.sub(A.multiplyScalar(A.dot(C))).normalize(),P.lengthSq()===0){if(Math.abs(w.x)<0.9)P.set(1,0,0);else P.set(0,1,0);P.crossVectors(w,P).normalize()}z.crossVectors(w,C);let S=z.dot(Y[L])<0?-1:1;W.setXYZW(L,P.x,P.y,P.z,S)}for(let L=0,C=$.count;L<C;++L)if(H[L])G(L);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new X9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let F=0,N=$.count;F<N;F++)$.setXYZ(F,0,0,0);let Z=new p,K=new p,W=new p,X=new p,Y=new p,H=new p,U=new p,q=new p;if(J)for(let F=0,N=J.count;F<N;F+=3){let O=J.getX(F+0),V=J.getX(F+1),M=J.getX(F+2);Z.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,V),W.fromBufferAttribute(Q,M),U.subVectors(W,K),q.subVectors(Z,K),U.cross(q),X.fromBufferAttribute($,O),Y.fromBufferAttribute($,V),H.fromBufferAttribute($,M),X.add(U),Y.add(U),H.add(U),$.setXYZ(O,X.x,X.y,X.z),$.setXYZ(V,Y.x,Y.y,Y.z),$.setXYZ(M,H.x,H.y,H.z)}else for(let F=0,N=Q.count;F<N;F+=3)Z.fromBufferAttribute(Q,F+0),K.fromBufferAttribute(Q,F+1),W.fromBufferAttribute(Q,F+2),U.subVectors(W,K),q.subVectors(Z,K),U.cross(q),$.setXYZ(F+0,U.x,U.y,U.z),$.setXYZ(F+1,U.x,U.y,U.z),$.setXYZ(F+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)Q9.fromBufferAttribute(J,Q),Q9.normalize(),J.setXYZ(Q,Q9.x,Q9.y,Q9.z)}toNonIndexed(){function J(X,Y){let{array:H,itemSize:U,normalized:q}=X,F=new H.constructor(Y.length*U),N=0,O=0;for(let V=0,M=Y.length;V<M;V++){if(X.isInterleavedBufferAttribute)N=Y[V]*X.data.stride+X.offset;else N=Y[V]*U;for(let E=0;E<U;E++)F[O++]=H[N++]}return new X9(F,U,q)}if(this.index===null)return j0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new vJ,$=this.index.array,Z=this.attributes;for(let X in Z){let Y=Z[X],H=J(Y,$);Q.setAttribute(X,H)}let K=this.morphAttributes;for(let X in K){let Y=[],H=K[X];for(let U=0,q=H.length;U<q;U++){let F=H[U],N=J(F,$);Y.push(N)}Q.morphAttributes[X]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let X=0,Y=W.length;X<Y;X++){let H=W[X];Q.addGroup(H.start,H.count,H.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let H in Y)if(Y[H]!==void 0)J[H]=Y[H];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let H=$[Y];J.data.attributes[Y]=H.toJSON(J.data)}let Z={},K=!1;for(let Y in this.morphAttributes){let H=this.morphAttributes[Y],U=[];for(let q=0,F=H.length;q<F;q++){let N=H[q];U.push(N.toJSON(J.data))}if(U.length>0)Z[Y]=U,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let H in Z){let U=Z[H];this.setAttribute(H,U.clone(Q))}let K=J.morphAttributes;for(let H in K){let U=[],q=K[H];for(let F=0,N=q.length;F<N;F++)U.push(q[F].clone(Q));this.morphAttributes[H]=U}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let H=0,U=W.length;H<U;H++){let q=W[H];this.addGroup(q.start,q.count,q.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class E${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Q8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,K=this.stride;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=_Z(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=_Z(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function _Z(J){if(J.buffer._uuid===void 0)J.buffer._uuid=Q8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var yJ=new p;class s8{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?W6(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)yJ.fromBufferAttribute(this,Q),yJ.applyMatrix4(J),this.setXYZ(Q,yJ.x,yJ.y,yJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)yJ.fromBufferAttribute(this,Q),yJ.applyNormalMatrix(J),this.setXYZ(Q,yJ.x,yJ.y,yJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)yJ.fromBufferAttribute(this,Q),yJ.transformDirection(J),this.setXYZ(Q,yJ.x,yJ.y,yJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=K,this}clone(J){if(J===void 0){n8("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return new X9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new s8(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){n8("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let K=0;K<this.itemSize;K++)Q.push(this.data.array[Z+K])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):aK(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):rK(J,this.data.array)}}var QQ=new p,PX=new p,_X=new v0;class Z9{constructor(J=new p(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=QQ.subVectors($,Q).cross(PX.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(QQ),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||_X.getNormalMatrix(J),Z=this.coplanarPoint(QQ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var TX=0;class C9 extends A9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:TX++}),this.uuid=Q8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new h0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){j0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){j0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let X in K){let Y=K[X];delete Y.metadata,W.push(Y)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new h0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new Z9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new g0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new g0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class v8 extends C9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new h0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var k8,l8=new p,V8=new p,L8=new p,M8=new g0,d8=new g0,eK=new YJ,M7=new p,u8=new p,B7=new p,TZ=new g0,$Q=new g0,SZ=new g0;class Q7 extends gJ{constructor(J=new v8){super();if(this.isSprite=!0,this.type="Sprite",k8===void 0){k8=new vJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new E$(Q,5);k8.setIndex([0,1,2,0,2,3]),k8.setAttribute("position",new s8($,3,0,!1)),k8.setAttribute("uv",new s8($,2,3,!1))}this.geometry=k8,this.material=J,this.center=new g0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)S0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(V8.setFromMatrixScale(this.matrixWorld),eK.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),L8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)V8.multiplyScalar(-L8.z);let $=this.material.rotation,Z,K;if($!==0)K=Math.cos($),Z=Math.sin($);let W=this.center;z7(M7.set(-0.5,-0.5,0),L8,W,V8,Z,K),z7(u8.set(0.5,-0.5,0),L8,W,V8,Z,K),z7(B7.set(0.5,0.5,0),L8,W,V8,Z,K),TZ.set(0,0),$Q.set(1,0),SZ.set(1,1);let X=J.ray.intersectTriangle(M7,u8,B7,!1,l8);if(X===null){if(z7(u8.set(-0.5,0.5,0),L8,W,V8,Z,K),$Q.set(0,1),X=J.ray.intersectTriangle(M7,B7,u8,!1,l8),X===null)return}let Y=J.ray.origin.distanceTo(l8);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:l8.clone(),uv:K9.getInterpolation(l8,M7,u8,B7,TZ,$Q,SZ,new g0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function z7(J,Q,$,Z,K,W){if(M8.subVectors(J,$).addScalar(0.5).multiply(Z),K!==void 0)d8.x=W*M8.x-K*M8.y,d8.y=K*M8.x+W*M8.y;else d8.copy(M8);J.copy(Q),J.x+=d8.x,J.y+=d8.y,J.applyMatrix4(eK)}var V9=new p,ZQ=new p,I7=new p,A7=new p;class $7{constructor(J=new p,Q=new p(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,V9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=V9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return V9.copy(this.origin).addScaledVector(this.direction,Q),V9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){ZQ.copy(J).add(Q).multiplyScalar(0.5),I7.copy(Q).sub(J).normalize(),A7.copy(this.origin).sub(ZQ);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(I7),X=A7.dot(this.direction),Y=-A7.dot(I7),H=A7.lengthSq(),U=Math.abs(1-W*W),q,F,N,O;if(U>0)if(q=W*Y-X,F=W*X-Y,O=K*U,q>=0)if(F>=-O)if(F<=O){let V=1/U;q*=V,F*=V,N=q*(q+W*F+2*X)+F*(W*q+F+2*Y)+H}else F=K,q=Math.max(0,-(W*F+X)),N=-q*q+F*(F+2*Y)+H;else F=-K,q=Math.max(0,-(W*F+X)),N=-q*q+F*(F+2*Y)+H;else if(F<=-O)q=Math.max(0,-(-W*K+X)),F=q>0?-K:Math.min(Math.max(-K,-Y),K),N=-q*q+F*(F+2*Y)+H;else if(F<=O)q=0,F=Math.min(Math.max(-K,-Y),K),N=F*(F+2*Y)+H;else q=Math.max(0,-(W*K+X)),F=q>0?K:Math.min(Math.max(-K,-Y),K),N=-q*q+F*(F+2*Y)+H;else F=W>0?-K:K,q=Math.max(0,-(W*F+X)),N=-q*q+F*(F+2*Y)+H;if($)$.copy(this.origin).addScaledVector(this.direction,q);if(Z)Z.copy(ZQ).addScaledVector(I7,F);return N}intersectSphere(J,Q){if(J.radius<0)return null;V9.subVectors(J.center,this.origin);let $=V9.dot(this.direction),Z=V9.dot(V9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),X=$-W,Y=$+W;if(Y<0)return null;if(X<0)return this.at(Y,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,X,Y,H=1/this.direction.x,U=1/this.direction.y,q=1/this.direction.z,F=this.origin;if(H>=0)$=(J.min.x-F.x)*H,Z=(J.max.x-F.x)*H;else $=(J.max.x-F.x)*H,Z=(J.min.x-F.x)*H;if(U>=0)K=(J.min.y-F.y)*U,W=(J.max.y-F.y)*U;else K=(J.max.y-F.y)*U,W=(J.min.y-F.y)*U;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(q>=0)X=(J.min.z-F.z)*q,Y=(J.max.z-F.z)*q;else X=(J.max.z-F.z)*q,Y=(J.min.z-F.z)*q;if($>Y||X>Z)return null;if(X>$||$!==$)$=X;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,V9)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,X=this.direction,Y=X.x,H=X.y,U=X.z,q=J.x-W.x,F=J.y-W.y,N=J.z-W.z,O=Q.x-W.x,V=Q.y-W.y,M=Q.z-W.z,E=$.x-W.x,D=$.y-W.y,I=$.z-W.z,P=Math.abs(Y),z=Math.abs(H),A=Math.abs(U),w,G,L,C,j,S,x,v,b,n,u,f;if(P>=z&&P>=A)if(L=Y,S=q,b=O,f=E,Y>=0)w=H,G=U,C=F,j=N,x=V,v=M,n=D,u=I;else w=U,G=H,C=N,j=F,x=M,v=V,n=I,u=D;else if(z>=A)if(L=H,S=F,b=V,f=D,H>=0)w=U,G=Y,C=N,j=q,x=M,v=O,n=I,u=E;else w=Y,G=U,C=q,j=N,x=O,v=M,n=E,u=I;else if(L=U,S=N,b=M,f=I,U>=0)w=Y,G=H,C=q,j=F,x=O,v=V,n=E,u=D;else w=H,G=Y,C=F,j=q,x=V,v=O,n=D,u=E;if(L===0)return null;let r=w/L,d=G/L,a=1/L,O0=C-r*S,D0=j-d*S,i=x-r*b,Q0=v-d*b,k0=n-r*f,A0=u-d*f,C0=k0*Q0-A0*i,L0=O0*A0-D0*k0,t0=i*D0-Q0*O0;if(Z){if(C0<0||L0<0||t0<0)return null}else if((C0<0||L0<0||t0<0)&&(C0>0||L0>0||t0>0))return null;let p0=C0+L0+t0;if(p0===0)return null;let f0=a*(C0*S+L0*b+t0*f);if(p0>0?f0<0:f0>0)return null;return this.at(f0/p0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class eJ extends C9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new h0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new b9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var jZ=new YJ,s9=new $7,w7=new Z8,yZ=new p,C7=new p,P7=new p,_7=new p,vZ=new p,fZ=new p,bZ=new p,T7=new g0,S7=new g0,j7=new g0,KQ=new HJ,y7=new HJ,hZ=new p,v7=new p;class MJ extends gJ{constructor(J=new vJ,Q=new eJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],W=Z.morphAttributes[J],X=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let Y=this.morphTargetInfluences;if(W&&Y){y7.setScalar(0);for(let H=0,U=W.length;H<U;H++){let q=Y[H];if(q===0)continue;if(KQ.fromBufferAttribute(W[H],Q),X)y7.addScaledVector(KQ,q);else y7.addScaledVector(KQ.sub($),q)}$.add(y7)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(w7.copy($.boundingSphere),w7.applyMatrix4(K),s9.copy(J.ray).recast(J.near),w7.containsPoint(s9.origin)===!1){if(s9.intersectSphere(w7,yZ)===null)return;if(s9.origin.distanceToSquared(yZ)>(J.far-J.near)**2)return}if(jZ.copy(K).invert(),s9.copy(J.ray).applyMatrix4(jZ),$.boundingBox!==null){if(s9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,s9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,X=K.index,Y=K.attributes.position,H=K.attributes.uv,U=K.attributes.uv1,q=K.attributes.normal,F=K.groups,N=K.drawRange;if(X!==null)if(Array.isArray(W))for(let O=0,V=F.length;O<V;O++){let M=F[O],E=W[M.materialIndex],D=Math.max(M.start,N.start),I=Math.min(X.count,Math.min(M.start+M.count,N.start+N.count));for(let P=D,z=I;P<z;P+=3){let A=X.getX(P),w=X.getX(P+1),G=X.getX(P+2);if(Z=f7(this,E,J,$,H,U,q,A,w,G),Z)Z.faceIndex=Math.floor(P/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let O=Math.max(0,N.start),V=Math.min(X.count,N.start+N.count);for(let M=O,E=V;M<E;M+=3){let D=X.getX(M),I=X.getX(M+1),P=X.getX(M+2);if(Z=f7(this,W,J,$,H,U,q,D,I,P),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}else if(Y!==void 0)if(Array.isArray(W))for(let O=0,V=F.length;O<V;O++){let M=F[O],E=W[M.materialIndex],D=Math.max(M.start,N.start),I=Math.min(Y.count,Math.min(M.start+M.count,N.start+N.count));for(let P=D,z=I;P<z;P+=3){let A=P,w=P+1,G=P+2;if(Z=f7(this,E,J,$,H,U,q,A,w,G),Z)Z.faceIndex=Math.floor(P/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let O=Math.max(0,N.start),V=Math.min(Y.count,N.start+N.count);for(let M=O,E=V;M<E;M+=3){let D=M,I=M+1,P=M+2;if(Z=f7(this,W,J,$,H,U,q,D,I,P),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}}}function SX(J,Q,$,Z,K,W,X,Y){let H;if(Q.side===1)H=Z.intersectTriangle(X,W,K,!0,Y);else H=Z.intersectTriangle(K,W,X,Q.side===0,Y);if(H===null)return null;v7.copy(Y),v7.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(v7);if(U<$.near||U>$.far)return null;return{distance:U,point:v7.clone(),object:J}}function f7(J,Q,$,Z,K,W,X,Y,H,U){J.getVertexAttribute("position",Y,C7),J.getVertexAttribute("position",H,P7),J.getVertexAttribute("position",U,_7);let q=SX(J,Q,$,Z,C7,P7,_7,hZ);if(q){let F=new p;if(K9.getBarycoord(hZ,C7,P7,_7,F),K)J.getVertexAttribute("uv",Y,T7),J.getVertexAttribute("uv",H,S7),J.getVertexAttribute("uv",U,j7),q.uv=new g0().addScaledVector(T7,F.x).addScaledVector(S7,F.y).addScaledVector(j7,F.z);if(W)J.getVertexAttribute("uv1",Y,T7),J.getVertexAttribute("uv1",H,S7),J.getVertexAttribute("uv1",U,j7),q.uv1=new g0().addScaledVector(T7,F.x).addScaledVector(S7,F.y).addScaledVector(j7,F.z);if(X){if(J.getVertexAttribute("normal",Y,vZ),J.getVertexAttribute("normal",H,fZ),J.getVertexAttribute("normal",U,bZ),q.normal=new p().addScaledVector(vZ,F.x).addScaledVector(fZ,F.y).addScaledVector(bZ,F.z),q.normal.dot(Z.direction)>0)q.normal.multiplyScalar(-1)}let N={a:Y,b:H,c:U,normal:new p,materialIndex:0};K9.getNormal(C7,P7,_7,N.normal),q.face=N,q.barycoord=F}return q}class F$ extends BJ{constructor(J=null,Q=1,$=1,Z,K,W,X,Y,H=1003,U=1003,q,F){super(null,W,X,Y,H,U,Z,K,q,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var i9=new Z8,jX=new g0(0.5,0.5),b7=new p;class _8{constructor(J=new Z9,Q=new Z9,$=new Z9,Z=new Z9,K=new Z9,W=new Z9){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(Z),X[4].copy(K),X[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],X=K[1],Y=K[2],H=K[3],U=K[4],q=K[5],F=K[6],N=K[7],O=K[8],V=K[9],M=K[10],E=K[11],D=K[12],I=K[13],P=K[14],z=K[15];if(Z[0].setComponents(H-W,N-U,E-O,z-D).normalize(),Z[1].setComponents(H+W,N+U,E+O,z+D).normalize(),Z[2].setComponents(H+X,N+q,E+V,z+I).normalize(),Z[3].setComponents(H-X,N-q,E-V,z-I).normalize(),$)Z[4].setComponents(Y,F,M,P).normalize(),Z[5].setComponents(H-Y,N-F,E-M,z-P).normalize();else if(Z[4].setComponents(H-Y,N-F,E-M,z-P).normalize(),Q===2000)Z[5].setComponents(H+Y,N+F,E+M,z+P).normalize();else if(Q===2001)Z[5].setComponents(Y,F,M,P).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();i9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();i9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(i9)}intersectsSprite(J){i9.center.set(0,0,0);let Q=jX.distanceTo(J.center);return i9.radius=0.7071067811865476+Q,i9.applyMatrix4(J.matrixWorld),this.intersectsSphere(i9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(b7.x=Z.normal.x>0?J.max.x:J.min.x,b7.y=Z.normal.y>0?J.max.y:J.min.y,b7.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(b7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var xZ=new YJ;class N6{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(xZ.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new _8;$[Z].setFromProjectionMatrix(xZ,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new _8;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new N6().copy(this)}}class Z7 extends C9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new h0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var s7=new p,i7=new p,gZ=new YJ,c8=new $7,h7=new Z8,WQ=new p,pZ=new p;class D$ extends gJ{constructor(J=new vJ,Q=new Z7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let Z=1,K=Q.count;Z<K;Z++)s7.fromBufferAttribute(Q,Z-1),i7.fromBufferAttribute(Q,Z),$[Z]=$[Z-1],$[Z]+=s7.distanceTo(i7);J.setAttribute("lineDistance",new LJ($,1))}else j0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Line.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(h7.copy($.boundingSphere),h7.applyMatrix4(Z),h7.radius+=K,J.ray.intersectsSphere(h7)===!1)return;gZ.copy(Z).invert(),c8.copy(J.ray).applyMatrix4(gZ);let X=K/Z.getMaxScaleOnAxis(),Y=X*X,H=this.isLineSegments?2:1,U=$.index,F=$.attributes.position;if(U!==null){let N=Math.max(0,W.start),O=Math.min(U.count,W.start+W.count);for(let V=N,M=O-1;V<M;V+=H){let E=U.getX(V),D=U.getX(V+1),I=x7(this,J,c8,Y,E,D,V);if(I)Q.push(I)}if(this.isLineLoop){let V=U.getX(O-1),M=U.getX(N),E=x7(this,J,c8,Y,V,M,O-1);if(E)Q.push(E)}}else{let N=Math.max(0,W.start),O=Math.min(F.count,W.start+W.count);for(let V=N,M=O-1;V<M;V+=H){let E=x7(this,J,c8,Y,V,V+1,V);if(E)Q.push(E)}if(this.isLineLoop){let V=x7(this,J,c8,Y,O-1,N,O-1);if(V)Q.push(V)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}}function x7(J,Q,$,Z,K,W,X){let Y=J.geometry.attributes.position;if(s7.fromBufferAttribute(Y,K),i7.fromBufferAttribute(Y,W),$.distanceSqToSegment(s7,i7,WQ,pZ)>Z)return;WQ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(WQ);if(U<Q.near||U>Q.far)return;return{distance:U,point:pZ.clone().applyMatrix4(J.matrixWorld),index:X,face:null,faceIndex:null,barycoord:null,object:J}}var mZ=new p,lZ=new p;class q6 extends D${constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let Z=0,K=Q.count;Z<K;Z+=2)mZ.fromBufferAttribute(Q,Z),lZ.fromBufferAttribute(Q,Z+1),$[Z]=Z===0?0:$[Z-1],$[Z+1]=$[Z]+mZ.distanceTo(lZ);J.setAttribute("lineDistance",new LJ($,1))}else j0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class K7 extends C9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new h0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var dZ=new YJ,XQ=new $7,g7=new Z8,p7=new p;class E6 extends gJ{constructor(J=new vJ,Q=new K7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,K=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(g7.copy($.boundingSphere),g7.applyMatrix4(Z),g7.radius+=K,J.ray.intersectsSphere(g7)===!1)return;dZ.copy(Z).invert(),XQ.copy(J.ray).applyMatrix4(dZ);let X=K/Z.getMaxScaleOnAxis(),Y=X*X,H=$.index,q=$.attributes.position;if(H!==null){let F=Math.max(0,W.start),N=Math.min(H.count,W.start+W.count);for(let O=F,V=N;O<V;O++){let M=H.getX(O);p7.fromBufferAttribute(q,M),uZ(p7,M,Y,Z,J,Q,this)}}else{let F=Math.max(0,W.start),N=Math.min(q.count,W.start+W.count);for(let O=F,V=N;O<V;O++)p7.fromBufferAttribute(q,O),uZ(p7,O,Y,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}}function uZ(J,Q,$,Z,K,W,X){let Y=XQ.distanceSqToPoint(J);if(Y<$){let H=new p;XQ.closestPointToPoint(J,H),H.applyMatrix4(Z);let U=K.ray.origin.distanceTo(H);if(U<K.near||U>K.far)return;W.push({distance:U,distanceToRay:Math.sqrt(Y),point:H,index:Q,face:null,faceIndex:null,barycoord:null,object:X})}}class F6 extends BJ{constructor(J=[],Q=301,$,Z,K,W,X,Y,H,U){super(J,Q,$,Z,K,W,X,Y,H,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class g9 extends BJ{constructor(J,Q,$=1014,Z,K,W,X=1003,Y=1003,H,U=1026,q=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let F={width:J,height:Q,depth:q};super(F,Z,K,W,X,Y,U,$,H);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new e8(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class D6 extends g9{constructor(J,Q=1014,$=301,Z,K,W=1003,X=1003,Y,H=1026){let U={width:J,height:J,depth:1},q=[U,U,U,U,U,U];super(J,J,Q,$,Z,K,W,X,Y,H);this.image=q,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class O6 extends BJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class P9 extends vJ{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let X=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let Y=[],H=[],U=[],q=[],F=0,N=0;O("z","y","x",-1,-1,$,Q,J,W,K,0),O("z","y","x",1,-1,$,Q,-J,W,K,1),O("x","z","y",1,1,J,$,Q,Z,W,2),O("x","z","y",1,-1,J,$,-Q,Z,W,3),O("x","y","z",1,-1,J,Q,$,Z,K,4),O("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(Y),this.setAttribute("position",new LJ(H,3)),this.setAttribute("normal",new LJ(U,3)),this.setAttribute("uv",new LJ(q,2));function O(V,M,E,D,I,P,z,A,w,G,L){let C=P/w,j=z/G,S=P/2,x=z/2,v=A/2,b=w+1,n=G+1,u=0,f=0,r=new p;for(let d=0;d<n;d++){let a=d*j-x;for(let O0=0;O0<b;O0++){let D0=O0*C-S;r[V]=D0*D,r[M]=a*I,r[E]=v,H.push(r.x,r.y,r.z),r[V]=0,r[M]=0,r[E]=A>0?1:-1,U.push(r.x,r.y,r.z),q.push(O0/w),q.push(1-d/G),u+=1}}for(let d=0;d<G;d++)for(let a=0;a<w;a++){let O0=F+a+b*d,D0=F+a+b*(d+1),i=F+(a+1)+b*(d+1),Q0=F+(a+1)+b*d;Y.push(O0,D0,Q0),Y.push(D0,i,Q0),f+=6}X.addGroup(N,f,L),N+=f,F+=u}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new P9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class N9 extends vJ{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,X=Math.floor($),Y=Math.floor(Z),H=X+1,U=Y+1,q=J/X,F=Q/Y,N=[],O=[],V=[],M=[];for(let E=0;E<U;E++){let D=E*F-W;for(let I=0;I<H;I++){let P=I*q-K;O.push(P,-D,0),V.push(0,0,1),M.push(I/X),M.push(1-E/Y)}}for(let E=0;E<Y;E++)for(let D=0;D<X;D++){let I=D+H*E,P=D+H*(E+1),z=D+1+H*(E+1),A=D+1+H*E;N.push(I,P,A),N.push(P,z,A)}this.setIndex(N),this.setAttribute("position",new LJ(O,3)),this.setAttribute("normal",new LJ(V,3)),this.setAttribute("uv",new LJ(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N9(J.width,J.height,J.widthSegments,J.heightSegments)}}function K8(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(cZ(K))if(K.isRenderTargetTexture)j0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(cZ(K[0])){let W=[];for(let X=0,Y=K.length;X<Y;X++)W[X]=K[X].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function SJ(J){let Q={};for(let $=0;$<J.length;$++){let Z=K8(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function cZ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function yX(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function O$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return n0.workingColorSpace}var JW={clone:K8,merge:SJ},vX=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fX=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _9 extends C9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vX,this.fragmentShader=fX,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=K8(J.uniforms),this.uniformsGroups=yX(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new h0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new g0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new p().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new HJ().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new v0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new YJ().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class R$ extends _9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class k$ extends C9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class V$ extends C9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function B8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function m7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class W8{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let X=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let X=Q[1];if(J<X)$=2,K=X;for(let Y=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let X=$+W>>>1;if(J<Q[X])W=X;else $=X+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class L$ extends W8{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,X=Z[K],Y=Z[W];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,X=2*Q-$;break;case 2402:K=Z.length-2,X=Q+Z[K]-Z[K+1];break;default:K=J,X=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,Y=2*$-Q;break;case 2402:W=1,Y=$+Z[1]-Z[0];break;default:W=J-1,Y=Q}let H=($-Q)*0.5,U=this.valueSize;this._weightPrev=H/(Q-X),this._weightNext=H/(Y-$),this._offsetPrev=K*U,this._offsetNext=W*U}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,H=Y-X,U=this._offsetPrev,q=this._offsetNext,F=this._weightPrev,N=this._weightNext,O=($-Q)/(Z-Q),V=O*O,M=V*O,E=-F*M+2*F*V-F*O,D=(1+F)*M+(-1.5-2*F)*V+(-0.5+F)*O+1,I=(-1-N)*M+(1.5+N)*V+0.5*O,P=N*M-N*V;for(let z=0;z!==X;++z)K[z]=E*W[U+z]+D*W[H+z]+I*W[Y+z]+P*W[q+z];return K}}class M$ extends W8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,H=Y-X,U=($-Q)/(Z-Q),q=1-U;for(let F=0;F!==X;++F)K[F]=W[H+F]*q+W[Y+F]*U;return K}}class B$ extends W8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class z$ extends W8{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=J*X,H=Y-X,U=this.inTangents,q=this.outTangents;if(!U||!q){let O=($-Q)/(Z-Q),V=1-O;for(let M=0;M!==X;++M)K[M]=W[H+M]*V+W[Y+M]*O;return K}let F=X*2,N=J-1;for(let O=0;O!==X;++O){let V=W[H+O],M=W[Y+O],E=N*F+O*2,D=q[E],I=q[E+1],P=J*F+O*2,z=U[P],A=U[P+1],w=hX($,Q,D,z,Z);K[O]=QW(w,V,I,A,M)}return K}}function QW(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function bX(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function hX(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let X=0;X<8;X++){let Y=QW(W,Q,$,Z,K)-J;if(Math.abs(Y)<0.0000000001)break;let H=bX(W,Q,$,Z,K);if(Math.abs(H)<0.0000000001)break;W=Math.max(0,Math.min(1,W-Y/H))}return W}class cJ{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=B8(Q,this.TimeBufferType),this.values=B8($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:B8(J.times,Array),values:B8(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(m7(J.settings))$.settings={inTangents:B8(J.settings.inTangents,Array),outTangents:B8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new B$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new M$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new L$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new z$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return j0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(m7(this.settings))nZ(this.settings.inTangents,J),nZ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(m7(this.settings))sZ(this.settings.inTangents,J),sZ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let X=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*X,W*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)S0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)S0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let X=0;X!==K;X++){let Y=$[X];if(typeof Y==="number"&&isNaN(Y)){S0("KeyframeTrack: Time is not a valid number.",this,X,Y),J=!1;break}if(W!==null&&W>Y){S0("KeyframeTrack: Out of order keys.",this,X,Y,W),J=!1;break}W=Y}if(Z!==void 0){if(qX(Z))for(let X=0,Y=Z.length;X!==Y;++X){let H=Z[X];if(isNaN(H)){S0("KeyframeTrack: Value is not a valid number.",this,X,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let X=1;X<K;++X){let Y=!1,H=J[X],U=J[X+1];if(H!==U&&(X!==1||H!==J[0]))if(!Z){let q=X*$,F=q-$,N=q+$;for(let O=0;O!==$;++O){let V=Q[q+O];if(V!==Q[F+O]||V!==Q[N+O]){Y=!0;break}}}else Y=!0;if(Y){if(X!==W){J[W]=J[X];let q=X*$,F=W*$;for(let N=0;N!==$;++N)Q[F+N]=Q[q+N]}++W}}if(K>0){J[W]=J[K];for(let X=K*$,Y=W*$,H=0;H!==$;++H)Q[Y+H]=Q[X+H];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,m7(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function nZ(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function sZ(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}cJ.prototype.ValueTypeName="";cJ.prototype.TimeBufferType=Float32Array;cJ.prototype.ValueBufferType=Float32Array;cJ.prototype.DefaultInterpolation=2301;class X8 extends cJ{constructor(J,Q,$){super(J,Q,$)}}X8.prototype.ValueTypeName="bool";X8.prototype.ValueBufferType=Array;X8.prototype.DefaultInterpolation=2300;X8.prototype.InterpolantFactoryMethodLinear=void 0;X8.prototype.InterpolantFactoryMethodSmooth=void 0;class I$ extends cJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}I$.prototype.ValueTypeName="color";class A$ extends cJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}A$.prototype.ValueTypeName="number";class w$ extends W8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,X=this.valueSize,Y=($-Q)/(Z-Q),H=J*X;for(let U=H+X;H!==U;H+=4)w9.slerpFlat(K,0,W,H-X,W,H,Y);return K}}class R6 extends cJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new w$(this.times,this.values,this.getValueSize(),J)}}R6.prototype.ValueTypeName="quaternion";R6.prototype.InterpolantFactoryMethodSmooth=void 0;class Y8 extends cJ{constructor(J,Q,$){super(J,Q,$)}}Y8.prototype.ValueTypeName="string";Y8.prototype.ValueBufferType=Array;Y8.prototype.DefaultInterpolation=2300;Y8.prototype.InterpolantFactoryMethodLinear=void 0;Y8.prototype.InterpolantFactoryMethodSmooth=void 0;class C$ extends cJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}C$.prototype.ValueTypeName="vector";var c7={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(iZ(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(iZ(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function iZ(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class P${constructor(J,Q,$){let Z=this,K=!1,W=0,X=0,Y=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(X++,K===!1){if(Z.onStart!==void 0)Z.onStart(U,W,X)}K=!0},this.itemEnd=function(U){if(W++,Z.onProgress!==void 0)Z.onProgress(U,W,X);if(W===X){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(U){if(Z.onError!==void 0)Z.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,q){return H.push(U,q),this},this.removeHandler=function(U){let q=H.indexOf(U);if(q!==-1)H.splice(q,2);return this},this.getHandler=function(U){for(let q=0,F=H.length;q<F;q+=2){let N=H[q],O=H[q+1];if(N.global)N.lastIndex=0;if(N.test(U))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var $W=new P$;class W7{constructor(J){if(this.manager=J!==void 0?J:$W,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}W7.DEFAULT_MATERIAL_NAME="__DEFAULT";var z8=new WeakMap;class _$ extends W7{constructor(J){super(J)}load(J,Q,$,Z){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let K=this,W=c7.get(`image:${J}`);if(W!==void 0){if(W.complete===!0)K.manager.itemStart(J),setTimeout(function(){if(Q)Q(W);K.manager.itemEnd(J)},0);else{let q=z8.get(W);if(q===void 0)q=[],z8.set(W,q);q.push({onLoad:Q,onError:Z})}return W}let X=C8("img");function Y(){if(U(),Q)Q(this);let q=z8.get(this)||[];for(let F=0;F<q.length;F++){let N=q[F];if(N.onLoad)N.onLoad(this)}z8.delete(this),K.manager.itemEnd(J)}function H(q){if(U(),Z)Z(q);c7.remove(`image:${J}`);let F=z8.get(this)||[];for(let N=0;N<F.length;N++){let O=F[N];if(O.onError)O.onError(q)}z8.delete(this),K.manager.itemError(J),K.manager.itemEnd(J)}function U(){X.removeEventListener("load",Y,!1),X.removeEventListener("error",H,!1)}if(X.addEventListener("load",Y,!1),X.addEventListener("error",H,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)X.crossOrigin=this.crossOrigin}return c7.add(`image:${J}`,X),K.manager.itemStart(J),X.fetchPriority=this.priority,X.src=J,X}}class k6 extends W7{constructor(J){super(J)}load(J,Q,$,Z){let K=new BJ,W=new _$(this.manager);return W.setPriority(this.priority),W.setCache(this.cache),W.setCrossOrigin(this.crossOrigin),W.setPath(this.path),W.load(J,function(X){if(K.image=X,K.needsUpdate=!0,Q!==void 0)Q(K)},$,Z),K}}var l7=new p,d7=new w9,$9=new p;class V6 extends gJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new YJ,this.projectionMatrix=new YJ,this.projectionMatrixInverse=new YJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(l7,d7,$9),$9.x===1&&$9.y===1&&$9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(l7,d7,$9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(l7,d7,$9),$9.x===1&&$9.y===1&&$9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(l7,d7,$9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var f9=new p,oZ=new g0,aZ=new g0;class fJ extends V6{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=n7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(f6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return n7*2*Math.atan(Math.tan(f6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){f9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(f9.x,f9.y).multiplyScalar(-J/f9.z),f9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(f9.x,f9.y).multiplyScalar(-J/f9.z)}getViewSize(J,Q){return this.getViewBounds(J,oZ,aZ),Q.subVectors(aZ,oZ)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(f6*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:H}=W;K+=W.offsetX*Z/Y,Q-=W.offsetY*$/H,Z*=W.width/Y,$*=W.height/H}let X=this.filmOffset;if(X!==0)K+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class T$ extends V6{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,X=Z+Q,Y=Z-Q;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=H*this.view.offsetX,W=K+H*this.view.width,X-=U*this.view.offsetY,Y=X-U*this.view.height}this.projectionMatrix.makeOrthographic(K,W,X,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var I8=-90,A8=1;class X7 extends gJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new fJ(I8,A8,J,Q);Z.layers=this.layers,this.add(Z);let K=new fJ(I8,A8,J,Q);K.layers=this.layers,this.add(K);let W=new fJ(I8,A8,J,Q);W.layers=this.layers,this.add(W);let X=new fJ(I8,A8,J,Q);X.layers=this.layers,this.add(X);let Y=new fJ(I8,A8,J,Q);Y.layers=this.layers,this.add(Y);let H=new fJ(I8,A8,J,Q);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,X,Y]=Q;for(let H of Q)this.remove(H);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Q)this.add(H),H.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,X,Y,H,U]=this.children,q=J.getRenderTarget(),F=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,3,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,Z),M&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(q,F,N),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class S$ extends fJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var j$="\\[\\]\\.:\\/",xX=new RegExp("["+j$+"]","g"),y$="[^"+j$+"]",gX="[^"+j$.replace("\\.","")+"]",pX=/((?:WC+[\/:])*)/.source.replace("WC",y$),mX=/(WCOD+)?/.source.replace("WCOD",gX),lX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",y$),dX=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",y$),uX=new RegExp("^"+pX+mX+lX+dX+"$"),cX=["material","materials","bones","map"],u7=["__proto__","constructor","prototype"];class ZW{constructor(J,Q,$){let Z=$||QJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class QJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||QJ.parseTrackName(Q),this.node=QJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new QJ(J,Q,$);else return new QJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(xX,"")}static parseTrackName(J){let Q=uX.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(cX.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let X=K[W];if(X.name===Q||X.uuid===Q)return X;let Y=$(X.children);if(Y)return Y}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=QJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){j0("PropertyBinding: No target node found for track: "+this.path+".");return}if(u7.includes($)||u7.includes(Q.objectIndex)||u7.includes(Z)||u7.includes(K)){S0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let H=Q.objectIndex;switch($){case"materials":if(!J.material){S0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){S0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){S0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===H){H=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){S0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){S0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){S0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(H!==void 0){if(J[H]===void 0){S0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let W=J[Z];if(W===void 0){let H=Q.nodeName;S0("PropertyBinding: Trying to update property for track: "+H+"."+Z+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){S0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){S0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(W[K]===void 0){S0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))Y=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}QJ.Composite=ZW;QJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};QJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};QJ.prototype.GetterByBindingType=[QJ.prototype._getValue_direct,QJ.prototype._getValue_array,QJ.prototype._getValue_arrayElement,QJ.prototype._getValue_toArray];QJ.prototype.SetterByBindingTypeAndVersioning=[[QJ.prototype._setValue_direct,QJ.prototype._setValue_direct_setNeedsUpdate,QJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[QJ.prototype._setValue_array,QJ.prototype._setValue_array_setNeedsUpdate,QJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[QJ.prototype._setValue_arrayElement,QJ.prototype._setValue_arrayElement_setNeedsUpdate,QJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[QJ.prototype._setValue_fromArray,QJ.prototype._setValue_fromArray_setNeedsUpdate,QJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JN=new Float32Array(1);class KW{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}function v$(J,Q,$,Z){let K=nX(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function nX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)j0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function wW(){let J=null,Q=!1,$=null,Z=null;function K(W,X){Z=J.requestAnimationFrame(K),$(W,X)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function sX(J){let Q=new WeakMap;function $(H,U){let{array:q,usage:F}=H,N=q.byteLength,O=J.createBuffer();J.bindBuffer(U,O),J.bufferData(U,q,F),H.onUploadCallback();let V;if(q instanceof Float32Array)V=J.FLOAT;else if(typeof Float16Array<"u"&&q instanceof Float16Array)V=J.HALF_FLOAT;else if(q instanceof Uint16Array)V=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)V=J.SHORT;else if(q instanceof Uint32Array)V=J.UNSIGNED_INT;else if(q instanceof Int32Array)V=J.INT;else if(q instanceof Int8Array)V=J.BYTE;else if(q instanceof Uint8Array)V=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)V=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:O,type:V,bytesPerElement:q.BYTES_PER_ELEMENT,version:H.version,size:N}}function Z(H,U,q){let{array:F,updateRanges:N}=U;if(J.bindBuffer(q,H),N.length===0)J.bufferSubData(q,0,F);else{N.sort(K);let O=0;for(let V=1;V<N.length;V++){let M=N[O],E=N[V];if(E.start<=M.start+M.count+1)M.count=Math.max(M.count,E.start+E.count-M.start);else++O,N[O]=E}N.length=O+1;for(let V=0,M=N.length;V<M;V++){let E=N[V];J.bufferSubData(q,E.start*F.BYTES_PER_ELEMENT,F,E.start,E.count)}U.clearUpdateRanges()}U.onUploadCallback()}function K(H,U){return H.start-U.start}function W(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function X(H){if(H.isInterleavedBufferAttribute)H=H.data;let U=Q.get(H);if(U)J.deleteBuffer(U.buffer),Q.delete(H)}function Y(H,U){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let F=Q.get(H);if(!F||F.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let q=Q.get(H);if(q===void 0)Q.set(H,$(H,U));else if(q.version<H.version){if(q.size!==H.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(q.buffer,H,U),q.version=H.version}}return{get:W,remove:X,update:Y}}var iX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oX=`#ifdef USE_ALPHAHASH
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
#endif`,aX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JY=`#ifdef USE_AOMAP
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
#endif`,QY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$Y=`#ifdef USE_BATCHING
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
#endif`,ZY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,YY=`#ifdef USE_IRIDESCENCE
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
#endif`,HY=`#ifdef USE_BUMPMAP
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
#endif`,UY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,GY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,FY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,DY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,OY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RY=`#define PI 3.141592653589793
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
} // validated`,kY=`vec3 transformedNormal = objectNormal;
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
#endif`,VY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,BY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zY="gl_FragColor = linearToOutputTexel( gl_FragColor );",IY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AY=`#ifdef USE_ENVMAP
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
#endif`,wY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,CY=`#ifdef USE_ENVMAP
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
#endif`,PY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_Y=`#ifdef USE_ENVMAP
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
#endif`,TY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vY=`#ifdef USE_GRADIENTMAP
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
}`,fY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xY=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gY=`#ifdef USE_ANISOTROPY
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
#endif`,pY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uY=`PhysicalMaterial material;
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
#endif`,cY=`uniform sampler2D dfgLUT;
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
}`,nY=`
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
#endif`,sY=`#if defined( RE_IndirectDiffuse )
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
#endif`,iY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oY=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,aY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JH=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QH=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$H=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZH=`#if defined( USE_POINTS_UV )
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
#endif`,KH=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YH=`#if defined( USE_MORPHCOLORS )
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
#endif`,HH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UH=`#ifdef USE_MORPHTARGETS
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
#endif`,GH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NH=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qH=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,OH=`#ifdef USE_NORMALMAP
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
#endif`,RH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kH=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_H=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jH=`float getShadowMask() {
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
}`,yH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vH=`#ifdef USE_SKINNING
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
#endif`,fH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bH=`#ifdef USE_SKINNING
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
#endif`,hH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mH=`#ifdef USE_TRANSMISSION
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
#endif`,lH=`#ifdef USE_TRANSMISSION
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
#endif`,dH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iH=`uniform sampler2D t2D;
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
}`,oH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aH=`uniform float backgroundBlurriness;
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
}`,rH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eH=`#include <common>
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
}`,JU=`#if DEPTH_PACKING == 3200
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
}`,QU=`#define DISTANCE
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
}`,$U=`#define DISTANCE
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
}`,ZU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WU=`uniform float scale;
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
}`,XU=`uniform vec3 diffuse;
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
}`,YU=`#include <common>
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
}`,HU=`uniform vec3 diffuse;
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
}`,UU=`#define LAMBERT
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
}`,GU=`#define LAMBERT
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
}`,NU=`#define MATCAP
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
}`,qU=`#define MATCAP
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
}`,EU=`#define NORMAL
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
}`,FU=`#define NORMAL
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
}`,DU=`#define PHONG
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
}`,OU=`#define PHONG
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
}`,RU=`#define STANDARD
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
}`,kU=`#define STANDARD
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
}`,VU=`#define TOON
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
}`,LU=`#define TOON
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
}`,MU=`uniform float size;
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
}`,BU=`uniform vec3 diffuse;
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
}`,zU=`#include <common>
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
}`,IU=`uniform vec3 color;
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
}`,AU=`uniform float rotation;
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
}`,wU=`uniform vec3 diffuse;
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
}`,m0={alphahash_fragment:iX,alphahash_pars_fragment:oX,alphamap_fragment:aX,alphamap_pars_fragment:rX,alphatest_fragment:tX,alphatest_pars_fragment:eX,aomap_fragment:JY,aomap_pars_fragment:QY,batching_pars_vertex:$Y,batching_vertex:ZY,begin_vertex:KY,beginnormal_vertex:WY,bsdfs:XY,iridescence_fragment:YY,bumpmap_pars_fragment:HY,clipping_planes_fragment:UY,clipping_planes_pars_fragment:GY,clipping_planes_pars_vertex:NY,clipping_planes_vertex:qY,color_fragment:EY,color_pars_fragment:FY,color_pars_vertex:DY,color_vertex:OY,common:RY,defaultnormal_vertex:kY,displacementmap_pars_vertex:VY,displacementmap_vertex:LY,emissivemap_fragment:MY,emissivemap_pars_fragment:BY,colorspace_fragment:zY,colorspace_pars_fragment:IY,envmap_fragment:AY,envmap_common_pars_fragment:wY,envmap_pars_fragment:CY,envmap_pars_vertex:PY,envmap_physical_pars_fragment:gY,envmap_vertex:_Y,fog_vertex:TY,fog_pars_vertex:SY,fog_fragment:jY,fog_pars_fragment:yY,gradientmap_pars_fragment:vY,lightmap_pars_fragment:fY,lights_lambert_fragment:bY,lights_lambert_pars_fragment:hY,lights_pars_begin:xY,lights_toon_fragment:pY,lights_toon_pars_fragment:mY,lights_phong_fragment:lY,lights_phong_pars_fragment:dY,lights_physical_fragment:uY,lights_physical_pars_fragment:cY,lights_fragment_begin:nY,lights_fragment_maps:sY,lights_fragment_end:iY,lightprobes_pars_fragment:oY,logdepthbuf_fragment:aY,logdepthbuf_pars_fragment:rY,logdepthbuf_pars_vertex:tY,logdepthbuf_vertex:eY,map_fragment:JH,map_pars_fragment:QH,map_particle_fragment:$H,map_particle_pars_fragment:ZH,metalnessmap_fragment:KH,metalnessmap_pars_fragment:WH,morphinstance_vertex:XH,morphcolor_vertex:YH,morphnormal_vertex:HH,morphtarget_pars_vertex:UH,morphtarget_vertex:GH,normal_fragment_begin:NH,normal_fragment_maps:qH,normal_pars_fragment:EH,normal_pars_vertex:FH,normal_vertex:DH,normalmap_pars_fragment:OH,clearcoat_normal_fragment_begin:RH,clearcoat_normal_fragment_maps:kH,clearcoat_pars_fragment:VH,iridescence_pars_fragment:LH,opaque_fragment:MH,packing:BH,premultiplied_alpha_fragment:zH,project_vertex:IH,dithering_fragment:AH,dithering_pars_fragment:wH,roughnessmap_fragment:CH,roughnessmap_pars_fragment:PH,shadowmap_pars_fragment:_H,shadowmap_pars_vertex:TH,shadowmap_vertex:SH,shadowmask_pars_fragment:jH,skinbase_vertex:yH,skinning_pars_vertex:vH,skinning_vertex:fH,skinnormal_vertex:bH,specularmap_fragment:hH,specularmap_pars_fragment:xH,tonemapping_fragment:gH,tonemapping_pars_fragment:pH,transmission_fragment:mH,transmission_pars_fragment:lH,uv_pars_fragment:dH,uv_pars_vertex:uH,uv_vertex:cH,worldpos_vertex:nH,background_vert:sH,background_frag:iH,backgroundCube_vert:oH,backgroundCube_frag:aH,cube_vert:rH,cube_frag:tH,depth_vert:eH,depth_frag:JU,distance_vert:QU,distance_frag:$U,equirect_vert:ZU,equirect_frag:KU,linedashed_vert:WU,linedashed_frag:XU,meshbasic_vert:YU,meshbasic_frag:HU,meshlambert_vert:UU,meshlambert_frag:GU,meshmatcap_vert:NU,meshmatcap_frag:qU,meshnormal_vert:EU,meshnormal_frag:FU,meshphong_vert:DU,meshphong_frag:OU,meshphysical_vert:RU,meshphysical_frag:kU,meshtoon_vert:VU,meshtoon_frag:LU,points_vert:MU,points_frag:BU,shadow_vert:zU,shadow_frag:IU,sprite_vert:AU,sprite_frag:wU};class I6 extends uJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new F6(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new P9(5,5,5),K=new _9({name:"CubemapFromEquirect",uniforms:K8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:bJ,blending:o9});K.uniforms.tEquirect.value=Q;let W=new MJ(Z,K),X=Q.minFilter;if(Q.minFilter===y8)Q.minFilter=dJ;return new X7(1,10,this).update(J,W),Q.minFilter=X,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}class x${constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new X7(1,10,null),this._boxMesh=new MJ(new P9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===a9||J.mapping===h9){if(this._cubemapMaterial===null)this._cubemapMaterial=XW(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=WW(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=XW(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=WW(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function B6(J,Q,$){return new I6(J,{minFilter:y8,generateMipmaps:Q,type:G9,colorSpace:Z$,depthBuffer:$})}function f8(J,Q,$){return new _9({name:J,uniforms:Q,vertexShader:m0.cube_vert,fragmentShader:$,side:bJ,blending:o9,depthTest:!1,depthWrite:!1})}function WW(J){return f8(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function XW(J){return f8(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var CU=256,YW=256,PU=512;class CW{constructor(J){this._cubeMapGenerator=new x$(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,W=Math.min(Math.max(K6(6/K),16),CU),X=Math.min(2*W,YW),Y=2/X,H=2/W,U=Math.max(Math.sqrt(Math.max(K*K-H*H/3-Y*Y/6,0)),0.25*H);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=B6(W,!1,!1),$.texture.minFilter=dJ;let q=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=_U();let F=this._blurMaterial.uniforms;return F.envMap.value=q.texture,F.falloff.value=-0.5/(U*U),F.level.value=Math.log2(q.width/X),F.sourceSize.value=X,F.radius.value=W>16?Math.ceil(4*U/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===a9||J.mapping===h9?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(K6(Z),YW),PU);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=B6(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function _U(){return f8("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var q0={common:{diffuse:{value:new h0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new v0},alphaMap:{value:null},alphaMapTransform:{value:new v0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new v0}},envmap:{envMap:{value:null},envMapRotation:{value:new v0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new v0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new v0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new v0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new v0},normalScale:{value:new g0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new v0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new v0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new v0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new v0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new h0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new h0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new v0},alphaTest:{value:0},uvTransform:{value:new v0}},sprite:{diffuse:{value:new h0(16777215)},opacity:{value:1},center:{value:new g0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new v0},alphaMap:{value:null},alphaMapTransform:{value:new v0},alphaTest:{value:0}}},E9={basic:{uniforms:SJ([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.fog]),vertexShader:m0.meshbasic_vert,fragmentShader:m0.meshbasic_frag},lambert:{uniforms:SJ([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new h0(0)},envMapIntensity:{value:1}}]),vertexShader:m0.meshlambert_vert,fragmentShader:m0.meshlambert_frag},phong:{uniforms:SJ([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new h0(0)},specular:{value:new h0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:m0.meshphong_vert,fragmentShader:m0.meshphong_frag},standard:{uniforms:SJ([q0.common,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.roughnessmap,q0.metalnessmap,q0.fog,q0.lights,{emissive:{value:new h0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:m0.meshphysical_vert,fragmentShader:m0.meshphysical_frag},toon:{uniforms:SJ([q0.common,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.gradientmap,q0.fog,q0.lights,{emissive:{value:new h0(0)}}]),vertexShader:m0.meshtoon_vert,fragmentShader:m0.meshtoon_frag},matcap:{uniforms:SJ([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,{matcap:{value:null}}]),vertexShader:m0.meshmatcap_vert,fragmentShader:m0.meshmatcap_frag},points:{uniforms:SJ([q0.points,q0.fog]),vertexShader:m0.points_vert,fragmentShader:m0.points_frag},dashed:{uniforms:SJ([q0.common,q0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:m0.linedashed_vert,fragmentShader:m0.linedashed_frag},depth:{uniforms:SJ([q0.common,q0.displacementmap]),vertexShader:m0.depth_vert,fragmentShader:m0.depth_frag},normal:{uniforms:SJ([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,{opacity:{value:1}}]),vertexShader:m0.meshnormal_vert,fragmentShader:m0.meshnormal_frag},sprite:{uniforms:SJ([q0.sprite,q0.fog]),vertexShader:m0.sprite_vert,fragmentShader:m0.sprite_frag},background:{uniforms:{uvTransform:{value:new v0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:m0.background_vert,fragmentShader:m0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new v0}},vertexShader:m0.backgroundCube_vert,fragmentShader:m0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:m0.cube_vert,fragmentShader:m0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:m0.equirect_vert,fragmentShader:m0.equirect_frag},distance:{uniforms:SJ([q0.common,q0.displacementmap,{referencePosition:{value:new p},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:m0.distance_vert,fragmentShader:m0.distance_frag},shadow:{uniforms:SJ([q0.lights,q0.fog,{color:{value:new h0(0)},opacity:{value:1}}]),vertexShader:m0.shadow_vert,fragmentShader:m0.shadow_frag}};E9.physical={uniforms:SJ([E9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new v0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new v0},clearcoatNormalScale:{value:new g0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new v0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new v0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new v0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new v0},sheen:{value:0},sheenColor:{value:new h0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new v0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new v0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new v0},transmissionSamplerSize:{value:new g0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new v0},attenuationDistance:{value:0},attenuationColor:{value:new h0(0)},specularColor:{value:new h0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new v0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new v0},anisotropyVector:{value:new g0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new v0}}]),vertexShader:m0.meshphysical_vert,fragmentShader:m0.meshphysical_frag};var L6={r:0,b:0,g:0},TU=new YJ,PW=new v0;PW.set(-1,0,0,0,1,0,0,0,1);function SU(J,Q,$,Z,K,W){let X=new h0(0),Y=K===!0?0:1,H,U,q=null,F=0,N=null,O=new WeakMap,V=null;function M(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let G=w.mapping;if((G===a9||G===h9||G===a8||G===r8)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=E(A);else w=Q.get(w)}return w}function E(A){let w=A.background,G=O.get(A);if(G===void 0)G={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){G.texture.removeEventListener("dispose",G.onTextureDispose),G.texture=null,G.renderTarget.dispose(),G.renderTarget=null}},O.set(A,G);let L=A.backgroundBlurriness;if(G.texture!==w||G.version!==w.pmremVersion||G.blurriness!==L){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(V===null)V=new CW(J);if(G.renderTarget=V.fromTexture(w,L,G.renderTarget),G.texture!==w){if(G.texture!==null)G.texture.removeEventListener("dispose",G.onTextureDispose);w.addEventListener("dispose",G.onTextureDispose),G.texture=w}G.version=w.pmremVersion,G.blurriness=L}return G.renderTarget.texture}function D(A){let w=!1,G=M(A);if(G===null)P(X,Y);else if(G&&G.isColor)P(G,1),w=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(L==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||w)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function I(A,w){let G=M(w);if(G&&G.isCubeTexture){if(U===void 0)U=new MJ(new P9(1,1,1),new _9({name:"BackgroundCubeMaterial",uniforms:K8(E9.backgroundCube.uniforms),vertexShader:E9.backgroundCube.vertexShader,fragmentShader:E9.backgroundCube.fragmentShader,side:bJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(L,C,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(U);if(U.material.uniforms.envMap.value=G,U.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(TU.makeRotationFromEuler(w.backgroundRotation)).transpose(),G.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(PW);if(U.material.toneMapped=n0.getTransfer(G.colorSpace)!==KJ,q!==G||F!==G.version||N!==J.toneMapping)U.material.needsUpdate=!0,q=G,F=G.version,N=J.toneMapping;U.layers.enableAll(),A.unshift(U,U.geometry,U.material,0,0,null)}else if(G&&G.isTexture){if(H===void 0)H=new MJ(new N9(2,2),new _9({name:"BackgroundMaterial",uniforms:K8(E9.background.uniforms),vertexShader:E9.background.vertexShader,fragmentShader:E9.background.fragmentShader,side:S8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(H);if(H.material.uniforms.t2D.value=G,H.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,H.material.toneMapped=n0.getTransfer(G.colorSpace)!==KJ,G.matrixAutoUpdate===!0)G.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(G.matrix),q!==G||F!==G.version||N!==J.toneMapping)H.material.needsUpdate=!0,q=G,F=G.version,N=J.toneMapping;H.layers.enableAll(),A.unshift(H,H.geometry,H.material,0,0,null)}}function P(A,w){A.getRGB(L6,O$(J)),$.buffers.color.setClear(L6.r,L6.g,L6.b,w,W)}function z(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(H!==void 0)H.geometry.dispose(),H.material.dispose(),H=void 0;if(O=new WeakMap,V!==null)V.dispose(),V=null}return{getClearColor:function(){return X},setClearColor:function(A,w=1){X.set(A),Y=w,P(X,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(A){Y=A,P(X,Y)},render:D,addToRenderList:I,dispose:z}}function jU(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=N(null),W=K,X=!1;function Y(S,x,v,b,n){let u=!1,f=F(S,b,v,x);if(W!==f)W=f,U(W.object);if(u=O(S,b,v,n),u)V(S,b,v,n);if(n!==null)Q.update(n,J.ELEMENT_ARRAY_BUFFER);if(u||X){if(X=!1,z(S,x,v,b),n!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(n).buffer)}}function H(){return J.createVertexArray()}function U(S){return J.bindVertexArray(S)}function q(S){return J.deleteVertexArray(S)}function F(S,x,v,b){let n=b.wireframe===!0,u=Z[x.id];if(u===void 0)u={},Z[x.id]=u;let f=S.isInstancedMesh===!0?S.id:0,r=u[f];if(r===void 0)r={},u[f]=r;let d=r[v.id];if(d===void 0)d={},r[v.id]=d;let a=d[n];if(a===void 0)a=N(H()),d[n]=a;return a}function N(S){let x=[],v=[],b=[];for(let n=0;n<$;n++)x[n]=0,v[n]=0,b[n]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:v,attributeDivisors:b,object:S,attributes:{},index:null}}function O(S,x,v,b){let n=W.attributes,u=x.attributes,f=0,r=v.getAttributes();for(let d in r)if(r[d].location>=0){let O0=n[d],D0=u[d];if(D0===void 0){if(d==="instanceMatrix"&&S.instanceMatrix)D0=S.instanceMatrix;if(d==="instanceColor"&&S.instanceColor)D0=S.instanceColor}if(O0===void 0)return!0;if(O0.attribute!==D0)return!0;if(D0&&O0.data!==D0.data)return!0;f++}if(W.attributesNum!==f)return!0;if(W.index!==b)return!0;return!1}function V(S,x,v,b){let n={},u=x.attributes,f=0,r=v.getAttributes();for(let d in r)if(r[d].location>=0){let O0=u[d];if(O0===void 0){if(d==="instanceMatrix"&&S.instanceMatrix)O0=S.instanceMatrix;if(d==="instanceColor"&&S.instanceColor)O0=S.instanceColor}let D0={};if(D0.attribute=O0,O0&&O0.data)D0.data=O0.data;n[d]=D0,f++}W.attributes=n,W.attributesNum=f,W.index=b}function M(){let S=W.newAttributes;for(let x=0,v=S.length;x<v;x++)S[x]=0}function E(S){D(S,0)}function D(S,x){let{newAttributes:v,enabledAttributes:b,attributeDivisors:n}=W;if(v[S]=1,b[S]===0)J.enableVertexAttribArray(S),b[S]=1;if(n[S]!==x)J.vertexAttribDivisor(S,x),n[S]=x}function I(){let{newAttributes:S,enabledAttributes:x}=W;for(let v=0,b=x.length;v<b;v++)if(x[v]!==S[v])J.disableVertexAttribArray(v),x[v]=0}function P(S,x,v,b,n,u,f){if(f===!0)J.vertexAttribIPointer(S,x,v,n,u);else J.vertexAttribPointer(S,x,v,b,n,u)}function z(S,x,v,b){M();let n=b.attributes,u=v.getAttributes(),f=x.defaultAttributeValues;for(let r in u){let d=u[r];if(d.location>=0){let a=n[r];if(a===void 0){if(r==="instanceMatrix"&&S.instanceMatrix)a=S.instanceMatrix;if(r==="instanceColor"&&S.instanceColor)a=S.instanceColor}if(a!==void 0){let{normalized:O0,itemSize:D0}=a,i=Q.get(a);if(i===void 0)continue;let{buffer:Q0,type:k0,bytesPerElement:A0}=i,C0=k0===J.INT||k0===J.UNSIGNED_INT||a.gpuType===LQ;if(a.isInterleavedBufferAttribute){let L0=a.data,t0=L0.isInterleavedBuffer===!0?L0.stride:L0.itemSize,p0=a.offset;if(L0.isInstancedInterleavedBuffer||L0.isInstancedBufferAttribute){for(let f0=0;f0<d.locationSize;f0++)D(d.location+f0,L0.meshPerAttribute);if(S.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=L0.meshPerAttribute*L0.count}else for(let f0=0;f0<d.locationSize;f0++)E(d.location+f0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let f0=0;f0<d.locationSize;f0++)P(d.location+f0,D0/d.locationSize,k0,O0,t0*A0,(p0+D0/d.locationSize*f0)*A0,C0)}else{if(a.isInstancedBufferAttribute){for(let L0=0;L0<d.locationSize;L0++)D(d.location+L0,a.meshPerAttribute);if(S.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=a.meshPerAttribute*a.count}else for(let L0=0;L0<d.locationSize;L0++)E(d.location+L0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let L0=0;L0<d.locationSize;L0++)P(d.location+L0,D0/d.locationSize,k0,O0,D0*A0,D0/d.locationSize*L0*A0,C0)}}else if(f!==void 0){let O0=f[r];if(O0!==void 0)switch(O0.length){case 2:J.vertexAttrib2fv(d.location,O0);break;case 3:J.vertexAttrib3fv(d.location,O0);break;case 4:J.vertexAttrib4fv(d.location,O0);break;default:J.vertexAttrib1fv(d.location,O0)}}}}I()}function A(){C();for(let S in Z){let x=Z[S];for(let v in x){let b=x[v];for(let n in b){let u=b[n];for(let f in u)q(u[f].object),delete u[f];delete b[n]}}delete Z[S]}}function w(S){if(Z[S.id]===void 0)return;let x=Z[S.id];for(let v in x){let b=x[v];for(let n in b){let u=b[n];for(let f in u)q(u[f].object),delete u[f];delete b[n]}}delete Z[S.id]}function G(S){for(let x in Z){let v=Z[x];for(let b in v){let n=v[b];if(n[S.id]===void 0)continue;let u=n[S.id];for(let f in u)q(u[f].object),delete u[f];delete n[S.id]}}}function L(S){for(let x in Z){let v=Z[x],b=S.isInstancedMesh===!0?S.id:0,n=v[b];if(n===void 0)continue;for(let u in n){let f=n[u];for(let r in f)q(f[r].object),delete f[r];delete n[u]}if(delete v[b],Object.keys(v).length===0)delete Z[x]}}function C(){if(j(),X=!0,W===K)return;W=K,U(W.object)}function j(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:Y,reset:C,resetDefaultState:j,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:L,releaseStatesOfProgram:G,initAttributes:M,enableAttribute:E,disableUnusedAttributes:I}}function yU(J,Q,$){let Z;function K(H){Z=H}function W(H,U){J.drawArrays(Z,H,U),$.update(U,Z,1)}function X(H,U,q){if(q===0)return;J.drawArraysInstanced(Z,H,U,q),$.update(U,Z,q)}function Y(H,U,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,H,0,U,0,q);let N=0;for(let O=0;O<q;O++)N+=U[O];$.update(N,Z,1)}this.setMode=K,this.render=W,this.renderInstances=X,this.renderMultiDraw=Y}function vU(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let G=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function X(G){if(G!==z9&&Z.convert(G)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(G){let L=G===G9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(G!==tJ&&G!==U9&&!L&&Z.convert(G)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function H(G){if(G==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";G="mediump"}if(G==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",q=H(U);if(q!==U)j0("WebGLRenderer:",U,"not supported, using",q,"instead."),U=q;let F=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=$.logarithmicDepthBuffer===!0&&F===!1;if($.reversedDepthBuffer===!0&&F===!1)j0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&F===!0)j0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),I=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),P=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=J.getParameter(J.MAX_SAMPLES),w=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:H,textureFormatReadable:X,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:N,reversedDepthBuffer:F,maxTextures:O,maxVertexTextures:V,maxTextureSize:M,maxCubemapSize:E,maxAttributes:D,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:z,maxSamples:A,samples:w}}function fU(J){let Q=this,$=null,Z=0,K=!1,W=!1,X=new Z9,Y=new v0,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(F,N){let O=F.length!==0||N||Z!==0||K;return K=N,Z=F.length,O},this.beginShadows=function(){W=!0,q(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(F,N){$=q(F,N,0)},this.setState=function(F,N,O){let{clippingPlanes:V,clipIntersection:M,clipShadows:E}=F,D=J.get(F);if(!K||V===null||V.length===0||W&&!E)if(W)q(null);else U();else{let I=W?0:Z,P=I*4,z=D.clippingState||null;H.value=z,z=q(V,N,P,O);for(let A=0;A!==P;++A)z[A]=$[A];D.clippingState=z,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=I}};function U(){if(H.value!==$)H.value=$,H.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function q(F,N,O,V){let M=F!==null?F.length:0,E=null;if(M!==0){if(E=H.value,V!==!0||E===null){let D=O+M*4,I=N.matrixWorldInverse;if(Y.getNormalMatrix(I),E===null||E.length<D)E=new Float32Array(D);for(let P=0,z=O;P!==M;++P,z+=4)X.copy(F[P]).applyMatrix4(I,Y),X.normal.toArray(E,z),E[z+3]=X.constant}H.value=E,H.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,E}}var HW=256,bU=3,hU=20,_W=256,TW=16,xU=3,gU=new p,pU=new h0;class z6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new x$(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:X=gU}=K,Y=this._renderer;this._setSize(W);let H=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:q,autoClearColor:F,autoClearDepth:N,autoClearStencil:O}=Y,V=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,V===null)J.background=Y.getClearColor(pU);let M=new X7($,Z,U);if(M.position.copy(X),M.update(Y,J),Y.autoClear=q,Y.autoClearColor=F,Y.autoClearDepth=N,Y.autoClearStencil=O,J.background=V,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(H,Q);return this._applyPMREM(H),H}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(HW,K6(J))}_fromTexture(J,Q){if(J.mapping===a9||J.mapping===h9)this._setSize(J.image.length===0?HW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=B6(J,!1,!1),$=Math.log2(J)-bU;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=B6(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=mU(),this._integrationMaterial=lU();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/TW);for(let W=0;W<=$;W++){let X=z6.lodToRoughness(W,$);if(W>$-xU)K.roughness.value=X,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let Y=X>0?Math.log2(Q)+0.5*Math.log2(6/(_W*Math.pow(X,4)))+0.5:0;Z.roughness.value=X,Z.lodBias.value=Y,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=dU();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function mU(){return f8("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_W}u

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
	`)}function lU(){return f8("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:TW}},`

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
	`)}function dU(){return f8("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hU}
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
	`)}function uU(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(N,O=!1){if(N===null||N===void 0)return null;if(O)return X(N);return W(N)}function W(N){if(N&&N.isTexture){let O=N.mapping;if(O===a8||O===r8)if(Q.has(N)){let V=Q.get(N).texture;return Y(V,N.mapping)}else{let V=N.image;if(V&&V.height>0){let M=new I6(V.height);return M.fromEquirectangularTexture(J,N),Q.set(N,M),N.addEventListener("dispose",U),Y(M.texture,N.mapping)}else return null}}return N}function X(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let O=N.mapping,V=O===a8||O===r8,M=O===a9||O===h9;if(V||M){let E=$.get(N),D=E!==void 0?E.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==D){if(Z===null)Z=new z6(J);return E=V?Z.fromEquirectangular(N,E):Z.fromCubemap(N,E),E.texture.pmremVersion=N.pmremVersion,$.set(N,E),E.texture}else if(E!==void 0)return E.texture;else{let I=N.image;if(V&&I&&I.height>0||M&&I&&H(I)){if(Z===null)Z=new z6(J);return E=V?Z.fromEquirectangular(N):Z.fromCubemap(N),E.texture.pmremVersion=N.pmremVersion,$.set(N,E),N.addEventListener("dispose",q),E.texture}else return null}}}return N}function Y(N,O){if(O===a8)N.mapping=a9;else if(O===r8)N.mapping=h9;return N}function H(N){let O=0,V=6;for(let M=0;M<V;M++)if(N[M]!==void 0)O++;return O===V}function U(N){let O=N.target;O.removeEventListener("dispose",U);let V=Q.get(O);if(V!==void 0)Q.delete(O),V.dispose()}function q(N){let O=N.target;O.removeEventListener("dispose",q);let V=$.get(O);if(V!==void 0)$.delete(O),V.dispose()}function F(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:F}}function cU(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)W9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function nU(J,Q,$,Z){let K={},W=new WeakMap,X=new FinalizationRegistry((V)=>delete K[V]);function Y(V){H(V.target)}function H(V){if(V.index!==null)Q.remove(V.index);for(let E in V.attributes)Q.remove(V.attributes[E]);V.removeEventListener("dispose",Y),delete K[V.id],X.unregister(V);let M=W.get(V);if(M)Q.remove(M),W.delete(V);if(Z.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function U(V,M){if(K[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),K[M.id]=new WeakRef(M),X.register(M,M.id,M),$.memory.geometries++,M}function q(V){let M=V.attributes;for(let E in M)Q.update(M[E],J.ARRAY_BUFFER)}function F(V){let M=V.index,E=V.attributes.position,D=0;if(E===void 0)return;let I=M!==null?M.count:E.count-1,z=new(E.count>=65535?G6:U6)(Math.ceil(I/3)*6,1),A=z.array;if(M!==null){let G=M.array;D=M.version;for(let L=0,C=0;L<I;L+=3){let j=G[L+0],S=G[L+1],x=G[L+2];A[C++]=j,A[C++]=S,A[C++]=S,A[C++]=x,A[C++]=x,A[C++]=j}}else{D=E.version;for(let G=0,L=0;G<I;G+=3){let C=G+0,j=G+1,S=G+2;A[L++]=C,A[L++]=j,A[L++]=j,A[L++]=S,A[L++]=S,A[L++]=C}}z.version=D;let w=W.get(V);if(w)Q.remove(w);W.set(V,z)}function N(V){let M=W.get(V);if(M){let E=V.index;if(E!==null){if(M.version<E.version)F(V)}}else F(V);return W.get(V)}function O(){for(let V in K){let M=K[V].deref();if(M!==void 0)H(M)}}return{get:U,update:q,getWireframeAttribute:N,dispose:O}}function sU(J,Q,$){let Z;function K(F){Z=F}let W,X;function Y(F){W=F.type,X=F.bytesPerElement}function H(F,N){J.drawElements(Z,N,W,F*X),$.update(N,Z,1)}function U(F,N,O){if(O===0)return;J.drawElementsInstanced(Z,N,W,F*X,O),$.update(N,Z,O)}function q(F,N,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,N,0,W,F,0,O);let M=0;for(let E=0;E<O;E++)M+=N[E];$.update(M,Z,1)}this.setMode=K,this.setIndex=Y,this.render=H,this.renderInstances=U,this.renderMultiDraw=q}function iU(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,X,Y){switch($.calls++,X){case J.TRIANGLES:$.triangles+=Y*(W/3);break;case J.LINES:$.lines+=Y*(W/2);break;case J.LINE_STRIP:$.lines+=Y*(W-1);break;case J.LINE_LOOP:$.lines+=Y*W;break;case J.POINTS:$.points+=Y*W;break;default:S0("WebGLInfo: Unknown draw mode:",X);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function oU(J,Q,$){let Z=new WeakMap,K=new HJ;function W(X,Y,H){let U=X.morphTargetInfluences,q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,F=q!==void 0?q.length:0,N=Z.get(Y);if(N===void 0||N.count!==F){let C=function(){G.dispose(),Z.delete(Y),Y.removeEventListener("dispose",C)};if(N!==void 0)N.texture.dispose();let O=Y.morphAttributes.position!==void 0,V=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,E=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],I=Y.morphAttributes.color||[],P=0;if(O===!0)P=1;if(V===!0)P=2;if(M===!0)P=3;let z=Y.attributes.position.count*P,A=1;if(z>Q.maxTextureSize)A=Math.ceil(z/Q.maxTextureSize),z=Q.maxTextureSize;let w=new Float32Array(z*A*4*F),G=new X6(w,z,A,F);G.type=U9,G.needsUpdate=!0;let L=P*4;for(let j=0;j<F;j++){let S=E[j],x=D[j],v=I[j],b=z*A*4*j;for(let n=0;n<S.count;n++){let u=n*L;if(O===!0)K.fromBufferAttribute(S,n),w[b+u+0]=K.x,w[b+u+1]=K.y,w[b+u+2]=K.z,w[b+u+3]=0;if(V===!0)K.fromBufferAttribute(x,n),w[b+u+4]=K.x,w[b+u+5]=K.y,w[b+u+6]=K.z,w[b+u+7]=0;if(M===!0)K.fromBufferAttribute(v,n),w[b+u+8]=K.x,w[b+u+9]=K.y,w[b+u+10]=K.z,w[b+u+11]=v.itemSize===4?K.w:1}}N={count:F,texture:G,size:new g0(z,A)},Z.set(Y,N),Y.addEventListener("dispose",C)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let O=0;for(let M=0;M<U.length;M++)O+=U[M];let V=Y.morphTargetsRelative?1:1-O;H.getUniforms().setValue(J,"morphTargetBaseInfluence",V),H.getUniforms().setValue(J,"morphTargetInfluences",U)}H.getUniforms().setValue(J,"morphTargetsTexture",N.texture,$),H.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:W}}function aU(J,Q,$,Z,K){let W=new WeakMap;function X(U){let q=K.render.frame,F=U.geometry,N=Q.get(U,F);if(W.get(N)!==q)Q.update(N),W.set(N,q);if(U.isInstancedMesh){if(U.hasEventListener("dispose",H)===!1)U.addEventListener("dispose",H);if(W.get(U)!==q){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);W.set(U,q)}}if(U.isSkinnedMesh){let O=U.skeleton;if(W.get(O)!==q)O.update(),W.set(O,q)}return N}function Y(){W=new WeakMap}function H(U){let q=U.target;if(q.removeEventListener("dispose",H),Z.releaseStatesOfObject(q),$.remove(q.instanceMatrix),q.instanceColor!==null)$.remove(q.instanceColor)}return{update:X,dispose:Y}}var rU={[qQ]:"LINEAR_TONE_MAPPING",[EQ]:"REINHARD_TONE_MAPPING",[FQ]:"CINEON_TONE_MAPPING",[DQ]:"ACES_FILMIC_TONE_MAPPING",[RQ]:"AGX_TONE_MAPPING",[kQ]:"NEUTRAL_TONE_MAPPING",[OQ]:"CUSTOM_TONE_MAPPING"};function tU(J,Q,$,Z,K,W){let X=new uJ(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,H=null,U=null,q=new vJ;q.setAttribute("position",new LJ([-1,3,0,-1,-1,0,3,-1,0],3)),q.setAttribute("uv",new LJ([0,2,0,0,2,0],2));let F=new R$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new MJ(q,F),O=new T$(-1,1,1,-1,0,1),V=null,M=null,E=!1,D,I=null,P=[],z=!1,A=performance.now();this.setSize=function(w,G){if(X.setSize(w,G),Y!==null)Y.setSize(w,G);if(H!==null)H.setSize(w,G);for(let L=0;L<P.length;L++){let C=P[L];if(C.setSize)C.setSize(w,G)}},this.setEffects=function(w){P=w,z=P.length>0&&P[0].isRenderPass===!0;let{width:G,height:L}=X;if(P.length>0&&Y===null)Y=new uJ(G,L,{type:G9,depthBuffer:!1,stencilBuffer:!1}),H=new uJ(G,L,{type:G9,depthBuffer:!1,stencilBuffer:!1});let C=K===!0&&P.some((j)=>j.needsDepthTexture===!0);if(C!==(X.depthTexture!==null)){if(C===!0&&U===null){if(U=new g9(G,L),W===!0)U.format=I9,U.type=r9}X.dispose(),X.depthTexture=C?U:null,X.resolveDepthBuffer=C,X.storeMultisampledDepthBuffer=C}for(let j=0;j<P.length;j++){let S=P[j];if(S.setSize)S.setSize(G,L);if(C&&S.needsDepthTexture===!0&&S.setDepthTexture)S.setDepthTexture(U)}},this.begin=function(w,G){if(E)return!1;if(w.toneMapping===H9&&P.length===0)return!1;if(I=G,G!==null){let{width:L,height:C}=G;if(X.width!==L||X.height!==C)this.setSize(L,C)}if(z===!1)w.setRenderTarget(X);return D=w.toneMapping,w.toneMapping=H9,!0},this.hasRenderPass=function(){return z},this.end=function(w){w.toneMapping=D,E=!0;let G=performance.now(),L=(G-A)/1000;A=G;let C=X,j=Y;for(let S=0;S<P.length;S++){let x=P[S];if(x.enabled===!1)continue;if(x.render(w,j,C,L),x.needsSwap!==!1)C=j,j=j===Y?H:Y}if(V!==w.outputColorSpace||M!==w.toneMapping){if(V=w.outputColorSpace,M=w.toneMapping,F.defines={},n0.getTransfer(V)===KJ)F.defines.SRGB_TRANSFER="";let S=rU[M];if(S)F.defines[S]="";F.needsUpdate=!0}F.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(I),w.render(N,O),I=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){if(X.dispose(),Y!==null)Y.dispose();if(H!==null)H.dispose();if(U!==null)U.dispose();q.dispose(),F.dispose()}}var SW=new BJ,jW=new g9(1,1),yW=new D6(1),vW=new X6,fW=new q$,bW=new F6,UW=[],GW=[],NW=new Float32Array(16),qW=new Float32Array(9),EW=new Float32Array(4);function b8(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=UW[K];if(W===void 0)W=new Float32Array(K),UW[K]=W;if(Q!==0){Z.toArray(W,0);for(let X=1,Y=0;X!==Q;++X)Y+=$,J[X].toArray(W,Y)}return W}function RJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function kJ(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function A6(J,Q){let $=GW[Q];if($===void 0)$=new Int32Array(Q),GW[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function eU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function JG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(RJ($,Q))return;J.uniform2fv(this.addr,Q),kJ($,Q)}}function QG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(RJ($,Q))return;J.uniform3fv(this.addr,Q),kJ($,Q)}}function $G(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(RJ($,Q))return;J.uniform4fv(this.addr,Q),kJ($,Q)}}function ZG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(RJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),kJ($,Q)}else{if(RJ($,Z))return;EW.set(Z),J.uniformMatrix2fv(this.addr,!1,EW),kJ($,Z)}}function KG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(RJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),kJ($,Q)}else{if(RJ($,Z))return;qW.set(Z),J.uniformMatrix3fv(this.addr,!1,qW),kJ($,Z)}}function WG(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(RJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),kJ($,Q)}else{if(RJ($,Z))return;NW.set(Z),J.uniformMatrix4fv(this.addr,!1,NW),kJ($,Z)}}function XG(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function YG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(RJ($,Q))return;J.uniform2iv(this.addr,Q),kJ($,Q)}}function HG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(RJ($,Q))return;J.uniform3iv(this.addr,Q),kJ($,Q)}}function UG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(RJ($,Q))return;J.uniform4iv(this.addr,Q),kJ($,Q)}}function GG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function NG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(RJ($,Q))return;J.uniform2uiv(this.addr,Q),kJ($,Q)}}function qG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(RJ($,Q))return;J.uniform3uiv(this.addr,Q),kJ($,Q)}}function EG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(RJ($,Q))return;J.uniform4uiv(this.addr,Q),kJ($,Q)}}function w6(J){if(J.version===0)J.compareFunction=Y$,J.needsUpdate=!0;return J}function FG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=w6(jW);else W=SW;$.setTexture2D(Q||W,K)}function DG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||fW,K)}function OG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=w6(yW);else W=bW;$.setTextureCube(Q||W,K)}function RG(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||vW,K)}function kG(J){switch(J){case 5126:return eU;case 35664:return JG;case 35665:return QG;case 35666:return $G;case 35674:return ZG;case 35675:return KG;case 35676:return WG;case 5124:case 35670:return XG;case 35667:case 35671:return YG;case 35668:case 35672:return HG;case 35669:case 35673:return UG;case 5125:return GG;case 36294:return NG;case 36295:return qG;case 36296:return EG;case 35678:case 36198:case 36298:case 36306:case 35682:return FG;case 35679:case 36299:case 36307:return DG;case 35680:case 36300:case 36308:case 36293:return OG;case 36289:case 36303:case 36311:case 36292:return RG}}function VG(J,Q){J.uniform1fv(this.addr,Q)}function LG(J,Q){let $=b8(Q,this.size,2);J.uniform2fv(this.addr,$)}function MG(J,Q){let $=b8(Q,this.size,3);J.uniform3fv(this.addr,$)}function BG(J,Q){let $=b8(Q,this.size,4);J.uniform4fv(this.addr,$)}function zG(J,Q){let $=b8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function IG(J,Q){let $=b8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function AG(J,Q){let $=b8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function wG(J,Q){J.uniform1iv(this.addr,Q)}function CG(J,Q){J.uniform2iv(this.addr,Q)}function PG(J,Q){J.uniform3iv(this.addr,Q)}function _G(J,Q){J.uniform4iv(this.addr,Q)}function TG(J,Q){J.uniform1uiv(this.addr,Q)}function SG(J,Q){J.uniform2uiv(this.addr,Q)}function jG(J,Q){J.uniform3uiv(this.addr,Q)}function yG(J,Q){J.uniform4uiv(this.addr,Q)}function vG(J,Q,$){let Z=this.cache,K=Q.length,W=A6($,K);if(!RJ(Z,W))J.uniform1iv(this.addr,W),kJ(Z,W);let X;if(this.type===J.SAMPLER_2D_SHADOW)X=w6(jW);else X=SW;for(let Y=0;Y!==K;++Y)$.setTexture2D(Q[Y]||X,W[Y])}function fG(J,Q,$){let Z=this.cache,K=Q.length,W=A6($,K);if(!RJ(Z,W))J.uniform1iv(this.addr,W),kJ(Z,W);for(let X=0;X!==K;++X)$.setTexture3D(Q[X]||fW,W[X])}function bG(J,Q,$){let Z=this.cache,K=Q.length,W=A6($,K);if(!RJ(Z,W))J.uniform1iv(this.addr,W),kJ(Z,W);let X;if(this.type===J.SAMPLER_CUBE_SHADOW)X=w6(yW);else X=bW;for(let Y=0;Y!==K;++Y)$.setTextureCube(Q[Y]||X,W[Y])}function hG(J,Q,$){let Z=this.cache,K=Q.length,W=A6($,K);if(!RJ(Z,W))J.uniform1iv(this.addr,W),kJ(Z,W);for(let X=0;X!==K;++X)$.setTexture2DArray(Q[X]||vW,W[X])}function xG(J){switch(J){case 5126:return VG;case 35664:return LG;case 35665:return MG;case 35666:return BG;case 35674:return zG;case 35675:return IG;case 35676:return AG;case 5124:case 35670:return wG;case 35667:case 35671:return CG;case 35668:case 35672:return PG;case 35669:case 35673:return _G;case 5125:return TG;case 36294:return SG;case 36295:return jG;case 36296:return yG;case 35678:case 36198:case 36298:case 36306:case 35682:return vG;case 35679:case 36299:case 36307:return fG;case 35680:case 36300:case 36308:case 36293:return bG;case 36289:case 36303:case 36311:case 36292:return hG}}class hW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=kG(Q.type)}}class xW{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=xG(Q.type)}}class gW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let X=Z[K];X.setValue(J,Q[X.id],$)}}}var f$=/(\w+)(\])?(\[|\.)?/g;function FW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function gG(J,Q,$){let Z=J.name,K=Z.length;f$.lastIndex=0;while(!0){let W=f$.exec(Z),X=f$.lastIndex,Y=W[1],H=W[2]==="]",U=W[3];if(H)Y=Y|0;if(U===void 0||U==="["&&X+2===K){FW($,U===void 0?new hW(Y,J,Q):new xW(Y,J,Q));break}else{let F=$.map[Y];if(F===void 0)F=new gW(Y),FW($,F);$=F}}}class U7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let X=J.getActiveUniform(Q,W),Y=J.getUniformLocation(Q,X.name);gG(X,Y,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let X=Q[K],Y=$[X.id];if(Y.needsUpdate!==!1)X.setValue(J,Y.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function DW(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var pG=37297,mG=0;function lG(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let X=K;X<W;X++){let Y=X+1;Z.push(`${Y===Q?">":" "} ${Y}: ${$[X]}`)}return Z.join(`
`)}var OW=new v0;function dG(J){n0._getMatrix(OW,n0.workingColorSpace,J);let Q=`mat3( ${OW.elements.map(($)=>$.toFixed(4))} )`;switch(n0.getTransfer(J)){case K$:return[Q,"LinearTransferOETF"];case KJ:return[Q,"sRGBTransferOETF"];default:return j0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function RW(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let X=/ERROR: 0:(\d+)/.exec(W);if(X){let Y=parseInt(X[1]);return $.toUpperCase()+`

`+W+`

`+lG(J.getShaderSource(Q),Y)}else return W}function uG(J,Q){let $=dG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cG={[qQ]:"Linear",[EQ]:"Reinhard",[FQ]:"Cineon",[DQ]:"ACESFilmic",[RQ]:"AgX",[kQ]:"Neutral",[OQ]:"Custom"};function nG(J,Q){let $=cG[Q];if($===void 0)return j0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var M6=new p;function sG(){n0.getLuminanceCoefficients(M6);let J=M6.x.toFixed(4),Q=M6.y.toFixed(4),$=M6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function iG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(H7).join(`
`)}function oG(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function aG(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),X=W.name,Y=1;if(W.type===J.FLOAT_MAT2)Y=2;if(W.type===J.FLOAT_MAT3)Y=3;if(W.type===J.FLOAT_MAT4)Y=4;$[X]={type:W.type,location:J.getAttribLocation(Q,X),locationSize:Y}}return $}function H7(J){return J!==""}function kW(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function VW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var rG=/^[ \t]*#include +<([\w\d./]+)>/gm;function h$(J){return J.replace(rG,tG)}function tG(J,Q){let $=m0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return h$($)}var eG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function LW(J){return J.replace(eG,J5)}function J5(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function MW(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var Q5={[i8]:"SHADOWMAP_TYPE_PCF",[T8]:"SHADOWMAP_TYPE_VSM"};function $5(J){return Q5[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z5={[h9]:"ENVMAP_MODE_REFRACTION"};function K5(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Z5[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W5={[PK]:"ENVMAP_BLENDING_MULTIPLY",[_K]:"ENVMAP_BLENDING_MIX",[TK]:"ENVMAP_BLENDING_ADD"};function X5(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return W5[J.combine]||"ENVMAP_BLENDING_NONE"}function Y5(J,Q,$,Z){let K=J.getContext(),W=$.defines,X=$.vertexShader,Y=$.fragmentShader,H=$5($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",q=K5($),F=X5($),N=iG($),O=oG(W),V=K.createProgram(),M,E,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(H7).join(`
`),M.length>0)M+=`
`;if(E=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(H7).join(`
`),E.length>0)E+=`
`}else M=[MW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(H7).join(`
`),E=[MW($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+q:"",$.envMap?"#define "+F:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==H9?"#define TONE_MAPPING":"",$.toneMapping!==H9?m0.tonemapping_pars_fragment:"",$.toneMapping!==H9?nG("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",m0.colorspace_pars_fragment,uG("linearToOutputTexel",$.outputColorSpace),sG(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(H7).join(`
`);if(X=h$(X),X=kW(X,$),X=VW(X,$),Y=h$(Y),Y=kW(Y,$),Y=VW(Y,$),X=LW(X),Y=LW(Y),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,M=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,E=["#define varying in",$.glslVersion===H$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===H$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let I=D+M+X,P=D+E+Y,z=DW(K,K.VERTEX_SHADER,I),A=DW(K,K.FRAGMENT_SHADER,P);if(K.attachShader(V,z),K.attachShader(V,A),$.index0AttributeName!==void 0)K.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function w(j){if(J.debug.checkShaderErrors){let S=K.getProgramInfoLog(V)||"",x=K.getShaderInfoLog(z)||"",v=K.getShaderInfoLog(A)||"",b=S.trim(),n=x.trim(),u=v.trim(),f=!0,r=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(f=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,V,z,A);else{let d=RW(K,z,"vertex"),a=RW(K,A,"fragment");S0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+b+`
`+d+`
`+a)}else if(b!=="")j0("WebGLProgram: Program Info Log:",b);else if(n===""||u==="")r=!1;if(r)j.diagnostics={runnable:f,programLog:b,vertexShader:{log:n,prefix:M},fragmentShader:{log:u,prefix:E}}}K.deleteShader(z),K.deleteShader(A),G=new U7(K,V),L=aG(K,V)}let G;this.getUniforms=function(){if(G===void 0)w(this);return G};let L;this.getAttributes=function(){if(L===void 0)w(this);return L};let C=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=K.getProgramParameter(V,pG);return C},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=mG++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=z,this.fragmentShader=A,this}var H5=0;class pW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new mW(J),Q.set(J,$);return $}}class mW{constructor(J){this.id=H5++,this.code=J,this.usedTimes=0}}function U5(J){return J===e9||J===Q6||J===$6}function G5(J,Q,$,Z,K,W){let X=new Y6,Y=new pW,H=new Set,U=[],q=new Map,F=Z.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(G){if(H.add(G),G===0)return"uv";return`uv${G}`}function V(G,L,C,j,S,x){let v=j.fog,b=S.geometry,n=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?j.environment:null,u=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,f=Q.get(G.envMap||n,u),r=N[G.type],d=Z.precision;if(G.precision!==null){if(d=Z.getMaxPrecision(G.precision),d!==G.precision)j0("WebGLProgram.getParameters:",G.precision,"not supported, using",d,"instead.")}let a=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,O0=a!==void 0?a.length:0,D0=0;if(b.morphAttributes.position!==void 0)D0=1;if(b.morphAttributes.normal!==void 0)D0=2;if(b.morphAttributes.color!==void 0)D0=3;let i,Q0,k0,A0;if(r){let N0=E9[r];i=N0.vertexShader,Q0=N0.fragmentShader}else{i=G.vertexShader,Q0=G.fragmentShader;let N0=Y.getVertexShaderStage(G),d0=Y.getFragmentShaderStage(G);Y.update(G,N0,d0),k0=N0.id,A0=d0.id}let C0=J.getRenderTarget(),L0=J.state.buffers.depth.getReversed(),t0=S.isInstancedMesh===!0,p0=S.isBatchedMesh===!0,f0=!!G.map,$J=!!G.matcap,i0=!!f,UJ=i0&&f.isPMREMTexture===!0,GJ=!!G.aoMap,qJ=!!G.lightMap,pJ=!!G.bumpMap&&G.wireframe===!1,R0=!!G.normalMap,w0=!!G.displacementMap,l0=!!G.emissiveMap,o0=!!G.metalnessMap,zJ=!!G.roughnessMap,y=G.anisotropy>0,IJ=G.clearcoat>0,a0=G.diffuseRoughness>0,EJ=G.dispersion>0,X0=G.retroreflectivity>0,JJ=G.iridescence>0,T0=G.sheen>0,b0=G.transmission>0,AJ=y&&!!G.anisotropyMap,B=IJ&&!!G.clearcoatMap,R=IJ&&!!G.clearcoatNormalMap,h=IJ&&!!G.clearcoatRoughnessMap,J0=a0&&!!G.diffuseRoughnessMap,t=JJ&&!!G.iridescenceMap,Z0=JJ&&!!G.iridescenceThicknessMap,Y0=T0&&!!G.sheenColorMap,c=T0&&!!G.sheenRoughnessMap,o=!!G.specularMap,W0=!!G.specularColorMap,P0=!!G.specularIntensityMap,_=b0&&!!G.transmissionMap,s=b0&&!!G.thicknessMap,e=!!G.gradientMap,$0=!!G.alphaMap,G0=G.alphaTest>0,E0=!!G.alphaHash,V0=!!G.extensions,K0=H9;if(G.toneMapped){if(C0===null||C0.isXRRenderTarget===!0)K0=J.toneMapping}let x0=UJ?f.isCompressedCubeTexture?f.image[0].mipmaps:f.mipmaps:null,I0={shaderID:r,shaderType:G.type,shaderName:G.name,vertexShader:i,fragmentShader:Q0,defines:G.defines,customVertexShaderID:k0,customFragmentShaderID:A0,isRawShaderMaterial:G.isRawShaderMaterial===!0,glslVersion:G.glslVersion,precision:d,batching:p0,batchingColor:p0&&S._colorsTexture!==null,instancing:t0,instancingColor:t0&&S.instanceColor!==null,instancingMorph:t0&&S.morphTexture!==null,outputColorSpace:C0===null?J.outputColorSpace:C0.isXRRenderTarget===!0?C0.texture.colorSpace:n0.workingColorSpace,alphaToCoverage:!!G.alphaToCoverage,map:f0,matcap:$J,envMap:i0,envMapMode:i0&&f.mapping,envMapPMREM:UJ,envMapMaxLod:UJ?x0.length-1:null,envMapSize:UJ?x0[0].width:null,aoMap:GJ,lightMap:qJ,bumpMap:pJ,normalMap:R0,displacementMap:w0,emissiveMap:l0,normalMapObjectSpace:R0&&G.normalMapType===pK,normalMapTangentSpace:R0&&G.normalMapType===$$,packedNormalMap:R0&&G.normalMapType===$$&&U5(G.normalMap.format),metalnessMap:o0,roughnessMap:zJ,anisotropy:y,anisotropyMap:AJ,clearcoat:IJ,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:h,diffuseRoughness:a0,diffuseRoughnessMap:J0,dispersion:EJ,retroreflection:X0,iridescence:JJ,iridescenceMap:t,iridescenceThicknessMap:Z0,sheen:T0,sheenColorMap:Y0,sheenRoughnessMap:c,specularMap:o,specularColorMap:W0,specularIntensityMap:P0,transmission:b0,transmissionMap:_,thicknessMap:s,gradientMap:e,opaque:G.transparent===!1&&G.blending===o8&&G.alphaToCoverage===!1,alphaMap:$0,alphaTest:G0,alphaHash:E0,combine:G.combine,mapUv:f0&&O(G.map.channel),aoMapUv:GJ&&O(G.aoMap.channel),lightMapUv:qJ&&O(G.lightMap.channel),bumpMapUv:pJ&&O(G.bumpMap.channel),normalMapUv:R0&&O(G.normalMap.channel),displacementMapUv:w0&&O(G.displacementMap.channel),emissiveMapUv:l0&&O(G.emissiveMap.channel),metalnessMapUv:o0&&O(G.metalnessMap.channel),roughnessMapUv:zJ&&O(G.roughnessMap.channel),anisotropyMapUv:AJ&&O(G.anisotropyMap.channel),clearcoatMapUv:B&&O(G.clearcoatMap.channel),clearcoatNormalMapUv:R&&O(G.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:h&&O(G.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J0&&O(G.diffuseRoughnessMap.channel),iridescenceMapUv:t&&O(G.iridescenceMap.channel),iridescenceThicknessMapUv:Z0&&O(G.iridescenceThicknessMap.channel),sheenColorMapUv:Y0&&O(G.sheenColorMap.channel),sheenRoughnessMapUv:c&&O(G.sheenRoughnessMap.channel),specularMapUv:o&&O(G.specularMap.channel),specularColorMapUv:W0&&O(G.specularColorMap.channel),specularIntensityMapUv:P0&&O(G.specularIntensityMap.channel),transmissionMapUv:_&&O(G.transmissionMap.channel),thicknessMapUv:s&&O(G.thicknessMap.channel),alphaMapUv:$0&&O(G.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(R0||y),vertexNormals:!!b.attributes.normal,vertexColors:G.vertexColors,vertexAlphas:G.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!b.attributes.uv&&(f0||$0),fog:!!v,useFog:G.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:G.wireframe===!1&&(G.flatShading===!0||b.attributes.normal===void 0&&R0===!1&&(G.isMeshLambertMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isMeshPhysicalMaterial)),sizeAttenuation:G.sizeAttenuation===!0,logarithmicDepthBuffer:F,reversedDepthBuffer:L0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:O0,morphTextureStride:D0,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbeGrids:x.filter((N0)=>N0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:G.dithering,shadowMapEnabled:J.shadowMap.enabled&&C.length>0,shadowMapType:J.shadowMap.type,toneMapping:K0,decodeVideoTexture:f0&&G.map.isVideoTexture===!0&&n0.getTransfer(G.map.colorSpace)===KJ,decodeVideoTextureEmissive:l0&&G.emissiveMap.isVideoTexture===!0&&n0.getTransfer(G.emissiveMap.colorSpace)===KJ,premultipliedAlpha:G.premultipliedAlpha,doubleSided:G.side===Y9,flipSided:G.side===bJ,useDepthPacking:G.depthPacking>=0,depthPacking:G.depthPacking||0,index0AttributeName:G.index0AttributeName,extensionClipCullDistance:V0&&G.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(V0&&G.extensions.multiDraw===!0||p0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:G.customProgramCacheKey()};return I0.vertexUv1s=H.has(1),I0.vertexUv2s=H.has(2),I0.vertexUv3s=H.has(3),H.clear(),I0}function M(G){let L=[];if(G.shaderID)L.push(G.shaderID);else L.push(G.customVertexShaderID),L.push(G.customFragmentShaderID);if(G.defines!==void 0)for(let C in G.defines)L.push(C),L.push(G.defines[C]);if(G.isRawShaderMaterial===!1)E(L,G),D(L,G);return L.push(G.customProgramCacheKey),L.join()}function E(G,L){G.push(L.precision),G.push(L.outputColorSpace),G.push(L.envMapMode),G.push(L.envMapPMREM),G.push(L.envMapMaxLod),G.push(L.envMapSize),G.push(L.mapUv),G.push(L.alphaMapUv),G.push(L.lightMapUv),G.push(L.aoMapUv),G.push(L.bumpMapUv),G.push(L.normalMapUv),G.push(L.displacementMapUv),G.push(L.emissiveMapUv),G.push(L.metalnessMapUv),G.push(L.roughnessMapUv),G.push(L.anisotropyMapUv),G.push(L.clearcoatMapUv),G.push(L.clearcoatNormalMapUv),G.push(L.clearcoatRoughnessMapUv),G.push(L.diffuseRoughnessMapUv),G.push(L.iridescenceMapUv),G.push(L.iridescenceThicknessMapUv),G.push(L.sheenColorMapUv),G.push(L.sheenRoughnessMapUv),G.push(L.specularMapUv),G.push(L.specularColorMapUv),G.push(L.specularIntensityMapUv),G.push(L.transmissionMapUv),G.push(L.thicknessMapUv),G.push(L.combine),G.push(L.fogExp2),G.push(L.sizeAttenuation),G.push(L.morphTargetsCount),G.push(L.numSunLights),G.push(L.numDirLights),G.push(L.numPointLights),G.push(L.numSpotLights),G.push(L.numSpotLightMaps),G.push(L.numHemiLights),G.push(L.numRectAreaLights),G.push(L.numSunLightShadows),G.push(L.numDirLightShadows),G.push(L.numPointLightShadows),G.push(L.numSpotLightShadows),G.push(L.numSpotLightShadowsWithMaps),G.push(L.numLightProbeGrids),G.push(L.shadowMapType),G.push(L.toneMapping),G.push(L.numClippingPlanes),G.push(L.numClipIntersection),G.push(L.depthPacking)}function D(G,L){if(X.disableAll(),L.instancing)X.enable(0);if(L.instancingColor)X.enable(1);if(L.instancingMorph)X.enable(2);if(L.matcap)X.enable(3);if(L.envMap)X.enable(4);if(L.normalMapObjectSpace)X.enable(5);if(L.normalMapTangentSpace)X.enable(6);if(L.clearcoat)X.enable(7);if(L.iridescence)X.enable(8);if(L.alphaTest)X.enable(9);if(L.vertexColors)X.enable(10);if(L.vertexAlphas)X.enable(11);if(L.vertexUv1s)X.enable(12);if(L.vertexUv2s)X.enable(13);if(L.vertexUv3s)X.enable(14);if(L.vertexTangents)X.enable(15);if(L.anisotropy)X.enable(16);if(L.alphaHash)X.enable(17);if(L.batching)X.enable(18);if(L.dispersion)X.enable(19);if(L.retroreflection)X.enable(24);if(L.diffuseRoughness)X.enable(25);if(L.batchingColor)X.enable(20);if(L.gradientMap)X.enable(21);if(L.packedNormalMap)X.enable(22);if(L.vertexNormals)X.enable(23);if(G.push(X.mask),X.disableAll(),L.fog)X.enable(0);if(L.useFog)X.enable(1);if(L.flatShading)X.enable(2);if(L.logarithmicDepthBuffer)X.enable(3);if(L.reversedDepthBuffer)X.enable(4);if(L.skinning)X.enable(5);if(L.morphTargets)X.enable(6);if(L.morphNormals)X.enable(7);if(L.morphColors)X.enable(8);if(L.premultipliedAlpha)X.enable(9);if(L.shadowMapEnabled)X.enable(10);if(L.doubleSided)X.enable(11);if(L.flipSided)X.enable(12);if(L.useDepthPacking)X.enable(13);if(L.dithering)X.enable(14);if(L.transmission)X.enable(15);if(L.sheen)X.enable(16);if(L.opaque)X.enable(17);if(L.pointsUvs)X.enable(18);if(L.decodeVideoTexture)X.enable(19);if(L.decodeVideoTextureEmissive)X.enable(20);if(L.alphaToCoverage)X.enable(21);if(L.numLightProbeGrids>0)X.enable(22);if(L.hasPositionAttribute)X.enable(23);G.push(X.mask)}function I(G){let L=N[G.type],C;if(L){let j=E9[L];C=JW.clone(j.uniforms)}else C=G.uniforms;return C}function P(G,L){let C=q.get(L);if(C!==void 0)++C.usedTimes;else C=new Y5(J,L,G,K),U.push(C),q.set(L,C);return C}function z(G){if(--G.usedTimes===0){let L=U.indexOf(G);U[L]=U[U.length-1],U.pop(),q.delete(G.cacheKey),G.destroy()}}function A(G){Y.remove(G)}function w(){Y.dispose()}return{getParameters:V,getProgramCacheKey:M,getUniforms:I,acquireProgram:P,releaseProgram:z,releaseShaderCache:A,programs:U,dispose:w}}function N5(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let Y=J.get(X);if(Y===void 0)Y={},J.set(X,Y);return Y}function Z(X){J.delete(X)}function K(X,Y,H){J.get(X)[Y]=H}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function q5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function BW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function zW(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function X(N){let O=0;if(N.isInstancedMesh)O+=2;if(N.isSkinnedMesh)O+=1;return O}function Y(N,O,V,M,E,D){let I=J[Q];if(I===void 0)I={id:N.id,object:N,geometry:O,material:V,materialVariant:X(N),groupOrder:M,renderOrder:N.renderOrder,z:E,group:D},J[Q]=I;else I.id=N.id,I.object=N,I.geometry=O,I.material=V,I.materialVariant=X(N),I.groupOrder=M,I.renderOrder=N.renderOrder,I.z=E,I.group=D;return Q++,I}function H(N,O,V,M,E,D,I){if(I.reversedDepth===!0)E=-E;let P=Y(N,O,V,M,E,D);if(V.transmission>0)Z.push(P);else if(V.transparent===!0)K.push(P);else $.push(P)}function U(N,O,V,M,E,D){let I=Y(N,O,V,M,E,D);if(V.transmission>0)Z.unshift(I);else if(V.transparent===!0)K.unshift(I);else $.unshift(I)}function q(N,O){if($.length>1)$.sort(N||q5);if(Z.length>1)Z.sort(O||BW);if(K.length>1)K.sort(O||BW)}function F(){for(let N=Q,O=J.length;N<O;N++){let V=J[N];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:H,unshift:U,finish:F,sort:q}}function E5(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),X;if(W===void 0)X=new zW,J.set(Z,[X]);else if(K>=W.length)X=new zW,W.push(X);else X=W[K];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function F5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new p,color:new h0};break;case"SpotLight":$={position:new p,direction:new p,color:new h0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new p,color:new h0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new p,skyColor:new h0,groundColor:new h0};break;case"RectAreaLight":$={color:new h0,position:new p,halfWidth:new p,halfHeight:new p};break}return J[Q.id]=$,$}}}function D5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var O5=0;function R5(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function k5(J){let Q=new F5,$=D5(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new p,W=new YJ,X=new YJ;function Y(U){let q=0,F=0,N=0,O=0,V=0,M=0,E=0,D=0,I=0,P=0,z=0,A=0,w=0,G=0,L=0,C=0;U.sort(R5);for(let S=0,x=U.length;S<x;S++){let v=U[S],b=v.color,n=v.intensity,u=v.distance,f=null;if(v.shadow&&v.shadow.map)if(v.shadow.map.texture.format===e9)f=v.shadow.map.texture;else f=v.shadow.map.depthTexture||v.shadow.map.texture;if(v.isAmbientLight)q+=b.r*n,F+=b.g*n,N+=b.b*n;else if(v.isSunLight){let r=Q.get(v);if(r.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let d=v.shadow,a=$.get(v);a.shadowIntensity=d.intensity,a.shadowBias=d.bias,a.shadowNormalBias=d.normalBias,a.shadowRadius=d.radius,a.shadowMapSize.copy(d.mapSize).multiply(d.getFrameExtents()),Z.sunShadow[V]=a,Z.sunShadowMap[V]=f;let O0=d.getViewportCount();for(let D0=0;D0<O0;D0++)Z.sunShadowMatrix[M+D0]=d.getMatrix(D0),Z.sunShadowCascade[M+D0]=d._cascadeData[D0];M+=O0,V++}Z.sun[O]=r,O++}else if(v.isDirectionalLight){let r=Q.get(v);if(r.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let d=v.shadow,a=$.get(v);a.shadowIntensity=d.intensity,a.shadowBias=d.bias,a.shadowNormalBias=d.normalBias,a.shadowRadius=d.radius,a.shadowMapSize=d.mapSize,Z.directionalShadow[E]=a,Z.directionalShadowMap[E]=f,Z.directionalShadowMatrix[E]=v.shadow.matrix,A++}Z.directional[E]=r,E++}else if(v.isSpotLight){let r=Q.get(v);r.position.setFromMatrixPosition(v.matrixWorld),r.color.copy(b).multiplyScalar(n),r.distance=u,r.coneCos=Math.cos(v.angle),r.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),r.decay=v.decay,Z.spot[I]=r;let d=v.shadow;if(v.map){if(Z.spotLightMap[L]=v.map,L++,d.updateMatrices(v),v.castShadow)C++}if(Z.spotLightMatrix[I]=d.matrix,v.castShadow){let a=$.get(v);a.shadowIntensity=d.intensity,a.shadowBias=d.bias,a.shadowNormalBias=d.normalBias,a.shadowRadius=d.radius,a.shadowMapSize=d.mapSize,Z.spotShadow[I]=a,Z.spotShadowMap[I]=f,G++}I++}else if(v.isRectAreaLight){let r=Q.get(v);r.color.copy(b).multiplyScalar(n),r.halfWidth.set(v.width*0.5,0,0),r.halfHeight.set(0,v.height*0.5,0),Z.rectArea[P]=r,P++}else if(v.isPointLight){let r=Q.get(v);if(r.color.copy(v.color).multiplyScalar(v.intensity),r.distance=v.distance,r.decay=v.decay,v.castShadow){let d=v.shadow,a=$.get(v);a.shadowIntensity=d.intensity,a.shadowBias=d.bias,a.shadowNormalBias=d.normalBias,a.shadowRadius=d.radius,a.shadowMapSize=d.mapSize,a.shadowCameraNear=d.camera.near,a.shadowCameraFar=d.camera.far,Z.pointShadow[D]=a,Z.pointShadowMap[D]=f,Z.pointShadowMatrix[D]=v.shadow.matrix,w++}Z.point[D]=r,D++}else if(v.isHemisphereLight){let r=Q.get(v);r.skyColor.copy(v.color).multiplyScalar(n),r.groundColor.copy(v.groundColor).multiplyScalar(n),Z.hemi[z]=r,z++}}if(P>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=q0.LTC_FLOAT_1,Z.rectAreaLTC2=q0.LTC_FLOAT_2;else Z.rectAreaLTC1=q0.LTC_HALF_1,Z.rectAreaLTC2=q0.LTC_HALF_2;Z.ambient[0]=q,Z.ambient[1]=F,Z.ambient[2]=N;let j=Z.hash;if(j.sunLength!==O||j.directionalLength!==E||j.pointLength!==D||j.spotLength!==I||j.rectAreaLength!==P||j.hemiLength!==z||j.numSunShadows!==V||j.numDirectionalShadows!==A||j.numPointShadows!==w||j.numSpotShadows!==G||j.numSpotMaps!==L)Z.sun.length=O,Z.directional.length=E,Z.spot.length=I,Z.rectArea.length=P,Z.point.length=D,Z.hemi.length=z,Z.sunShadow.length=V,Z.sunShadowMap.length=V,Z.sunShadowMatrix.length=M,Z.sunShadowCascade.length=M,Z.directionalShadow.length=A,Z.directionalShadowMap.length=A,Z.directionalShadowMatrix.length=A,Z.pointShadow.length=w,Z.pointShadowMap.length=w,Z.pointShadowMatrix.length=w,Z.spotShadow.length=G,Z.spotShadowMap.length=G,Z.spotLightMatrix.length=G+L-C,Z.spotLightMap.length=L,Z.numSpotLightShadowsWithMaps=C,j.sunLength=O,j.directionalLength=E,j.pointLength=D,j.spotLength=I,j.rectAreaLength=P,j.hemiLength=z,j.numSunShadows=V,j.numDirectionalShadows=A,j.numPointShadows=w,j.numSpotShadows=G,j.numSpotMaps=L,Z.version=O5++}function H(U,q){let F=0,N=0,O=0,V=0,M=0,E=0,D=q.matrixWorldInverse;for(let I=0,P=U.length;I<P;I++){let z=U[I];if(z.isSunLight){let A=Z.sun[F];A.direction.setFromMatrixPosition(z.matrixWorld),A.direction.transformDirection(D),F++}else if(z.isDirectionalLight){let A=Z.directional[N];A.direction.setFromMatrixPosition(z.matrixWorld),K.setFromMatrixPosition(z.target.matrixWorld),A.direction.sub(K),A.direction.transformDirection(D),N++}else if(z.isSpotLight){let A=Z.spot[V];A.position.setFromMatrixPosition(z.matrixWorld),A.position.applyMatrix4(D),A.direction.setFromMatrixPosition(z.matrixWorld),K.setFromMatrixPosition(z.target.matrixWorld),A.direction.sub(K),A.direction.transformDirection(D),V++}else if(z.isRectAreaLight){let A=Z.rectArea[M];A.position.setFromMatrixPosition(z.matrixWorld),A.position.applyMatrix4(D),X.identity(),W.copy(z.matrixWorld),W.premultiply(D),X.extractRotation(W),A.halfWidth.set(z.width*0.5,0,0),A.halfHeight.set(0,z.height*0.5,0),A.halfWidth.applyMatrix4(X),A.halfHeight.applyMatrix4(X),M++}else if(z.isPointLight){let A=Z.point[O];A.position.setFromMatrixPosition(z.matrixWorld),A.position.applyMatrix4(D),O++}else if(z.isHemisphereLight){let A=Z.hemi[E];A.direction.setFromMatrixPosition(z.matrixWorld),A.direction.transformDirection(D),E++}}}return{setup:Y,setupView:H,state:Z}}function IW(J){let Q=new k5(J),$=[],Z=[],K=[];function W(F){q.camera=F,$.length=0,Z.length=0,K.length=0}function X(F){if(F.isLightProbeGrid)K.push(F);else $.push(F)}function Y(F){Z.push(F)}function H(){Q.setup($),K.sort((F,N)=>F.priority-N.priority||F.id-N.id)}function U(F){Q.setupView($,F)}let q={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:q,setupLights:H,setupLightsView:U,pushLight:X,pushShadow:Y}}function V5(J){let Q=new WeakMap;function $(K,W=0){let X=Q.get(K),Y;if(X===void 0)Y=new IW(J),Q.set(K,[Y]);else if(W>=X.length)Y=new IW(J),X.push(Y);else Y=X[W];return Y}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var L5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M5=`uniform sampler2D shadow_pass;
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
}`,B5=[new p(1,0,0),new p(-1,0,0),new p(0,1,0),new p(0,-1,0),new p(0,0,1),new p(0,0,-1)],z5=[new p(0,-1,0),new p(0,-1,0),new p(0,0,1),new p(0,0,-1),new p(0,-1,0),new p(0,-1,0)],AW=new YJ,Y7=new p,b$=new p;function I5(J,Q,$){let Z=new _8,K=new g0,W=new g0,X=new HJ,Y=new k$,H=new V$,U={},q=$.maxTextureSize,F={[S8]:bJ,[bJ]:S8,[Y9]:Y9},N=new _9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new g0},radius:{value:4}},vertexShader:L5,fragmentShader:M5}),O=N.clone();O.defines.HORIZONTAL_PASS=1;let V=new vJ;V.setAttribute("position",new X9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new MJ(V,N),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i8;let D=this.type;this.render=function(w,G,L){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(w.length===0)return;if(this.type===JK)j0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i8;let C=J.getRenderTarget(),j=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),x=J.state;if(x.setBlending(o9),x.buffers.depth.getReversed()===!0)x.buffers.color.setClear(0,0,0,0);else x.buffers.color.setClear(1,1,1,1);x.buffers.depth.setTest(!0),x.setScissorTest(!1);let v=D!==this.type;if(v)G.traverse(function(b){if(b.material)if(Array.isArray(b.material))b.material.forEach((n)=>n.needsUpdate=!0);else b.material.needsUpdate=!0});for(let b=0,n=w.length;b<n;b++){let u=w[b],f=u.shadow;if(f===void 0){j0("WebGLShadowMap:",u,"has no shadow.");continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;K.copy(f.mapSize);let r=f.getFrameExtents();if(K.multiply(r),W.copy(f.mapSize),K.x>q||K.y>q){if(K.x>q)W.x=Math.floor(q/r.x),K.x=W.x*r.x,f.mapSize.x=W.x;if(K.y>q)W.y=Math.floor(q/r.y),K.y=W.y*r.y,f.mapSize.y=W.y}let d=J.state.buffers.depth.getReversed();if(f.camera._reversedDepth=d,f.map===null||v===!0){if(f.map!==null){if(f.map.depthTexture!==null)f.map.depthTexture.dispose(),f.map.depthTexture=null;f.map.dispose()}if(this.type===T8){if(u.isPointLight){j0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}f.map=new uJ(K.x,K.y,{format:e9,type:G9,minFilter:dJ,magFilter:dJ,generateMipmaps:!1}),f.map.texture.name=u.name+".shadowMap",f.map.depthTexture=new g9(K.x,K.y,U9),f.map.depthTexture.name=u.name+".shadowMapDepth",f.map.depthTexture.format=t9,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=TJ,f.map.depthTexture.magFilter=TJ}else{if(u.isPointLight)f.map=new I6(K.x),f.map.depthTexture=new D6(K.x,x9);else f.map=new uJ(K.x,K.y),f.map.depthTexture=new g9(K.x,K.y,x9);if(f.map.depthTexture.name=u.name+".shadowMap",f.map.depthTexture.format=t9,this.type===i8)f.map.depthTexture.compareFunction=d?X$:W$,f.map.depthTexture.minFilter=dJ,f.map.depthTexture.magFilter=dJ;else f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=TJ,f.map.depthTexture.magFilter=TJ}f.camera.updateProjectionMatrix()}if(f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==K.x||f.map.height!==K.y))f.map.setSize(K.x,K.y);let a=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();if(u.isPointLight!==!0)f.updateMatrices(u,L);let O0=(f.camera.layers.mask&4294967294)!==0?f.camera.layers:L.layers;for(let D0=0;D0<a;D0++){let i=f.getCamera(D0);if(u.isPointLight){let{camera:Q0,matrix:k0}=f,A0=u.distance||Q0.far;if(A0!==Q0.far)Q0.far=A0,Q0.updateProjectionMatrix();Y7.setFromMatrixPosition(u.matrixWorld),Q0.position.copy(Y7),b$.copy(Q0.position),b$.add(B5[D0]),Q0.up.copy(z5[D0]),Q0.lookAt(b$),Q0.updateMatrixWorld(),k0.makeTranslation(-Y7.x,-Y7.y,-Y7.z),AW.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),f._frustum.setFromProjectionMatrix(AW,Q0.coordinateSystem,Q0.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)J.setRenderTarget(f.map,D0),J.clear();else{if(D0===0)J.setRenderTarget(f.map),J.clear();let Q0=f.getViewport(D0);X.set(W.x*Q0.x,W.y*Q0.y,W.x*Q0.z,W.y*Q0.w),x.viewport(X)}Z=f.getFrustum(D0),z(G,L,i,u,O0,this.type)}if(f.isPointLightShadow!==!0&&this.type===T8)I(f,L);f.needsUpdate=!1}D=this.type,E.needsUpdate=!1,J.setRenderTarget(C,j,S)};function I(w,G){let L=Q.update(M);if(N.defines.VSM_SAMPLES!==w.blurSamples)N.defines.VSM_SAMPLES=w.blurSamples,O.defines.VSM_SAMPLES=w.blurSamples,N.needsUpdate=!0,O.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new uJ(K.x,K.y,{format:e9,type:G9});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);N.uniforms.shadow_pass.value=w.map.depthTexture,N.uniforms.resolution.value.set(w.map.width,w.map.height),N.uniforms.radius.value=w.radius,J.setRenderTarget(w.mapPass),J.clear(),J.renderBufferDirect(G,null,L,N,M,null),O.uniforms.shadow_pass.value=w.mapPass.texture,O.uniforms.resolution.value.set(w.map.width,w.map.height),O.uniforms.radius.value=w.radius,J.setRenderTarget(w.map),J.clear(),J.renderBufferDirect(G,null,L,O,M,null)}function P(w,G,L,C){let j=null,S=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)j=S;else if(j=L.isPointLight===!0?H:Y,J.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let x=j.uuid,v=G.uuid,b=U[x];if(b===void 0)b={},U[x]=b;let n=b[v];if(n===void 0)n=j.clone(),b[v]=n,G.addEventListener("dispose",A);j=n}if(j.visible=G.visible,j.wireframe=G.wireframe,C===T8)j.side=G.shadowSide!==null?G.shadowSide:G.side;else j.side=G.shadowSide!==null?G.shadowSide:F[G.side];if(j.alphaMap=G.alphaMap,j.alphaTest=G.alphaToCoverage===!0?0.5:G.alphaTest,j.map=G.map,j.clipShadows=G.clipShadows,j.clippingPlanes=G.clippingPlanes,j.clipIntersection=G.clipIntersection,j.displacementMap=G.displacementMap,j.displacementScale=G.displacementScale,j.displacementBias=G.displacementBias,j.wireframeLinewidth=G.wireframeLinewidth,j.linewidth=G.linewidth,L.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let x=J.properties.get(j);x.light=L}return j}function z(w,G,L,C,j,S){if(w.visible===!1)return;if(w.layers.test(j)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&S===T8)&&(!w.frustumCulled||w.intersectsFrustum(Z))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let b=Q.update(w),n=w.material;if(Array.isArray(n)){let u=b.groups;for(let f=0,r=u.length;f<r;f++){let d=u[f],a=n[d.materialIndex];if(a&&a.visible){let O0=P(w,a,C,S);w.onBeforeShadow(J,w,G,L,b,O0,d),J.renderBufferDirect(L,null,b,O0,w,d),w.onAfterShadow(J,w,G,L,b,O0,d)}}}else if(n.visible){let u=P(w,n,C,S);w.onBeforeShadow(J,w,G,L,b,u,null),J.renderBufferDirect(L,null,b,u,w,null),w.onAfterShadow(J,w,G,L,b,u,null)}}}let v=w.children;for(let b=0,n=v.length;b<n;b++)z(v[b],G,L,C,j,S)}function A(w){w.target.removeEventListener("dispose",A);for(let L in U){let C=U[L],j=w.target.uuid;if(j in C)C[j].dispose(),delete C[j]}}}function A5(J,Q){function $(){let _=!1,s=new HJ,e=null,$0=new HJ(0,0,0,0);return{setMask:function(G0){if(e!==G0&&!_)J.colorMask(G0,G0,G0,G0),e=G0},setLocked:function(G0){_=G0},setClear:function(G0,E0,V0,K0,x0){if(x0===!0)G0*=K0,E0*=K0,V0*=K0;if(s.set(G0,E0,V0,K0),$0.equals(s)===!1)J.clearColor(G0,E0,V0,K0),$0.copy(s)},reset:function(){_=!1,e=null,$0.set(-1,0,0,0)}}}function Z(){let _=!1,s=!1,e=null,$0=null,G0=null;return{setReversed:function(E0){if(s!==E0){let V0=Q.get("EXT_clip_control");if(E0)V0.clipControlEXT(V0.LOWER_LEFT_EXT,V0.ZERO_TO_ONE_EXT);else V0.clipControlEXT(V0.LOWER_LEFT_EXT,V0.NEGATIVE_ONE_TO_ONE_EXT);s=E0;let K0=G0;G0=null,this.setClear(K0)}},getReversed:function(){return s},setTest:function(E0){if(E0)L0(J.DEPTH_TEST);else t0(J.DEPTH_TEST)},setMask:function(E0){if(e!==E0&&!_)J.depthMask(E0),e=E0},setFunc:function(E0){if(s)E0=oK[E0];if($0!==E0){switch(E0){case MK:J.depthFunc(J.NEVER);break;case BK:J.depthFunc(J.ALWAYS);break;case zK:J.depthFunc(J.LESS);break;case NQ:J.depthFunc(J.LEQUAL);break;case IK:J.depthFunc(J.EQUAL);break;case AK:J.depthFunc(J.GEQUAL);break;case wK:J.depthFunc(J.GREATER);break;case CK:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}$0=E0}},setLocked:function(E0){_=E0},setClear:function(E0){if(G0!==E0){if(G0=E0,s)E0=1-E0;J.clearDepth(E0)}},reset:function(){_=!1,e=null,$0=null,G0=null,s=!1}}}function K(){let _=!1,s=null,e=null,$0=null,G0=null,E0=null,V0=null,K0=null,x0=null;return{setTest:function(I0){if(!_)if(I0)L0(J.STENCIL_TEST);else t0(J.STENCIL_TEST)},setMask:function(I0){if(s!==I0&&!_)J.stencilMask(I0),s=I0},setFunc:function(I0,N0,d0){if(e!==I0||$0!==N0||G0!==d0)J.stencilFunc(I0,N0,d0),e=I0,$0=N0,G0=d0},setOp:function(I0,N0,d0){if(E0!==I0||V0!==N0||K0!==d0)J.stencilOp(I0,N0,d0),E0=I0,V0=N0,K0=d0},setLocked:function(I0){_=I0},setClear:function(I0){if(x0!==I0)J.clearStencil(I0),x0=I0},reset:function(){_=!1,s=null,e=null,$0=null,G0=null,E0=null,V0=null,K0=null,x0=null}}}let W=new $,X=new Z,Y=new K,H={},U=new WeakMap,q={},F={},N={},O=new WeakMap,V=[],M=null,E=!1,D=null,I=null,P=null,z=null,A=null,w=null,G=null,L=new h0(0,0,0),C=0,j=!1,S=null,x=null,v=null,b=null,n=null,u=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),f=!1,r=0,d=J.getParameter(J.VERSION);if(d.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(d)[1]),f=r>=1;else if(d.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(d)[1]),f=r>=2;let a=null,O0={},D0=J.getParameter(J.SCISSOR_BOX),i=J.getParameter(J.VIEWPORT),Q0=new HJ().fromArray(D0),k0=new HJ().fromArray(i);function A0(_,s,e,$0){let G0=new Uint8Array(4),E0=J.createTexture();J.bindTexture(_,E0),J.texParameteri(_,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(_,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let V0=0;V0<e;V0++)if(_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,$0,0,J.RGBA,J.UNSIGNED_BYTE,G0);else J.texImage2D(s+V0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,G0);return E0}let C0={};C0[J.TEXTURE_2D]=A0(J.TEXTURE_2D,J.TEXTURE_2D,1),C0[J.TEXTURE_CUBE_MAP]=A0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),C0[J.TEXTURE_2D_ARRAY]=A0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),C0[J.TEXTURE_3D]=A0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),X.setClear(1),Y.setClear(0),L0(J.DEPTH_TEST),X.setFunc(NQ),R0(!1),w0(YQ),L0(J.CULL_FACE),qJ(o9);function L0(_){if(q[_]!==!0)J.enable(_),q[_]=!0}function t0(_){if(q[_]!==!1)J.disable(_),q[_]=!1}function p0(_,s){if(_===J.FRAMEBUFFER){if(N[J.DRAW_FRAMEBUFFER]===s&&N[J.READ_FRAMEBUFFER]===s)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,s),N[J.DRAW_FRAMEBUFFER]=s,N[J.READ_FRAMEBUFFER]=s,!0}if(N[_]===s)return!1;return J.bindFramebuffer(_,s),N[_]=s,!0}function f0(_){if(_===J.FRAMEBUFFER)_=J.DRAW_FRAMEBUFFER;return N[_]||null}function $J(_,s){let e=V,$0=!1;if(_){if(e=O.get(s),e===void 0)e=[],O.set(s,e);let G0=_.textures;if(e.length!==G0.length||e[0]!==J.COLOR_ATTACHMENT0){for(let E0=0,V0=G0.length;E0<V0;E0++)e[E0]=J.COLOR_ATTACHMENT0+E0;e.length=G0.length,$0=!0}}else if(e[0]!==J.BACK)e[0]=J.BACK,$0=!0;if($0)J.drawBuffers(e)}function i0(_){if(M!==_)return J.useProgram(_),M=_,!0;return!1}let UJ={[j8]:J.FUNC_ADD,[$K]:J.FUNC_SUBTRACT,[ZK]:J.FUNC_REVERSE_SUBTRACT};UJ[KK]=J.MIN,UJ[WK]=J.MAX;let GJ={[XK]:J.ZERO,[YK]:J.ONE,[HK]:J.SRC_COLOR,[GK]:J.SRC_ALPHA,[OK]:J.SRC_ALPHA_SATURATE,[FK]:J.DST_COLOR,[qK]:J.DST_ALPHA,[UK]:J.ONE_MINUS_SRC_COLOR,[NK]:J.ONE_MINUS_SRC_ALPHA,[DK]:J.ONE_MINUS_DST_COLOR,[EK]:J.ONE_MINUS_DST_ALPHA,[RK]:J.CONSTANT_COLOR,[kK]:J.ONE_MINUS_CONSTANT_COLOR,[VK]:J.CONSTANT_ALPHA,[LK]:J.ONE_MINUS_CONSTANT_ALPHA};function qJ(_,s,e,$0,G0,E0,V0,K0,x0,I0){if(_===o9){if(E===!0)t0(J.BLEND),E=!1;return}if(E===!1)L0(J.BLEND),E=!0;if(_!==QK){if(_!==D||I0!==j){if(I!==j8||A!==j8)J.blendEquation(J.FUNC_ADD),I=j8,A=j8;if(I0)switch(_){case o8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case HQ:J.blendFunc(J.ONE,J.ONE);break;case UQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case GQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:S0("WebGLState: Invalid blending: ",_);break}else switch(_){case o8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case HQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case UQ:S0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case GQ:S0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:S0("WebGLState: Invalid blending: ",_);break}P=null,z=null,w=null,G=null,L.set(0,0,0),C=0,D=_,j=I0}return}if(G0=G0||s,E0=E0||e,V0=V0||$0,s!==I||G0!==A)J.blendEquationSeparate(UJ[s],UJ[G0]),I=s,A=G0;if(e!==P||$0!==z||E0!==w||V0!==G)J.blendFuncSeparate(GJ[e],GJ[$0],GJ[E0],GJ[V0]),P=e,z=$0,w=E0,G=V0;if(K0.equals(L)===!1||x0!==C)J.blendColor(K0.r,K0.g,K0.b,x0),L.copy(K0),C=x0;D=_,j=!1}function pJ(_,s){_.side===Y9?t0(J.CULL_FACE):L0(J.CULL_FACE);let e=_.side===bJ;if(s)e=!e;R0(e),_.blending===o8&&_.transparent===!1?qJ(o9):qJ(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),X.setFunc(_.depthFunc),X.setTest(_.depthTest),X.setMask(_.depthWrite),W.setMask(_.colorWrite);let $0=_.stencilWrite;if(Y.setTest($0),$0)Y.setMask(_.stencilWriteMask),Y.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),Y.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass);o0(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?L0(J.SAMPLE_ALPHA_TO_COVERAGE):t0(J.SAMPLE_ALPHA_TO_COVERAGE)}function R0(_){if(S!==_){if(_)J.frontFace(J.CW);else J.frontFace(J.CCW);S=_}}function w0(_){if(_!==tZ){if(L0(J.CULL_FACE),_!==x)if(_===YQ)J.cullFace(J.BACK);else if(_===eZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else t0(J.CULL_FACE);x=_}function l0(_){if(_!==v){if(f)J.lineWidth(_);v=_}}function o0(_,s,e){if(_){if(L0(J.POLYGON_OFFSET_FILL),b!==s||n!==e){if(b=s,n=e,X.getReversed())s=-s,e=-e;J.polygonOffset(s,e)}}else t0(J.POLYGON_OFFSET_FILL)}function zJ(_){if(_)L0(J.SCISSOR_TEST);else t0(J.SCISSOR_TEST)}function y(_){if(_===void 0)_=J.TEXTURE0+u-1;if(a!==_)J.activeTexture(_),a=_}function IJ(_,s,e){if(e===void 0)if(a===null)e=J.TEXTURE0+u-1;else e=a;let $0=O0[e];if($0===void 0)$0={type:void 0,texture:void 0},O0[e]=$0;if($0.type!==_||$0.texture!==s){if(a!==e)J.activeTexture(e),a=e;J.bindTexture(_,s||C0[_]),$0.type=_,$0.texture=s}}function a0(){let _=O0[a];if(_!==void 0&&_.type!==void 0)J.bindTexture(_.type,null),_.type=void 0,_.texture=void 0}function EJ(){try{J.compressedTexImage2D(...arguments)}catch(_){S0("WebGLState:",_)}}function X0(){try{J.compressedTexImage3D(...arguments)}catch(_){S0("WebGLState:",_)}}function JJ(){try{J.texSubImage2D(...arguments)}catch(_){S0("WebGLState:",_)}}function T0(){try{J.texSubImage3D(...arguments)}catch(_){S0("WebGLState:",_)}}function b0(){try{J.compressedTexSubImage2D(...arguments)}catch(_){S0("WebGLState:",_)}}function AJ(){try{J.compressedTexSubImage3D(...arguments)}catch(_){S0("WebGLState:",_)}}function B(){try{J.texStorage2D(...arguments)}catch(_){S0("WebGLState:",_)}}function R(){try{J.texStorage3D(...arguments)}catch(_){S0("WebGLState:",_)}}function h(){try{J.texImage2D(...arguments)}catch(_){S0("WebGLState:",_)}}function J0(){try{J.texImage3D(...arguments)}catch(_){S0("WebGLState:",_)}}function t(_){if(F[_]!==void 0)return F[_];else return J.getParameter(_)}function Z0(_,s){if(F[_]!==s)J.pixelStorei(_,s),F[_]=s}function Y0(_){if(Q0.equals(_)===!1)J.scissor(_.x,_.y,_.z,_.w),Q0.copy(_)}function c(_){if(k0.equals(_)===!1)J.viewport(_.x,_.y,_.z,_.w),k0.copy(_)}function o(_,s){let e=U.get(s);if(e===void 0)e=new WeakMap,U.set(s,e);let $0=e.get(_);if($0===void 0)$0=J.getUniformBlockIndex(s,_.name),J.uniformBlockBinding(s,$0,$0),e.set(_,$0)}function W0(_,s,e){let G0=U.get(s).get(_);if(H[G0]!==e)J.bindBufferBase(J.UNIFORM_BUFFER,G0,e),H[G0]=e}function P0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),q={},F={},a=null,O0={},N={},H={},O=new WeakMap,V=[],M=null,E=!1,D=null,I=null,P=null,z=null,A=null,w=null,G=null,L=new h0(0,0,0),C=0,j=!1,S=null,x=null,v=null,b=null,n=null,Q0.set(0,0,J.canvas.width,J.canvas.height),k0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),X.reset(),Y.reset()}return{buffers:{color:W,depth:X,stencil:Y},enable:L0,disable:t0,bindFramebuffer:p0,getBoundFramebuffer:f0,drawBuffers:$J,useProgram:i0,setBlending:qJ,setMaterial:pJ,setFlipSided:R0,setCullFace:w0,setLineWidth:l0,setPolygonOffset:o0,setScissorTest:zJ,activeTexture:y,bindTexture:IJ,unbindTexture:a0,compressedTexImage2D:EJ,compressedTexImage3D:X0,texImage2D:h,texImage3D:J0,pixelStorei:Z0,getParameter:t,updateUBOMapping:o,uniformBlockBinding:W0,texStorage2D:B,texStorage3D:R,texSubImage2D:JJ,texSubImage3D:T0,compressedTexSubImage2D:b0,compressedTexSubImage3D:AJ,scissor:Y0,viewport:c,reset:P0}}function w5(J,Q,$,Z,K,W,X){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new g0,q=new WeakMap,F=new Set,N,O=new WeakMap,V=new Set,M=new FinalizationRegistry((B)=>V.delete(B)),E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(B){}function D(B,R){return E?new OffscreenCanvas(B,R):C8("canvas")}function I(B,R,h){let J0=1,t=AJ(B);if(t.width>h||t.height>h)J0=h/Math.max(t.width,t.height);if(J0<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Z0=Math.floor(J0*t.width),Y0=Math.floor(J0*t.height);if(N===void 0)N=D(Z0,Y0);let c=R?D(Z0,Y0):N;return c.width=Z0,c.height=Y0,c.getContext("2d").drawImage(B,0,0,Z0,Y0),j0("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+Z0+"x"+Y0+")."),c}else{if("data"in B)j0("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return B}return B}function P(B){if(B.type===U9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return B.generateMipmaps}function z(B){J.generateMipmap(B)}function A(B){if(B.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(B.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function w(B,R,h,J0,t,Z0=!1){if(B!==null){if(J[B]!==void 0)return J[B];j0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Y0;if(J0){if(Y0=Q.get("EXT_texture_norm16"),!Y0)j0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let c=R;if(R===J.RED){if(h===J.FLOAT)c=J.R32F;if(h===J.HALF_FLOAT)c=J.R16F;if(h===J.UNSIGNED_BYTE)c=J.R8;if(h===J.UNSIGNED_SHORT&&Y0)c=Y0.R16_EXT;if(h===J.SHORT&&Y0)c=Y0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)c=J.R8UI;if(h===J.UNSIGNED_SHORT)c=J.R16UI;if(h===J.UNSIGNED_INT)c=J.R32UI;if(h===J.BYTE)c=J.R8I;if(h===J.SHORT)c=J.R16I;if(h===J.INT)c=J.R32I}if(R===J.RG){if(h===J.FLOAT)c=J.RG32F;if(h===J.HALF_FLOAT)c=J.RG16F;if(h===J.UNSIGNED_BYTE)c=J.RG8;if(h===J.UNSIGNED_SHORT&&Y0)c=Y0.RG16_EXT;if(h===J.SHORT&&Y0)c=Y0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)c=J.RG8UI;if(h===J.UNSIGNED_SHORT)c=J.RG16UI;if(h===J.UNSIGNED_INT)c=J.RG32UI;if(h===J.BYTE)c=J.RG8I;if(h===J.SHORT)c=J.RG16I;if(h===J.INT)c=J.RG32I}if(R===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)c=J.RGB8UI;if(h===J.UNSIGNED_SHORT)c=J.RGB16UI;if(h===J.UNSIGNED_INT)c=J.RGB32UI;if(h===J.BYTE)c=J.RGB8I;if(h===J.SHORT)c=J.RGB16I;if(h===J.INT)c=J.RGB32I}if(R===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)c=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)c=J.RGBA16UI;if(h===J.UNSIGNED_INT)c=J.RGBA32UI;if(h===J.BYTE)c=J.RGBA8I;if(h===J.SHORT)c=J.RGBA16I;if(h===J.INT)c=J.RGBA32I}if(R===J.RGB){if(h===J.UNSIGNED_SHORT&&Y0)c=Y0.RGB16_EXT;if(h===J.SHORT&&Y0)c=Y0.RGB16_SNORM_EXT;if(h===J.UNSIGNED_INT_5_9_9_9_REV)c=J.RGB9_E5;if(h===J.UNSIGNED_INT_10F_11F_11F_REV)c=J.R11F_G11F_B10F}if(R===J.RGBA){let o=Z0?K$:n0.getTransfer(t);if(h===J.FLOAT)c=J.RGBA32F;if(h===J.HALF_FLOAT)c=J.RGBA16F;if(h===J.UNSIGNED_BYTE)c=o===KJ?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT&&Y0)c=Y0.RGBA16_EXT;if(h===J.SHORT&&Y0)c=Y0.RGBA16_SNORM_EXT;if(h===J.UNSIGNED_SHORT_4_4_4_4)c=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)c=J.RGB5_A1}if(c===J.R16F||c===J.R32F||c===J.RG16F||c===J.RG32F||c===J.RGBA16F||c===J.RGBA32F)Q.get("EXT_color_buffer_float");return c}function G(B,R){let h;if(B){if(R===null||R===x9||R===r9)h=J.DEPTH24_STENCIL8;else if(R===U9)h=J.DEPTH32F_STENCIL8;else if(R===t8)h=J.DEPTH24_STENCIL8,j0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===x9||R===r9)h=J.DEPTH_COMPONENT24;else if(R===U9)h=J.DEPTH_COMPONENT32F;else if(R===t8)h=J.DEPTH_COMPONENT16;return h}function L(B,R){if(P(B)===!0||B.isFramebufferTexture&&B.minFilter!==TJ&&B.minFilter!==dJ)return Math.log2(Math.max(R.width,R.height))+1;else if(B.mipmaps.length>0)return B.mipmaps.length;else if(B.isCompressedTexture&&Array.isArray(B.image))return R.mipmaps.length;else return 1}function C(B){let R=new WeakRef(B);Z.get(B).__ref=R,V.add(R),M.register(B,R,R)}function j(B){let R=Z.get(B).__ref;if(R===void 0)return;V.delete(R),M.unregister(R)}function S(B){v(B.target)}function x(B){b(B.target)}function v(B){if(B.removeEventListener("dispose",S),j(B),u(B),B.isVideoTexture)q.delete(B);if(B.isHTMLTexture)F.delete(B)}function b(B){B.removeEventListener("dispose",x),j(B),r(B)}function n(){for(let B of V){let R=B.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)b(R);else v(R)}V.clear(),F.clear()}function u(B){let R=Z.get(B);if(R.__webglInit===void 0)return;let h=B.source,J0=O.get(h);if(J0){let t=J0[R.__cacheKey];if(t.usedTimes--,t.usedTimes===0)f(B);if(Object.keys(J0).length===0)O.delete(h)}Z.remove(B)}function f(B){let R=Z.get(B);J.deleteTexture(R.__webglTexture);let h=B.source,J0=O.get(h);delete J0[R.__cacheKey],X.memory.textures--}function r(B){let R=Z.get(B);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let h=B.depthTexture;if(h&&h.renderTarget===B)v(h);if(B.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(R.__webglFramebuffer[t]))for(let Z0=0;Z0<R.__webglFramebuffer[t].length;Z0++)J.deleteFramebuffer(R.__webglFramebuffer[t][Z0]);else J.deleteFramebuffer(R.__webglFramebuffer[t]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[t])}else{if(Array.isArray(R.__webglFramebuffer))for(let t=0;t<R.__webglFramebuffer.length;t++)J.deleteFramebuffer(R.__webglFramebuffer[t]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let t=0;t<R.__webglColorRenderbuffer.length;t++)if(R.__webglColorRenderbuffer[t])J.deleteRenderbuffer(R.__webglColorRenderbuffer[t])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let J0=B.textures;for(let t=0,Z0=J0.length;t<Z0;t++){let Y0=Z.get(J0[t]);if(Y0.__webglTexture)J.deleteTexture(Y0.__webglTexture),X.memory.textures--;Z.remove(J0[t])}Z.remove(B)}let d=0;function a(){d=0}function O0(){return d}function D0(B){d=B}function i(){let B=d;if(B>=K.maxTextures)j0("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+K.maxTextures);return d+=1,B}function Q0(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function k0(B,R){let h=Z.get(B);if(B.isVideoTexture)T0(B);if(B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&h.__version!==B.version){let J0=B.image;if(J0===null)j0("WebGLRenderer: Texture marked for update but no image data found.");else if(J0.complete===!1)j0("WebGLRenderer: Texture marked for update but image is incomplete");else{qJ(h,B,R);return}}else if(B.isExternalTexture)h.__webglTexture=B.sourceTexture?B.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+R)}function A0(B,R){let h=Z.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&h.__version!==B.version){qJ(h,B,R);return}else if(B.isExternalTexture)h.__webglTexture=B.sourceTexture?B.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+R)}function C0(B,R){let h=Z.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&h.__version!==B.version){qJ(h,B,R);return}$.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+R)}function L0(B,R){let h=Z.get(B);if(B.version>0&&h.__version!==B.version){pJ(h,B,R);return}$.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+R)}let t0={[B9]:J.REPEAT,[o7]:J.CLAMP_TO_EDGE,[SK]:J.MIRRORED_REPEAT},p0={[TJ]:J.NEAREST,[a7]:J.NEAREST_MIPMAP_NEAREST,[VQ]:J.NEAREST_MIPMAP_LINEAR,[dJ]:J.LINEAR,[jK]:J.LINEAR_MIPMAP_NEAREST,[y8]:J.LINEAR_MIPMAP_LINEAR},f0={[mK]:J.NEVER,[Y$]:J.ALWAYS,[lK]:J.LESS,[W$]:J.LEQUAL,[dK]:J.EQUAL,[X$]:J.GEQUAL,[uK]:J.GREATER,[cK]:J.NOTEQUAL};function $J(B,R){let{magFilter:h,minFilter:J0}=R;if(R.type===U9&&R.format!==t9&&R.format!==I9&&Q.has("OES_texture_float_linear")===!1){if(h!==TJ||J0!==TJ&&J0!==a7)W9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");h=TJ,J0=J0!==TJ&&J0!==dJ&&R.mipmaps.length>0?a7:TJ}if(J.texParameteri(B,J.TEXTURE_WRAP_S,t0[R.wrapS]),J.texParameteri(B,J.TEXTURE_WRAP_T,t0[R.wrapT]),B===J.TEXTURE_3D||B===J.TEXTURE_2D_ARRAY)J.texParameteri(B,J.TEXTURE_WRAP_R,t0[R.wrapR]);if(J.texParameteri(B,J.TEXTURE_MAG_FILTER,p0[h]),J.texParameteri(B,J.TEXTURE_MIN_FILTER,p0[J0]),R.compareFunction)J.texParameteri(B,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(B,J.TEXTURE_COMPARE_FUNC,f0[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===TJ)return;if(R.minFilter!==VQ&&R.minFilter!==y8)return;if(R.type===U9&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||Z.get(R).__currentAnisotropy){let t=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(B,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,K.getMaxAnisotropy())),Z.get(R).__currentAnisotropy=R.anisotropy}}}function i0(B,R){let h=!1;if(B.__webglInit===void 0)B.__webglInit=!0,R.addEventListener("dispose",S),C(R);let J0=R.source,t=O.get(J0);if(t===void 0)t={},O.set(J0,t);let Z0=Q0(R);if(Z0!==B.__cacheKey){if(t[Z0]===void 0)t[Z0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,h=!0;t[Z0].usedTimes++;let Y0=t[B.__cacheKey];if(Y0!==void 0){if(t[B.__cacheKey].usedTimes--,Y0.usedTimes===0)f(R)}B.__cacheKey=Z0,B.__webglTexture=t[Z0].texture}return h}function UJ(B,R,h){return Math.floor(Math.floor(B/h)/R)}function GJ(B,R,h,J0){let Z0=B.updateRanges;if(Z0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,h,J0,R.data);else{Z0.sort((P0,_)=>P0.start-_.start);let Y0=0;for(let P0=1;P0<Z0.length;P0++){let _=Z0[Y0],s=Z0[P0],e=_.start+_.count,$0=UJ(s.start,R.width,4),G0=UJ(_.start,R.width,4);if(s.start<=e+1&&$0===G0&&UJ(s.start+s.count-1,R.width,4)===$0)_.count=Math.max(_.count,s.start+s.count-_.start);else++Y0,Z0[Y0]=s}Z0.length=Y0+1;let c=$.getParameter(J.UNPACK_ROW_LENGTH),o=$.getParameter(J.UNPACK_SKIP_PIXELS),W0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let P0=0,_=Z0.length;P0<_;P0++){let s=Z0[P0],e=Math.floor(s.start/4),$0=Math.ceil(s.count/4),G0=e%R.width,E0=Math.floor(e/R.width),V0=$0,K0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,G0),$.pixelStorei(J.UNPACK_SKIP_ROWS,E0),$.texSubImage2D(J.TEXTURE_2D,0,G0,E0,V0,1,h,J0,R.data)}B.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,c),$.pixelStorei(J.UNPACK_SKIP_PIXELS,o),$.pixelStorei(J.UNPACK_SKIP_ROWS,W0)}}function qJ(B,R,h){let J0=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)J0=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)J0=J.TEXTURE_3D;let t=i0(B,R),Z0=R.source;$.bindTexture(J0,B.__webglTexture,J.TEXTURE0+h);let Y0=Z.get(Z0);if(Z0.version!==Y0.__version||t===!0){if($.activeTexture(J.TEXTURE0+h),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let K0=n0.getPrimaries(n0.workingColorSpace),x0=R.colorSpace===J8?null:n0.getPrimaries(R.colorSpace),I0=R.colorSpace===J8||K0===x0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,I0)}$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let o=I(R.image,!1,K.maxTextureSize);o=b0(R,o);let W0=W.convert(R.format,R.colorSpace),P0=W.convert(R.type),_=w(R.internalFormat,W0,P0,R.normalized,R.colorSpace,R.isVideoTexture);$J(J0,R);let s,e=R.mipmaps,$0=R.isVideoTexture!==!0,G0=Y0.__version===void 0||t===!0,E0=Z0.dataReady,V0=L(R,o);if(R.isDepthTexture){if(_=G(R.format===I9,R.type),G0)if($0)$.texStorage2D(J.TEXTURE_2D,1,_,o.width,o.height);else $.texImage2D(J.TEXTURE_2D,0,_,o.width,o.height,0,W0,P0,null)}else if(R.isDataTexture)if(e.length>0){if($0&&G0)$.texStorage2D(J.TEXTURE_2D,V0,_,e[0].width,e[0].height);for(let K0=0,x0=e.length;K0<x0;K0++)if(s=e[K0],$0){if(E0)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,s.width,s.height,W0,P0,s.data)}else $.texImage2D(J.TEXTURE_2D,K0,_,s.width,s.height,0,W0,P0,s.data);R.generateMipmaps=!1}else if($0){if(G0)$.texStorage2D(J.TEXTURE_2D,V0,_,o.width,o.height);if(E0)GJ(R,o,W0,P0)}else $.texImage2D(J.TEXTURE_2D,0,_,o.width,o.height,0,W0,P0,o.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if($0&&G0)$.texStorage3D(J.TEXTURE_2D_ARRAY,V0,_,e[0].width,e[0].height,o.depth);for(let K0=0,x0=e.length;K0<x0;K0++)if(s=e[K0],R.format!==z9)if(W0!==null)if($0){if(E0)if(R.layerUpdates.size>0){let I0=v$(s.width,s.height,R.format,R.type);for(let N0 of R.layerUpdates){let d0=s.data.subarray(N0*I0/s.data.BYTES_PER_ELEMENT,(N0+1)*I0/s.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,N0,s.width,s.height,1,W0,d0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,s.width,s.height,o.depth,W0,s.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,K0,_,s.width,s.height,o.depth,0,s.data,0,0);else j0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(E0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,s.width,s.height,o.depth,W0,P0,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,K0,_,s.width,s.height,o.depth,0,W0,P0,s.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if($0&&G0)$.texStorage2D(J.TEXTURE_2D,V0,_,e[0].width,e[0].height);for(let K0=0,x0=e.length;K0<x0;K0++)if(s=e[K0],R.format!==z9)if(W0!==null)if($0){if(E0)$.compressedTexSubImage2D(J.TEXTURE_2D,K0,0,0,s.width,s.height,W0,s.data)}else $.compressedTexImage2D(J.TEXTURE_2D,K0,_,s.width,s.height,0,s.data);else j0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(E0)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,s.width,s.height,W0,P0,s.data)}else $.texImage2D(J.TEXTURE_2D,K0,_,s.width,s.height,0,W0,P0,s.data)}else if(R.isDataArrayTexture)if($0){if(G0)$.texStorage3D(J.TEXTURE_2D_ARRAY,V0,_,o.width,o.height,o.depth);if(E0)if(R.layerUpdates.size>0){let K0=v$(o.width,o.height,R.format,R.type);for(let x0 of R.layerUpdates){let I0=o.data.subarray(x0*K0/o.data.BYTES_PER_ELEMENT,(x0+1)*K0/o.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,x0,o.width,o.height,1,W0,P0,I0)}R.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,W0,P0,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,_,o.width,o.height,o.depth,0,W0,P0,o.data);else if(R.isData3DTexture)if($0){if(G0)$.texStorage3D(J.TEXTURE_3D,V0,_,o.width,o.height,o.depth);if(E0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,W0,P0,o.data)}else $.texImage3D(J.TEXTURE_3D,0,_,o.width,o.height,o.depth,0,W0,P0,o.data);else if(R.isFramebufferTexture){if(G0)if($0)$.texStorage2D(J.TEXTURE_2D,V0,_,o.width,o.height);else{let{width:K0,height:x0}=o;for(let I0=0;I0<V0;I0++)$.texImage2D(J.TEXTURE_2D,I0,_,K0,x0,0,W0,P0,null),K0>>=1,x0>>=1}}else if(R.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let K0=J.canvas;if(K0.getAttribute("content")!=="drawable")K0.setAttribute("content","drawable");if(!o.hasAttribute("drawable"))o.setAttribute("drawable","");if(o.parentNode!==K0){K0.appendChild(o),F.add(R),K0.onpaint=(d0)=>{let FJ=d0.changedElements;for(let mJ of F)if(FJ.includes(mJ.image))mJ.needsUpdate=!0},K0.requestPaint();return}let x0;try{x0=K0.getElementImageDefaultSize(o)}catch(d0){if(d0.name!=="InvalidStateError")throw d0;K0.requestPaint();return}let I0=Math.ceil(x0.width),N0=Math.ceil(x0.height);if(I0===0||N0===0)return;if(G0||B.__width!==I0||B.__height!==N0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,I0,N0,0,J.RGBA,J.UNSIGNED_BYTE,null),B.__width=I0,B.__height=N0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,o,{width:I0,height:N0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(e.length>0){if($0&&G0){let K0=AJ(e[0]);$.texStorage2D(J.TEXTURE_2D,V0,_,K0.width,K0.height)}for(let K0=0,x0=e.length;K0<x0;K0++)if(s=e[K0],$0){if(E0)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,W0,P0,s)}else $.texImage2D(J.TEXTURE_2D,K0,_,W0,P0,s);R.generateMipmaps=!1}else if($0){if(G0){let K0=AJ(o);$.texStorage2D(J.TEXTURE_2D,V0,_,K0.width,K0.height)}if(E0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,W0,P0,o)}else $.texImage2D(J.TEXTURE_2D,0,_,W0,P0,o);if(P(R)&&R.mipmapsAutoUpdate===!0)z(J0);if(Y0.__version=Z0.version,R.onUpdate)R.onUpdate(R)}B.__version=R.version}function pJ(B,R,h){if(R.image.length!==6)return;let J0=i0(B,R),t=R.source;$.bindTexture(J.TEXTURE_CUBE_MAP,B.__webglTexture,J.TEXTURE0+h);let Z0=Z.get(t);if(t.version!==Z0.__version||J0===!0){$.activeTexture(J.TEXTURE0+h);let Y0=n0.getPrimaries(n0.workingColorSpace),c=R.colorSpace===J8?null:n0.getPrimaries(R.colorSpace),o=R.colorSpace===J8||Y0===c?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,o);let W0=R.isCompressedTexture||R.image[0].isCompressedTexture,P0=R.image[0]&&R.image[0].isDataTexture,_=[];for(let N0=0;N0<6;N0++){if(!W0&&!P0)_[N0]=I(R.image[N0],!0,K.maxCubemapSize);else _[N0]=P0?R.image[N0].image:R.image[N0];_[N0]=b0(R,_[N0])}let s=_[0],e=W.convert(R.format,R.colorSpace),$0=W.convert(R.type),G0=w(R.internalFormat,e,$0,R.normalized,R.colorSpace),E0=R.isVideoTexture!==!0,V0=Z0.__version===void 0||J0===!0,K0=t.dataReady,x0=L(R,s);$J(J.TEXTURE_CUBE_MAP,R);let I0;if(R.isDepthTexture){if(G0=G(R.format===I9,R.type),V0)if(E0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,G0,s.width,s.height);else for(let N0=0;N0<6;N0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,G0,s.width,s.height,0,e,$0,null)}else if(W0){if(E0&&V0)$.texStorage2D(J.TEXTURE_CUBE_MAP,x0,G0,s.width,s.height);for(let N0=0;N0<6;N0++){I0=_[N0].mipmaps;for(let d0=0;d0<I0.length;d0++){let FJ=I0[d0];if(R.format!==z9)if(e!==null)if(E0){if(K0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,d0,0,0,FJ.width,FJ.height,e,FJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,d0,G0,FJ.width,FJ.height,0,FJ.data);else j0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(E0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,d0,0,0,FJ.width,FJ.height,e,$0,FJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,d0,G0,FJ.width,FJ.height,0,e,$0,FJ.data)}}}else{if(I0=R.mipmaps,E0&&V0){if(I0.length>0)x0++;let N0=AJ(_[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,x0,G0,N0.width,N0.height)}for(let N0=0;N0<6;N0++)if(P0){if(E0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,0,0,_[N0].width,_[N0].height,e,$0,_[N0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,G0,_[N0].width,_[N0].height,0,e,$0,_[N0].data);for(let d0=0;d0<I0.length;d0++){let mJ=I0[d0].image[N0].image;if(E0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,d0+1,0,0,mJ.width,mJ.height,e,$0,mJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,d0+1,G0,mJ.width,mJ.height,0,e,$0,mJ.data)}}else{if(E0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,0,0,e,$0,_[N0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,G0,e,$0,_[N0]);for(let d0=0;d0<I0.length;d0++){let FJ=I0[d0];if(E0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,d0+1,0,0,e,$0,FJ.image[N0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,d0+1,G0,e,$0,FJ.image[N0])}}}if(P(R)&&R.mipmapsAutoUpdate===!0)z(J.TEXTURE_CUBE_MAP);if(Z0.__version=t.version,R.onUpdate)R.onUpdate(R)}B.__version=R.version}function R0(B,R,h,J0,t,Z0){let Y0=W.convert(h.format,h.colorSpace),c=W.convert(h.type),o=w(h.internalFormat,Y0,c,h.normalized,h.colorSpace),W0=Z.get(R),P0=Z.get(h);if(P0.__renderTarget=R,!W0.__hasExternalTextures){let _=Math.max(1,R.width>>Z0),s=Math.max(1,R.height>>Z0);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)$.texImage3D(t,Z0,o,_,s,R.depth,0,Y0,c,null);else $.texImage2D(t,Z0,o,_,s,0,Y0,c,null)}if($.bindFramebuffer(J.FRAMEBUFFER,B),JJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J0,t,P0.__webglTexture,0,X0(R));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,J0,t,P0.__webglTexture,Z0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function w0(B,R,h){if(J.bindRenderbuffer(J.RENDERBUFFER,B),R.depthBuffer){let J0=R.depthTexture,t=J0&&J0.isDepthTexture?J0.type:null,Z0=G(R.stencilBuffer,t),Y0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(JJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,X0(R),Z0,R.width,R.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,X0(R),Z0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,Z0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,Y0,J.RENDERBUFFER,B)}else{let J0=R.textures;for(let t=0;t<J0.length;t++){let Z0=J0[t],Y0=W.convert(Z0.format,Z0.colorSpace),c=W.convert(Z0.type),o=w(Z0.internalFormat,Y0,c,Z0.normalized,Z0.colorSpace);if(JJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,X0(R),o,R.width,R.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,X0(R),o,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,o,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function l0(B,R,h){let J0=R.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let t=Z.get(R.depthTexture);t.__renderTarget=R;let Z0=J0?R.depthTexture.image[0]:R.depthTexture.image;if(!t.__webglTexture||Z0.width!==R.width||Z0.height!==R.height)Z0.width=R.width,Z0.height=R.height,R.depthTexture.needsUpdate=!0;if(J0)L0(R.depthTexture,0);else k0(R.depthTexture,0);let Y0=t.__webglTexture,c=X0(R),o=J0?J.TEXTURE_CUBE_MAP_POSITIVE_X+h:J.TEXTURE_2D,W0=R.depthTexture.format===I9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===t9)if(JJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,W0,o,Y0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,W0,o,Y0,0);else if(R.depthTexture.format===I9)if(JJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,W0,o,Y0,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,W0,o,Y0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function o0(B){let R=Z.get(B),h=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let J0=B.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(J0){let t=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J0.removeEventListener("dispose",t)};J0.addEventListener("dispose",t),R.__depthDisposeCallback=t}R.__boundDepthTexture=J0}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if(h)for(let J0=0;J0<6;J0++)l0(R.__webglFramebuffer[J0],B,J0);else if(B.texture.mipmaps.length>0)l0(R.__webglFramebuffer[0],B,0);else l0(R.__webglFramebuffer,B,0);else if(h){R.__webglDepthbuffer=[];for(let J0=0;J0<6;J0++)if($.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[J0]),R.__webglDepthbuffer[J0]===void 0)R.__webglDepthbuffer[J0]=J.createRenderbuffer(),w0(R.__webglDepthbuffer[J0],B,!1);else{let t=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=R.__webglDepthbuffer[J0];J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,Z0)}}else{if(B.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),w0(R.__webglDepthbuffer,B,!1);else{let t=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,Z0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function zJ(B,R,h){let J0=Z.get(B);if(R!==void 0)R0(J0.__webglFramebuffer,B,B.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)o0(B)}function y(B){let R=B.texture,h=Z.get(B),J0=Z.get(R);B.addEventListener("dispose",x),C(B);let t=B.textures,Z0=B.isWebGLCubeRenderTarget===!0,Y0=t.length>1;if(!Y0){if(J0.__webglTexture===void 0)J0.__webglTexture=J.createTexture();J0.__version=R.version,X.memory.textures++}if(Z0){h.__webglFramebuffer=[];for(let c=0;c<6;c++)if(R.mipmaps.length>0){h.__webglFramebuffer[c]=[];for(let o=0;o<R.mipmaps.length;o++)h.__webglFramebuffer[c][o]=J.createFramebuffer()}else h.__webglFramebuffer[c]=J.createFramebuffer()}else{if(R.mipmaps.length>0){h.__webglFramebuffer=[];for(let c=0;c<R.mipmaps.length;c++)h.__webglFramebuffer[c]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(Y0)for(let c=0,o=t.length;c<o;c++){let W0=Z.get(t[c]);if(W0.__webglTexture===void 0)W0.__webglTexture=J.createTexture(),X.memory.textures++}if(B.samples>0&&JJ(B)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let c=0;c<t.length;c++){let o=t[c];h.__webglColorRenderbuffer[c]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[c]);let W0=W.convert(o.format,o.colorSpace),P0=W.convert(o.type),_=w(o.internalFormat,W0,P0,o.normalized,o.colorSpace,B.isXRRenderTarget===!0),s=X0(B);J.renderbufferStorageMultisample(J.RENDERBUFFER,s,_,B.width,B.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+c,J.RENDERBUFFER,h.__webglColorRenderbuffer[c])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),B.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),w0(h.__webglDepthRenderbuffer,B,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Z0){$.bindTexture(J.TEXTURE_CUBE_MAP,J0.__webglTexture),$J(J.TEXTURE_CUBE_MAP,R);for(let c=0;c<6;c++)if(R.mipmaps.length>0)for(let o=0;o<R.mipmaps.length;o++)R0(h.__webglFramebuffer[c][o],B,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,o);else R0(h.__webglFramebuffer[c],B,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+c,0);if(P(R))z(J.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}else if(Y0){for(let c=0,o=t.length;c<o;c++){let W0=t[c],P0=Z.get(W0),_=J.TEXTURE_2D;if(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)_=B.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(_,P0.__webglTexture),$J(_,W0),R0(h.__webglFramebuffer,B,W0,J.COLOR_ATTACHMENT0+c,_,0),P(W0))z(_)}$.unbindTexture()}else{let c=J.TEXTURE_2D;if(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)c=B.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(c,J0.__webglTexture),$J(c,R),R.mipmaps.length>0)for(let o=0;o<R.mipmaps.length;o++)R0(h.__webglFramebuffer[o],B,R,J.COLOR_ATTACHMENT0,c,o);else R0(h.__webglFramebuffer,B,R,J.COLOR_ATTACHMENT0,c,0);if(P(R))z(c);else if(R.mipmaps.length>0)J.texParameteri(c,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}if(B.depthBuffer)o0(B)}function IJ(B){let R=B.textures;for(let h=0,J0=R.length;h<J0;h++){let t=R[h];if(P(t)&&t.mipmapsAutoUpdate===!0){let Z0=A(B),Y0=Z.get(t).__webglTexture;$.bindTexture(Z0,Y0),z(Z0),$.unbindTexture()}}}let a0=[];function EJ(B){if(B.samples>0){if(JJ(B)===!1){let{textures:R,width:h,height:J0}=B,t=J.COLOR_BUFFER_BIT,Z0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=Z.get(B),c=R.length>1;if(c)for(let W0=0;W0<R.length;W0++)$.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+W0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+W0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y0.__webglFramebuffer);for(let W0=0;W0<R.length;W0++){if(B.resolveDepthBuffer){if(B.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(B.stencilBuffer&&B.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(c){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,Y0.__webglColorRenderbuffer[W0]);let P0=Z.get(R[W0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,P0,0)}if(J.blitFramebuffer(0,0,h,J0,0,0,h,J0,t,J.NEAREST),H===!0){if(a0.length=0,a0.push(J.COLOR_ATTACHMENT0+W0),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1)a0.push(Z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,a0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),c)for(let W0=0;W0<R.length;W0++){$.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+W0,J.RENDERBUFFER,Y0.__webglColorRenderbuffer[W0]);let P0=Z.get(R[W0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+W0,J.TEXTURE_2D,P0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y0.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&H){let R=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function X0(B){return Math.min(K.maxSamples,B.samples)}function JJ(B){let R=Z.get(B);return B.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function T0(B){let R=X.render.frame;if(q.get(B)!==R)q.set(B,R),B.update()}function b0(B,R){let{colorSpace:h,format:J0,type:t}=B;if(B.isCompressedTexture===!0||B.isVideoTexture===!0)return R;if(h!==Z$&&h!==J8)if(n0.getTransfer(h)===KJ){if(J0!==z9||t!==tJ)j0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else S0("WebGLTextures: Unsupported texture color space:",h);return R}function AJ(B){if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement)U.width=B.naturalWidth||B.width,U.height=B.naturalHeight||B.height;else if(typeof VideoFrame<"u"&&B instanceof VideoFrame)U.width=B.displayWidth,U.height=B.displayHeight;else U.width=B.width,U.height=B.height;return U}this.allocateTextureUnit=i,this.resetTextureUnits=a,this.getTextureUnits=O0,this.setTextureUnits=D0,this.setTexture2D=k0,this.setTexture2DArray=A0,this.setTexture3D=C0,this.setTextureCube=L0,this.rebindTextures=zJ,this.setupRenderTarget=y,this.updateRenderTargetMipmap=IJ,this.updateMultisampleRenderTarget=EJ,this.setupDepthRenderbuffer=o0,this.setupFrameBufferTexture=R0,this.useMultisampledRTT=JJ,this.dispose=n}function C5(J,Q){function $(Z,K=J8){let W,X=n0.getTransfer(K);if(Z===tJ)return J.UNSIGNED_BYTE;if(Z===MQ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===BQ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===fK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===bK)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===yK)return J.BYTE;if(Z===vK)return J.SHORT;if(Z===t8)return J.UNSIGNED_SHORT;if(Z===LQ)return J.INT;if(Z===x9)return J.UNSIGNED_INT;if(Z===U9)return J.FLOAT;if(Z===G9)return J.HALF_FLOAT;if(Z===hK)return J.ALPHA;if(Z===xK)return J.RGB;if(Z===z9)return J.RGBA;if(Z===t9)return J.DEPTH_COMPONENT;if(Z===I9)return J.DEPTH_STENCIL;if(Z===gK)return J.RED;if(Z===zQ)return J.RED_INTEGER;if(Z===e9)return J.RG;if(Z===IQ)return J.RG_INTEGER;if(Z===AQ)return J.RGBA_INTEGER;if(Z===r7||Z===t7||Z===e7||Z===J6)if(X===KJ)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===r7)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===t7)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===e7)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===J6)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===r7)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===t7)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===e7)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===J6)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===wQ||Z===CQ||Z===PQ||Z===_Q)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===wQ)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===CQ)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===PQ)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===_Q)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===TQ||Z===SQ||Z===jQ||Z===yQ||Z===vQ||Z===Q6||Z===fQ)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===TQ||Z===SQ)return X===KJ?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===jQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===yQ)return W.COMPRESSED_R11_EAC;if(Z===vQ)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===Q6)return W.COMPRESSED_RG11_EAC;if(Z===fQ)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===bQ||Z===hQ||Z===xQ||Z===gQ||Z===pQ||Z===mQ||Z===lQ||Z===dQ||Z===uQ||Z===cQ||Z===nQ||Z===sQ||Z===iQ||Z===oQ)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===bQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===hQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===xQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===gQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===pQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===mQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===lQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===dQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===uQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===cQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===nQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===sQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===iQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===oQ)return X===KJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===aQ||Z===rQ||Z===tQ)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===aQ)return X===KJ?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===rQ)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===tQ)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===eQ||Z===J$||Z===$6||Z===Q$)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===eQ)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===J$)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===$6)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===Q$)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===r9)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var P5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_5=`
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

}`;class lW{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new O6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new _9({vertexShader:P5,fragmentShader:_5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new MJ(new N9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dW extends A9{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,X="local-floor",Y=1,H=null,U=null,q=null,F=null,N=null,O=null,V=typeof XRWebGLBinding<"u",M=new lW,E={},D=Q.getContextAttributes(),I=null,P=null,z=[],A=[],w=new g0,G=null,L=null,C=new fJ;C.viewport=new HJ;let j=new fJ;j.viewport=new HJ;let S=[C,j],x=new S$,v=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let Q0=z[i];if(Q0===void 0)Q0=new J7,z[i]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(i){let Q0=z[i];if(Q0===void 0)Q0=new J7,z[i]=Q0;return Q0.getGripSpace()},this.getHand=function(i){let Q0=z[i];if(Q0===void 0)Q0=new J7,z[i]=Q0;return Q0.getHandSpace()};function n(i){let Q0=A.indexOf(i.inputSource);if(Q0===-1)return;let k0=z[Q0];if(k0!==void 0)k0.update(i.inputSource,i.frame,H||W),k0.dispatchEvent({type:i.type,data:i.inputSource})}function u(){Z.removeEventListener("select",n),Z.removeEventListener("selectstart",n),Z.removeEventListener("selectend",n),Z.removeEventListener("squeeze",n),Z.removeEventListener("squeezestart",n),Z.removeEventListener("squeezeend",n),Z.removeEventListener("end",u),Z.removeEventListener("inputsourceschange",f);for(let i=0;i<z.length;i++){let Q0=A[i];if(Q0===null)continue;A[i]=null,z[i].disconnect(Q0)}v=null,b=null,M.reset();for(let i in E)delete E[i];if(J.setRenderTarget(I),N=null,F=null,q=null,Z=null,P=null,D0.stop(),$.isPresenting=!1,J.setPixelRatio(G),J.setSize(w.width,w.height,!1),L!==null){let i=L.camera;i.fov=L.fov,i.zoom=L.zoom,i.updateProjectionMatrix(),L=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(K=i,$.isPresenting===!0)j0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(X=i,$.isPresenting===!0)j0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||W},this.setReferenceSpace=function(i){H=i},this.getBaseLayer=function(){return F!==null?F:N},this.getBinding=function(){if(q===null&&V)q=new XRWebGLBinding(Z,Q);return q},this.getFrame=function(){return O},this.getSession=function(){return Z},this.setSession=async function(i){if(Z=i,Z!==null){if(I=J.getRenderTarget(),Z.addEventListener("select",n),Z.addEventListener("selectstart",n),Z.addEventListener("selectend",n),Z.addEventListener("squeeze",n),Z.addEventListener("squeezestart",n),Z.addEventListener("squeezeend",n),Z.addEventListener("end",u),Z.addEventListener("inputsourceschange",f),D.xrCompatible!==!0)await Q.makeXRCompatible();if(G=J.getPixelRatio(),J.getSize(w),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let k0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:K};N=new XRWebGLLayer(Z,Q,k0),Z.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),P=new uJ(N.framebufferWidth,N.framebufferHeight,{format:z9,type:tJ,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let k0=null,A0=null,C0=null;if(D.depth)C0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,k0=D.stencil?I9:t9,A0=D.stencil?r9:x9;let L0={colorFormat:Q.RGBA8,depthFormat:C0,scaleFactor:K};q=this.getBinding(),F=q.createProjectionLayer(L0),Z.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),P=new uJ(F.textureWidth,F.textureHeight,{format:z9,type:tJ,depthTexture:new g9(F.textureWidth,F.textureHeight,A0,void 0,void 0,void 0,void 0,void 0,void 0,k0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(Y),H=null,W=await Z.requestReferenceSpace(X),D0.setContext(Z),D0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function f(i){for(let Q0=0;Q0<i.removed.length;Q0++){let k0=i.removed[Q0],A0=A.indexOf(k0);if(A0>=0)A[A0]=null,z[A0].disconnect(k0)}for(let Q0=0;Q0<i.added.length;Q0++){let k0=i.added[Q0],A0=A.indexOf(k0);if(A0===-1){for(let L0=0;L0<z.length;L0++)if(L0>=A.length){A.push(k0),A0=L0;break}else if(A[L0]===null){A[L0]=k0,A0=L0;break}if(A0===-1)break}let C0=z[A0];if(C0)C0.connect(k0)}}function r(i,Q0){if(Q0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices(Q0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if(Z===null)return;let{near:Q0,far:k0}=i;if(M.texture!==null){if(M.depthNear>0)Q0=M.depthNear;if(M.depthFar>0)k0=M.depthFar}if(x.near=j.near=C.near=Q0,x.far=j.far=C.far=k0,v!==x.near||b!==x.far)Z.updateRenderState({depthNear:x.near,depthFar:x.far}),v=x.near,b=x.far;x.layers.mask=i.layers.mask|6,C.layers.mask=x.layers.mask&-5,j.layers.mask=x.layers.mask&-3;let A0=i.parent,C0=x.cameras;r(x,A0);for(let L0=0;L0<C0.length;L0++)r(C0[L0],A0);if(x.projectionMatrix.copy(C.projectionMatrix),x.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&i.isPerspectiveCamera)L={camera:i,fov:i.fov,zoom:i.zoom};d(i,x,A0)};function d(i,Q0,k0){if(k0===null)i.matrix.copy(Q0.matrixWorld);else i.matrix.copy(k0.matrixWorld),i.matrix.invert(),i.matrix.multiply(Q0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy(Q0.projectionMatrix),i.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=n7*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return x},this.getFoveation=function(){if(F===null&&N===null)return;return Y},this.setFoveation=function(i){if(Y=i,F!==null)F.fixedFoveation=i;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=i},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(x)},this.getCameraTexture=function(i){return E[i]};let a=null;function O0(i,Q0){if(U=Q0.getViewerPose(H||W),O=Q0,U!==null){let k0=U.views;if(N!==null)J.setRenderTargetFramebuffer(P,N.framebuffer),J.setRenderTarget(P);let A0=!1;if(k0.length!==x.cameras.length)x.cameras.length=0,A0=!0;for(let p0=0;p0<k0.length;p0++){let f0=k0[p0],$J=null;if(N!==null)$J=N.getViewport(f0);else{let UJ=q.getViewSubImage(F,f0);if($J=UJ.viewport,p0===0)J.setRenderTargetTextures(P,UJ.colorTexture,UJ.depthStencilTexture),J.setRenderTarget(P)}let i0=S[p0];if(i0===void 0)i0=new fJ,i0.layers.enable(p0),i0.viewport=new HJ,S[p0]=i0;if(i0.matrix.fromArray(f0.transform.matrix),i0.matrix.decompose(i0.position,i0.quaternion,i0.scale),i0.projectionMatrix.fromArray(f0.projectionMatrix),i0.projectionMatrixInverse.copy(i0.projectionMatrix).invert(),i0.viewport.set($J.x,$J.y,$J.width,$J.height),p0===0)x.matrix.copy(i0.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale);if(A0===!0)x.cameras.push(i0)}let C0=Z.enabledFeatures;if(C0&&C0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&V){q=$.getBinding();let p0=q.getDepthInformation(k0[0]);if(p0&&p0.isValid&&p0.texture)M.init(p0,Z.renderState)}if(C0&&C0.includes("camera-access")&&V){J.state.unbindTexture(),q=$.getBinding();for(let p0=0;p0<k0.length;p0++){let f0=k0[p0].camera;if(f0){let $J=E[f0];if(!$J)$J=new O6,E[f0]=$J;let i0=q.getCameraImage(f0);$J.sourceTexture=i0}}}}for(let k0=0;k0<z.length;k0++){let A0=A[k0],C0=z[k0];if(A0!==null&&C0!==void 0)C0.update(A0,Q0,H||W)}if(a)a(i,Q0);if(Q0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Q0});O=null}let D0=new wW;D0.setAnimationLoop(O0),this.setAnimationLoop=function(i){a=i},this.dispose=function(){}}}var T5=new YJ,uW=new v0;uW.set(-1,0,0,0,1,0,0,0,1);function S5(J,Q){function $(E,D){if(E.matrixAutoUpdate===!0)E.updateMatrix();D.value.copy(E.matrix)}function Z(E,D){if(D.color.getRGB(E.fogColor.value,O$(J)),D.isFog)E.fogNear.value=D.near,E.fogFar.value=D.far;else if(D.isFogExp2)E.fogDensity.value=D.density}function K(E,D,I,P,z){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)W(E,D);else if(D.isMeshLambertMaterial){if(W(E,D),D.envMap)E.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)W(E,D),F(E,D);else if(D.isMeshPhongMaterial){if(W(E,D),q(E,D),D.envMap)E.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(W(E,D),N(E,D),D.isMeshPhysicalMaterial)O(E,D,z)}else if(D.isMeshMatcapMaterial)W(E,D),V(E,D);else if(D.isMeshDepthMaterial)W(E,D);else if(D.isMeshDistanceMaterial)W(E,D),M(E,D);else if(D.isMeshNormalMaterial)W(E,D);else if(D.isLineBasicMaterial){if(X(E,D),D.isLineDashedMaterial)Y(E,D)}else if(D.isPointsMaterial)H(E,D,I,P);else if(D.isSpriteMaterial)U(E,D);else if(D.isShadowMaterial)E.color.value.copy(D.color),E.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(E,D){if(E.opacity.value=D.opacity,D.color)E.diffuse.value.copy(D.color);if(D.emissive)E.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)E.map.value=D.map,$(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.bumpMap){if(E.bumpMap.value=D.bumpMap,$(D.bumpMap,E.bumpMapTransform),E.bumpScale.value=D.bumpScale,D.side===bJ)E.bumpScale.value*=-1}if(D.normalMap){if(E.normalMap.value=D.normalMap,$(D.normalMap,E.normalMapTransform),E.normalScale.value.copy(D.normalScale),D.side===bJ)E.normalScale.value.negate()}if(D.displacementMap)E.displacementMap.value=D.displacementMap,$(D.displacementMap,E.displacementMapTransform),E.displacementScale.value=D.displacementScale,E.displacementBias.value=D.displacementBias;if(D.emissiveMap)E.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,E.emissiveMapTransform);if(D.specularMap)E.specularMap.value=D.specularMap,$(D.specularMap,E.specularMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest;let I=Q.get(D),P=I.envMap,z=I.envMapRotation;if(P){if(E.envMap.value=P,E.envMapRotation.value.setFromMatrix4(T5.makeRotationFromEuler(z)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1)E.envMapRotation.value.premultiply(uW);E.reflectivity.value=D.reflectivity,E.ior.value=D.ior,E.refractionRatio.value=D.refractionRatio}if(D.lightMap)E.lightMap.value=D.lightMap,E.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,E.lightMapTransform);if(D.aoMap)E.aoMap.value=D.aoMap,E.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,E.aoMapTransform)}function X(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,D.map)E.map.value=D.map,$(D.map,E.mapTransform)}function Y(E,D){E.dashSize.value=D.dashSize,E.totalSize.value=D.dashSize+D.gapSize,E.scale.value=D.scale}function H(E,D,I,P){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.size.value=D.size*I,E.scale.value=P*0.5,D.map)E.map.value=D.map,$(D.map,E.uvTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function U(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.rotation.value=D.rotation,D.map)E.map.value=D.map,$(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function q(E,D){E.specular.value.copy(D.specular),E.shininess.value=Math.max(D.shininess,0.0001)}function F(E,D){if(D.gradientMap)E.gradientMap.value=D.gradientMap}function N(E,D){if(E.metalness.value=D.metalness,D.metalnessMap)E.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=D.roughness,D.roughnessMap)E.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,E.roughnessMapTransform);if(D.envMap)E.envMapIntensity.value=D.envMapIntensity}function O(E,D,I){if(E.ior.value=D.ior,D.diffuseRoughness>0){if(E.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)E.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,E.diffuseRoughnessMapTransform)}if(D.sheen>0){if(E.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),E.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)E.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,E.sheenColorMapTransform);if(D.sheenRoughnessMap)E.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(E.clearcoat.value=D.clearcoat,E.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)E.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,E.clearcoatMapTransform);if(D.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(E.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===bJ)E.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)E.dispersion.value=D.dispersion;if(D.retroreflectivity>0)E.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(E.iridescence.value=D.iridescence,E.iridescenceIOR.value=D.iridescenceIOR,E.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,E.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)E.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,E.iridescenceMapTransform);if(D.iridescenceThicknessMap)E.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(D.transmission>0){if(E.transmission.value=D.transmission,E.transmissionSamplerMap.value=I.texture,E.transmissionSamplerSize.value.set(I.width,I.height),D.transmissionMap)E.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=D.thickness,D.thicknessMap)E.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=D.attenuationDistance,E.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(E.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)E.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=D.specularIntensity,E.specularColor.value.copy(D.specularColor),D.specularColorMap)E.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,E.specularColorMapTransform);if(D.specularIntensityMap)E.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,E.specularIntensityMapTransform)}function V(E,D){if(D.matcap)E.matcap.value=D.matcap}function M(E,D){let I=Q.get(D).light;E.referencePosition.value.setFromMatrixPosition(I.matrixWorld),E.nearDistance.value=I.shadow.camera.near,E.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function j5(J,Q,$,Z){let K={},W={};function X(I,P){let z=P.program;Z.uniformBlockBinding(I,z,K[I.id])}function Y(I,P){let z=K[I.id];if(z===void 0)V(I),z=H(I),K[I.id]=z,I.addEventListener("dispose",E);let A=P.program;Z.updateUBOMapping(I,A);let w=Q.render.frame;if(W[I.id]!==w)U(I),W[I.id]=w}function H(I){let P=J.createBuffer(),z=I.__size,A=I.usage;return J.bindBuffer(J.UNIFORM_BUFFER,P),J.bufferData(J.UNIFORM_BUFFER,z,A),J.bindBuffer(J.UNIFORM_BUFFER,null),P}function U(I){let P=K[I.id],z=I.uniforms,A=I.__cache;J.bindBuffer(J.UNIFORM_BUFFER,P);for(let w=0,G=z.length;w<G;w++){let L=z[w];if(Array.isArray(L))for(let C=0,j=L.length;C<j;C++)q(L[C],w,C,A);else q(L,w,0,A)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(I,P,z,A){if(N(I,P,z,A)===!0){let{__offset:w,value:G}=I;if(Array.isArray(G)){let L=0;for(let C=0;C<G.length;C++){let j=G[C],S=M(j,!0);F(j,I.__data,L),L+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else F(G,I.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,w,I.__data)}}function F(I,P,z){if(typeof I==="number"||typeof I==="boolean")P[z]=I;else if(I.isMatrix3)P[z]=I.elements[0],P[z+1]=I.elements[1],P[z+2]=I.elements[2],P[z+3]=0,P[z+4]=I.elements[3],P[z+5]=I.elements[4],P[z+6]=I.elements[5],P[z+7]=0,P[z+8]=I.elements[6],P[z+9]=I.elements[7],P[z+10]=I.elements[8],P[z+11]=0;else if(ArrayBuffer.isView(I))P.set(I.subarray(0,P.length-z),z);else I.toArray(P,z)}function N(I,P,z,A){let w=I.value,G=P+"_"+z;if(Array.isArray(w)){if(A[G]===void 0)A[G]=[];let L=A[G],C=!1;for(let j=0;j<w.length;j++)if(O(w[j],L,j)===!0)C=!0;return C}return O(w,A,G)}function O(I,P,z){if(P[z]===void 0){if(typeof I==="number"||typeof I==="boolean")P[z]=I;else if(ArrayBuffer.isView(I))P[z]=I.slice();else P[z]=I.clone();return!0}else{let A=P[z];if(typeof I==="number"||typeof I==="boolean"){if(A!==I)return P[z]=I,!0}else if(ArrayBuffer.isView(I))return!0;else if(A.equals(I)===!1)return A.copy(I),!0}return!1}function V(I){let P=I.uniforms,z=0,A=16;for(let G=0,L=P.length;G<L;G++){let C=Array.isArray(P[G])?P[G]:[P[G]];for(let j=0,S=C.length;j<S;j++){let x=C[j],v=Array.isArray(x.value)?x.value:[x.value],b=Array.isArray(P[G])||Array.isArray(x.value),n=z;for(let f=0,r=v.length;f<r;f++){let d=v[f],a=M(d,b),O0=z%A,D0=O0%a.boundary,i=O0+D0;if(z+=D0,i!==0&&A-i<a.storage)z+=A-i;if(f===0)n=z;z+=a.storage}let u=x.type==="int"?Int32Array:x.type==="uint"?Uint32Array:Float32Array;x.__data=new u((z-n)/Float32Array.BYTES_PER_ELEMENT),x.__offset=n}}let w=z%A;if(w>0)z+=A-w;return I.__size=z,I.__cache={},this}function M(I,P){let z={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")z.boundary=4,z.storage=4;else if(I.isVector2)z.boundary=8,z.storage=8;else if(I.isVector3||I.isColor)z.boundary=16,z.storage=12;else if(I.isVector4)z.boundary=16,z.storage=16;else if(I.isMatrix3)z.boundary=16,z.storage=48;else if(I.isMatrix4)z.boundary=16,z.storage=64;else if(I.isTexture)j0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(I))z.boundary=16,z.storage=I.byteLength;else j0("WebGLRenderer: Unsupported uniform value type.",I);if(P===!0)z.boundary=16,z.storage=Math.ceil(z.storage/16)*16;return z}function E(I){let P=I.target;P.removeEventListener("dispose",E),J.deleteBuffer(K[P.id]),delete K[P.id],delete W[P.id]}function D(){for(let I in K)J.deleteBuffer(K[I]);K={},W={}}return{bind:X,update:Y,dispose:D}}var y5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),q9=null;function v5(){if(q9===null)q9=new F$(y5,16,16,e9,G9),q9.name="DFG_LUT",q9.minFilter=dJ,q9.magFilter=dJ,q9.wrapS=o7,q9.wrapT=o7,q9.generateMipmaps=!1,q9.needsUpdate=!0;return q9}class g${constructor(J={}){let{canvas:Q=nK(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:X=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:H=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:q=!1,reversedDepthBuffer:F=!1,outputBufferType:N=tJ}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=W;let V=N,M=new Set([AQ,IQ,zQ]),E=new Set([tJ,x9,t8,r9,MQ,BQ]),D=new Uint32Array(4),I=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},z=null,A=null,w=[],G=[],L=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=H9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,j=!1,S=null,x=null,v=null,b=null;this._outputColorSpace=Z6;let n=0,u=0,f=null,r=-1,d=null,a=new HJ,O0=new HJ,D0=null,i=new h0(0),Q0=0,k0=Q.width,A0=Q.height,C0=1,L0=null,t0=null,p0=new HJ(0,0,k0,A0),f0=new HJ(0,0,k0,A0),$J=!1,i0=new _8,UJ=new N6,GJ=!1,qJ=!1,pJ=new YJ,R0=new p,w0=new HJ,l0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},o0=!1;function zJ(){return f===null?C0:1}let y=$;function IJ(k,T){return Q.getContext(k,T)}let a0,EJ,X0,JJ,T0,b0,AJ,B,R,h,J0,t,Z0,Y0,c,o,W0,P0,_,s,e,$0,G0;try{let k={alpha:!0,depth:Z,stencil:K,antialias:X,premultipliedAlpha:Y,preserveDrawingBuffer:H,powerPreference:U,failIfMajorPerformanceCaveat:q};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${rZ}`);if(Q.addEventListener("webglcontextlost",K0,!1),Q.addEventListener("webglcontextrestored",x0,!1),Q.addEventListener("webglcontextcreationerror",I0,!1),y===null){if(y=IJ("webgl2",k),y===null)if(IJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}E0()}catch(k){throw Q.removeEventListener("webglcontextlost",K0,!1),Q.removeEventListener("webglcontextrestored",x0,!1),Q.removeEventListener("webglcontextcreationerror",I0,!1),S0("WebGLRenderer: "+k.message),k}function E0(){if(a0=new cU(y),a0.init(),e=new C5(y,a0),EJ=new vU(y,a0,J,e),X0=new A5(y,a0),EJ.reversedDepthBuffer&&F)X0.buffers.depth.setReversed(!0);x=y.createFramebuffer(),v=y.createFramebuffer(),b=y.createFramebuffer(),JJ=new iU(y),T0=new N5,b0=new w5(y,a0,X0,T0,EJ,e,JJ),AJ=new uU(C),B=new sX(y),$0=new jU(y,B),R=new nU(y,B,JJ,$0),h=new aU(y,R,B,$0,JJ),P0=new oU(y,EJ,b0),c=new fU(T0),J0=new G5(C,AJ,a0,EJ,$0,c),t=new S5(C,T0),Z0=new E5,Y0=new V5(a0),W0=new SU(C,AJ,X0,h,O,Y),o=new I5(C,h,EJ),G0=new j5(y,JJ,EJ,X0),_=new yU(y,a0,JJ),s=new sU(y,a0,JJ),JJ.programs=J0.programs,C.capabilities=EJ,C.extensions=a0,C.properties=T0,C.renderLists=Z0,C.shadowMap=o,C.state=X0,C.info=JJ}if(V!==tJ)L=new tU(V,Q.width,Q.height,X,Z,K);let V0=new dW(C,y);this.xr=V0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let k=a0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=a0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return C0},this.setPixelRatio=function(k){if(k===void 0||k===C0)return;C0=k,this.setSize(k0,A0,!1)},this.getSize=function(k){return k.set(k0,A0)},this.setSize=function(k,T,l=!0){if(V0.isPresenting){j0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(k0=k,A0=T,Q.width=Math.floor(k*C0),Q.height=Math.floor(T*C0),l===!0)Q.style.width=k+"px",Q.style.height=T+"px";if(L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,k,T)},this.getDrawingBufferSize=function(k){return k.set(k0*C0,A0*C0).floor()},this.setDrawingBufferSize=function(k,T,l){if(k0=k,A0=T,C0=l,Q.width=Math.floor(k*l),Q.height=Math.floor(T*l),L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,k,T)},this.setEffects=function(k){if(V===tJ){S0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let T=0;T<k.length;T++)if(k[T].isOutputPass===!0){j0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(a)},this.getViewport=function(k){return k.copy(p0)},this.setViewport=function(k,T,l,g){if(k.isVector4)p0.set(k.x,k.y,k.z,k.w);else p0.set(k,T,l,g);X0.viewport(a.copy(p0).multiplyScalar(zJ()).round())},this.getScissor=function(k){return k.copy(f0)},this.setScissor=function(k,T,l,g){if(k.isVector4)f0.set(k.x,k.y,k.z,k.w);else f0.set(k,T,l,g);X0.scissor(O0.copy(f0).multiplyScalar(zJ()).round())},this.getScissorTest=function(){return $J},this.setScissorTest=function(k){X0.setScissorTest($J=k)},this.setOpaqueSort=function(k){L0=k},this.setTransparentSort=function(k){t0=k},this.getClearColor=function(k){return k.copy(W0.getClearColor())},this.setClearColor=function(){W0.setClearColor(...arguments)},this.getClearAlpha=function(){return W0.getClearAlpha()},this.setClearAlpha=function(){W0.setClearAlpha(...arguments)},this.clear=function(k=!0,T=!0,l=!0){let g=0;if(k){let m=!1;if(f!==null){let H0=f.texture.format;m=M.has(H0)}if(m){let H0=f.texture.type,M0=E.has(H0),U0=W0.getClearColor(),F0=W0.getClearAlpha(),_0=U0.r,y0=U0.g,c0=U0.b;if(M0)D[0]=_0,D[1]=y0,D[2]=c0,D[3]=F0,y.clearBufferuiv(y.COLOR,0,D);else I[0]=_0,I[1]=y0,I[2]=c0,I[3]=F0,y.clearBufferiv(y.COLOR,0,I)}else g|=y.COLOR_BUFFER_BIT}if(T)g|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)g|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(g!==0)y.clear(g)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),S=k},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",K0,!1),Q.removeEventListener("webglcontextrestored",x0,!1),Q.removeEventListener("webglcontextcreationerror",I0,!1),L!==null)L.dispose();W0.dispose(),Z0.dispose(),Y0.dispose(),b0.dispose(),T0.dispose(),AJ.dispose(),h.dispose(),R.dispose(),$0.dispose(),G0.dispose(),J0.dispose(),V0.dispose(),V0.removeEventListener("sessionstart",WZ),V0.removeEventListener("sessionend",XZ),m9.stop()};function K0(k){k.preventDefault(),n8("WebGLRenderer: Context Lost."),j=!0}function x0(){n8("WebGLRenderer: Context Restored."),j=!1;let k=JJ.autoReset,T=o.enabled,l=o.autoUpdate,g=o.needsUpdate,m=o.type;E0(),JJ.autoReset=k,o.enabled=T,o.autoUpdate=l,o.needsUpdate=g,o.type=m}function I0(k){S0("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function N0(k){let T=k.target;T.removeEventListener("dispose",N0),d0(T)}function d0(k){FJ(k),T0.remove(k)}function FJ(k){let T=T0.get(k).programs;if(T!==void 0){if(T.forEach(function(l){J0.releaseProgram(l)}),k.isShaderMaterial||k.isNodeMaterial)J0.releaseShaderCache(k)}}this.renderBufferDirect=function(k,T,l,g,m,H0){if(T===null)T=l0;let M0=m.isMesh&&m.matrixWorld.determinantAffine()<0,U0=XX(k,T,l,g,m);X0.setMaterial(g,M0);let F0=l.index,_0=1;if(g.wireframe===!0){if(F0=R.getWireframeAttribute(l),F0===void 0)return;_0=2}let y0=l.drawRange,c0=l.attributes.position,z0=y0.start*_0,u0=(y0.start+y0.count)*_0;if(H0!==null)z0=Math.max(z0,H0.start*_0),u0=Math.min(u0,(H0.start+H0.count)*_0);if(F0!==null)z0=Math.max(z0,0),u0=Math.min(u0,F0.count);else if(c0!==void 0&&c0!==null)z0=Math.max(z0,0),u0=Math.min(u0,c0.count);let NJ=u0-z0;if(NJ<0||NJ===1/0)return;$0.setup(m,g,U0,l,F0);let WJ,ZJ=_;if(F0!==null)WJ=B.get(F0),ZJ=s,ZJ.setIndex(WJ);if(m.isMesh)if(g.wireframe===!0)X0.setLineWidth(g.wireframeLinewidth*zJ()),ZJ.setMode(y.LINES);else ZJ.setMode(y.TRIANGLES);else if(m.isLine){let wJ=g.linewidth;if(wJ===void 0)wJ=1;if(X0.setLineWidth(wJ*zJ()),m.isLineSegments)ZJ.setMode(y.LINES);else if(m.isLineLoop)ZJ.setMode(y.LINE_LOOP);else ZJ.setMode(y.LINE_STRIP)}else if(m.isPoints)ZJ.setMode(y.POINTS);else if(m.isSprite)ZJ.setMode(y.TRIANGLES);if(m.isBatchedMesh)if(!a0.get("WEBGL_multi_draw")){let{_multiDrawStarts:wJ,_multiDrawCounts:B0,_multiDrawCount:jJ}=m,e0=F0?B.get(F0).bytesPerElement:1,l9=T0.get(g).currentProgram.getUniforms();for(let CJ=0;CJ<jJ;CJ++)l9.setValue(y,"_gl_DrawID",CJ),ZJ.render(wJ[CJ]/e0,B0[CJ])}else ZJ.renderMultiDraw(m._multiDrawStarts,m._multiDrawCounts,m._multiDrawCount);else if(m.isInstancedMesh)ZJ.renderInstances(z0,NJ,m.count);else if(l.isInstancedBufferGeometry){let wJ=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,B0=Math.min(l.instanceCount,wJ);ZJ.renderInstances(z0,NJ,B0)}else ZJ.render(z0,NJ)};function mJ(k,T,l,g){if(S!==null&&k.isNodeMaterial)S.setObject(g,k);if(GJ===!0)c.setState(k,l,!1);if(k.transparent===!0&&k.side===Y9&&k.forceSinglePass===!1)k.side=bJ,k.needsUpdate=!0,h8(k,T,g),k.side=S8,k.needsUpdate=!0,h8(k,T,g),k.side=Y9;else h8(k,T,g)}this.compile=function(k,T,l=null){if(l===null)l=k;if(S!==null)S.renderStart(k,T,l);if(A=Y0.get(l),A.init(T),G.push(A),l.traverseVisible(function(m){if(m.isLight&&m.layers.test(T.layers)){if(A.pushLight(m),m.castShadow)A.pushShadow(m)}}),k!==l)k.traverseVisible(function(m){if(m.isLight&&m.layers.test(T.layers)){if(A.pushLight(m),m.castShadow)A.pushShadow(m)}});if(A.setupLights(),S!==null)S.updateLights(A.state.lightsArray);if(qJ=this.localClippingEnabled,GJ=c.init(this.clippingPlanes,qJ),GJ===!0)c.setGlobalState(this.clippingPlanes,T);if(S!==null)o.render(A.state.shadowsArray,l,T);let g=new Set;if(k.traverse(function(m){if(!(m.isMesh||m.isPoints||m.isLine||m.isSprite))return;let H0=m.material;if(H0)if(Array.isArray(H0))for(let M0=0;M0<H0.length;M0++){let U0=H0[M0];mJ(U0,l,T,m),g.add(U0)}else mJ(H0,l,T,m),g.add(H0)}),A=G.pop(),S!==null)S.renderEnd();return g},this.compileAsync=function(k,T,l=null){let g=this.compile(k,T,l);return new Promise((m)=>{function H0(){if(g.forEach(function(M0){let F0=T0.get(M0).currentProgram;if(F0===void 0||F0.isReady())g.delete(M0)}),g.size===0){m(k);return}setTimeout(H0,10)}if(a0.get("KHR_parallel_shader_compile")!==null)H0();else setTimeout(H0,10)})};let T6=null;function KX(k){if(T6)T6(k)}function WZ(){m9.stop()}function XZ(){m9.start()}let m9=new wW;if(m9.setAnimationLoop(KX),typeof self<"u")m9.setContext(self);this.setAnimationLoop=function(k){T6=k,V0.setAnimationLoop(k),k===null?m9.stop():m9.start()},V0.addEventListener("sessionstart",WZ),V0.addEventListener("sessionend",XZ),this.render=function(k,T){if(T!==void 0&&T.isCamera!==!0){S0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(S!==null)S.renderStart(k,T);let l=V0.enabled===!0&&V0.isPresenting===!0,g=L!==null&&(f===null||l)&&L.begin(C,f);if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(T.parent===null&&T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(V0.enabled===!0&&V0.isPresenting===!0&&(L===null||L.isCompositing()===!1)){if(V0.cameraAutoUpdate===!0)V0.updateCamera(T);T=V0.getCamera()}if(k.isScene===!0)k.onBeforeRender(C,k,T,f);if(A=Y0.get(k,G.length),A.init(T),A.state.textureUnits=b0.getTextureUnits(),G.push(A),pJ.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera)UJ.setFromArrayCamera(T);else i0.setFromProjectionMatrix(pJ,U$,T.reversedDepth);if(qJ=this.localClippingEnabled,GJ=c.init(this.clippingPlanes,qJ),z=Z0.get(k,w.length),z.init(),w.push(z),this.info.render.frame++,V0.enabled===!0&&V0.isPresenting===!0){let M0=C.xr.getDepthSensingMesh();if(M0!==null)S6(M0,T,-1/0,C.sortObjects)}if(S6(k,T,0,C.sortObjects),z.finish(),S!==null)S.updateLights(A.state.lightsArray);if(C.sortObjects===!0)z.sort(L0,t0);if(o0=V0.enabled===!1||V0.isPresenting===!1||V0.hasDepthSensing()===!1,o0)W0.addToRenderList(z,k);if(this.info.autoReset===!0)this.info.reset();if(GJ===!0)c.beginShadows();let m=A.state.shadowsArray;if(o.render(m,k,T),GJ===!0)c.endShadows();if((g&&L.hasRenderPass())===!1){let{opaque:M0,transmissive:U0}=z;if(A.setupLights(),T.isArrayCamera){let F0=T.cameras;if(U0.length>0)for(let _0=0,y0=F0.length;_0<y0;_0++){let c0=F0[_0];HZ(M0,U0,k,c0)}if(o0)W0.render(k);for(let _0=0,y0=F0.length;_0<y0;_0++){let c0=F0[_0];YZ(z,k,c0,c0.viewport)}}else{if(U0.length>0)HZ(M0,U0,k,T);if(o0)W0.render(k);YZ(z,k,T)}}if(f!==null&&u===0)b0.updateMultisampleRenderTarget(f),b0.updateRenderTargetMipmap(f);if(g)L.end(C);if(k.isScene===!0)k.onAfterRender(C,k,T);if($0.resetDefaultState(),r=-1,d=null,G.pop(),G.length>0){if(A=G[G.length-1],b0.setTextureUnits(A.state.textureUnits),GJ===!0)c.setGlobalState(C.clippingPlanes,A.state.camera)}else A=null;if(w.pop(),w.length>0)z=w[w.length-1];else z=null;if(S!==null)S.renderEnd()};function S6(k,T,l,g){if(k.visible===!1)return;if(k.layers.test(T.layers)){if(k.isGroup)l=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(T)}else if(k.isLight){if(A.pushLight(k),k.castShadow)A.pushShadow(k)}else if(k.isSprite){let M0=T.isArrayCamera?UJ:i0;if(!k.frustumCulled||k.intersectsFrustum(M0)){if(g)w0.setFromMatrixPosition(k.matrixWorld).applyMatrix4(pJ);let U0=h.update(k),F0=k.material;if(F0.visible)z.push(k,U0,F0,l,w0.z,null,T)}}else if(k.isMesh||k.isLine||k.isPoints){let M0=T.isArrayCamera?UJ:i0;if(!k.frustumCulled||k.intersectsFrustum(M0)){let U0=h.update(k),F0=k.material;if(g){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();w0.copy(k.boundingSphere.center)}else{if(U0.boundingSphere===null)U0.computeBoundingSphere();w0.copy(U0.boundingSphere.center)}w0.applyMatrix4(k.matrixWorld).applyMatrix4(pJ)}if(Array.isArray(F0)){let _0=U0.groups;for(let y0=0,c0=_0.length;y0<c0;y0++){let z0=_0[y0],u0=F0[z0.materialIndex];if(u0&&u0.visible)z.push(k,U0,u0,l,w0.z,z0,T)}}else if(F0.visible)z.push(k,U0,F0,l,w0.z,null,T)}}}let H0=k.children;for(let M0=0,U0=H0.length;M0<U0;M0++)S6(H0[M0],T,l,g)}function YZ(k,T,l,g){let{opaque:m,transmissive:H0,transparent:M0}=k;if(A.setupLightsView(l),GJ===!0)c.setGlobalState(C.clippingPlanes,l);if(g)X0.viewport(a.copy(g));if(m.length>0)N7(m,T,l);if(H0.length>0)N7(H0,T,l);if(M0.length>0)N7(M0,T,l);X0.buffers.depth.setTest(!0),X0.buffers.depth.setMask(!0),X0.buffers.color.setMask(!0),X0.setPolygonOffset(!1)}function HZ(k,T,l,g){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[g.id]===void 0){let z0=a0.has("EXT_color_buffer_half_float")||a0.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[g.id]=new uJ(1,1,{generateMipmaps:!0,type:z0?G9:tJ,minFilter:y8,samples:Math.max(4,EJ.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:n0.workingColorSpace})}let H0=A.state.transmissionRenderTarget[g.id],M0=g.viewport||a;H0.setSize(M0.z*C.transmissionResolutionScale,M0.w*C.transmissionResolutionScale);let U0=C.getRenderTarget(),F0=C.getActiveCubeFace(),_0=C.getActiveMipmapLevel();if(C.setRenderTarget(H0),C.getClearColor(i),Q0=C.getClearAlpha(),Q0<1)C.setClearColor(16777215,0.5);if(C.clear(),o0)W0.render(l);let y0=C.toneMapping;C.toneMapping=H9;let c0=g.viewport;if(g.viewport!==void 0)g.viewport=void 0;if(A.setupLightsView(g),GJ===!0)c.setGlobalState(C.clippingPlanes,g);if(N7(k,l,g),b0.updateMultisampleRenderTarget(H0),b0.updateRenderTargetMipmap(H0),a0.has("WEBGL_multisampled_render_to_texture")===!1){let z0=!1;for(let u0=0,NJ=T.length;u0<NJ;u0++){let WJ=T[u0],{object:ZJ,geometry:wJ,material:B0,group:jJ}=WJ;if(B0.side===Y9&&ZJ.layers.test(g.layers)){let e0=B0.side;B0.side=bJ,B0.needsUpdate=!0,UZ(ZJ,l,g,wJ,B0,jJ),B0.side=e0,B0.needsUpdate=!0,z0=!0}}if(z0===!0)b0.updateMultisampleRenderTarget(H0),b0.updateRenderTargetMipmap(H0)}if(C.setRenderTarget(U0,F0,_0),C.setClearColor(i,Q0),c0!==void 0)g.viewport=c0;C.toneMapping=y0}function N7(k,T,l){let g=T.isScene===!0?T.overrideMaterial:null;for(let m=0,H0=k.length;m<H0;m++){let M0=k[m],{object:U0,geometry:F0,group:_0}=M0,y0=M0.material;if(y0.allowOverride===!0&&g!==null)y0=g;if(U0.layers.test(l.layers))UZ(U0,T,l,F0,y0,_0)}}function UZ(k,T,l,g,m,H0){if(S!==null&&m.isNodeMaterial)S.setObject(k,m);if(k.onBeforeRender(C,T,l,g,m,H0),k.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),m.onBeforeRender(C,T,l,g,k,H0),m.transparent===!0&&m.side===Y9&&m.forceSinglePass===!1)m.side=bJ,m.needsUpdate=!0,C.renderBufferDirect(l,T,g,m,k,H0),m.side=S8,m.needsUpdate=!0,C.renderBufferDirect(l,T,g,m,k,H0),m.side=Y9;else C.renderBufferDirect(l,T,g,m,k,H0);k.onAfterRender(C,T,l,g,m,H0)}function GZ(k){let T=0;for(let l of k)if(l.texture!==null)T++;return T}function h8(k,T,l){if(T.isScene!==!0)T=l0;let g=T0.get(k),m=A.state.lights,H0=A.state.shadowsArray,M0=m.state.version,U0=J0.getParameters(k,m.state,H0,T,l,A.state.lightProbeGridArray),F0=J0.getProgramCacheKey(U0),_0=g.programs;g.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?T.environment:null,g.fog=T.fog;let y0=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;if(g.envMap=AJ.get(k.envMap||g.environment,y0),g.envMapRotation=g.environment!==null&&k.envMap===null?T.environmentRotation:k.envMapRotation,_0===void 0)k.addEventListener("dispose",N0),_0=new Map,g.programs=_0,g.programVariants=new Map;let c0=_0.get(F0);if(c0!==void 0){if(g.currentProgram===c0&&g.lightsStateVersion===M0)return qZ(k,U0),c0}else{if(U0.uniforms=J0.getUniforms(k),S!==null&&k.isNodeMaterial)S.build(k,l,U0);k.onBeforeCompile(U0,C),c0=J0.acquireProgram(U0,F0),_0.set(F0,c0),g.uniforms=U0.uniforms}let z0=g.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)z0.clippingPlanes=c.uniform;if(qZ(k,U0),g.needsLights=HX(k),g.lightsStateVersion=M0,g.needsLights)z0.ambientLightColor.value=m.state.ambient,z0.sunLights.value=m.state.sun,z0.sunLightShadows.value=m.state.sunShadow,z0.directionalLights.value=m.state.directional,z0.directionalLightShadows.value=m.state.directionalShadow,z0.spotLights.value=m.state.spot,z0.spotLightShadows.value=m.state.spotShadow,z0.rectAreaLights.value=m.state.rectArea,z0.ltc_1.value=m.state.rectAreaLTC1,z0.ltc_2.value=m.state.rectAreaLTC2,z0.pointLights.value=m.state.point,z0.pointLightShadows.value=m.state.pointShadow,z0.hemisphereLights.value=m.state.hemi,z0.sunShadowMatrix.value=m.state.sunShadowMatrix,z0.sunShadowCascade.value=m.state.sunShadowCascade,z0.directionalShadowMatrix.value=m.state.directionalShadowMatrix,z0.spotLightMatrix.value=m.state.spotLightMatrix,z0.spotLightMap.value=m.state.spotLightMap,z0.pointShadowMatrix.value=m.state.pointShadowMatrix;return g.numLightProbeGrids=GZ(A.state.lightProbeGridArray),g.currentProgram=c0,g.uniformsList=null,c0}function WX(k,T,l,g,m){let H0=T0.get(k),M0=H0.currentProgram.id+","+g+","+m,U0=H0.programVariants.get(M0);if(U0===void 0)U0=h8(k,T,l),H0.programVariants.set(M0,U0);else H0.currentProgram=U0,H0.uniformsList=null,H0.outputColorSpace=g,H0.toneMapping=m;return U0}function NZ(k){if(k.uniformsList===null){let T=k.currentProgram.getUniforms();k.uniformsList=U7.seqWithValue(T.seq,k.uniforms)}return k.uniformsList}function qZ(k,T){let l=T0.get(k);l.outputColorSpace=T.outputColorSpace,l.batching=T.batching,l.batchingColor=T.batchingColor,l.instancing=T.instancing,l.instancingColor=T.instancingColor,l.instancingMorph=T.instancingMorph,l.skinning=T.skinning,l.morphTargets=T.morphTargets,l.morphNormals=T.morphNormals,l.morphColors=T.morphColors,l.morphTargetsCount=T.morphTargetsCount,l.numClippingPlanes=T.numClippingPlanes,l.numIntersection=T.numClipIntersection,l.vertexAlphas=T.vertexAlphas,l.vertexTangents=T.vertexTangents,l.toneMapping=T.toneMapping}function XX(k,T,l,g,m){if(T.isScene!==!0)T=l0;b0.resetTextureUnits();let H0=T.fog,M0=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,U0=f===null?C.outputColorSpace:f.isXRRenderTarget===!0?f.texture.colorSpace:n0.workingColorSpace,F0=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,_0=AJ.get(g.envMap||M0,F0),y0=g.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,c0=!!l.attributes.tangent&&(!!g.normalMap||g.anisotropy>0),z0=!!l.morphAttributes.position,u0=!!l.morphAttributes.normal,NJ=!!l.morphAttributes.color,WJ=H9;if(g.toneMapped){if(f===null||f.isXRRenderTarget===!0)WJ=C.toneMapping}let ZJ=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,wJ=ZJ!==void 0?ZJ.length:0,B0=T0.get(g),jJ=A.state.lights;if(GJ===!0){if(qJ===!0||k!==d){let XJ=k===d&&g.id===r;c.setState(g,k,XJ)}}let e0=!1,l9=!1;if(g.version===B0.__version){if(B0.needsLights&&B0.lightsStateVersion!==jJ.state.version)e0=!0;else if(m.isBatchedMesh&&B0.batching===!1)e0=!0;else if(!m.isBatchedMesh&&B0.batching===!0)e0=!0;else if(m.isBatchedMesh&&B0.batchingColor===!0&&m._colorsTexture===null)e0=!0;else if(m.isBatchedMesh&&B0.batchingColor===!1&&m._colorsTexture!==null)e0=!0;else if(m.isInstancedMesh&&B0.instancing===!1)e0=!0;else if(!m.isInstancedMesh&&B0.instancing===!0)e0=!0;else if(m.isSkinnedMesh&&B0.skinning===!1)e0=!0;else if(!m.isSkinnedMesh&&B0.skinning===!0)e0=!0;else if(m.isInstancedMesh&&B0.instancingColor===!0&&m.instanceColor===null)e0=!0;else if(m.isInstancedMesh&&B0.instancingColor===!1&&m.instanceColor!==null)e0=!0;else if(m.isInstancedMesh&&B0.instancingMorph===!0&&m.morphTexture===null)e0=!0;else if(m.isInstancedMesh&&B0.instancingMorph===!1&&m.morphTexture!==null)e0=!0;else if(B0.envMap!==_0)e0=!0;else if(g.fog===!0&&B0.fog!==H0)e0=!0;else if(B0.numClippingPlanes!==void 0&&(B0.numClippingPlanes!==c.numPlanes||B0.numIntersection!==c.numIntersection))e0=!0;else if(B0.vertexAlphas!==y0)e0=!0;else if(B0.vertexTangents!==c0)e0=!0;else if(B0.morphTargets!==z0)e0=!0;else if(B0.morphNormals!==u0)e0=!0;else if(B0.morphColors!==NJ)e0=!0;else if(B0.morphTargetsCount!==wJ)e0=!0;else if(B0.numLightProbeGrids!==GZ(A.state.lightProbeGridArray))e0=!0;else if(B0.outputColorSpace!==U0||B0.toneMapping!==WJ)l9=!0}else e0=!0,B0.__version=g.version;let CJ=B0.currentProgram;if(e0===!0||l9===!0){if(CJ=l9===!0?WX(g,T,m,U0,WJ):h8(g,T,m),S&&g.isNodeMaterial)S.onUpdateProgram(g,CJ,B0)}let q7=!1,S9=!1,d9=!1,r0=CJ.getUniforms(),VJ=B0.uniforms;if(X0.useProgram(CJ.program))q7=!0,S9=!0,d9=!0;if(g.id!==r)r=g.id,S9=!0;if(q7||d!==k){if(X0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();r0.setValue(y,"projectionMatrix",k.projectionMatrix),r0.setValue(y,"viewMatrix",k.matrixWorldInverse);let OJ=r0.map.cameraPosition;if(OJ!==void 0)OJ.setValue(y,R0.setFromMatrixPosition(k.matrixWorld));if(EJ.logarithmicDepthBuffer)r0.setValue(y,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(g.isMeshPhongMaterial||g.isMeshToonMaterial||g.isMeshLambertMaterial||g.isMeshBasicMaterial||g.isMeshStandardMaterial||g.isShaderMaterial)r0.setValue(y,"isOrthographic",k.isOrthographicCamera===!0);if(d!==k)d=k,S9=!0,d9=!0}if(B0.needsLights){if(jJ.state.sunShadowMap.length>0)r0.setValue(y,"sunShadowMap",jJ.state.sunShadowMap,b0);if(jJ.state.directionalShadowMap.length>0)r0.setValue(y,"directionalShadowMap",jJ.state.directionalShadowMap,b0);if(jJ.state.spotShadowMap.length>0)r0.setValue(y,"spotShadowMap",jJ.state.spotShadowMap,b0);if(jJ.state.pointShadowMap.length>0)r0.setValue(y,"pointShadowMap",jJ.state.pointShadowMap,b0)}if(m.isSkinnedMesh){r0.setOptional(y,m,"bindMatrix"),r0.setOptional(y,m,"bindMatrixInverse");let XJ=m.skeleton;if(XJ){if(XJ.boneTexture===null)XJ.computeBoneTexture();r0.setValue(y,"boneTexture",XJ.boneTexture,b0)}}if(m.isBatchedMesh){if(r0.setOptional(y,m,"batchingTexture"),r0.setValue(y,"batchingTexture",m._matricesTexture,b0),r0.setOptional(y,m,"batchingIdTexture"),r0.setValue(y,"batchingIdTexture",m._indirectTexture,b0),r0.setOptional(y,m,"batchingColorTexture"),m._colorsTexture!==null)r0.setValue(y,"batchingColorTexture",m._colorsTexture,b0)}let sJ=l.morphAttributes;if(sJ.position!==void 0||sJ.normal!==void 0||sJ.color!==void 0)P0.update(m,l,CJ);if(S9||B0.receiveShadow!==m.receiveShadow)B0.receiveShadow=m.receiveShadow,r0.setValue(y,"receiveShadow",m.receiveShadow);if((g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial)&&g.envMap===null&&T.environment!==null)VJ.envMapIntensity.value=T.environmentIntensity;if(VJ.dfgLUT!==void 0)VJ.dfgLUT.value=v5();if(S9){if(r0.setValue(y,"toneMappingExposure",C.toneMappingExposure),B0.needsLights)YX(VJ,d9);if(H0&&g.fog===!0)t.refreshFogUniforms(VJ,H0);if(t.refreshMaterialUniforms(VJ,g,C0,A0,A.state.transmissionRenderTarget[k.id]),B0.needsLights&&B0.numLightProbeGrids>0){let XJ=P,OJ=0;for(let J9 of A.state.lightProbeGridArray){if(J9.texture===null)continue;XJ.textures[OJ]=J9.texture,XJ.min[OJ]=J9.boundingBox.min,XJ.max[OJ]=J9.boundingBox.max,XJ.resolution[OJ]=J9.resolution,XJ.intensity[OJ]=J9.intensity,OJ++}for(let J9 in XJ)XJ[J9].length=OJ;VJ.probesSH.value=XJ.textures,VJ.probesMin.value=XJ.min,VJ.probesMax.value=XJ.max,VJ.probesResolution.value=XJ.resolution,VJ.probesIntensity.value=XJ.intensity}U7.upload(y,NZ(B0),VJ,b0)}if(g.isShaderMaterial&&g.uniformsNeedUpdate===!0)U7.upload(y,NZ(B0),VJ,b0),g.uniformsNeedUpdate=!1;if(g.isSpriteMaterial)r0.setValue(y,"center",m.center);if(r0.setValue(y,"modelViewMatrix",m.modelViewMatrix),r0.setValue(y,"normalMatrix",m.normalMatrix),r0.setValue(y,"modelMatrix",m.matrixWorld),g.uniformsGroups!==void 0){let XJ=g.uniformsGroups;for(let OJ=0,J9=XJ.length;OJ<J9;OJ++){let FZ=XJ[OJ];G0.update(FZ,CJ),G0.bind(FZ,CJ)}}return CJ}function YX(k,T){k.ambientLightColor.needsUpdate=T,k.sunLights.needsUpdate=T,k.sunLightShadows.needsUpdate=T,k.directionalLights.needsUpdate=T,k.directionalLightShadows.needsUpdate=T,k.pointLights.needsUpdate=T,k.pointLightShadows.needsUpdate=T,k.spotLights.needsUpdate=T,k.spotLightShadows.needsUpdate=T,k.rectAreaLights.needsUpdate=T,k.hemisphereLights.needsUpdate=T}function HX(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return n},this.getActiveMipmapLevel=function(){return u},this.getRenderTarget=function(){return f},this.setRenderTargetTextures=function(k,T,l){let g=T0.get(k);if(g.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,g.__autoAllocateDepthBuffer===!1)g.__useRenderToTexture=!1;T0.get(k.texture).__webglTexture=T,T0.get(k.depthTexture).__webglTexture=g.__autoAllocateDepthBuffer?void 0:l,g.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,T){let l=T0.get(k);l.__webglFramebuffer=T,l.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(k,T=0,l=0){f=k,n=T,u=l;let g=null,m=!1,H0=!1;if(k){let U0=T0.get(k);if(U0.__useDefaultFramebuffer!==void 0){X0.bindFramebuffer(y.FRAMEBUFFER,U0.__webglFramebuffer),a.copy(k.viewport),O0.copy(k.scissor),D0=k.scissorTest,X0.viewport(a),X0.scissor(O0),X0.setScissorTest(D0),r=-1;return}else if(U0.__webglFramebuffer===void 0)b0.setupRenderTarget(k);else if(U0.__hasExternalTextures)b0.rebindTextures(k,T0.get(k.texture).__webglTexture,T0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let y0=k.depthTexture;if(U0.__boundDepthTexture!==y0){if(y0!==null&&T0.has(y0)&&(k.width!==y0.image.width||k.height!==y0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");b0.setupDepthRenderbuffer(k)}}let F0=k.texture;if(F0.isData3DTexture||F0.isDataArrayTexture||F0.isCompressedArrayTexture)H0=!0;let _0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(_0[T]))g=_0[T][l];else g=_0[T];m=!0}else if(k.samples>0&&b0.useMultisampledRTT(k)===!1)g=T0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(_0))g=_0[l];else g=_0;a.copy(k.viewport),O0.copy(k.scissor),D0=k.scissorTest}else a.copy(p0).multiplyScalar(C0).round(),O0.copy(f0).multiplyScalar(C0).round(),D0=$J;if(l!==0)g=x;if(X0.bindFramebuffer(y.FRAMEBUFFER,g))X0.drawBuffers(k,g);if(X0.viewport(a),X0.scissor(O0),X0.setScissorTest(D0),m){let U0=T0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+T,U0.__webglTexture,l)}else if(H0){let U0=T;for(let F0=0;F0<k.textures.length;F0++){let _0=T0.get(k.textures[F0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+F0,_0.__webglTexture,l,U0)}}else if(k!==null&&l!==0){let U0=T0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,U0.__webglTexture,l)}r=-1};function EZ(k){let T=T0.get(k);if(T.__readFormat!==k.format||T.__readType!==k.type)T.__readFormat=k.format,T.__readType=k.type,T.__formatReadable=EJ.textureFormatReadable(k.format),T.__typeReadable=EJ.textureTypeReadable(k.type);return T}if(this.readRenderTargetPixels=function(k,T,l,g,m,H0,M0,U0=0){if(!(k&&k.isWebGLRenderTarget)){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let F0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&M0!==void 0)F0=F0[M0];if(Array.isArray(F0))F0=F0[0];if(F0){let _0=X0.getBoundFramebuffer(y.READ_FRAMEBUFFER);X0.bindFramebuffer(y.READ_FRAMEBUFFER,F0);try{let y0=k.textures[U0],c0=y0.format,z0=y0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+U0);let u0=EZ(y0);if(u0.__formatReadable===!1){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(u0.__typeReadable===!1){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(T>=0&&T<=k.width-g&&(l>=0&&l<=k.height-m))y.readPixels(T,l,g,m,e.convert(c0),e.convert(z0),H0)}finally{X0.bindFramebuffer(y.READ_FRAMEBUFFER,_0)}}},this.readRenderTargetPixelsAsync=async function(k,T,l,g,m,H0,M0,U0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let F0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&M0!==void 0)F0=F0[M0];if(Array.isArray(F0))F0=F0[0];if(F0)if(T>=0&&T<=k.width-g&&(l>=0&&l<=k.height-m)){let _0=X0.getBoundFramebuffer(y.READ_FRAMEBUFFER);X0.bindFramebuffer(y.READ_FRAMEBUFFER,F0);let y0=k.textures[U0],c0=y0.format,z0=y0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+U0);let u0=EZ(y0);if(u0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(u0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let NJ=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,NJ),y.bufferData(y.PIXEL_PACK_BUFFER,H0.byteLength,y.STREAM_READ),y.readPixels(T,l,g,m,e.convert(c0),e.convert(z0),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),X0.bindFramebuffer(y.READ_FRAMEBUFFER,_0);let WJ=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await iK(y,WJ,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,NJ),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,H0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(NJ),y.deleteSync(WJ),H0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,T=null,l=0){let g=Math.pow(2,-l),m=Math.floor(k.image.width*g),H0=Math.floor(k.image.height*g),M0=T!==null?T.x:0,U0=T!==null?T.y:0;b0.setTexture2D(k,0),X0.activeTexture(y.TEXTURE0),y.copyTexSubImage2D(y.TEXTURE_2D,l,0,0,M0,U0,m,H0),X0.unbindTexture()},this.copyTextureToTexture=function(k,T,l=null,g=null,m=0,H0=0){let M0,U0,F0,_0,y0,c0,z0,u0,NJ,WJ=k.isCompressedTexture?k.mipmaps[H0]:k.image;if(l!==null)M0=l.max.x-l.min.x,U0=l.max.y-l.min.y,F0=l.isBox3?l.max.z-l.min.z:1,_0=l.min.x,y0=l.min.y,c0=l.isBox3?l.min.z:0;else{let r0=Math.pow(2,-m);if(M0=Math.floor(k.width*r0),U0=Math.floor(k.height*r0),k.isDataArrayTexture)F0=WJ.depth;else if(k.isData3DTexture)F0=Math.floor(WJ.depth*r0);else F0=1;_0=0,y0=0,c0=0}if(g!==null)z0=g.x,u0=g.y,NJ=g.z;else z0=0,u0=0,NJ=0;let ZJ=e.convert(T.format),wJ=e.convert(T.type),B0;if(T.isData3DTexture)b0.setTexture3D(T,0),B0=y.TEXTURE_3D;else if(T.isDataArrayTexture||T.isCompressedArrayTexture)b0.setTexture2DArray(T,0),B0=y.TEXTURE_2D_ARRAY;else b0.setTexture2D(T,0),B0=y.TEXTURE_2D;X0.activeTexture(y.TEXTURE0),X0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,T.flipY),X0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),X0.pixelStorei(y.UNPACK_ALIGNMENT,T.unpackAlignment);let jJ=X0.getParameter(y.UNPACK_ROW_LENGTH),e0=X0.getParameter(y.UNPACK_IMAGE_HEIGHT),l9=X0.getParameter(y.UNPACK_SKIP_PIXELS),CJ=X0.getParameter(y.UNPACK_SKIP_ROWS),q7=X0.getParameter(y.UNPACK_SKIP_IMAGES);X0.pixelStorei(y.UNPACK_ROW_LENGTH,WJ.width),X0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,WJ.height),X0.pixelStorei(y.UNPACK_SKIP_PIXELS,_0),X0.pixelStorei(y.UNPACK_SKIP_ROWS,y0),X0.pixelStorei(y.UNPACK_SKIP_IMAGES,c0);let S9=k.isDataArrayTexture||k.isData3DTexture,d9=T.isDataArrayTexture||T.isData3DTexture;if(k.isDepthTexture){let r0=T0.get(k),VJ=T0.get(T),sJ=T0.get(r0.__renderTarget),XJ=T0.get(VJ.__renderTarget);X0.bindFramebuffer(y.READ_FRAMEBUFFER,sJ.__webglFramebuffer),X0.bindFramebuffer(y.DRAW_FRAMEBUFFER,XJ.__webglFramebuffer);for(let OJ=0;OJ<F0;OJ++){if(S9)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,T0.get(k).__webglTexture,m,c0+OJ),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,T0.get(T).__webglTexture,H0,NJ+OJ);y.blitFramebuffer(_0,y0,_0+M0,y0+U0,z0,u0,z0+M0,u0+U0,y.DEPTH_BUFFER_BIT,y.NEAREST)}X0.bindFramebuffer(y.READ_FRAMEBUFFER,null),X0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(m!==0||k.isRenderTargetTexture||T0.has(k)){let r0=T0.get(k),VJ=T0.get(T);X0.bindFramebuffer(y.READ_FRAMEBUFFER,v),X0.bindFramebuffer(y.DRAW_FRAMEBUFFER,b);for(let sJ=0;sJ<F0;sJ++){if(S9)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,r0.__webglTexture,m,c0+sJ);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,r0.__webglTexture,m);if(d9)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,VJ.__webglTexture,H0,NJ+sJ);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,VJ.__webglTexture,H0);if(m!==0)y.blitFramebuffer(_0,y0,_0+M0,y0+U0,z0,u0,z0+M0,u0+U0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(d9)y.copyTexSubImage3D(B0,H0,z0,u0,NJ+sJ,_0,y0,M0,U0);else y.copyTexSubImage2D(B0,H0,z0,u0,_0,y0,M0,U0)}X0.bindFramebuffer(y.READ_FRAMEBUFFER,null),X0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(d9)if(k.isDataTexture||k.isData3DTexture)y.texSubImage3D(B0,H0,z0,u0,NJ,M0,U0,F0,ZJ,wJ,WJ.data);else if(T.isCompressedArrayTexture)y.compressedTexSubImage3D(B0,H0,z0,u0,NJ,WJ.width,WJ.height,F0,ZJ,WJ.data);else y.texSubImage3D(B0,H0,z0,u0,NJ,M0,U0,F0,ZJ,wJ,WJ);else if(k.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,H0,z0,u0,M0,U0,ZJ,wJ,WJ.data);else if(k.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,H0,z0,u0,WJ.width,WJ.height,ZJ,WJ.data);else y.texSubImage2D(y.TEXTURE_2D,H0,z0,u0,M0,U0,ZJ,wJ,WJ);if(X0.pixelStorei(y.UNPACK_ROW_LENGTH,jJ),X0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,e0),X0.pixelStorei(y.UNPACK_SKIP_PIXELS,l9),X0.pixelStorei(y.UNPACK_SKIP_ROWS,CJ),X0.pixelStorei(y.UNPACK_SKIP_IMAGES,q7),H0===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0)y.generateMipmap(B0);X0.unbindTexture()},this.initRenderTarget=function(k){if(T0.get(k).__webglFramebuffer===void 0)b0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)b0.setTextureCube(k,0);else if(k.isData3DTexture)b0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)b0.setTexture2DArray(k,0);else b0.setTexture2D(k,0);X0.unbindTexture()},this.resetState=function(){n=0,u=0,f=null,X0.reset(),$0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return U$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=n0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=n0._getUnpackColorSpace()}}function C6(J,Q,$,Z){if(Z||Q<=0||$===0)return 0;if(J<0||J>=Q)return 0;return Math.floor(J/30)%2===0?-$:$}function T9(J,Q=1){if(J.magFilter=TJ,J.minFilter=TJ,J.generateMipmaps=!1,J.colorSpace=Z6,Q>1)J.repeat.set(1/Q,1),J.offset.set(0,0);return J.needsUpdate=!0,J}var f5=3114697,b5=16775400,m$=0.15,p$=8*m$,h5=4*m$,P6=m$,x5=(J,Q,$)=>{let Z=Q/p$,K=$/p$;J.repeat.set(Z,K),J.offset.set(0.5-Z%1/2,0)},g5=(J,Q,$)=>{let Z=Q/p$;J.repeat.set(Z,$?-1:1),J.offset.set(0.5-Z%1/2,$?1:0)};function l$(J,Q,$){let Z=T9(Q.load("./dist/assets/images/beam-tile.png"));Z.wrapS=B9,Z.wrapT=B9;let K=T9(Q.load("./dist/assets/images/gap-cap.png"));K.wrapS=B9,K.wrapT=B9;let W=new P9(1,1,1),X=new P9(1,1,1),Y=new N9(1,1),H=new eJ({color:f5}),U=new eJ({color:b5}),q=[H,U],F=(E)=>{let D=new L9,I=Z.clone();I.needsUpdate=!0;let P=new eJ({map:I}),z=new MJ(W,P);D.add(z);let A=new MJ(X,H),w=new MJ(X,H);D.add(A,w);let G=K.clone();G.needsUpdate=!0;let L=new eJ({map:G}),C=new MJ(Y,L);C.rotation.y=Math.PI,D.add(C);let j=new MJ(Y,U);return j.rotation.x=E?Math.PI/2:-Math.PI/2,D.add(j),q.push(I,P,G,L),{group:D,body:z,bodyTex:I,leftRail:A,rightRail:w,cap:C,capTex:G,innerLip:j}},N=Array.from({length:$},()=>{let E=new L9;E.visible=!1;let D=F(!0),I=F(!1);return E.add(D.group,I.group),J.add(E),{root:E,upper:D,lower:I,lastWidth:-1,lastDepth:-1,lastGapBottom:-1,lastGapTop:-1}}),O=(E,D,I,P,z,A)=>{if(E.group.visible=z>0.01,!E.group.visible)return;E.group.position.set(0,A,0),E.body.scale.set(I,z,P),x5(E.bodyTex,I,z);let w=I/2-P6/2;E.leftRail.position.set(-w,0,0),E.leftRail.scale.set(P6,z,P+0.02),E.rightRail.position.set(w,0,0),E.rightRail.scale.set(P6,z,P+0.02);let G=Math.max(0.01,I-P6*2),L=Math.min(h5,z),C=D?-z/2+L/2:z/2-L/2;E.cap.position.set(0,C,-(P/2+0.015)),E.cap.scale.set(G,L,1),g5(E.capTex,G,D);let j=D?-z/2-0.01:z/2+0.01;E.innerLip.position.set(0,j,0),E.innerLip.scale.set(G,P,1)};return{sync:(E,D,I)=>{for(let P=0;P<N.length;P++){let z=N[P],A=E[P];if(!A?.active){z.root.visible=!1;continue}if(z.root.visible=!0,z.root.position.set(0,0,A.z),z.lastWidth!==A.width||z.lastDepth!==A.depth||z.lastGapBottom!==A.gapBottom||z.lastGapTop!==A.gapTop){let w=Math.max(0,A.gapBottom-D),G=Math.max(0,I-A.gapTop);O(z.lower,!1,A.width,A.depth,w,D+w/2),O(z.upper,!0,A.width,A.depth,G,A.gapTop+G/2),z.lastWidth=A.width,z.lastDepth=A.depth,z.lastGapBottom=A.gapBottom,z.lastGapTop=A.gapTop}}},dispose:()=>{for(let E of N)J.remove(E.root);for(let E of q)E.dispose();Z.dispose(),K.dispose(),W.dispose(),X.dispose(),Y.dispose()}}}function d$(J=0.1){let Q=null;return{tick($){if(Q===null)return Q=$,0;let Z=($-Q)/1000;return Q=$,Math.min(J,Math.max(0,Z))},reset(){Q=null}}}var u$={panel:new h0(3286122),beam:new h0(3114697),text:new h0(16775400)},c$=260,_6=(J)=>{return J.value=J.value*1664525+1013904223>>>0,J.value/4294967296};function n$(J){let Q=new Float32Array(c$*3),$=new Float32Array(c$*3),Z={value:5350647};for(let Y=0;Y<c$;Y++){let H=Y*3;Q[H]=(_6(Z)-0.5)*140,Q[H+1]=(_6(Z)-0.4)*90,Q[H+2]=65+_6(Z)*45;let U=_6(Z),q=U<0.7?u$.panel:U<0.94?u$.beam:u$.text;$[H]=q.r,$[H+1]=q.g,$[H+2]=q.b}let K=new vJ;K.setAttribute("position",new LJ(Q,3)),K.setAttribute("color",new LJ($,3));let W=new K7({size:Math.max(1,Math.round(J)),sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1}),X=new E6(K,W);return X.frustumCulled=!1,{points:X,setPixelSize:(Y)=>{W.size=Math.max(1,Math.round(Y))},dispose:()=>{K.dispose(),W.dispose()}}}var p5={corridorWidth:10,corridorHeight:12,eventHorizonY:0,ceilingY:12,shipStartY:4.5,shipRadius:0.55,forwardSpeed:14,gravity:-24,boostVelocity:9.5,boostDurationMs:180,boostReducedDurationMs:100,eventHorizonDeathMs:280,crashDeathMs:600,reducedDeathMs:190,skipDeathFromMs:190,beamPoolSize:8,beamWidth:10,beamDepth:1.2,beamGapHeight:3,beamGapMargin:1.2,beamInitialSpawnDistance:56,beamSpawnDistance:70,beamSpawnIntervalMs:2500,beamClearOffsetZ:1.5,beamDespawnOffsetZ:16,beamClearScore:10},nJ=p5;var cW=460303,m5=3286122,l5=0.1,s$=3,i$=3,o$=6,p9=2.4,nW=12*Math.PI/180,r$=4,d5=28,sW=[0,0.006,0.026,0.064,0.124,0.214,0.35,0.565],u5=(J)=>{let Q=Math.max(0,Math.min(1,J));if(Q>=1)return 1;return sW[Math.floor(Q*sW.length)]},iW=(J)=>{return 1-(1-Math.max(0,Math.min(1,J)))**3},G7=(J,Q)=>Math.min(1,Math.floor(Math.max(0,Math.min(1,J))*Q)/Q),a$=(J)=>Math.max(1,Math.ceil(J*0.05/16)),c5=(J,Q)=>{let $=[];for(let X=0;X<d5;X++){let Y=(X-2)*r$,H=Y+1.5;$.push(-J,Q,Y,-J,Q,H),$.push(J,Q,Y,J,Q,H)}let Z=new vJ;Z.setAttribute("position",new LJ($,3));let K=new Z7({color:m5}),W=new q6(Z,K);return W.frustumCulled=!1,W};function t$(J,Q,$){let Z=new g$({canvas:J,antialias:!1,powerPreference:"high-performance"});Z.setClearColor(new h0(cW),1);let K=new H6;K.background=new h0(cW);let W=new fJ(60,1,0.1,200),X=new k6,Y=T9(X.load("./dist/assets/images/ship.png"),s$),H=T9(X.load("./dist/assets/images/thruster-puff.png"),i$),U=T9(X.load("./dist/assets/images/black-hole-vortex.png"),o$),q=T9(X.load("./dist/assets/images/event-horizon-rim.png"));q.wrapS=B9;let F=nJ.corridorWidth*1.6;q.repeat.set(F/1.2,1);let N=new v8({map:Y,transparent:!0,depthWrite:!1}),O=new Q7(N);O.scale.set(p9,p9,1),K.add(O);let V=new v8({map:H,transparent:!0,depthWrite:!1}),M=new Q7(V);M.position.set(0,-0.8125,-0.01),M.visible=!1,O.add(M);let E=new N9(18,9),D=new eJ({map:U,transparent:!0,depthWrite:!1}),I=new MJ(E,D);I.rotation.x=-Math.PI/2,I.position.set(0,nJ.eventHorizonY-0.12,2),K.add(I);let P=new N9(F,0.45),z=new eJ({map:q,transparent:!0,depthWrite:!1}),A=new MJ(P,z);A.rotation.x=-Math.PI/2,A.position.set(0,nJ.eventHorizonY,0),K.add(A);let w=c5(nJ.corridorWidth/2,nJ.eventHorizonY+0.02);K.add(w);let G=n$(a$(Q.clientHeight||800));K.add(G.points);let L=l$(K,X,nJ.beamPoolSize),C=new p,j=new Set,S=d$(l5),x=null,v=null,b=$.getState().lastBeamClear,n=$.getState().phase,u=0,f=0,r=0,d=0,a=0,O0=!1,D0=matchMedia("(prefers-reduced-motion: reduce)"),i=D0.matches;$.setReducedMotion(i);let Q0=(R0)=>{i=R0.matches,$.setReducedMotion(i)};D0.addEventListener("change",Q0);let k0=()=>{if(O0)return;let R0=Math.max(1,Q.clientWidth),w0=Math.max(1,Q.clientHeight);W.aspect=R0/w0,W.updateProjectionMatrix(),Z.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Z.setSize(R0,w0,!1),G.setPixelSize(a$(w0))};window.addEventListener("resize",k0);let A0=(R0)=>{R0.preventDefault(),qJ()};J.addEventListener("webglcontextlost",A0),k0();let C0=(R0)=>{let{ship:w0,deathElapsedMs:l0}=R0;if(R0.deathCause==="crash")Y.offset.x=2/s$;if(i){O.position.set(w0.x,w0.y,w0.z),N.opacity=l0<70?1:1-G7((l0-70)/120,3);return}let o0=R0.deathCause==="crash"?190:0,zJ=R0.deathCause==="crash"?290:160,y=o0+zJ,IJ=120,a0=nJ.eventHorizonY;if(l0<o0){O.position.set(w0.x,R0.deathStartY,w0.z);return}if(l0<y){let T0=u5((l0-o0)/zJ);O.position.set(w0.x,R0.deathStartY+(a0-R0.deathStartY)*T0,w0.z),O.scale.set(p9*(1-0.5*T0),p9*(1+0.75*T0),1);return}let EJ=G7((l0-y)/IJ,3);O.position.set(w0.x,a0,w0.z),O.scale.set(p9*0.5*(1-EJ),p9*1.75*(1-EJ),1);let X0=(l0-y)/(IJ/2),JJ=X0<1?1+0.15*G7(X0,2):1.15-0.15*G7(X0-1,2);I.scale.set(JJ,JJ,1)},L0=(R0)=>{if(M.visible=!0,i){H.offset.x=0,M.position.y=-0.8125;return}let w0=R0<60?nW*iW(R0/60):nW*(1-iW((R0-60)/120));N.rotation=w0;let l0=Math.min(i$-1,Math.floor(R0/60));H.offset.x=l0/i$,M.position.y=-0.8125-0.25*G7(R0/180,4)},t0=(R0)=>{let{phase:w0,ship:l0}=R0;if(O.visible=w0!=="gameover",N.opacity=1,N.rotation=0,O.scale.set(p9,p9,1),M.visible=!1,I.scale.set(1,1,1),w0==="gameover")return;let o0=i?0:Math.floor(a/250)%2;if(Y.offset.x=o0/s$,w0==="dying"){C0(R0);return}if(O.position.set(l0.x,l0.y,l0.z),R0.boostActive)L0(R0.boostElapsedMs)},p0=(R0)=>{return 30*Math.tan(W.fov*Math.PI/360)/Math.max(1,R0)*a$(R0)},f0=(R0)=>{let w0=$.getState(),{z:l0}=w0.ship,o0=w0.phase==="dying"&&w0.deathCause==="crash"?C6(w0.deathElapsedMs-70,120,2,i):0,zJ=f>0?C6(r,f,u,i):0,y=(o0+zJ)*p0(Q.clientHeight||800);W.position.set(0,12+y,l0-15),W.lookAt(0,5.2+y,l0+1),W.updateMatrixWorld();let IJ=i?0:Math.floor(a/125)%o$;U.offset.x=IJ/o$,I.position.z=l0+2,A.position.z=l0,w.position.z=Math.floor(l0/r$)*r$,G.points.position.set(0,0,l0-15),L.sync(w0.beams,nJ.eventHorizonY,nJ.ceilingY),t0(w0);for(let a0 of j)a0(w0,R0);Z.render(K,W)},$J=(R0)=>{let w0=Math.max(1,Q.clientWidth),l0=Math.max(1,Q.clientHeight);return C.set(R0.ship.x,R0.ship.y,R0.ship.z).project(W),{x:(C.x*0.5+0.5)*w0,y:(-C.y*0.5+0.5)*l0}},i0=(R0)=>{if(O0)return;if(d=requestAnimationFrame(i0),$.getState().paused){S.reset(),f0(0);return}let w0=S.tick(R0),l0=w0*1000;if(a+=l0,f>0){if(r+=l0,r>=f)f=0,u=0}$.step(w0);let o0=$.getState();if(n!=="dying"&&o0.phase==="dying"&&o0.deathCause)x?.(o0.deathCause);if(n=o0.phase,f0(w0),o0.lastBeamClear!==b){if(b=o0.lastBeamClear,o0.lastBeamClear&&v)v(o0.lastBeamClear,$J(o0))}},UJ=()=>{S.reset()},GJ=()=>{if(O0||d!==0)return;S.reset(),d=requestAnimationFrame(i0)},qJ=()=>{if(d!==0)cancelAnimationFrame(d),d=0};return{scene:K,camera:W,start:GJ,stop:qJ,resetClock:UJ,resize:k0,dispose:()=>{O0=!0,qJ(),window.removeEventListener("resize",k0),D0.removeEventListener("change",Q0),J.removeEventListener("webglcontextlost",A0),Y.dispose(),H.dispose(),U.dispose(),q.dispose(),N.dispose(),V.dispose(),E.dispose(),D.dispose(),P.dispose(),z.dispose(),w.geometry.dispose(),w.material.dispose(),L.dispose(),G.dispose(),Z.dispose()},setOnDeath:(R0)=>{x=R0},setOnBeamClear:(R0)=>{v=R0},triggerCameraShake:(R0,w0=120)=>{if(i||R0===0||w0<=0)return;u=R0,f=w0,r=0},registerUpdater:(R0)=>{return j.add(R0),()=>{j.delete(R0)}}}}function e$(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,z:0,width:0,depth:0,gapBottom:0,gapTop:0,cleared:!1})),Z=1;return{items:$,acquire:(Y,H,U,q,F)=>{for(let N of $){if(N.active)continue;return N.id=Z++,N.active=!0,N.z=Y,N.width=H,N.depth=U,N.gapBottom=q,N.gapTop=F,N.cleared=!1,N}return null},release:(Y)=>{Y.active=!1,Y.cleared=!1},reset:()=>{for(let Y of $)Y.id=0,Y.active=!1,Y.z=0,Y.cleared=!1;Z=1}}}var JZ=(J,Q,$)=>({phase:"idle",paused:!1,ship:{x:0,y:J.shipStartY,z:0,vy:0},score:0,forwardSpeed:J.forwardSpeed,beams:$,lastBeamClear:null,deathCause:null,deathStartY:J.shipStartY,deathElapsedMs:0,boostActive:!1,boostElapsedMs:0,reducedMotion:Q,elapsedMs:0});function QZ(J={},Q={}){let $={...nJ,...J},Z=Q.rng??Math.random,K=e$($.beamPoolSize),W=Q.reducedMotion??!1,X=$.beamGapHeight,Y=$.beamSpawnIntervalMs,H=0,U=JZ($,W,K.items),q=(C)=>{let j=$.eventHorizonY+$.beamGapMargin,S=Math.max(j,$.ceilingY-$.beamGapMargin-X),x=Math.min(0.999999999,Math.max(0,Z())),v=j+x*(S-j);K.acquire(U.ship.z+C,$.beamWidth,$.beamDepth,v,v+X)},F=()=>{K.reset(),H=0,U=JZ($,W,K.items)},N=()=>{K.reset(),H=0,U=JZ($,W,K.items),U.phase="playing",q($.beamInitialSpawnDistance)},O=(C)=>{if(C){if(U.phase!=="playing"||U.paused)return!1;return U.paused=!0,!0}if(!U.paused)return!1;return U.paused=!1,!0},V=()=>{if(U.phase!=="playing"||U.paused)return!1;return U.ship.vy=$.boostVelocity,U.boostActive=!0,U.boostElapsedMs=0,!0},M=(C)=>{W=C,U.reducedMotion=C},E=(C)=>{if(C.gapHeight!==void 0&&Number.isFinite(C.gapHeight)){let j=Math.max($.shipRadius*2,$.ceilingY-$.eventHorizonY-$.beamGapMargin*2);X=Math.min(j,Math.max($.shipRadius*2,C.gapHeight))}if(C.spawnIntervalMs!==void 0&&Number.isFinite(C.spawnIntervalMs))Y=Math.max(200,C.spawnIntervalMs)},D=()=>{if(U.phase!=="dying")return!1;if(U.deathElapsedMs+0.000001<$.skipDeathFromMs)return!1;return U.phase="gameover",!0},I=()=>{if(U.reducedMotion)return $.reducedDeathMs;return U.deathCause==="crash"?$.crashDeathMs:$.eventHorizonDeathMs},P=(C)=>{if(U.deathElapsedMs+=C,U.deathElapsedMs+0.000001>=I())U.phase="gameover"},z=(C,j,S)=>Math.min($.ceilingY,C+j*S+0.5*$.gravity*S*S),A=(C)=>{let{ship:j}=U,S=j.y-$.eventHorizonY;if(j.y+j.vy*C+0.5*$.gravity*C*C>$.eventHorizonY+0.000000001)return null;let v=j.vy*j.vy-2*$.gravity*S;return $.gravity<0&&v>=0&&S>0?Math.min(C,Math.max(0,(-j.vy-Math.sqrt(v))/$.gravity)):0},w=(C)=>{let{ship:j}=U,S=U.forwardSpeed,x=$.shipRadius;if(S<=0)return null;let v=null;for(let b of K.items){if(!b.active)continue;let n=b.depth/2,u=Math.max(0,(b.z-n-x-j.z)/S),f=Math.min(C,(b.z+n+x-j.z)/S);if(u>=f)continue;let r=b.gapBottom+x,d=b.gapTop-x,a=$.gravity<0?-j.vy/$.gravity:-1,O0=a>u&&a<f?[u,a,f]:[u,f];for(let D0 of O0){let i=z(j.y,j.vy,D0);if(i<r-0.000000001||i>d+0.000000001){if(v===null||D0<v)v=D0;break}}}return v},G=(C,j,S)=>{let{ship:x}=U,v=Math.max(0,(S-j)*1000);if(x.z+=U.forwardSpeed*j,x.y=C==="eventHorizon"?$.eventHorizonY:Math.max($.eventHorizonY,z(x.y,x.vy,j)),x.vy=0,U.elapsedMs+=j*1000,U.boostActive=!1,U.phase="dying",U.deathCause=C,U.deathStartY=x.y,U.deathElapsedMs=0,v>0)P(v)};return{getState:()=>U,isPaused:()=>U.paused,setPaused:O,start:N,reset:F,boost:V,setReducedMotion:M,setBeamParams:E,skipDeath:D,step:(C)=>{if(!Number.isFinite(C)||C<=0||U.paused)return;let j=C*1000;if(U.phase==="dying"){P(j);return}if(U.phase!=="playing")return;let S=A(C),x=w(C);if(S!==null||x!==null){if(x!==null&&(S===null||x<=S))G("crash",x,C);else G("eventHorizon",S,C);return}let{ship:v}=U,b=v.y+v.vy*C+0.5*$.gravity*C*C,n=v.vy+$.gravity*C,u=v.z+U.forwardSpeed*C;if(b>$.ceilingY)v.y=$.ceilingY,v.vy=Math.min(n,0);else v.y=b,v.vy=n;v.z=u,U.elapsedMs+=j;for(let f of K.items){if(!f.active)continue;if(!f.cleared&&f.z+0.000000001<v.z-$.beamClearOffsetZ){f.cleared=!0,U.score+=$.beamClearScore;let r={beamId:f.id,z:f.z,score:U.score,elapsedMs:U.elapsedMs};U.lastBeamClear=r,Q.onBeamClear?.(r)}if(f.z<v.z-$.beamDespawnOffsetZ)K.release(f)}H+=j;while(H+0.000001>=Y)H-=Y,q($.beamSpawnDistance);if(U.boostActive){U.boostElapsedMs+=j;let f=U.reducedMotion?$.boostReducedDurationMs:$.boostDurationMs;if(U.boostElapsedMs>=f)U.boostActive=!1}}}}var n5=(J)=>!J.repeat&&(J.key==="ArrowUp"||J.key==="w"||J.key==="W"),oW=n5;var s5="button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay, .pauseOverlay",i5=(J)=>tW().then((Q)=>Q?.savePersonalBest(J)).catch((Q)=>console.warn("Cloud sync failed; scores stay on this device.",Q));function o5(){let J=F9("#startGameBtn"),Q=F9("#overlay"),$=F9("#toggleMusic"),Z=F9("#musicLabel"),K=F9("#toggleSettings"),W=F9("#resetScores"),X=F9("#cScore"),Y=F9(".gameContainer");document.body.classList.add("isMode3d");let H=document.createElement("canvas");H.className="game3dCanvas",H.setAttribute("aria-hidden","true"),Y.appendChild(H);let U=document.createElement("div");U.className="clearStrip3d",U.setAttribute("aria-hidden","true"),Y.appendChild(U);let q=document.createElement("span");q.className="scorePop3d",q.setAttribute("aria-hidden","true"),q.textContent="+10",Y.appendChild(q);let F=j6(Y,q),N=new ZZ("./dist/assets/audio/bgMusic.ogg"),O=new ZZ("./dist/assets/audio/hit.mp3"),V=new QX,M=QZ(),E=t$(H,Y,M),D=(localStorage.getItem($Z)||"false")==="true",I=()=>{$.setAttribute("aria-pressed",`${D}`),Z.textContent=D?"Music on":"Music off"},P=()=>{D=!D,I(),localStorage.setItem($Z,D.toString())},z=()=>{if(D)N.loopOn(),N.play()},A=()=>K.getAttribute("aria-expanded")==="true",w,G=y6({simulation:M,isSettingsOpen:A,isMusicOn:()=>D,pauseAudio:()=>{N.stop()},resumeAudio:z,resetFrameClock:()=>{E.resetClock()},onPauseChange:(u)=>{if(u)w.show();else w.hide()}});w=v6(Y.parentElement??document.body,()=>{G.resume()});let L=()=>!Q.classList.contains("hidden")||A()||G.isPaused(),C=()=>{X.textContent="0",F.clear(),Y.classList.remove("isSwallowed","isCrashing","isSwallowing"),M.start(),G.reset(),Q.classList.add("hidden"),J.blur(),z()},j=()=>{if(M.getState().phase==="dying"&&!M.skipDeath())M.step(1);Q.classList.add("isGameOver"),Q.classList.remove("hidden"),rW(F9(".screen")),J.focus(),eW().catch((u)=>console.warn("Sign-in hint unavailable.",u))},S=(u)=>{if(F.clear(),D)N.stop(),O.play();let f=M.getState().score;aW(Y,u,()=>{try{JX(V,f)}catch(d){console.warn("Could not persist score locally.",d)}$X(i5(f))},j)},x=(u)=>{if(u.key==="Escape"&&A()){KZ();return}if(G.isPaused()){if(u.key==="Escape"&&!u.repeat)u.preventDefault(),G.resume();return}if(L()||!oW(u))return;if(M.boost())u.preventDefault()},v=()=>{if(document.hidden)G.pause()},b=()=>{G.pause()},n=(u)=>{if(L())return;if(u.pointerType==="mouse"&&u.button!==0)return;if(u.target instanceof Element&&u.target.closest(s5))return;M.boost()};E.setOnDeath(S),E.setOnBeamClear((u,f)=>{X.textContent=`${u.score}`,F.trigger(f.x,f.y,M.getState().reducedMotion)}),I(),V.updateLeaderboard(),J.addEventListener("click",C),$.addEventListener("click",P),W.addEventListener("click",()=>{V.resetLeaderBoard()}),K.addEventListener("click",KZ),document.addEventListener("keydown",x),document.addEventListener("pointerdown",n),document.addEventListener("visibilitychange",v),window.addEventListener("blur",b),E.start(),ZX().catch((u)=>console.warn("Sign-in unavailable.",u))}export{o5 as default};
