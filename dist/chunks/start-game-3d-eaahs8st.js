import{b as N9,e as xK,f as gK,g as pK,h as mK,i as lK,j as dK,k as uK,l as cK,m as c$,n as n$}from"./app-z7g8y118.js";import{r as u$}from"./app-hc70s34d.js";var hZ="188";var xZ=0,$Q=1,gZ=2;var s8=1,pZ=2,w8=3,P8=0,yJ=1,K9=2,u9=0,i8=1,ZQ=2,WQ=3,KQ=4,mZ=5;var C8=100,lZ=101,dZ=102,uZ=103,cZ=104,nZ=200,sZ=201,iZ=202,oZ=203,aZ=204,rZ=205,tZ=206,eZ=207,JW=208,QW=209,$W=210,ZW=211,WW=212,KW=213,HW=214,YW=0,XW=1,UW=2,HQ=3,GW=4,NW=5,qW=6,EW=7,FW=0,DW=1,OW=2,H9=0,YQ=1,XQ=2,UQ=3,GQ=4,NQ=5,qQ=6,EQ=7;var c9=301,S9=302,o8=303,a8=304,i6=1000,o6=1001,RW=1002,AJ=1003,a6=1004;var FQ=1005;var pJ=1006,kW=1007;var _8=1008;var rJ=1009,MW=1010,LW=1011,r8=1012,DQ=1013,j9=1014,Y9=1015,X9=1016,OQ=1017,RQ=1018,n9=1020,VW=35902,BW=35899,zW=1021,IW=1022,k9=1023,s9=1026,M9=1027,AW=1028,kQ=1029,i9=1030,MQ=1031;var LQ=1033,r6=33776,t6=33777,e6=33778,J7=33779,VQ=35840,BQ=35841,zQ=35842,IQ=35843,AQ=36196,wQ=37492,PQ=37496,CQ=37488,_Q=37489,Q7=37490,TQ=37491,SQ=37808,jQ=37809,yQ=37810,vQ=37811,fQ=37812,bQ=37813,hQ=37814,xQ=37815,gQ=37816,pQ=37817,mQ=37818,lQ=37819,dQ=37820,uQ=37821,cQ=36492,nQ=36494,sQ=36495,iQ=36283,oQ=36284,$7=36285,aQ=36286;var rQ=0,wW=1,o9="",Z7="srgb",tQ="srgb-linear",eQ="linear",e0="srgb";var PW=512,CW=513,_W=514,J$=515,TW=516,SW=517,Q$=518,$$=519;var Z$="300 es",W$=2000;function rK(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var tK={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")tK.Float16Array=Float16Array;function eK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function z8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function jW(){let J=z8("canvas");return J.style.display="block",J}var ZZ={},I8=null;function c8(...J){let Q="THREE."+J.shift();if(I8)I8("log",Q,...J);else console.log(Q,...J)}function yW(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function j0(...J){J=yW(J);let Q="THREE."+J.shift();if(I8)I8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function S0(...J){J=yW(J);let Q="THREE."+J.shift();if(I8)I8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function Z9(...J){let Q=J.join(" ");if(Q in ZZ)return;ZZ[Q]=!0,j0(...J)}function vW(J,Q,$){return new Promise(function(Z,W){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:Z()}}setTimeout(K,$)})}var fW={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class L9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let W=Z.indexOf(Q);if(W!==-1)Z.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let W=0,K=Z.length;W<K;W++)Z[W].call(this,J);J.target=null}}}var zJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var T7=Math.PI/180,c6=180/Math.PI;function a9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(zJ[J&255]+zJ[J>>8&255]+zJ[J>>16&255]+zJ[J>>24&255]+"-"+zJ[Q&255]+zJ[Q>>8&255]+"-"+zJ[Q>>16&15|64]+zJ[Q>>24&255]+"-"+zJ[$&63|128]+zJ[$>>8&255]+"-"+zJ[$>>16&255]+zJ[$>>24&255]+zJ[Z&255]+zJ[Z>>8&255]+zJ[Z>>16&255]+zJ[Z>>24&255]).toLowerCase()}function c0(J,Q,$){return Math.max(Q,Math.min($,J))}function JH(J,Q){return(J%Q+Q)%Q}function S7(J,Q,$){return(1-$)*J+$*Q}function W7(J){return Math.pow(2,Math.floor(Math.log2(J)))}function K7(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=K7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function hW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=K7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class g0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(c0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=this.x-J.x,K=this.y-J.y;return this.x=W*$-K*Z+J.x,this.y=W*Z+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class V9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,W,K,H){let Y=$[Z+0],X=$[Z+1],U=$[Z+2],q=$[Z+3],F=W[K+0],G=W[K+1],O=W[K+2],k=W[K+3];if(q!==k||Y!==F||X!==G||U!==O){let V=Y*F+X*G+U*O+q*k;if(V<0)F=-F,G=-G,O=-O,k=-k,V=-V;let E=1-H;if(V<0.9995){let D=Math.acos(V),z=Math.sin(D);E=Math.sin(E*D)/z,H=Math.sin(H*D)/z,Y=Y*E+F*H,X=X*E+G*H,U=U*E+O*H,q=q*E+k*H}else{Y=Y*E+F*H,X=X*E+G*H,U=U*E+O*H,q=q*E+k*H;let D=1/Math.sqrt(Y*Y+X*X+U*U+q*q);Y*=D,X*=D,U*=D,q*=D}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=q}static multiplyQuaternionsFlat(J,Q,$,Z,W,K){let H=$[Z],Y=$[Z+1],X=$[Z+2],U=$[Z+3],q=W[K],F=W[K+1],G=W[K+2],O=W[K+3];return J[Q]=H*O+U*q+Y*G-X*F,J[Q+1]=Y*O+U*F+X*q-H*G,J[Q+2]=X*O+U*G+H*F-Y*q,J[Q+3]=U*O-H*q-Y*F-X*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:W,_order:K}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(Z/2),q=H(W/2),F=Y($/2),G=Y(Z/2),O=Y(W/2);switch(K){case"XYZ":this._x=F*U*q+X*G*O,this._y=X*G*q-F*U*O,this._z=X*U*O+F*G*q,this._w=X*U*q-F*G*O;break;case"YXZ":this._x=F*U*q+X*G*O,this._y=X*G*q-F*U*O,this._z=X*U*O-F*G*q,this._w=X*U*q+F*G*O;break;case"ZXY":this._x=F*U*q-X*G*O,this._y=X*G*q+F*U*O,this._z=X*U*O+F*G*q,this._w=X*U*q-F*G*O;break;case"ZYX":this._x=F*U*q-X*G*O,this._y=X*G*q+F*U*O,this._z=X*U*O-F*G*q,this._w=X*U*q+F*G*O;break;case"YZX":this._x=F*U*q+X*G*O,this._y=X*G*q+F*U*O,this._z=X*U*O-F*G*q,this._w=X*U*q-F*G*O;break;case"XZY":this._x=F*U*q-X*G*O,this._y=X*G*q-F*U*O,this._z=X*U*O+F*G*q,this._w=X*U*q+F*G*O;break;default:j0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],W=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],q=Q[10],F=$+H+q;if(F>0){let G=0.5/Math.sqrt(F+1);this._w=0.25/G,this._x=(U-Y)*G,this._y=(W-X)*G,this._z=(K-Z)*G}else if($>H&&$>q){let G=2*Math.sqrt(1+$-H-q);this._w=(U-Y)/G,this._x=0.25*G,this._y=(Z+K)/G,this._z=(W+X)/G}else if(H>q){let G=2*Math.sqrt(1+H-$-q);this._w=(W-X)/G,this._x=(Z+K)/G,this._y=0.25*G,this._z=(Y+U)/G}else{let G=2*Math.sqrt(1+q-$-H);this._w=(K-Z)/G,this._x=(W+X)/G,this._y=(Y+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(c0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:W,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=$*U+K*H+Z*X-W*Y,this._y=Z*U+K*Y+W*H-$*X,this._z=W*U+K*X+$*Y-Z*H,this._w=K*U-$*H-Z*Y-W*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:W,_w:K}=J,H=this.dot(J);if(H<0)$=-$,Z=-Z,W=-W,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+W*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+Z*Q,this._z=this._z*Y+W*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),W=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class p{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(WZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(WZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6]*Z,this.y=W[1]*Q+W[4]*$+W[7]*Z,this.z=W[2]*Q+W[5]*$+W[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements,K=1/(W[3]*Q+W[7]*$+W[11]*Z+W[15]);return this.x=(W[0]*Q+W[4]*$+W[8]*Z+W[12])*K,this.y=(W[1]*Q+W[5]*$+W[9]*Z+W[13])*K,this.z=(W[2]*Q+W[6]*$+W[10]*Z+W[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,W=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*Z-H*$),U=2*(H*Q-W*Z),q=2*(W*$-K*Q);return this.x=Q+Y*X+K*q-H*U,this.y=$+Y*U+H*X-W*q,this.z=Z+Y*q+W*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z,this.y=W[1]*Q+W[5]*$+W[9]*Z,this.z=W[2]*Q+W[6]*$+W[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this.z=c0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this.z=c0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:W}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=Z*Y-W*H,this.y=W*K-$*Y,this.z=$*H-Z*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return j7.copy(this).projectOnVector(J),this.sub(j7)}reflect(J){return this.sub(j7.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(c0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var j7=new p,WZ=new V9;class f0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,W,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,K,H,Y,X)}set(J,Q,$,Z,W,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=Z,U[2]=H,U[3]=Q,U[4]=W,U[5]=Y,U[6]=$,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,K=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],q=$[7],F=$[2],G=$[5],O=$[8],k=Z[0],V=Z[3],E=Z[6],D=Z[1],z=Z[4],C=Z[7],I=Z[2],P=Z[5],A=Z[8];return W[0]=K*k+H*D+Y*I,W[3]=K*V+H*z+Y*P,W[6]=K*E+H*C+Y*A,W[1]=X*k+U*D+q*I,W[4]=X*V+U*z+q*P,W[7]=X*E+U*C+q*A,W[2]=F*k+G*D+O*I,W[5]=F*V+G*z+O*P,W[8]=F*E+G*C+O*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-$*W*U+$*H*Y+Z*W*X-Z*K*Y}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],q=U*K-H*X,F=H*Y-U*W,G=X*W-K*Y,O=Q*q+$*F+Z*G;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let k=1/O;return J[0]=q*k,J[1]=(Z*X-U*$)*k,J[2]=(H*$-Z*K)*k,J[3]=F*k,J[4]=(U*Q-Z*Y)*k,J[5]=(Z*W-H*Q)*k,J[6]=G*k,J[7]=($*Y-X*Q)*k,J[8]=(K*Q-$*W)*k,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,W,K,H){let Y=Math.cos(W),X=Math.sin(W);return this.set($*Y,$*X,-$*(Y*K+X*H)+K+J,-Z*X,Z*Y,-Z*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return Z9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(y7.makeScale(J,Q)),this}rotate(J){return Z9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(y7.makeRotation(-J)),this}translate(J,Q){return Z9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(y7.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var y7=new f0,KZ=new f0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),HZ=new f0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function QH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,K,H){if(this.enabled===!1||K===H||!K||!H)return W;if(this.spaces[K].transfer==="srgb")W.r=R9(W.r),W.g=R9(W.g),W.b=R9(W.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)W.applyMatrix3(this.spaces[K].toXYZ),W.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")W.r=B8(W.r),W.g=B8(W.g),W.b=B8(W.b);return W},workingToColorSpace:function(W,K){return this.convert(W,this.workingColorSpace,K)},colorSpaceToWorking:function(W,K){return this.convert(W,K,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,K=this.workingColorSpace){return W.fromArray(this.spaces[K].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,K,H){return W.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:KZ,fromXYZ:HZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:KZ,fromXYZ:HZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var u0=QH();function R9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function B8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Z8;class K${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(Z8===void 0)Z8=z8("canvas");Z8.width=J.width,Z8.height=J.height;let Z=Z8.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=Z8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=z8("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),W=Z.data;for(let K=0;K<W.length;K++)W[K]=R9(W[K]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(R9(Q[$]/255)*255);else Q[$]=R9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return j0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var $H=0;class t8{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$H++}),this.uuid=a9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let W;if(Array.isArray(Z)){W=[];for(let K=0,H=Z.length;K<H;K++)if(Z[K].isDataTexture)W.push(v7(Z[K].image));else W.push(v7(Z[K]))}else W=v7(Z);$.url=W}if(!Q)J.images[this.uuid]=$;return $}}function v7(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return K$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return j0("Texture: Unable to serialize Texture."),{}}var ZH=0,f7=new p;class MJ extends L9{constructor(J=MJ.DEFAULT_IMAGE,Q=MJ.DEFAULT_MAPPING,$=1001,Z=1001,W=1006,K=1008,H=1023,Y=1009,X=MJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:ZH++}),this.uuid=a9(),this.name="",this.source=new t8(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=W,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new g0(0,0),this.repeat=new g0(1,1),this.center=new g0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new f0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(f7).x}get height(){return this.source.getSize(f7).y}get depth(){return this.source.getSize(f7).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){j0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){j0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}MJ.DEFAULT_IMAGE=null;MJ.DEFAULT_MAPPING=300;MJ.DEFAULT_ANISOTROPY=1;class HJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z+K[12]*W,this.y=K[1]*Q+K[5]*$+K[9]*Z+K[13]*W,this.z=K[2]*Q+K[6]*$+K[10]*Z+K[14]*W,this.w=K[3]*Q+K[7]*$+K[11]*Z+K[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=c0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,W,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],q=Y[8],F=Y[1],G=Y[5],O=Y[9],k=Y[2],V=Y[6],E=Y[10];if(Math.abs(U-F)<0.01&&Math.abs(q-k)<0.01&&Math.abs(O-V)<0.01){if(Math.abs(U+F)<0.1&&Math.abs(q+k)<0.1&&Math.abs(O+V)<0.1&&Math.abs(X+G+E-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(X+1)/2,C=(G+1)/2,I=(E+1)/2,P=(U+F)/4,A=(q+k)/4,N=(O+V)/4;if(z>C&&z>I)if(z<0.01)$=0,Z=0.707106781,W=0.707106781;else $=Math.sqrt(z),Z=P/$,W=A/$;else if(C>I)if(C<0.01)$=0.707106781,Z=0,W=0.707106781;else Z=Math.sqrt(C),$=P/Z,W=N/Z;else if(I<0.01)$=0.707106781,Z=0.707106781,W=0;else W=Math.sqrt(I),$=A/W,Z=N/W;return this.set($,Z,W,Q),this}let D=Math.sqrt((V-O)*(V-O)+(q-k)*(q-k)+(F-U)*(F-U));if(Math.abs(D)<0.001)D=1;return this.x=(V-O)/D,this.y=(q-k)/D,this.z=(F-U)/D,this.w=Math.acos((X+G+E-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this.z=c0(this.z,J.z,Q.z),this.w=c0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this.z=c0(this.z,J,Q),this.w=c0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class H$ extends L9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new HJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new HJ(0,0,J,Q),this.textures=[];let Z=$.count;for(let W=0;W<Z;W++)this.textures[W]=new MJ({width:J,height:Q,depth:$.depth}),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,K=this.textures.length;W<K;W++){let H=this.textures[W],Y=H.images?H.images[0]:H.image;if(Y.width=J,Y.height=Q,Y.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=Y.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new t8(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mJ extends H${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class H7 extends MJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y$ extends MJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class ZJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,W,K,H,Y,X,U,q,F,G,O,k,V){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,K,H,Y,X,U,q,F,G,O,k,V)}set(J,Q,$,Z,W,K,H,Y,X,U,q,F,G,O,k,V){let E=this.elements;return E[0]=J,E[4]=Q,E[8]=$,E[12]=Z,E[1]=W,E[5]=K,E[9]=H,E[13]=Y,E[2]=X,E[6]=U,E[10]=q,E[14]=F,E[3]=G,E[7]=O,E[11]=k,E[15]=V,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ZJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/W8.setFromMatrixColumn(J,0).length(),W=1/W8.setFromMatrixColumn(J,1).length(),K=1/W8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*W,Q[5]=$[5]*W,Q[6]=$[6]*W,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z,K=Math.cos($),H=Math.sin($),Y=Math.cos(Z),X=Math.sin(Z),U=Math.cos(W),q=Math.sin(W);if(J.order==="XYZ"){let F=K*U,G=K*q,O=H*U,k=H*q;Q[0]=Y*U,Q[4]=-Y*q,Q[8]=X,Q[1]=G+O*X,Q[5]=F-k*X,Q[9]=-H*Y,Q[2]=k-F*X,Q[6]=O+G*X,Q[10]=K*Y}else if(J.order==="YXZ"){let F=Y*U,G=Y*q,O=X*U,k=X*q;Q[0]=F+k*H,Q[4]=O*H-G,Q[8]=K*X,Q[1]=K*q,Q[5]=K*U,Q[9]=-H,Q[2]=G*H-O,Q[6]=k+F*H,Q[10]=K*Y}else if(J.order==="ZXY"){let F=Y*U,G=Y*q,O=X*U,k=X*q;Q[0]=F-k*H,Q[4]=-K*q,Q[8]=O+G*H,Q[1]=G+O*H,Q[5]=K*U,Q[9]=k-F*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let F=K*U,G=K*q,O=H*U,k=H*q;Q[0]=Y*U,Q[4]=O*X-G,Q[8]=F*X+k,Q[1]=Y*q,Q[5]=k*X+F,Q[9]=G*X-O,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let F=K*Y,G=K*X,O=H*Y,k=H*X;Q[0]=Y*U,Q[4]=k-F*q,Q[8]=O*q+G,Q[1]=q,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=G*q+O,Q[10]=F-k*q}else if(J.order==="XZY"){let F=K*Y,G=K*X,O=H*Y,k=H*X;Q[0]=Y*U,Q[4]=-q,Q[8]=X*U,Q[1]=F*q+k,Q[5]=K*U,Q[9]=G*q-O,Q[2]=O*q-G,Q[6]=H*U,Q[10]=k*q+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(WH,J,KH)}lookAt(J,Q,$){let Z=this.elements;if(fJ.subVectors(J,Q),fJ.lengthSq()===0)fJ.z=1;if(fJ.normalize(),w9.crossVectors($,fJ),w9.lengthSq()===0){if(Math.abs($.z)===1)fJ.x+=0.0001;else fJ.z+=0.0001;fJ.normalize(),w9.crossVectors($,fJ)}return w9.normalize(),q6.crossVectors(fJ,w9),Z[0]=w9.x,Z[4]=q6.x,Z[8]=fJ.x,Z[1]=w9.y,Z[5]=q6.y,Z[9]=fJ.y,Z[2]=w9.z,Z[6]=q6.z,Z[10]=fJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,K=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],q=$[5],F=$[9],G=$[13],O=$[2],k=$[6],V=$[10],E=$[14],D=$[3],z=$[7],C=$[11],I=$[15],P=Z[0],A=Z[4],N=Z[8],L=Z[12],T=Z[1],h=Z[5],j=Z[9],l=Z[13],f=Z[2],y=Z[6],n=Z[10],i=Z[14],x=Z[3],t=Z[7],u=Z[11],r=Z[15];return W[0]=K*P+H*T+Y*f+X*x,W[4]=K*A+H*h+Y*y+X*t,W[8]=K*N+H*j+Y*n+X*u,W[12]=K*L+H*l+Y*i+X*r,W[1]=U*P+q*T+F*f+G*x,W[5]=U*A+q*h+F*y+G*t,W[9]=U*N+q*j+F*n+G*u,W[13]=U*L+q*l+F*i+G*r,W[2]=O*P+k*T+V*f+E*x,W[6]=O*A+k*h+V*y+E*t,W[10]=O*N+k*j+V*n+E*u,W[14]=O*L+k*l+V*i+E*r,W[3]=D*P+z*T+C*f+I*x,W[7]=D*A+z*h+C*y+I*t,W[11]=D*N+z*j+C*n+I*u,W[15]=D*L+z*l+C*i+I*r,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],q=J[6],F=J[10],G=J[14],O=J[3],k=J[7],V=J[11],E=J[15],D=Y*G-X*F,z=H*G-X*q,C=H*F-Y*q,I=K*G-X*U,P=K*F-Y*U,A=K*q-H*U;return Q*(k*D-V*z+E*C)-$*(O*D-V*I+E*P)+Z*(O*z-k*I+E*A)-W*(O*C-k*P+V*A)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-$*(W*U-H*Y)+Z*(W*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],q=J[9],F=J[10],G=J[11],O=J[12],k=J[13],V=J[14],E=J[15],D=Q*H-$*K,z=Q*Y-Z*K,C=Q*X-W*K,I=$*Y-Z*H,P=$*X-W*H,A=Z*X-W*Y,N=U*k-q*O,L=U*V-F*O,T=U*E-G*O,h=q*V-F*k,j=q*E-G*k,l=F*E-G*V,f=D*l-z*j+C*h+I*T-P*L+A*N;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/f;return J[0]=(H*l-Y*j+X*h)*y,J[1]=(Z*j-$*l-W*h)*y,J[2]=(k*A-V*P+E*I)*y,J[3]=(F*P-q*A-G*I)*y,J[4]=(Y*T-K*l-X*L)*y,J[5]=(Q*l-Z*T+W*L)*y,J[6]=(V*C-O*A-E*z)*y,J[7]=(U*A-F*C+G*z)*y,J[8]=(K*j-H*T+X*N)*y,J[9]=($*T-Q*j-W*N)*y,J[10]=(O*P-k*C+E*D)*y,J[11]=(q*C-U*P-G*D)*y,J[12]=(H*L-K*h-Y*N)*y,J[13]=(Q*h-$*L+Z*N)*y,J[14]=(k*z-O*I-V*D)*y,J[15]=(U*I-q*z+F*D)*y,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=W,Q[1]*=$,Q[5]*=Z,Q[9]*=W,Q[2]*=$,Q[6]*=Z,Q[10]*=W,Q[3]*=$,Q[7]*=Z,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=1-$,K=J.x,H=J.y,Y=J.z,X=W*K,U=W*H;return this.set(X*K+$,X*H-Z*Y,X*Y+Z*H,0,X*H+Z*Y,U*H+$,U*Y-Z*K,0,X*Y-Z*H,U*Y+Z*K,W*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,W,K){return this.set(1,$,W,0,J,1,K,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,W=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=W+W,U=K+K,q=H+H,F=W*X,G=W*U,O=W*q,k=K*U,V=K*q,E=H*q,D=Y*X,z=Y*U,C=Y*q,I=$.x,P=$.y,A=$.z;return Z[0]=(1-(k+E))*I,Z[1]=(G+C)*I,Z[2]=(O-z)*I,Z[3]=0,Z[4]=(G-C)*P,Z[5]=(1-(F+E))*P,Z[6]=(V+D)*P,Z[7]=0,Z[8]=(O+z)*A,Z[9]=(V-D)*A,Z[10]=(1-(F+k))*A,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let W=this.determinantAffine();if(W===0)return $.set(1,1,1),Q.identity(),this;let K=W8.set(Z[0],Z[1],Z[2]).length(),H=W8.set(Z[4],Z[5],Z[6]).length(),Y=W8.set(Z[8],Z[9],Z[10]).length();if(W<0)K=-K;sJ.copy(this);let X=1/K,U=1/H,q=1/Y;return sJ.elements[0]*=X,sJ.elements[1]*=X,sJ.elements[2]*=X,sJ.elements[4]*=U,sJ.elements[5]*=U,sJ.elements[6]*=U,sJ.elements[8]*=q,sJ.elements[9]*=q,sJ.elements[10]*=q,Q.setFromRotationMatrix(sJ),$.x=K,$.y=H,$.z=Y,this}makePerspective(J,Q,$,Z,W,K,H=2000,Y=!1){let X=this.elements,U=2*W/(Q-J),q=2*W/($-Z),F=(Q+J)/(Q-J),G=($+Z)/($-Z),O,k;if(Y)O=W/(K-W),k=K*W/(K-W);else if(H===2000)O=-(K+W)/(K-W),k=-2*K*W/(K-W);else if(H===2001)O=-K/(K-W),k=-K*W/(K-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=F,X[12]=0,X[1]=0,X[5]=q,X[9]=G,X[13]=0,X[2]=0,X[6]=0,X[10]=O,X[14]=k,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,Z,W,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),q=2/($-Z),F=-(Q+J)/(Q-J),G=-($+Z)/($-Z),O,k;if(Y)O=1/(K-W),k=K/(K-W);else if(H===2000)O=-2/(K-W),k=-(K+W)/(K-W);else if(H===2001)O=-1/(K-W),k=-W/(K-W);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=F,X[1]=0,X[5]=q,X[9]=0,X[13]=G,X[2]=0,X[6]=0,X[10]=O,X[14]=k,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var W8=new p,sJ=new ZJ,WH=new p(0,0,0),KH=new p(1,1,1),w9=new p,q6=new p,fJ=new p,YZ=new ZJ,XZ=new V9;class T9{constructor(J=0,Q=0,$=0,Z=T9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,W=Z[0],K=Z[4],H=Z[8],Y=Z[1],X=Z[5],U=Z[9],q=Z[2],F=Z[6],G=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(c0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-K,W);else this._x=Math.atan2(F,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-c0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,G),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-q,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(c0(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-q,G),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,W);break;case"ZYX":if(this._y=Math.asin(-c0(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(F,G),this._z=Math.atan2(Y,W);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(c0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-q,W);else this._x=0,this._y=Math.atan2(H,G);break;case"XZY":if(this._z=Math.asin(-c0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(F,X),this._y=Math.atan2(H,W);else this._x=Math.atan2(-U,G),this._y=0;break;default:j0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return YZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(YZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return XZ.setFromEuler(this),this.setFromQuaternion(XZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}T9.DEFAULT_ORDER="XYZ";class Y7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var HH=0,UZ=new p,K8=new V9,q9=new ZJ,E6=new p,h8=new p,YH=new p,XH=new V9,GZ=new p(1,0,0),NZ=new p(0,1,0),qZ=new p(0,0,1),EZ={type:"added"},UH={type:"removed"},H8={type:"childadded",child:null},b7={type:"childremoved",child:null},h7=!0,x7=!0;class hJ extends L9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:HH++}),this.uuid=a9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hJ.DEFAULT_UP.clone();let J=new p,Q=new T9,$=new V9,Z=new p(1,1,1);function W(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(W),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new ZJ},normalMatrix:{value:new f0}}),this.matrix=new ZJ,this.matrixWorld=new ZJ,this.matrixAutoUpdate=h7,this.matrixWorldAutoUpdate=x7,this.matrixWorldNeedsUpdate=!1,this.layers=new Y7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return K8.setFromAxisAngle(J,Q),this.quaternion.multiply(K8),this}rotateOnWorldAxis(J,Q){return K8.setFromAxisAngle(J,Q),this.quaternion.premultiply(K8),this}rotateX(J){return this.rotateOnAxis(GZ,J)}rotateY(J){return this.rotateOnAxis(NZ,J)}rotateZ(J){return this.rotateOnAxis(qZ,J)}translateOnAxis(J,Q){return UZ.copy(J).applyQuaternion(this.quaternion),this.position.add(UZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(GZ,J)}translateY(J){return this.translateOnAxis(NZ,J)}translateZ(J){return this.translateOnAxis(qZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(q9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)E6.copy(J);else E6.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),h8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)q9.lookAt(h8,E6,this.up);else q9.lookAt(E6,h8,this.up);if(this.quaternion.setFromRotationMatrix(q9),Z)q9.extractRotation(Z.matrixWorld),K8.setFromRotationMatrix(q9),this.quaternion.premultiply(K8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return S0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(EZ),H8.child=J,this.dispatchEvent(H8),H8.child=null;else S0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(UH),b7.child=J,this.dispatchEvent(b7),b7.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),q9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),q9.multiply(J.parent.matrixWorld);return J.applyMatrix4(q9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(EZ),H8.child=J,this.dispatchEvent(H8),H8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let W=0,K=Z.length;W<K;W++)Z[W].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h8,J,YH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h8,XH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*$-W[8]*Z,W[13]+=$-W[1]*Q-W[5]*$-W[9]*Z,W[14]+=Z-W[2]*Q-W[6]*$-W[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let W=this.children;for(let K=0,H=W.length;K<H;K++)W[K].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((H)=>({...H})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function W(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=W(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let q=Y[X];W(J.shapes,q)}else W(J.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(W(J.materials,this.material[Y]));Z.material=H}else Z.material=W(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let H=0;H<this.children.length;H++)Z.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];Z.animations.push(W(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),q=K(J.shapes),F=K(J.skeletons),G=K(J.animations),O=K(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(q.length>0)$.shapes=q;if(F.length>0)$.skeletons=F;if(G.length>0)$.animations=G;if(O.length>0)$.nodes=O}return $.object=Z,$;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Z9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),h7}static set DEFAULT_MATRIX_AUTO_UPDATE(J){Z9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),h7=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Z9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),x7}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){Z9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),x7=J}}hJ.DEFAULT_UP=new p(0,1,0);class V8 extends hJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var GH={type:"move"};class e8{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new V8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new V8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new p,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new p;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new V8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new p,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new p,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,W=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let k of J.hand.values()){let V=Q.getJointPose(k,$),E=this._getHandJoint(X,k);if(V!==null)E.matrix.fromArray(V.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=V.radius;E.visible=V!==null}let U=X.joints["index-finger-tip"],q=X.joints["thumb-tip"],F=U.position.distanceTo(q.position),G=0.02,O=0.005;if(X.inputState.pinching&&F>G+O)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&F<=G-O)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,$),W!==null){if(Y.matrix.fromArray(W.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,W.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(W.linearVelocity);else Y.hasLinearVelocity=!1;if(W.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(W.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&W!==null)Z=W;if(Z!==null){if(H.matrix.fromArray(Z.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,Z.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(Z.linearVelocity);else H.hasLinearVelocity=!1;if(Z.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(Z.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(GH)}}}if(H!==null)H.visible=Z!==null;if(Y!==null)Y.visible=W!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new V8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var xW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},iJ={h:0,s:0,l:0},g9={h:0,s:0,l:0};function g7(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class h0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,u0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=u0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,u0.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=u0.workingColorSpace){if(J=JH(J,1),Q=c0(Q,0,1),$=c0($,0,1),Q===0)this.r=this.g=this.b=$;else{let W=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-W;this.r=g7(K,W,J+0.3333333333333333),this.g=g7(K,W,J),this.b=g7(K,W,J-0.3333333333333333)}return u0.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(W){if(W===void 0)return;if(parseFloat(W)<1)j0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,K=Z[1],H=Z[2];switch(K){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setRGB(Math.min(100,parseFloat(W[1]))/100,Math.min(100,parseFloat(W[2]))/100,Math.min(100,parseFloat(W[3]))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:j0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=Z[1],K=W.length;if(K===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(W,16),Q);else j0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=xW[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else j0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=R9(J.r),this.g=R9(J.g),this.b=R9(J.b),this}copyLinearToSRGB(J){return this.r=B8(J.r),this.g=B8(J.g),this.b=B8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return u0.workingToColorSpace(IJ.copy(this),J),Math.round(c0(IJ.r*255,0,255))*65536+Math.round(c0(IJ.g*255,0,255))*256+Math.round(c0(IJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=u0.workingColorSpace){u0.workingToColorSpace(IJ.copy(this),Q);let{r:$,g:Z,b:W}=IJ,K=Math.max($,Z,W),H=Math.min($,Z,W),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let q=K-H;switch(X=U<=0.5?q/(K+H):q/(2-K-H),K){case $:Y=(Z-W)/q+(Z<W?6:0);break;case Z:Y=(W-$)/q+2;break;case W:Y=($-Z)/q+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=u0.workingColorSpace){return u0.workingToColorSpace(IJ.copy(this),Q),J.r=IJ.r,J.g=IJ.g,J.b=IJ.b,J}getStyle(J="srgb"){u0.workingToColorSpace(IJ.copy(this),J);let{r:Q,g:$,b:Z}=IJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(iJ),this.setHSL(iJ.h+J,iJ.s+Q,iJ.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(iJ),J.getHSL(g9),iJ.s===0)iJ.h=g9.h;if(g9.s===0)g9.h=iJ.h;let $=S7(iJ.h,g9.h,Q),Z=S7(iJ.s,g9.s,Q),W=S7(iJ.l,g9.l,Q);return this.setHSL($,Z,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*$+W[6]*Z,this.g=W[1]*Q+W[4]*$+W[7]*Z,this.b=W[2]*Q+W[5]*$+W[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var IJ=new h0;h0.NAMES=xW;class X7 extends hJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new T9,this.environmentIntensity=1,this.environmentRotation=new T9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var oJ=new p,E9=new p,p7=new p,F9=new p,Y8=new p,X8=new p,FZ=new p,m7=new p,l7=new p,d7=new p,u7=new HJ,c7=new HJ,n7=new HJ;class $9{constructor(J=new p,Q=new p,$=new p){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),oJ.subVectors(J,Q),Z.cross(oJ);let W=Z.lengthSq();if(W>0)return Z.multiplyScalar(1/Math.sqrt(W));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,W){oJ.subVectors(Z,Q),E9.subVectors($,Q),p7.subVectors(J,Q);let K=oJ.dot(oJ),H=oJ.dot(E9),Y=oJ.dot(p7),X=E9.dot(E9),U=E9.dot(p7),q=K*X-H*H;if(q===0)return W.set(0,0,0),null;let F=1/q,G=(X*Y-H*U)*F,O=(K*U-H*Y)*F;return W.set(1-G-O,O,G)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,F9)===null)return!1;return F9.x>=0&&F9.y>=0&&F9.x+F9.y<=1}static getInterpolation(J,Q,$,Z,W,K,H,Y){if(this.getBarycoord(J,Q,$,Z,F9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(W,F9.x),Y.addScaledVector(K,F9.y),Y.addScaledVector(H,F9.z),Y}static getInterpolatedAttribute(J,Q,$,Z,W,K){return u7.setScalar(0),c7.setScalar(0),n7.setScalar(0),u7.fromBufferAttribute(J,Q),c7.fromBufferAttribute(J,$),n7.fromBufferAttribute(J,Z),K.setScalar(0),K.addScaledVector(u7,W.x),K.addScaledVector(c7,W.y),K.addScaledVector(n7,W.z),K}static isFrontFacing(J,Q,$,Z){return oJ.subVectors($,Q),E9.subVectors(J,Q),oJ.cross(E9).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return oJ.subVectors(this.c,this.b),E9.subVectors(this.a,this.b),oJ.cross(E9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return $9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return $9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,W){return $9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,W)}containsPoint(J){return $9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return $9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,W=this.c,K,H;Y8.subVectors(Z,$),X8.subVectors(W,$),m7.subVectors(J,$);let Y=Y8.dot(m7),X=X8.dot(m7);if(Y<=0&&X<=0)return Q.copy($);l7.subVectors(J,Z);let U=Y8.dot(l7),q=X8.dot(l7);if(U>=0&&q<=U)return Q.copy(Z);let F=Y*q-U*X;if(F<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy($).addScaledVector(Y8,K);d7.subVectors(J,W);let G=Y8.dot(d7),O=X8.dot(d7);if(O>=0&&G<=O)return Q.copy(W);let k=G*X-Y*O;if(k<=0&&X>=0&&O<=0)return H=X/(X-O),Q.copy($).addScaledVector(X8,H);let V=U*O-G*q;if(V<=0&&q-U>=0&&G-O>=0)return FZ.subVectors(W,Z),H=(q-U)/(q-U+(G-O)),Q.copy(Z).addScaledVector(FZ,H);let E=1/(V+k+F);return K=k*E,H=F*E,Q.copy($).addScaledVector(Y8,K).addScaledVector(X8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class r9{constructor(J=new p(1/0,1/0,1/0),Q=new p(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(aJ.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(aJ.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=aJ.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let W=$.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=W.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,aJ);else aJ.fromBufferAttribute(W,K);aJ.applyMatrix4(J.matrixWorld),this.expandByPoint(aJ)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();F6.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();F6.copy($.boundingBox)}F6.applyMatrix4(J.matrixWorld),this.union(F6)}}let Z=J.children;for(let W=0,K=Z.length;W<K;W++)this.expandByObject(Z[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,aJ),aJ.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(x8),D6.subVectors(this.max,x8),U8.subVectors(J.a,x8),G8.subVectors(J.b,x8),N8.subVectors(J.c,x8),!s7(NH,U8,G8,N8,D6))return!1;P9.subVectors(G8,U8),C9.subVectors(N8,G8),p9.subVectors(U8,N8);let Q=[0,-P9.z,P9.y,0,-C9.z,C9.y,0,-p9.z,p9.y,P9.z,0,-P9.x,C9.z,0,-C9.x,p9.z,0,-p9.x,-P9.y,P9.x,0,-C9.y,C9.x,0,-p9.y,p9.x,0];if(!s7(Q,U8,G8,N8,D6))return!1;return O6.crossVectors(P9,C9),Q=[O6.x,O6.y,O6.z],s7(Q,U8,G8,N8,D6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,aJ).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(aJ).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return D9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),D9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),D9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),D9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),D9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),D9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),D9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),D9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(D9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var D9=[new p,new p,new p,new p,new p,new p,new p,new p],aJ=new p,F6=new r9,U8=new p,G8=new p,N8=new p,P9=new p,C9=new p,p9=new p,x8=new p,D6=new p,O6=new p,m9=new p,NH=[1,0,0,0,1,0,0,0,1];function s7(J,Q,$,Z,W){for(let K=0,H=J.length-3;K<=H;K+=3){m9.fromArray(J,K);let Y=W.x*Math.abs(m9.x)+W.y*Math.abs(m9.y)+W.z*Math.abs(m9.z),X=Q.dot(m9),U=$.dot(m9),q=Z.dot(m9);if(Math.max(-Math.max(X,U,q),Math.min(X,U,q))>Y)return!1}return!0}var qJ=new p,R6=new g0,qH=0;class W9 extends L9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qH++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?K7(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,W=this.itemSize;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)R6.fromBufferAttribute(this,Q),R6.applyMatrix3(J),this.setXY(Q,R6.x,R6.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)qJ.fromBufferAttribute(this,Q),qJ.applyMatrix3(J),this.setXYZ(Q,qJ.x,qJ.y,qJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)qJ.fromBufferAttribute(this,Q),qJ.applyMatrix4(J),this.setXYZ(Q,qJ.x,qJ.y,qJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)qJ.fromBufferAttribute(this,Q),qJ.applyNormalMatrix(J),this.setXYZ(Q,qJ.x,qJ.y,qJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)qJ.fromBufferAttribute(this,Q),qJ.transformDirection(J),this.setXYZ(Q,qJ.x,qJ.y,qJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):bW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):hW(J,this.array)}}class U7 extends W9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class G7 extends W9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class kJ extends W9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var EH=new r9,g8=new p,i7=new p;class t9{constructor(J=new p,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else EH.setFromPoints(J).getCenter($);let Z=0;for(let W=0,K=J.length;W<K;W++)Z=Math.max(Z,$.distanceToSquared(J[W]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;g8.subVectors(J,this.center);let Q=g8.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(g8,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else i7.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(g8.copy(J.center).add(i7)),this.expandByPoint(g8.copy(J.center).sub(i7));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var FH=0,gJ=new ZJ,o7=new hJ,q8=new p,bJ=new r9,p8=new r9,eJ=new p,k6=new p,M6=new p;class SJ extends L9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FH++}),this.uuid=a9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((rK(J))?G7:U7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let W=new f0().getNormalMatrix(J);$.applyNormalMatrix(W),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return gJ.makeRotationFromQuaternion(J),this.applyMatrix4(gJ),this}rotateX(J){return gJ.makeRotationX(J),this.applyMatrix4(gJ),this}rotateY(J){return gJ.makeRotationY(J),this.applyMatrix4(gJ),this}rotateZ(J){return gJ.makeRotationZ(J),this.applyMatrix4(gJ),this}translate(J,Q,$){return gJ.makeTranslation(J,Q,$),this.applyMatrix4(gJ),this}scale(J,Q,$){return gJ.makeScale(J,Q,$),this.applyMatrix4(gJ),this}lookAt(J){return o7.lookAt(J),o7.updateMatrix(),this.applyMatrix4(o7.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(q8).negate(),this.translate(q8.x,q8.y,q8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,W=J.length;Z<W;Z++){let K=J[Z];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new kJ($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let W=J[Z];Q.setXYZ(Z,W.x,W.y,W.z||0)}if(J.length>Q.count)j0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new r9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){S0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new p(-1/0,-1/0,-1/0),new p(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];if(bJ.setFromBufferAttribute(W),this.morphTargetsRelative)k6.addVectors(this.boundingBox.min,bJ.min),M6.addVectors(this.boundingBox.max,bJ.max),this.boundingBox.expandByPoint(k6),this.boundingBox.expandByPoint(M6);else this.boundingBox.expandByPoint(bJ.min),this.boundingBox.expandByPoint(bJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))S0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new t9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){S0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new p,1/0);return}if(J){let $=this.boundingSphere.center;if(bJ.setFromBufferAttribute(J),Q)for(let W=0,K=Q.length;W<K;W++){let H=Q[W];if(p8.setFromBufferAttribute(H),this.morphTargetsRelative)k6.addVectors(bJ.min,p8.min),M6.addVectors(bJ.max,p8.max),bJ.expandByPoint(k6),bJ.expandByPoint(M6);else bJ.expandByPoint(p8.min),bJ.expandByPoint(p8.max)}bJ.getCenter($);let Z=0;for(let W=0,K=J.count;W<K;W++)eJ.fromBufferAttribute(J,W),Z=Math.max(Z,$.distanceToSquared(eJ));if(Q)for(let W=0,K=Q.length;W<K;W++){let H=Q[W],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(eJ.fromBufferAttribute(H,X),Y)q8.fromBufferAttribute(J,X),eJ.add(q8);Z=Math.max(Z,$.distanceToSquared(eJ))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))S0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){S0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:W}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new W9(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array($.count);for(let L=0;L<$.count;L++)H[L]=new p,Y[L]=new p;let U=new p,q=new p,F=new p,G=new g0,O=new g0,k=new g0,V=new p,E=new p;function D(L,T,h){X[L]=X[T]=X[h]=1,U.fromBufferAttribute($,L),q.fromBufferAttribute($,T),F.fromBufferAttribute($,h),G.fromBufferAttribute(W,L),O.fromBufferAttribute(W,T),k.fromBufferAttribute(W,h),q.sub(U),F.sub(U),O.sub(G),k.sub(G);let j=1/(O.x*k.y-k.x*O.y);if(!isFinite(j))return;V.copy(q).multiplyScalar(k.y).addScaledVector(F,-O.y).multiplyScalar(j),E.copy(F).multiplyScalar(O.x).addScaledVector(q,-k.x).multiplyScalar(j),H[L].add(V),H[T].add(V),H[h].add(V),Y[L].add(E),Y[T].add(E),Y[h].add(E)}let z=this.groups;if(z.length===0)z=[{start:0,count:J.count}];for(let L=0,T=z.length;L<T;++L){let h=z[L],j=h.start,l=h.count;for(let f=j,y=Math.min(J.count,j+l);f<y;f+=3)D(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let C=new p,I=new p,P=new p,A=new p;function N(L){P.fromBufferAttribute(Z,L),A.copy(P);let T=H[L];if(C.copy(T),C.sub(P.multiplyScalar(P.dot(T))).normalize(),C.lengthSq()===0){if(Math.abs(A.x)<0.9)C.set(1,0,0);else C.set(0,1,0);C.crossVectors(A,C).normalize()}I.crossVectors(A,T);let j=I.dot(Y[L])<0?-1:1;K.setXYZW(L,C.x,C.y,C.z,j)}for(let L=0,T=$.count;L<T;++L)if(X[L])N(L);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new W9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let F=0,G=$.count;F<G;F++)$.setXYZ(F,0,0,0);let Z=new p,W=new p,K=new p,H=new p,Y=new p,X=new p,U=new p,q=new p;if(J)for(let F=0,G=J.count;F<G;F+=3){let O=J.getX(F+0),k=J.getX(F+1),V=J.getX(F+2);Z.fromBufferAttribute(Q,O),W.fromBufferAttribute(Q,k),K.fromBufferAttribute(Q,V),U.subVectors(K,W),q.subVectors(Z,W),U.cross(q),H.fromBufferAttribute($,O),Y.fromBufferAttribute($,k),X.fromBufferAttribute($,V),H.add(U),Y.add(U),X.add(U),$.setXYZ(O,H.x,H.y,H.z),$.setXYZ(k,Y.x,Y.y,Y.z),$.setXYZ(V,X.x,X.y,X.z)}else for(let F=0,G=Q.count;F<G;F+=3)Z.fromBufferAttribute(Q,F+0),W.fromBufferAttribute(Q,F+1),K.fromBufferAttribute(Q,F+2),U.subVectors(K,W),q.subVectors(Z,W),U.cross(q),$.setXYZ(F+0,U.x,U.y,U.z),$.setXYZ(F+1,U.x,U.y,U.z),$.setXYZ(F+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)eJ.fromBufferAttribute(J,Q),eJ.normalize(),J.setXYZ(Q,eJ.x,eJ.y,eJ.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:q}=H,F=new X.constructor(Y.length*U),G=0,O=0;for(let k=0,V=Y.length;k<V;k++){if(H.isInterleavedBufferAttribute)G=Y[k]*H.data.stride+H.offset;else G=Y[k]*U;for(let E=0;E<U;E++)F[O++]=X[G++]}return new W9(F,U,q)}if(this.index===null)return j0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new SJ,$=this.index.array,Z=this.attributes;for(let H in Z){let Y=Z[H],X=J(Y,$);Q.setAttribute(H,X)}let W=this.morphAttributes;for(let H in W){let Y=[],X=W[H];for(let U=0,q=X.length;U<q;U++){let F=X[U],G=J(F,$);Y.push(G)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let Z={},W=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let q=0,F=X.length;q<F;q++){let G=X[q];U.push(G.toJSON(J.data))}if(U.length>0)Z[Y]=U,W=!0}if(W)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let X in Z){let U=Z[X];this.setAttribute(X,U.clone(Q))}let W=J.morphAttributes;for(let X in W){let U=[],q=W[X];for(let F=0,G=q.length;F<G;F++)U.push(q[F].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let q=K[X];this.addGroup(q.start,q.count,q.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class X${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=a9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,W=this.stride;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=DZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=DZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function DZ(J){if(J.buffer._uuid===void 0)J.buffer._uuid=a9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var TJ=new p;class n8{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z,this._normalizationScale=J!==void 0?K7(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)TJ.fromBufferAttribute(this,Q),TJ.applyMatrix4(J),this.setXYZ(Q,TJ.x,TJ.y,TJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)TJ.fromBufferAttribute(this,Q),TJ.applyNormalMatrix(J),this.setXYZ(Q,TJ.x,TJ.y,TJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)TJ.fromBufferAttribute(this,Q),TJ.transformDirection(J),this.setXYZ(Q,TJ.x,TJ.y,TJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=W,this}clone(J){if(J===void 0){c8("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[Z+W])}return new W9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new n8(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){c8("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[Z+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):bW(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):hW(J,this.data.array)}}var a7=new p,DH=new p,OH=new f0;class Q9{constructor(J=new p(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=a7.subVectors($,Q).cross(DH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(a7),W=this.normal.dot(Z);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/W;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(Z,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||OH.getNormalMatrix(J),Z=this.coplanarPoint(a7).applyMatrix4(J),W=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var RH=0;class B9 extends L9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:RH++}),this.uuid=a9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new h0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){j0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){j0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((W)=>W.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(W){let K=[];for(let H in W){let Y=W[H];delete Y.metadata,K.push(Y)}return K}if(Q){let W=Z(J.textures),K=Z(J.images);if(W.length>0)$.textures=W;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new h0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new Q9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new g0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new g0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let W=0;W!==Z;++W)$[W]=Q[W].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class T8 extends B9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new h0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var E8,m8=new p,F8=new p,D8=new p,O8=new g0,l8=new g0,gW=new ZJ,L6=new p,d8=new p,V6=new p,OZ=new g0,r7=new g0,RZ=new g0;class J6 extends hJ{constructor(J=new T8){super();if(this.isSprite=!0,this.type="Sprite",E8===void 0){E8=new SJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new X$(Q,5);E8.setIndex([0,1,2,0,2,3]),E8.setAttribute("position",new n8($,3,0,!1)),E8.setAttribute("uv",new n8($,2,3,!1))}this.geometry=E8,this.material=J,this.center=new g0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)S0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(F8.setFromMatrixScale(this.matrixWorld),gW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),D8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)F8.multiplyScalar(-D8.z);let $=this.material.rotation,Z,W;if($!==0)W=Math.cos($),Z=Math.sin($);let K=this.center;B6(L6.set(-0.5,-0.5,0),D8,K,F8,Z,W),B6(d8.set(0.5,-0.5,0),D8,K,F8,Z,W),B6(V6.set(0.5,0.5,0),D8,K,F8,Z,W),OZ.set(0,0),r7.set(1,0),RZ.set(1,1);let H=J.ray.intersectTriangle(L6,d8,V6,!1,m8);if(H===null){if(B6(d8.set(-0.5,0.5,0),D8,K,F8,Z,W),r7.set(0,1),H=J.ray.intersectTriangle(L6,V6,d8,!1,m8),H===null)return}let Y=J.ray.origin.distanceTo(m8);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:m8.clone(),uv:$9.getInterpolation(m8,L6,d8,V6,OZ,r7,RZ,new g0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function B6(J,Q,$,Z,W,K){if(O8.subVectors(J,$).addScalar(0.5).multiply(Z),W!==void 0)l8.x=K*O8.x-W*O8.y,l8.y=W*O8.x+K*O8.y;else l8.copy(O8);J.copy(Q),J.x+=l8.x,J.y+=l8.y,J.applyMatrix4(gW)}var O9=new p,t7=new p,z6=new p,I6=new p;class Q6{constructor(J=new p,Q=new p(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,O9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=O9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return O9.copy(this.origin).addScaledVector(this.direction,Q),O9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){t7.copy(J).add(Q).multiplyScalar(0.5),z6.copy(Q).sub(J).normalize(),I6.copy(this.origin).sub(t7);let W=J.distanceTo(Q)*0.5,K=-this.direction.dot(z6),H=I6.dot(this.direction),Y=-I6.dot(z6),X=I6.lengthSq(),U=Math.abs(1-K*K),q,F,G,O;if(U>0)if(q=K*Y-H,F=K*H-Y,O=W*U,q>=0)if(F>=-O)if(F<=O){let k=1/U;q*=k,F*=k,G=q*(q+K*F+2*H)+F*(K*q+F+2*Y)+X}else F=W,q=Math.max(0,-(K*F+H)),G=-q*q+F*(F+2*Y)+X;else F=-W,q=Math.max(0,-(K*F+H)),G=-q*q+F*(F+2*Y)+X;else if(F<=-O)q=Math.max(0,-(-K*W+H)),F=q>0?-W:Math.min(Math.max(-W,-Y),W),G=-q*q+F*(F+2*Y)+X;else if(F<=O)q=0,F=Math.min(Math.max(-W,-Y),W),G=F*(F+2*Y)+X;else q=Math.max(0,-(K*W+H)),F=q>0?W:Math.min(Math.max(-W,-Y),W),G=-q*q+F*(F+2*Y)+X;else F=K>0?-W:W,q=Math.max(0,-(K*F+H)),G=-q*q+F*(F+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,q);if(Z)Z.copy(t7).addScaledVector(z6,F);return G}intersectSphere(J,Q){if(J.radius<0)return null;O9.subVectors(J.center,this.origin);let $=O9.dot(this.direction),Z=O9.dot(O9)-$*$,W=J.radius*J.radius;if(Z>W)return null;let K=Math.sqrt(W-Z),H=$-K,Y=$+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,W,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,q=1/this.direction.z,F=this.origin;if(X>=0)$=(J.min.x-F.x)*X,Z=(J.max.x-F.x)*X;else $=(J.max.x-F.x)*X,Z=(J.min.x-F.x)*X;if(U>=0)W=(J.min.y-F.y)*U,K=(J.max.y-F.y)*U;else W=(J.max.y-F.y)*U,K=(J.min.y-F.y)*U;if($>K||W>Z)return null;if(W>$||isNaN($))$=W;if(K<Z||isNaN(Z))Z=K;if(q>=0)H=(J.min.z-F.z)*q,Y=(J.max.z-F.z)*q;else H=(J.max.z-F.z)*q,Y=(J.min.z-F.z)*q;if($>Y||H>Z)return null;if(H>$||$!==$)$=H;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,O9)!==null}intersectTriangle(J,Q,$,Z,W){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,q=J.x-K.x,F=J.y-K.y,G=J.z-K.z,O=Q.x-K.x,k=Q.y-K.y,V=Q.z-K.z,E=$.x-K.x,D=$.y-K.y,z=$.z-K.z,C=Math.abs(Y),I=Math.abs(X),P=Math.abs(U),A,N,L,T,h,j,l,f,y,n,i,x;if(C>=I&&C>=P)if(L=Y,j=q,y=O,x=E,Y>=0)A=X,N=U,T=F,h=G,l=k,f=V,n=D,i=z;else A=U,N=X,T=G,h=F,l=V,f=k,n=z,i=D;else if(I>=P)if(L=X,j=F,y=k,x=D,X>=0)A=U,N=Y,T=G,h=q,l=V,f=O,n=z,i=E;else A=Y,N=U,T=q,h=G,l=O,f=V,n=E,i=z;else if(L=U,j=G,y=V,x=z,U>=0)A=Y,N=X,T=q,h=F,l=O,f=k,n=E,i=D;else A=X,N=Y,T=F,h=q,l=k,f=O,n=D,i=E;if(L===0)return null;let t=A/L,u=N/L,r=1/L,M0=T-t*j,R0=h-u*j,a=l-t*y,$0=f-u*y,k0=n-t*x,A0=i-u*x,C0=k0*$0-A0*a,Q0=M0*A0-R0*k0,_0=a*R0-$0*M0;if(Z){if(C0<0||Q0<0||_0<0)return null}else if((C0<0||Q0<0||_0<0)&&(C0>0||Q0>0||_0>0))return null;let B0=C0+Q0+_0;if(B0===0)return null;let T0=r*(C0*j+Q0*y+_0*x);if(B0>0?T0<0:T0>0)return null;return this.at(T0/B0,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class S8 extends B9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new h0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new T9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var kZ=new ZJ,l9=new Q6,A6=new t9,MZ=new p,w6=new p,P6=new p,C6=new p,LZ=new p,VZ=new p,BZ=new p,_6=new g0,T6=new g0,S6=new g0,e7=new HJ,j6=new HJ,zZ=new p,y6=new p;class lJ extends hJ{constructor(J=new SJ,Q=new S8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let H=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,W=Z.attributes[J],K=Z.morphAttributes[J],H=Z.morphTargetsRelative;$.fromBufferAttribute(W,Q);let Y=this.morphTargetInfluences;if(K&&Y){j6.setScalar(0);for(let X=0,U=K.length;X<U;X++){let q=Y[X];if(q===0)continue;if(e7.fromBufferAttribute(K[X],Q),H)j6.addScaledVector(e7,q);else j6.addScaledVector(e7.sub($),q)}$.add(j6)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,W=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(A6.copy($.boundingSphere),A6.applyMatrix4(W),l9.copy(J.ray).recast(J.near),A6.containsPoint(l9.origin)===!1){if(l9.intersectSphere(A6,MZ)===null)return;if(l9.origin.distanceToSquared(MZ)>(J.far-J.near)**2)return}if(kZ.copy(W).invert(),l9.copy(J.ray).applyMatrix4(kZ),$.boundingBox!==null){if(l9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,l9)}_computeIntersections(J,Q,$){let Z,W=this.geometry,K=this.material,H=W.index,Y=W.attributes.position,X=W.attributes.uv,U=W.attributes.uv1,q=W.attributes.normal,F=W.groups,G=W.drawRange;if(H!==null)if(Array.isArray(K))for(let O=0,k=F.length;O<k;O++){let V=F[O],E=K[V.materialIndex],D=Math.max(V.start,G.start),z=Math.min(H.count,Math.min(V.start+V.count,G.start+G.count));for(let C=D,I=z;C<I;C+=3){let P=H.getX(C),A=H.getX(C+1),N=H.getX(C+2);if(Z=v6(this,E,J,$,X,U,q,P,A,N),Z)Z.faceIndex=Math.floor(C/3),Z.face.materialIndex=V.materialIndex,Q.push(Z)}}else{let O=Math.max(0,G.start),k=Math.min(H.count,G.start+G.count);for(let V=O,E=k;V<E;V+=3){let D=H.getX(V),z=H.getX(V+1),C=H.getX(V+2);if(Z=v6(this,K,J,$,X,U,q,D,z,C),Z)Z.faceIndex=Math.floor(V/3),Q.push(Z)}}else if(Y!==void 0)if(Array.isArray(K))for(let O=0,k=F.length;O<k;O++){let V=F[O],E=K[V.materialIndex],D=Math.max(V.start,G.start),z=Math.min(Y.count,Math.min(V.start+V.count,G.start+G.count));for(let C=D,I=z;C<I;C+=3){let P=C,A=C+1,N=C+2;if(Z=v6(this,E,J,$,X,U,q,P,A,N),Z)Z.faceIndex=Math.floor(C/3),Z.face.materialIndex=V.materialIndex,Q.push(Z)}}else{let O=Math.max(0,G.start),k=Math.min(Y.count,G.start+G.count);for(let V=O,E=k;V<E;V+=3){let D=V,z=V+1,C=V+2;if(Z=v6(this,K,J,$,X,U,q,D,z,C),Z)Z.faceIndex=Math.floor(V/3),Q.push(Z)}}}}function kH(J,Q,$,Z,W,K,H,Y){let X;if(Q.side===1)X=Z.intersectTriangle(H,K,W,!0,Y);else X=Z.intersectTriangle(W,K,H,Q.side===0,Y);if(X===null)return null;y6.copy(Y),y6.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(y6);if(U<$.near||U>$.far)return null;return{distance:U,point:y6.clone(),object:J}}function v6(J,Q,$,Z,W,K,H,Y,X,U){J.getVertexAttribute("position",Y,w6),J.getVertexAttribute("position",X,P6),J.getVertexAttribute("position",U,C6);let q=kH(J,Q,$,Z,w6,P6,C6,zZ);if(q){let F=new p;if($9.getBarycoord(zZ,w6,P6,C6,F),W)J.getVertexAttribute("uv",Y,_6),J.getVertexAttribute("uv",X,T6),J.getVertexAttribute("uv",U,S6),q.uv=new g0().addScaledVector(_6,F.x).addScaledVector(T6,F.y).addScaledVector(S6,F.z);if(K)J.getVertexAttribute("uv1",Y,_6),J.getVertexAttribute("uv1",X,T6),J.getVertexAttribute("uv1",U,S6),q.uv1=new g0().addScaledVector(_6,F.x).addScaledVector(T6,F.y).addScaledVector(S6,F.z);if(H){if(J.getVertexAttribute("normal",Y,LZ),J.getVertexAttribute("normal",X,VZ),J.getVertexAttribute("normal",U,BZ),q.normal=new p().addScaledVector(LZ,F.x).addScaledVector(VZ,F.y).addScaledVector(BZ,F.z),q.normal.dot(Z.direction)>0)q.normal.multiplyScalar(-1)}let G={a:Y,b:X,c:U,normal:new p,materialIndex:0};$9.getNormal(w6,P6,C6,G.normal),q.face=G,q.barycoord=F}return q}class U$ extends MJ{constructor(J=null,Q=1,$=1,Z,W,K,H,Y,X=1003,U=1003,q,F){super(null,K,H,Y,X,U,Z,W,q,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var d9=new t9,MH=new g0(0.5,0.5),f6=new p;class A8{constructor(J=new Q9,Q=new Q9,$=new Q9,Z=new Q9,W=new Q9,K=new Q9){this.planes=[J,Q,$,Z,W,K]}set(J,Q,$,Z,W,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(Z),H[4].copy(W),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,W=J.elements,K=W[0],H=W[1],Y=W[2],X=W[3],U=W[4],q=W[5],F=W[6],G=W[7],O=W[8],k=W[9],V=W[10],E=W[11],D=W[12],z=W[13],C=W[14],I=W[15];if(Z[0].setComponents(X-K,G-U,E-O,I-D).normalize(),Z[1].setComponents(X+K,G+U,E+O,I+D).normalize(),Z[2].setComponents(X+H,G+q,E+k,I+z).normalize(),Z[3].setComponents(X-H,G-q,E-k,I-z).normalize(),$)Z[4].setComponents(Y,F,V,C).normalize(),Z[5].setComponents(X-Y,G-F,E-V,I-C).normalize();else if(Z[4].setComponents(X-Y,G-F,E-V,I-C).normalize(),Q===2000)Z[5].setComponents(X+Y,G+F,E+V,I+C).normalize();else if(Q===2001)Z[5].setComponents(Y,F,V,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();d9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();d9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(d9)}intersectsSprite(J){d9.center.set(0,0,0);let Q=MH.distanceTo(J.center);return d9.radius=0.7071067811865476+Q,d9.applyMatrix4(J.matrixWorld),this.intersectsSphere(d9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(f6.x=Z.normal.x>0?J.max.x:J.min.x,f6.y=Z.normal.y>0?J.max.y:J.min.y,f6.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(f6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var IZ=new ZJ;class N7{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let W=Q[Z];if(IZ.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$[Z]===void 0)$[Z]=new A8;$[Z].setFromProjectionMatrix(IZ,W.coordinateSystem,W.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new A8;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new N7().copy(this)}}class $6 extends B9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new h0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var n6=new p,s6=new p,AZ=new ZJ,u8=new Q6,b6=new t9,JQ=new p,wZ=new p;class G$ extends hJ{constructor(J=new SJ,Q=new $6){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let Z=1,W=Q.count;Z<W;Z++)n6.fromBufferAttribute(Q,Z-1),s6.fromBufferAttribute(Q,Z),$[Z]=$[Z-1],$[Z]+=n6.distanceTo(s6);J.setAttribute("lineDistance",new kJ($,1))}else j0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,W=J.params.Line.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(b6.copy($.boundingSphere),b6.applyMatrix4(Z),b6.radius+=W,J.ray.intersectsSphere(b6)===!1)return;AZ.copy(Z).invert(),u8.copy(J.ray).applyMatrix4(AZ);let H=W/Z.getMaxScaleOnAxis(),Y=H*H,X=this.isLineSegments?2:1,U=$.index,F=$.attributes.position;if(U!==null){let G=Math.max(0,K.start),O=Math.min(U.count,K.start+K.count);for(let k=G,V=O-1;k<V;k+=X){let E=U.getX(k),D=U.getX(k+1),z=h6(this,J,u8,Y,E,D,k);if(z)Q.push(z)}if(this.isLineLoop){let k=U.getX(O-1),V=U.getX(G),E=h6(this,J,u8,Y,k,V,O-1);if(E)Q.push(E)}}else{let G=Math.max(0,K.start),O=Math.min(F.count,K.start+K.count);for(let k=G,V=O-1;k<V;k+=X){let E=h6(this,J,u8,Y,k,k+1,k);if(E)Q.push(E)}if(this.isLineLoop){let k=h6(this,J,u8,Y,O-1,G,O-1);if(k)Q.push(k)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let H=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}}function h6(J,Q,$,Z,W,K,H){let Y=J.geometry.attributes.position;if(n6.fromBufferAttribute(Y,W),s6.fromBufferAttribute(Y,K),$.distanceSqToSegment(n6,s6,JQ,wZ)>Z)return;JQ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(JQ);if(U<Q.near||U>Q.far)return;return{distance:U,point:wZ.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var PZ=new p,CZ=new p;class q7 extends G${constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let Z=0,W=Q.count;Z<W;Z+=2)PZ.fromBufferAttribute(Q,Z),CZ.fromBufferAttribute(Q,Z+1),$[Z]=Z===0?0:$[Z-1],$[Z+1]=$[Z]+PZ.distanceTo(CZ);J.setAttribute("lineDistance",new kJ($,1))}else j0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Z6 extends B9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new h0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var _Z=new ZJ,QQ=new Q6,x6=new t9,g6=new p;class E7 extends hJ{constructor(J=new SJ,Q=new Z6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,W=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(x6.copy($.boundingSphere),x6.applyMatrix4(Z),x6.radius+=W,J.ray.intersectsSphere(x6)===!1)return;_Z.copy(Z).invert(),QQ.copy(J.ray).applyMatrix4(_Z);let H=W/Z.getMaxScaleOnAxis(),Y=H*H,X=$.index,q=$.attributes.position;if(X!==null){let F=Math.max(0,K.start),G=Math.min(X.count,K.start+K.count);for(let O=F,k=G;O<k;O++){let V=X.getX(O);g6.fromBufferAttribute(q,V),TZ(g6,V,Y,Z,J,Q,this)}}else{let F=Math.max(0,K.start),G=Math.min(q.count,K.start+K.count);for(let O=F,k=G;O<k;O++)g6.fromBufferAttribute(q,O),TZ(g6,O,Y,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let H=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}}function TZ(J,Q,$,Z,W,K,H){let Y=QQ.distanceSqToPoint(J);if(Y<$){let X=new p;QQ.closestPointToPoint(J,X),X.applyMatrix4(Z);let U=W.ray.origin.distanceTo(X);if(U<W.near||U>W.far)return;K.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class F7 extends MJ{constructor(J=[],Q=301,$,Z,W,K,H,Y,X,U){super(J,Q,$,Z,W,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class y9 extends MJ{constructor(J,Q,$=1014,Z,W,K,H=1003,Y=1003,X,U=1026,q=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let F={width:J,height:Q,depth:q};super(F,Z,W,K,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new t8(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class D7 extends y9{constructor(J,Q=1014,$=301,Z,W,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},q=[U,U,U,U,U,U];super(J,J,Q,$,Z,W,K,H,Y,X);this.image=q,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class O7 extends MJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class j8 extends SJ{constructor(J=1,Q=1,$=1,Z=1,W=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:W,depthSegments:K};let H=this;Z=Math.floor(Z),W=Math.floor(W),K=Math.floor(K);let Y=[],X=[],U=[],q=[],F=0,G=0;O("z","y","x",-1,-1,$,Q,J,K,W,0),O("z","y","x",1,-1,$,Q,-J,K,W,1),O("x","z","y",1,1,J,$,Q,Z,K,2),O("x","z","y",1,-1,J,$,-Q,Z,K,3),O("x","y","z",1,-1,J,Q,$,Z,W,4),O("x","y","z",-1,-1,J,Q,-$,Z,W,5),this.setIndex(Y),this.setAttribute("position",new kJ(X,3)),this.setAttribute("normal",new kJ(U,3)),this.setAttribute("uv",new kJ(q,2));function O(k,V,E,D,z,C,I,P,A,N,L){let T=C/A,h=I/N,j=C/2,l=I/2,f=P/2,y=A+1,n=N+1,i=0,x=0,t=new p;for(let u=0;u<n;u++){let r=u*h-l;for(let M0=0;M0<y;M0++){let R0=M0*T-j;t[k]=R0*D,t[V]=r*z,t[E]=f,X.push(t.x,t.y,t.z),t[k]=0,t[V]=0,t[E]=P>0?1:-1,U.push(t.x,t.y,t.z),q.push(M0/A),q.push(1-u/N),i+=1}}for(let u=0;u<N;u++)for(let r=0;r<A;r++){let M0=F+r+y*u,R0=F+r+y*(u+1),a=F+(r+1)+y*(u+1),$0=F+(r+1)+y*u;Y.push(M0,R0,$0),Y.push(R0,a,$0),x+=6}H.addGroup(G,x,L),G+=x,F+=i}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new j8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class v9 extends SJ{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let W=J/2,K=Q/2,H=Math.floor($),Y=Math.floor(Z),X=H+1,U=Y+1,q=J/H,F=Q/Y,G=[],O=[],k=[],V=[];for(let E=0;E<U;E++){let D=E*F-K;for(let z=0;z<X;z++){let C=z*q-W;O.push(C,-D,0),k.push(0,0,1),V.push(z/H),V.push(1-E/Y)}}for(let E=0;E<Y;E++)for(let D=0;D<H;D++){let z=D+X*E,C=D+X*(E+1),I=D+1+X*(E+1),P=D+1+X*E;G.push(z,C,P),G.push(C,I,P)}this.setIndex(G),this.setAttribute("position",new kJ(O,3)),this.setAttribute("normal",new kJ(k,3)),this.setAttribute("uv",new kJ(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new v9(J.width,J.height,J.widthSegments,J.heightSegments)}}function e9(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let W=J[$][Z];if(SZ(W))if(W.isRenderTargetTexture)j0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=W.clone();else if(Array.isArray(W))if(SZ(W[0])){let K=[];for(let H=0,Y=W.length;H<Y;H++)K[H]=W[H].clone();Q[$][Z]=K}else Q[$][Z]=W.slice();else Q[$][Z]=W}}return Q}function wJ(J){let Q={};for(let $=0;$<J.length;$++){let Z=e9(J[$]);for(let W in Z)Q[W]=Z[W]}return Q}function SZ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function LH(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function N$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return u0.workingColorSpace}var pW={clone:e9,merge:wJ},VH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class z9 extends B9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VH,this.fragmentShader=BH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=e9(J.uniforms),this.uniformsGroups=LH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let K=this.uniforms[Z].value;if(K&&K.isTexture)Q.uniforms[Z]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[Z]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[Z]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[Z]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[Z]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[Z]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[Z]={type:"m4",value:K.toArray()};else Q.uniforms[Z]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new h0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new g0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new p().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new HJ().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new f0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new ZJ().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class q$ extends z9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class E$ extends B9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class F$ extends B9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function R8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function p6(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class J8{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],W=Q[$-1];$:{J:{let K;Q:{Z:if(!(J<Z)){for(let H=$+2;;){if(Z===void 0){if(J<W)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(W=Z,Z=Q[++$],J<Z)break J}K=Q.length;break Q}if(!(J>=W)){let H=Q[1];if(J<H)$=2,W=H;for(let Y=$-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(Z=W,W=Q[--$-1],J>=W)break J}K=$,$=0;break Q}break $}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(Z=Q[$],W=Q[$-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,W,Z)}return this.interpolate_($,W,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,W=J*Z;for(let K=0;K!==Z;++K)Q[K]=$[W+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class D$ extends J8{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,W=J-2,K=J+1,H=Z[W],Y=Z[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,H=2*Q-$;break;case 2402:W=Z.length-2,H=Q+Z[W]-Z[W+1];break;default:W=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*$-Q;break;case 2402:K=1,Y=$+Z[1]-Z[0];break;default:K=J-1,Y=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-$),this._offsetPrev=W*U,this._offsetNext=K*U}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,q=this._offsetNext,F=this._weightPrev,G=this._weightNext,O=($-Q)/(Z-Q),k=O*O,V=k*O,E=-F*V+2*F*k-F*O,D=(1+F)*V+(-1.5-2*F)*k+(-0.5+F)*O+1,z=(-1-G)*V+(1.5+G)*k+0.5*O,C=G*V-G*k;for(let I=0;I!==H;++I)W[I]=E*K[U+I]+D*K[X+I]+z*K[Y+I]+C*K[q+I];return W}}class O$ extends J8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Q)/(Z-Q),q=1-U;for(let F=0;F!==H;++F)W[F]=K[X+F]*q+K[Y+F]*U;return W}}class R$ extends J8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class k$ extends J8{interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,q=this.outTangents;if(!U||!q){let O=($-Q)/(Z-Q),k=1-O;for(let V=0;V!==H;++V)W[V]=K[X+V]*k+K[Y+V]*O;return W}let F=H*2,G=J-1;for(let O=0;O!==H;++O){let k=K[X+O],V=K[Y+O],E=G*F+O*2,D=q[E],z=q[E+1],C=J*F+O*2,I=U[C],P=U[C+1],A=IH($,Q,D,I,Z);W[O]=mW(A,k,z,P,V)}return W}}function mW(J,Q,$,Z,W){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*Z+J*J*J*W}function zH(J,Q,$,Z,W){let K=1-J;return 3*K*K*($-Q)+6*K*J*(Z-$)+3*J*J*(W-Z)}function IH(J,Q,$,Z,W){let K=(J-Q)/(W-Q);for(let H=0;H<8;H++){let Y=mW(K,Q,$,Z,W)-J;if(Math.abs(Y)<0.0000000001)break;let X=zH(K,Q,$,Z,W);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class dJ{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=R8(Q,this.TimeBufferType),this.values=R8($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:R8(J.times,Array),values:R8(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(p6(J.settings))$.settings={inTangents:R8(J.settings.inTangents,Array),outTangents:R8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new R$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new O$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new D$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new k$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return j0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(p6(this.settings))jZ(this.settings.inTangents,J),jZ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(p6(this.settings))yZ(this.settings.inTangents,J),yZ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,W=0,K=Z-1;while(W!==Z&&$[W]<J)++W;while(K!==-1&&$[K]>Q)--K;if(++K,W!==0||K!==Z){if(W>=K)K=Math.max(K,1),W=K-1;let H=this.getValueSize();this.times=$.slice(W,K),this.values=this.values.slice(W*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)S0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,W=$.length;if(W===0)S0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==W;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){S0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){S0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if(Z!==void 0){if(eK(Z))for(let H=0,Y=Z.length;H!==Y;++H){let X=Z[H];if(isNaN(X)){S0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,W=J.length-1,K=1;for(let H=1;H<W;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!Z){let q=H*$,F=q-$,G=q+$;for(let O=0;O!==$;++O){let k=Q[q+O];if(k!==Q[F+O]||k!==Q[G+O]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let q=H*$,F=K*$;for(let G=0;G!==$;++G)Q[F+G]=Q[q+G]}++K}}if(W>0){J[K]=J[W];for(let H=W*$,Y=K*$,X=0;X!==$;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,p6(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function jZ(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function yZ(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}dJ.prototype.ValueTypeName="";dJ.prototype.TimeBufferType=Float32Array;dJ.prototype.ValueBufferType=Float32Array;dJ.prototype.DefaultInterpolation=2301;class Q8 extends dJ{constructor(J,Q,$){super(J,Q,$)}}Q8.prototype.ValueTypeName="bool";Q8.prototype.ValueBufferType=Array;Q8.prototype.DefaultInterpolation=2300;Q8.prototype.InterpolantFactoryMethodLinear=void 0;Q8.prototype.InterpolantFactoryMethodSmooth=void 0;class M$ extends dJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}M$.prototype.ValueTypeName="color";class L$ extends dJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}L$.prototype.ValueTypeName="number";class V$ extends J8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=($-Q)/(Z-Q),X=J*H;for(let U=X+H;X!==U;X+=4)V9.slerpFlat(W,0,K,X-H,K,X,Y);return W}}class R7 extends dJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new V$(this.times,this.values,this.getValueSize(),J)}}R7.prototype.ValueTypeName="quaternion";R7.prototype.InterpolantFactoryMethodSmooth=void 0;class $8 extends dJ{constructor(J,Q,$){super(J,Q,$)}}$8.prototype.ValueTypeName="string";$8.prototype.ValueBufferType=Array;$8.prototype.DefaultInterpolation=2300;$8.prototype.InterpolantFactoryMethodLinear=void 0;$8.prototype.InterpolantFactoryMethodSmooth=void 0;class B$ extends dJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}}B$.prototype.ValueTypeName="vector";var u6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(vZ(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(vZ(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function vZ(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class z${constructor(J,Q,$){let Z=this,W=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,W===!1){if(Z.onStart!==void 0)Z.onStart(U,K,H)}W=!0},this.itemEnd=function(U){if(K++,Z.onProgress!==void 0)Z.onProgress(U,K,H);if(K===H){if(W=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(U){if(Z.onError!==void 0)Z.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,q){return X.push(U,q),this},this.removeHandler=function(U){let q=X.indexOf(U);if(q!==-1)X.splice(q,2);return this},this.getHandler=function(U){for(let q=0,F=X.length;q<F;q+=2){let G=X[q],O=X[q+1];if(G.global)G.lastIndex=0;if(G.test(U))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var lW=new z$;class W6{constructor(J){if(this.manager=J!==void 0?J:lW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,W){$.load(J,Z,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}W6.DEFAULT_MATERIAL_NAME="__DEFAULT";var k8=new WeakMap;class I$ extends W6{constructor(J){super(J)}load(J,Q,$,Z){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,K=u6.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)W.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);W.manager.itemEnd(J)},0);else{let q=k8.get(K);if(q===void 0)q=[],k8.set(K,q);q.push({onLoad:Q,onError:Z})}return K}let H=z8("img");function Y(){if(U(),Q)Q(this);let q=k8.get(this)||[];for(let F=0;F<q.length;F++){let G=q[F];if(G.onLoad)G.onLoad(this)}k8.delete(this),W.manager.itemEnd(J)}function X(q){if(U(),Z)Z(q);u6.remove(`image:${J}`);let F=k8.get(this)||[];for(let G=0;G<F.length;G++){let O=F[G];if(O.onError)O.onError(q)}k8.delete(this),W.manager.itemError(J),W.manager.itemEnd(J)}function U(){H.removeEventListener("load",Y,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",Y,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return u6.add(`image:${J}`,H),W.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class k7 extends W6{constructor(J){super(J)}load(J,Q,$,Z){let W=new MJ,K=new I$(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(W.image=H,W.needsUpdate=!0,Q!==void 0)Q(W)},$,Z),W}}var m6=new p,l6=new V9,J9=new p;class M7 extends hJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ZJ,this.projectionMatrix=new ZJ,this.projectionMatrixInverse=new ZJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(m6,l6,J9),J9.x===1&&J9.y===1&&J9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(m6,l6,J9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(m6,l6,J9),J9.x===1&&J9.y===1&&J9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(m6,l6,J9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var _9=new p,fZ=new g0,bZ=new g0;class jJ extends M7{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=c6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(T7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return c6*2*Math.atan(Math.tan(T7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){_9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(_9.x,_9.y).multiplyScalar(-J/_9.z),_9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(_9.x,_9.y).multiplyScalar(-J/_9.z)}getViewSize(J,Q){return this.getViewBounds(J,fZ,bZ),Q.subVectors(bZ,fZ)}setViewOffset(J,Q,$,Z,W,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(T7*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,W=-0.5*Z,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;W+=K.offsetX*Z/Y,Q-=K.offsetY*$/X,Z*=K.width/Y,$*=K.height/X}let H=this.filmOffset;if(H!==0)W+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class A$ extends M7{constructor(J=-1,Q=1,$=1,Z=-1,W=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=W,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,W,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,W=$-J,K=$+J,H=Z+Q,Y=Z-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=X*this.view.offsetX,K=W+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(W,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var M8=-90,L8=1;class K6 extends hJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new jJ(M8,L8,J,Q);Z.layers=this.layers,this.add(Z);let W=new jJ(M8,L8,J,Q);W.layers=this.layers,this.add(W);let K=new jJ(M8,L8,J,Q);K.layers=this.layers,this.add(K);let H=new jJ(M8,L8,J,Q);H.layers=this.layers,this.add(H);let Y=new jJ(M8,L8,J,Q);Y.layers=this.layers,this.add(Y);let X=new jJ(M8,L8,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,W,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,K,H,Y,X,U]=this.children,q=J.getRenderTarget(),F=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let k=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let V=!1;if(J.isWebGLRenderer===!0)V=J.state.buffers.depth.getReversed();else V=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,1,Z),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,Z),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,Z),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,Z),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=k,J.setRenderTarget($,5,Z),V&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(q,F,G),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class w$ extends jJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var P$="\\[\\]\\.:\\/",AH=new RegExp("["+P$+"]","g"),C$="[^"+P$+"]",wH="[^"+P$.replace("\\.","")+"]",PH=/((?:WC+[\/:])*)/.source.replace("WC",C$),CH=/(WCOD+)?/.source.replace("WCOD",wH),_H=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",C$),TH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",C$),SH=new RegExp("^"+PH+CH+_H+TH+"$"),jH=["material","materials","bones","map"],d6=["__proto__","constructor","prototype"];class dW{constructor(J,Q,$){let Z=$||a0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,W=$.length;Z!==W;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class a0{constructor(J,Q,$){this.path=Q,this.parsedPath=$||a0.parseTrackName(Q),this.node=a0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new a0(J,Q,$);else return new a0.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(AH,"")}static parseTrackName(J){let Q=SH.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let W=$.nodeName.substring(Z+1);if(jH.indexOf(W)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=W}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(W){for(let K=0;K<W.length;K++){let H=W[K];if(H.name===Q||H.uuid===Q)return H;let Y=$(H.children);if(Y)return Y}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,W=Q.propertyIndex;if(!J)J=a0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){j0("PropertyBinding: No target node found for track: "+this.path+".");return}if(d6.includes($)||d6.includes(Q.objectIndex)||d6.includes(Z)||d6.includes(W)){S0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){S0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){S0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){S0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){S0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){S0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){S0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){S0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[Z];if(K===void 0){let X=Q.nodeName;S0("PropertyBinding: Trying to update property for track: "+X+"."+Z+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(W!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){S0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){S0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}if(K[W]===void 0){S0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=W}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}a0.Composite=dW;a0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};a0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};a0.prototype.GetterByBindingType=[a0.prototype._getValue_direct,a0.prototype._getValue_array,a0.prototype._getValue_arrayElement,a0.prototype._getValue_toArray];a0.prototype.SetterByBindingTypeAndVersioning=[[a0.prototype._setValue_direct,a0.prototype._setValue_direct_setNeedsUpdate,a0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_array,a0.prototype._setValue_array_setNeedsUpdate,a0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_arrayElement,a0.prototype._setValue_arrayElement_setNeedsUpdate,a0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_fromArray,a0.prototype._setValue_fromArray_setNeedsUpdate,a0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j5=new Float32Array(1);class uW{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=$,W[3]=Z,this}}function _$(J,Q,$,Z){let W=yH(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function yH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)j0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function qK(){let J=null,Q=!1,$=null,Z=null;function W(K,H){Z=J.requestAnimationFrame(W),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(W),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function vH(J){let Q=new WeakMap;function $(X,U){let{array:q,usage:F}=X,G=q.byteLength,O=J.createBuffer();J.bindBuffer(U,O),J.bufferData(U,q,F),X.onUploadCallback();let k;if(q instanceof Float32Array)k=J.FLOAT;else if(typeof Float16Array<"u"&&q instanceof Float16Array)k=J.HALF_FLOAT;else if(q instanceof Uint16Array)k=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)k=J.SHORT;else if(q instanceof Uint32Array)k=J.UNSIGNED_INT;else if(q instanceof Int32Array)k=J.INT;else if(q instanceof Int8Array)k=J.BYTE;else if(q instanceof Uint8Array)k=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)k=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:O,type:k,bytesPerElement:q.BYTES_PER_ELEMENT,version:X.version,size:G}}function Z(X,U,q){let{array:F,updateRanges:G}=U;if(J.bindBuffer(q,X),G.length===0)J.bufferSubData(q,0,F);else{G.sort(W);let O=0;for(let k=1;k<G.length;k++){let V=G[O],E=G[k];if(E.start<=V.start+V.count+1)V.count=Math.max(V.count,E.start+E.count-V.start);else++O,G[O]=E}G.length=O+1;for(let k=0,V=G.length;k<V;k++){let E=G[k];J.bufferSubData(q,E.start*F.BYTES_PER_ELEMENT,F,E.start,E.count)}U.clearUpdateRanges()}U.onUploadCallback()}function W(X,U){return X.start-U.start}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;let U=Q.get(X);if(U)J.deleteBuffer(U.buffer),Q.delete(X)}function Y(X,U){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let F=Q.get(X);if(!F||F.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let q=Q.get(X);if(q===void 0)Q.set(X,$(X,U));else if(q.version<X.version){if(q.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(q.buffer,X,U),q.version=X.version}}return{get:K,remove:H,update:Y}}var fH=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bH=`#ifdef USE_ALPHAHASH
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
#endif`,hH=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xH=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gH=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pH=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mH=`#ifdef USE_AOMAP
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
#endif`,lH=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dH=`#ifdef USE_BATCHING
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
#endif`,uH=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cH=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nH=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sH=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iH=`#ifdef USE_IRIDESCENCE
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
#endif`,oH=`#ifdef USE_BUMPMAP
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
#endif`,aH=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rH=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tH=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eH=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$Y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ZY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,WY=`#define PI 3.141592653589793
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
} // validated`,KY=`vec3 transformedNormal = objectNormal;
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
#endif`,HY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,UY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,GY="gl_FragColor = linearToOutputTexel( gl_FragColor );",NY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qY=`#ifdef USE_ENVMAP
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
#endif`,EY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,FY=`#ifdef USE_ENVMAP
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
#endif`,DY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OY=`#ifdef USE_ENVMAP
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
#endif`,RY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VY=`#ifdef USE_GRADIENTMAP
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
}`,BY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,IY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AY=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wY=`#ifdef USE_ANISOTROPY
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
#endif`,PY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,CY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_Y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SY=`PhysicalMaterial material;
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
#endif`,jY=`uniform sampler2D dfgLUT;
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
}`,yY=`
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
#endif`,vY=`#if defined( RE_IndirectDiffuse )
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
#endif`,fY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bY=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uY=`#if defined( USE_POINTS_UV )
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
#endif`,cY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iY=`#if defined( USE_MORPHCOLORS )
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
#endif`,oY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aY=`#ifdef USE_MORPHTARGETS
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
#endif`,rY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$X=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ZX=`#ifdef USE_NORMALMAP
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
#endif`,WX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,UX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,GX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MX=`float getShadowMask() {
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
}`,LX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VX=`#ifdef USE_SKINNING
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
#endif`,BX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zX=`#ifdef USE_SKINNING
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
#endif`,IX=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CX=`#ifdef USE_TRANSMISSION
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
#endif`,_X=`#ifdef USE_TRANSMISSION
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
#endif`,TX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fX=`uniform sampler2D t2D;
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
}`,bX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hX=`uniform float backgroundBlurriness;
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
}`,xX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pX=`#include <common>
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
}`,mX=`#if DEPTH_PACKING == 3200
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
}`,lX=`#define DISTANCE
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
}`,dX=`#define DISTANCE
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
}`,uX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nX=`uniform float scale;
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
}`,sX=`uniform vec3 diffuse;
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
}`,iX=`#include <common>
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
}`,oX=`uniform vec3 diffuse;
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
}`,aX=`#define LAMBERT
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
}`,rX=`#define LAMBERT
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
}`,tX=`#define MATCAP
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
}`,eX=`#define MATCAP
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
}`,JU=`#define NORMAL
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
}`,QU=`#define NORMAL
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
}`,$U=`#define PHONG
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
}`,ZU=`#define PHONG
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
}`,WU=`#define STANDARD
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
}`,KU=`#define STANDARD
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
}`,HU=`#define TOON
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
}`,YU=`#define TOON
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
}`,XU=`uniform float size;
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
}`,UU=`uniform vec3 diffuse;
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
}`,GU=`#include <common>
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
}`,NU=`uniform vec3 color;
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
}`,qU=`uniform float rotation;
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
}`,EU=`uniform vec3 diffuse;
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
}`,p0={alphahash_fragment:fH,alphahash_pars_fragment:bH,alphamap_fragment:hH,alphamap_pars_fragment:xH,alphatest_fragment:gH,alphatest_pars_fragment:pH,aomap_fragment:mH,aomap_pars_fragment:lH,batching_pars_vertex:dH,batching_vertex:uH,begin_vertex:cH,beginnormal_vertex:nH,bsdfs:sH,iridescence_fragment:iH,bumpmap_pars_fragment:oH,clipping_planes_fragment:aH,clipping_planes_pars_fragment:rH,clipping_planes_pars_vertex:tH,clipping_planes_vertex:eH,color_fragment:JY,color_pars_fragment:QY,color_pars_vertex:$Y,color_vertex:ZY,common:WY,defaultnormal_vertex:KY,displacementmap_pars_vertex:HY,displacementmap_vertex:YY,emissivemap_fragment:XY,emissivemap_pars_fragment:UY,colorspace_fragment:GY,colorspace_pars_fragment:NY,envmap_fragment:qY,envmap_common_pars_fragment:EY,envmap_pars_fragment:FY,envmap_pars_vertex:DY,envmap_physical_pars_fragment:wY,envmap_vertex:OY,fog_vertex:RY,fog_pars_vertex:kY,fog_fragment:MY,fog_pars_fragment:LY,gradientmap_pars_fragment:VY,lightmap_pars_fragment:BY,lights_lambert_fragment:zY,lights_lambert_pars_fragment:IY,lights_pars_begin:AY,lights_toon_fragment:PY,lights_toon_pars_fragment:CY,lights_phong_fragment:_Y,lights_phong_pars_fragment:TY,lights_physical_fragment:SY,lights_physical_pars_fragment:jY,lights_fragment_begin:yY,lights_fragment_maps:vY,lights_fragment_end:fY,lightprobes_pars_fragment:bY,logdepthbuf_fragment:hY,logdepthbuf_pars_fragment:xY,logdepthbuf_pars_vertex:gY,logdepthbuf_vertex:pY,map_fragment:mY,map_pars_fragment:lY,map_particle_fragment:dY,map_particle_pars_fragment:uY,metalnessmap_fragment:cY,metalnessmap_pars_fragment:nY,morphinstance_vertex:sY,morphcolor_vertex:iY,morphnormal_vertex:oY,morphtarget_pars_vertex:aY,morphtarget_vertex:rY,normal_fragment_begin:tY,normal_fragment_maps:eY,normal_pars_fragment:JX,normal_pars_vertex:QX,normal_vertex:$X,normalmap_pars_fragment:ZX,clearcoat_normal_fragment_begin:WX,clearcoat_normal_fragment_maps:KX,clearcoat_pars_fragment:HX,iridescence_pars_fragment:YX,opaque_fragment:XX,packing:UX,premultiplied_alpha_fragment:GX,project_vertex:NX,dithering_fragment:qX,dithering_pars_fragment:EX,roughnessmap_fragment:FX,roughnessmap_pars_fragment:DX,shadowmap_pars_fragment:OX,shadowmap_pars_vertex:RX,shadowmap_vertex:kX,shadowmask_pars_fragment:MX,skinbase_vertex:LX,skinning_pars_vertex:VX,skinning_vertex:BX,skinnormal_vertex:zX,specularmap_fragment:IX,specularmap_pars_fragment:AX,tonemapping_fragment:wX,tonemapping_pars_fragment:PX,transmission_fragment:CX,transmission_pars_fragment:_X,uv_pars_fragment:TX,uv_pars_vertex:SX,uv_vertex:jX,worldpos_vertex:yX,background_vert:vX,background_frag:fX,backgroundCube_vert:bX,backgroundCube_frag:hX,cube_vert:xX,cube_frag:gX,depth_vert:pX,depth_frag:mX,distance_vert:lX,distance_frag:dX,equirect_vert:uX,equirect_frag:cX,linedashed_vert:nX,linedashed_frag:sX,meshbasic_vert:iX,meshbasic_frag:oX,meshlambert_vert:aX,meshlambert_frag:rX,meshmatcap_vert:tX,meshmatcap_frag:eX,meshnormal_vert:JU,meshnormal_frag:QU,meshphong_vert:$U,meshphong_frag:ZU,meshphysical_vert:WU,meshphysical_frag:KU,meshtoon_vert:HU,meshtoon_frag:YU,points_vert:XU,points_frag:UU,shadow_vert:GU,shadow_frag:NU,sprite_vert:qU,sprite_frag:EU};class I7 extends mJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new F7(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new j8(5,5,5),W=new z9({name:"CubemapFromEquirect",uniforms:e9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:yJ,blending:u9});W.uniforms.tEquirect.value=Q;let K=new lJ(Z,W),H=Q.minFilter;if(Q.minFilter===_8)Q.minFilter=pJ;return new K6(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let W=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,Z);J.setRenderTarget(W)}}class y${constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new K6(1,10,null),this._boxMesh=new lJ(new j8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===c9||J.mapping===S9){if(this._cubemapMaterial===null)this._cubemapMaterial=nW(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=cW(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,W=this._cubeCamera;Z.material=$,W.renderTarget=J,W.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),W.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=nW(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=cW(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function B7(J,Q,$){return new I7(J,{minFilter:_8,generateMipmaps:Q,type:X9,colorSpace:tQ,depthBuffer:$})}function y8(J,Q,$){return new z9({name:J,uniforms:Q,vertexShader:p0.cube_vert,fragmentShader:$,side:yJ,blending:u9,depthTest:!1,depthWrite:!1})}function cW(J){return y8(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nW(J){return y8(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var FU=256,sW=256,DU=512;class EK{constructor(J){this._cubeMapGenerator=new y$(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,W=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,K=Math.min(Math.max(W7(6/W),16),FU),H=Math.min(2*K,sW),Y=2/H,X=2/K,U=Math.max(Math.sqrt(Math.max(W*W-X*X/3-Y*Y/6,0)),0.25*X);if($!==null&&$.width!==K)$.dispose(),$=null;if($===null)$=B7(K,!1,!1),$.texture.minFilter=pJ;let q=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=OU();let F=this._blurMaterial.uniforms;return F.envMap.value=q.texture,F.falloff.value=-0.5/(U*U),F.level.value=Math.log2(q.width/H),F.sourceSize.value=H,F.radius.value=K>16?Math.ceil(4*U/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===c9||J.mapping===S9?Q[0].width||Q[0].image.width:Q.width/8,W=Math.min(Math.max(W7(Z),sW),DU);if(this._sourceTarget!==null&&this._sourceTarget.width!==W)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=B7(W,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function OU(){return y8("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var E0={common:{diffuse:{value:new h0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new f0},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new f0}},envmap:{envMap:{value:null},envMapRotation:{value:new f0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new f0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new f0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new f0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new f0},normalScale:{value:new g0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new f0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new f0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new f0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new f0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new h0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new h0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0},uvTransform:{value:new f0}},sprite:{diffuse:{value:new h0(16777215)},opacity:{value:1},center:{value:new g0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new f0},alphaMap:{value:null},alphaMapTransform:{value:new f0},alphaTest:{value:0}}},G9={basic:{uniforms:wJ([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.fog]),vertexShader:p0.meshbasic_vert,fragmentShader:p0.meshbasic_frag},lambert:{uniforms:wJ([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,E0.lights,{emissive:{value:new h0(0)},envMapIntensity:{value:1}}]),vertexShader:p0.meshlambert_vert,fragmentShader:p0.meshlambert_frag},phong:{uniforms:wJ([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,E0.lights,{emissive:{value:new h0(0)},specular:{value:new h0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:p0.meshphong_vert,fragmentShader:p0.meshphong_frag},standard:{uniforms:wJ([E0.common,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.roughnessmap,E0.metalnessmap,E0.fog,E0.lights,{emissive:{value:new h0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:p0.meshphysical_vert,fragmentShader:p0.meshphysical_frag},toon:{uniforms:wJ([E0.common,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.gradientmap,E0.fog,E0.lights,{emissive:{value:new h0(0)}}]),vertexShader:p0.meshtoon_vert,fragmentShader:p0.meshtoon_frag},matcap:{uniforms:wJ([E0.common,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,{matcap:{value:null}}]),vertexShader:p0.meshmatcap_vert,fragmentShader:p0.meshmatcap_frag},points:{uniforms:wJ([E0.points,E0.fog]),vertexShader:p0.points_vert,fragmentShader:p0.points_frag},dashed:{uniforms:wJ([E0.common,E0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:p0.linedashed_vert,fragmentShader:p0.linedashed_frag},depth:{uniforms:wJ([E0.common,E0.displacementmap]),vertexShader:p0.depth_vert,fragmentShader:p0.depth_frag},normal:{uniforms:wJ([E0.common,E0.bumpmap,E0.normalmap,E0.displacementmap,{opacity:{value:1}}]),vertexShader:p0.meshnormal_vert,fragmentShader:p0.meshnormal_frag},sprite:{uniforms:wJ([E0.sprite,E0.fog]),vertexShader:p0.sprite_vert,fragmentShader:p0.sprite_frag},background:{uniforms:{uvTransform:{value:new f0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:p0.background_vert,fragmentShader:p0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new f0}},vertexShader:p0.backgroundCube_vert,fragmentShader:p0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:p0.cube_vert,fragmentShader:p0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:p0.equirect_vert,fragmentShader:p0.equirect_frag},distance:{uniforms:wJ([E0.common,E0.displacementmap,{referencePosition:{value:new p},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:p0.distance_vert,fragmentShader:p0.distance_frag},shadow:{uniforms:wJ([E0.lights,E0.fog,{color:{value:new h0(0)},opacity:{value:1}}]),vertexShader:p0.shadow_vert,fragmentShader:p0.shadow_frag}};G9.physical={uniforms:wJ([G9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new f0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new f0},clearcoatNormalScale:{value:new g0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new f0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new f0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new f0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new f0},sheen:{value:0},sheenColor:{value:new h0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new f0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new f0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new f0},transmissionSamplerSize:{value:new g0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new f0},attenuationDistance:{value:0},attenuationColor:{value:new h0(0)},specularColor:{value:new h0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new f0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new f0},anisotropyVector:{value:new g0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new f0}}]),vertexShader:p0.meshphysical_vert,fragmentShader:p0.meshphysical_frag};var L7={r:0,b:0,g:0},RU=new ZJ,FK=new f0;FK.set(-1,0,0,0,1,0,0,0,1);function kU(J,Q,$,Z,W,K){let H=new h0(0),Y=W===!0?0:1,X,U,q=null,F=0,G=null,O=new WeakMap,k=null;function V(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let N=A.mapping;if((N===c9||N===S9||N===o8||N===a8)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=E(P);else A=Q.get(A)}return A}function E(P){let A=P.background,N=O.get(P);if(N===void 0)N={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){N.texture.removeEventListener("dispose",N.onTextureDispose),N.texture=null,N.renderTarget.dispose(),N.renderTarget=null}},O.set(P,N);let L=P.backgroundBlurriness;if(N.texture!==A||N.version!==A.pmremVersion||N.blurriness!==L){let T=A.image;if(!(T&&(A.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(k===null)k=new EK(J);if(N.renderTarget=k.fromTexture(A,L,N.renderTarget),N.texture!==A){if(N.texture!==null)N.texture.removeEventListener("dispose",N.onTextureDispose);A.addEventListener("dispose",N.onTextureDispose),N.texture=A}N.version=A.pmremVersion,N.blurriness=L}return N.renderTarget.texture}function D(P){let A=!1,N=V(P);if(N===null)C(H,Y);else if(N&&N.isColor)C(N,1),A=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(L==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||A)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function z(P,A){let N=V(A);if(N&&N.isCubeTexture){if(U===void 0)U=new lJ(new j8(1,1,1),new z9({name:"BackgroundCubeMaterial",uniforms:e9(G9.backgroundCube.uniforms),vertexShader:G9.backgroundCube.vertexShader,fragmentShader:G9.backgroundCube.fragmentShader,side:yJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(L,T,h){this.matrixWorld.copyPosition(h.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(U);if(U.material.uniforms.envMap.value=N,U.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(RU.makeRotationFromEuler(A.backgroundRotation)).transpose(),N.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(FK);if(U.material.toneMapped=u0.getTransfer(N.colorSpace)!==e0,q!==N||F!==N.version||G!==J.toneMapping)U.material.needsUpdate=!0,q=N,F=N.version,G=J.toneMapping;U.layers.enableAll(),P.unshift(U,U.geometry,U.material,0,0,null)}else if(N&&N.isTexture){if(X===void 0)X=new lJ(new v9(2,2),new z9({name:"BackgroundMaterial",uniforms:e9(G9.background.uniforms),vertexShader:G9.background.vertexShader,fragmentShader:G9.background.fragmentShader,side:P8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(X);if(X.material.uniforms.t2D.value=N,X.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,X.material.toneMapped=u0.getTransfer(N.colorSpace)!==e0,N.matrixAutoUpdate===!0)N.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(N.matrix),q!==N||F!==N.version||G!==J.toneMapping)X.material.needsUpdate=!0,q=N,F=N.version,G=J.toneMapping;X.layers.enableAll(),P.unshift(X,X.geometry,X.material,0,0,null)}}function C(P,A){P.getRGB(L7,N$(J)),$.buffers.color.setClear(L7.r,L7.g,L7.b,A,K)}function I(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(O=new WeakMap,k!==null)k.dispose(),k=null}return{getClearColor:function(){return H},setClearColor:function(P,A=1){H.set(P),Y=A,C(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(P){Y=P,C(H,Y)},render:D,addToRenderList:z,dispose:I}}function MU(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},W=G(null),K=W,H=!1;function Y(j,l,f,y,n){let i=!1,x=F(j,y,f,l);if(K!==x)K=x,U(K.object);if(i=O(j,y,f,n),i)k(j,y,f,n);if(n!==null)Q.update(n,J.ELEMENT_ARRAY_BUFFER);if(i||H){if(H=!1,I(j,l,f,y),n!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(n).buffer)}}function X(){return J.createVertexArray()}function U(j){return J.bindVertexArray(j)}function q(j){return J.deleteVertexArray(j)}function F(j,l,f,y){let n=y.wireframe===!0,i=Z[l.id];if(i===void 0)i={},Z[l.id]=i;let x=j.isInstancedMesh===!0?j.id:0,t=i[x];if(t===void 0)t={},i[x]=t;let u=t[f.id];if(u===void 0)u={},t[f.id]=u;let r=u[n];if(r===void 0)r=G(X()),u[n]=r;return r}function G(j){let l=[],f=[],y=[];for(let n=0;n<$;n++)l[n]=0,f[n]=0,y[n]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:l,enabledAttributes:f,attributeDivisors:y,object:j,attributes:{},index:null}}function O(j,l,f,y){let n=K.attributes,i=l.attributes,x=0,t=f.getAttributes();for(let u in t)if(t[u].location>=0){let M0=n[u],R0=i[u];if(R0===void 0){if(u==="instanceMatrix"&&j.instanceMatrix)R0=j.instanceMatrix;if(u==="instanceColor"&&j.instanceColor)R0=j.instanceColor}if(M0===void 0)return!0;if(M0.attribute!==R0)return!0;if(R0&&M0.data!==R0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==y)return!0;return!1}function k(j,l,f,y){let n={},i=l.attributes,x=0,t=f.getAttributes();for(let u in t)if(t[u].location>=0){let M0=i[u];if(M0===void 0){if(u==="instanceMatrix"&&j.instanceMatrix)M0=j.instanceMatrix;if(u==="instanceColor"&&j.instanceColor)M0=j.instanceColor}let R0={};if(R0.attribute=M0,M0&&M0.data)R0.data=M0.data;n[u]=R0,x++}K.attributes=n,K.attributesNum=x,K.index=y}function V(){let j=K.newAttributes;for(let l=0,f=j.length;l<f;l++)j[l]=0}function E(j){D(j,0)}function D(j,l){let{newAttributes:f,enabledAttributes:y,attributeDivisors:n}=K;if(f[j]=1,y[j]===0)J.enableVertexAttribArray(j),y[j]=1;if(n[j]!==l)J.vertexAttribDivisor(j,l),n[j]=l}function z(){let{newAttributes:j,enabledAttributes:l}=K;for(let f=0,y=l.length;f<y;f++)if(l[f]!==j[f])J.disableVertexAttribArray(f),l[f]=0}function C(j,l,f,y,n,i,x){if(x===!0)J.vertexAttribIPointer(j,l,f,n,i);else J.vertexAttribPointer(j,l,f,y,n,i)}function I(j,l,f,y){V();let n=y.attributes,i=f.getAttributes(),x=l.defaultAttributeValues;for(let t in i){let u=i[t];if(u.location>=0){let r=n[t];if(r===void 0){if(t==="instanceMatrix"&&j.instanceMatrix)r=j.instanceMatrix;if(t==="instanceColor"&&j.instanceColor)r=j.instanceColor}if(r!==void 0){let{normalized:M0,itemSize:R0}=r,a=Q.get(r);if(a===void 0)continue;let{buffer:$0,type:k0,bytesPerElement:A0}=a,C0=k0===J.INT||k0===J.UNSIGNED_INT||r.gpuType===DQ;if(r.isInterleavedBufferAttribute){let Q0=r.data,_0=Q0.isInterleavedBuffer===!0?Q0.stride:Q0.itemSize,B0=r.offset;if(Q0.isInstancedInterleavedBuffer||Q0.isInstancedBufferAttribute){for(let T0=0;T0<u.locationSize;T0++)D(u.location+T0,Q0.meshPerAttribute);if(j.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=Q0.meshPerAttribute*Q0.count}else for(let T0=0;T0<u.locationSize;T0++)E(u.location+T0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let T0=0;T0<u.locationSize;T0++)C(u.location+T0,R0/u.locationSize,k0,M0,_0*A0,(B0+R0/u.locationSize*T0)*A0,C0)}else{if(r.isInstancedBufferAttribute){for(let Q0=0;Q0<u.locationSize;Q0++)D(u.location+Q0,r.meshPerAttribute);if(j.isInstancedMesh!==!0&&y._maxInstanceCount===void 0)y._maxInstanceCount=r.meshPerAttribute*r.count}else for(let Q0=0;Q0<u.locationSize;Q0++)E(u.location+Q0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let Q0=0;Q0<u.locationSize;Q0++)C(u.location+Q0,R0/u.locationSize,k0,M0,R0*A0,R0/u.locationSize*Q0*A0,C0)}}else if(x!==void 0){let M0=x[t];if(M0!==void 0)switch(M0.length){case 2:J.vertexAttrib2fv(u.location,M0);break;case 3:J.vertexAttrib3fv(u.location,M0);break;case 4:J.vertexAttrib4fv(u.location,M0);break;default:J.vertexAttrib1fv(u.location,M0)}}}}z()}function P(){T();for(let j in Z){let l=Z[j];for(let f in l){let y=l[f];for(let n in y){let i=y[n];for(let x in i)q(i[x].object),delete i[x];delete y[n]}}delete Z[j]}}function A(j){if(Z[j.id]===void 0)return;let l=Z[j.id];for(let f in l){let y=l[f];for(let n in y){let i=y[n];for(let x in i)q(i[x].object),delete i[x];delete y[n]}}delete Z[j.id]}function N(j){for(let l in Z){let f=Z[l];for(let y in f){let n=f[y];if(n[j.id]===void 0)continue;let i=n[j.id];for(let x in i)q(i[x].object),delete i[x];delete n[j.id]}}}function L(j){for(let l in Z){let f=Z[l],y=j.isInstancedMesh===!0?j.id:0,n=f[y];if(n===void 0)continue;for(let i in n){let x=n[i];for(let t in x)q(x[t].object),delete x[t];delete n[i]}if(delete f[y],Object.keys(f).length===0)delete Z[l]}}function T(){if(h(),H=!0,K===W)return;K=W,U(K.object)}function h(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:Y,reset:T,resetDefaultState:h,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:L,releaseStatesOfProgram:N,initAttributes:V,enableAttribute:E,disableUnusedAttributes:z}}function LU(J,Q,$){let Z;function W(X){Z=X}function K(X,U){J.drawArrays(Z,X,U),$.update(U,Z,1)}function H(X,U,q){if(q===0)return;J.drawArraysInstanced(Z,X,U,q),$.update(U,Z,q)}function Y(X,U,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,X,0,U,0,q);let G=0;for(let O=0;O<q;O++)G+=U[O];$.update(G,Z,1)}this.setMode=W,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function VU(J,Q,$,Z){let W;function K(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let N=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function H(N){if(N!==k9&&Z.convert(N)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(N){let L=N===X9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(N!==rJ&&N!==Y9&&!L&&Z.convert(N)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(N){if(N==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";N="mediump"}if(N==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",q=X(U);if(q!==U)j0("WebGLRenderer:",U,"not supported, using",q,"instead."),U=q;let F=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&F===!1;if($.reversedDepthBuffer===!0&&F===!1)j0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&F===!0)j0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),C=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:G,reversedDepthBuffer:F,maxTextures:O,maxVertexTextures:k,maxTextureSize:V,maxCubemapSize:E,maxAttributes:D,maxVertexUniforms:z,maxVaryings:C,maxFragmentUniforms:I,maxSamples:P,samples:A}}function BU(J){let Q=this,$=null,Z=0,W=!1,K=!1,H=new Q9,Y=new f0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(F,G){let O=F.length!==0||G||Z!==0||W;return W=G,Z=F.length,O},this.beginShadows=function(){K=!0,q(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(F,G){$=q(F,G,0)},this.setState=function(F,G,O){let{clippingPlanes:k,clipIntersection:V,clipShadows:E}=F,D=J.get(F);if(!W||k===null||k.length===0||K&&!E)if(K)q(null);else U();else{let z=K?0:Z,C=z*4,I=D.clippingState||null;X.value=I,I=q(k,G,C,O);for(let P=0;P!==C;++P)I[P]=$[P];D.clippingState=I,this.numIntersection=V?this.numPlanes:0,this.numPlanes+=z}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function q(F,G,O,k){let V=F!==null?F.length:0,E=null;if(V!==0){if(E=X.value,k!==!0||E===null){let D=O+V*4,z=G.matrixWorldInverse;if(Y.getNormalMatrix(z),E===null||E.length<D)E=new Float32Array(D);for(let C=0,I=O;C!==V;++C,I+=4)H.copy(F[C]).applyMatrix4(z,Y),H.normal.toArray(E,I),E[I+3]=H.constant}X.value=E,X.needsUpdate=!0}return Q.numPlanes=V,Q.numIntersection=0,E}}var iW=256,zU=3,IU=20,DK=256,OK=16,AU=3,wU=new p,PU=new h0;class z7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new y$(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,W={}){let{size:K=256,position:H=wU}=W,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:q,autoClearColor:F,autoClearDepth:G,autoClearStencil:O}=Y,k=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,k===null)J.background=Y.getClearColor(PU);let V=new K6($,Z,U);if(V.position.copy(H),V.update(Y,J),Y.autoClear=q,Y.autoClearColor=F,Y.autoClearDepth=G,Y.autoClearStencil=O,J.background=k,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(iW,W7(J))}_fromTexture(J,Q){if(J.mapping===c9||J.mapping===S9)this._setSize(J.image.length===0?iW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=B7(J,!1,!1),$=Math.log2(J)-zU;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=B7(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=CU(),this._integrationMaterial=_U();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let W=this._integrationMaterial.uniforms;W.envMap.value=this._sourceTarget.texture,W.sourceLod.value=Math.log2(Q/OK);for(let K=0;K<=$;K++){let H=z7.lodToRoughness(K,$);if(K>$-AU)W.roughness.value=H,this._cubeMapGenerator.render(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(DK*Math.pow(H,4)))+0.5:0;Z.roughness.value=H,Z.lodBias.value=Y,this._cubeMapGenerator.render(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=TU();let $=this._blurMaterial,Z=$.uniforms,W=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=W.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(W,0,$)}}function CU(){return y8("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${DK}u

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
	`)}function _U(){return y8("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:OK}},`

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
	`)}function TU(){return y8("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${IU}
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
	`)}function SU(J){let Q=new WeakMap,$=new WeakMap,Z=null;function W(G,O=!1){if(G===null||G===void 0)return null;if(O)return H(G);return K(G)}function K(G){if(G&&G.isTexture){let O=G.mapping;if(O===o8||O===a8)if(Q.has(G)){let k=Q.get(G).texture;return Y(k,G.mapping)}else{let k=G.image;if(k&&k.height>0){let V=new I7(k.height);return V.fromEquirectangularTexture(J,G),Q.set(G,V),G.addEventListener("dispose",U),Y(V.texture,G.mapping)}else return null}}return G}function H(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let O=G.mapping,k=O===o8||O===a8,V=O===c9||O===S9;if(k||V){let E=$.get(G),D=E!==void 0?E.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==D){if(Z===null)Z=new z7(J);return E=k?Z.fromEquirectangular(G,E):Z.fromCubemap(G,E),E.texture.pmremVersion=G.pmremVersion,$.set(G,E),E.texture}else if(E!==void 0)return E.texture;else{let z=G.image;if(k&&z&&z.height>0||V&&z&&X(z)){if(Z===null)Z=new z7(J);return E=k?Z.fromEquirectangular(G):Z.fromCubemap(G),E.texture.pmremVersion=G.pmremVersion,$.set(G,E),G.addEventListener("dispose",q),E.texture}else return null}}}return G}function Y(G,O){if(O===o8)G.mapping=c9;else if(O===a8)G.mapping=S9;return G}function X(G){let O=0,k=6;for(let V=0;V<k;V++)if(G[V]!==void 0)O++;return O===k}function U(G){let O=G.target;O.removeEventListener("dispose",U);let k=Q.get(O);if(k!==void 0)Q.delete(O),k.dispose()}function q(G){let O=G.target;O.removeEventListener("dispose",q);let k=$.get(O);if(k!==void 0)$.delete(O),k.dispose()}function F(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:W,dispose:F}}function jU(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let W=J.getExtension(Z);return Q[Z]=W,W}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let W=$(Z);if(W===null)Z9("WebGLRenderer: "+Z+" extension not supported.");return W}}}function yU(J,Q,$,Z){let W={},K=new WeakMap,H=new FinalizationRegistry((k)=>delete W[k]);function Y(k){X(k.target)}function X(k){if(k.index!==null)Q.remove(k.index);for(let E in k.attributes)Q.remove(k.attributes[E]);k.removeEventListener("dispose",Y),delete W[k.id],H.unregister(k);let V=K.get(k);if(V)Q.remove(V),K.delete(k);if(Z.releaseStatesOfGeometry(k),k.isInstancedBufferGeometry===!0)delete k._maxInstanceCount;$.memory.geometries--}function U(k,V){if(W[V.id]!==void 0)return V;return V.addEventListener("dispose",Y),W[V.id]=new WeakRef(V),H.register(V,V.id,V),$.memory.geometries++,V}function q(k){let V=k.attributes;for(let E in V)Q.update(V[E],J.ARRAY_BUFFER)}function F(k){let V=k.index,E=k.attributes.position,D=0;if(E===void 0)return;let z=V!==null?V.count:E.count-1,I=new(E.count>=65535?G7:U7)(Math.ceil(z/3)*6,1),P=I.array;if(V!==null){let N=V.array;D=V.version;for(let L=0,T=0;L<z;L+=3){let h=N[L+0],j=N[L+1],l=N[L+2];P[T++]=h,P[T++]=j,P[T++]=j,P[T++]=l,P[T++]=l,P[T++]=h}}else{D=E.version;for(let N=0,L=0;N<z;N+=3){let T=N+0,h=N+1,j=N+2;P[L++]=T,P[L++]=h,P[L++]=h,P[L++]=j,P[L++]=j,P[L++]=T}}I.version=D;let A=K.get(k);if(A)Q.remove(A);K.set(k,I)}function G(k){let V=K.get(k);if(V){let E=k.index;if(E!==null){if(V.version<E.version)F(k)}}else F(k);return K.get(k)}function O(){for(let k in W){let V=W[k].deref();if(V!==void 0)X(V)}}return{get:U,update:q,getWireframeAttribute:G,dispose:O}}function vU(J,Q,$){let Z;function W(F){Z=F}let K,H;function Y(F){K=F.type,H=F.bytesPerElement}function X(F,G){J.drawElements(Z,G,K,F*H),$.update(G,Z,1)}function U(F,G,O){if(O===0)return;J.drawElementsInstanced(Z,G,K,F*H,O),$.update(G,Z,O)}function q(F,G,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,G,0,K,F,0,O);let V=0;for(let E=0;E<O;E++)V+=G[E];$.update(V,Z,1)}this.setMode=W,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=q}function fU(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(K,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(K/3);break;case J.LINES:$.lines+=Y*(K/2);break;case J.LINE_STRIP:$.lines+=Y*(K-1);break;case J.LINE_LOOP:$.lines+=Y*K;break;case J.POINTS:$.points+=Y*K;break;default:S0("WebGLInfo: Unknown draw mode:",H);break}}function W(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:W,update:Z}}function bU(J,Q,$){let Z=new WeakMap,W=new HJ;function K(H,Y,X){let U=H.morphTargetInfluences,q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,F=q!==void 0?q.length:0,G=Z.get(Y);if(G===void 0||G.count!==F){let T=function(){N.dispose(),Z.delete(Y),Y.removeEventListener("dispose",T)};if(G!==void 0)G.texture.dispose();let O=Y.morphAttributes.position!==void 0,k=Y.morphAttributes.normal!==void 0,V=Y.morphAttributes.color!==void 0,E=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],z=Y.morphAttributes.color||[],C=0;if(O===!0)C=1;if(k===!0)C=2;if(V===!0)C=3;let I=Y.attributes.position.count*C,P=1;if(I>Q.maxTextureSize)P=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let A=new Float32Array(I*P*4*F),N=new H7(A,I,P,F);N.type=Y9,N.needsUpdate=!0;let L=C*4;for(let h=0;h<F;h++){let j=E[h],l=D[h],f=z[h],y=I*P*4*h;for(let n=0;n<j.count;n++){let i=n*L;if(O===!0)W.fromBufferAttribute(j,n),A[y+i+0]=W.x,A[y+i+1]=W.y,A[y+i+2]=W.z,A[y+i+3]=0;if(k===!0)W.fromBufferAttribute(l,n),A[y+i+4]=W.x,A[y+i+5]=W.y,A[y+i+6]=W.z,A[y+i+7]=0;if(V===!0)W.fromBufferAttribute(f,n),A[y+i+8]=W.x,A[y+i+9]=W.y,A[y+i+10]=W.z,A[y+i+11]=f.itemSize===4?W.w:1}}G={count:F,texture:N,size:new g0(I,P)},Z.set(Y,G),Y.addEventListener("dispose",T)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let O=0;for(let V=0;V<U.length;V++)O+=U[V];let k=Y.morphTargetsRelative?1:1-O;X.getUniforms().setValue(J,"morphTargetBaseInfluence",k),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:K}}function hU(J,Q,$,Z,W){let K=new WeakMap;function H(U){let q=W.render.frame,F=U.geometry,G=Q.get(U,F);if(K.get(G)!==q)Q.update(G),K.set(G,q);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==q){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,q)}}if(U.isSkinnedMesh){let O=U.skeleton;if(K.get(O)!==q)O.update(),K.set(O,q)}return G}function Y(){K=new WeakMap}function X(U){let q=U.target;if(q.removeEventListener("dispose",X),Z.releaseStatesOfObject(q),$.remove(q.instanceMatrix),q.instanceColor!==null)$.remove(q.instanceColor)}return{update:H,dispose:Y}}var xU={[YQ]:"LINEAR_TONE_MAPPING",[XQ]:"REINHARD_TONE_MAPPING",[UQ]:"CINEON_TONE_MAPPING",[GQ]:"ACES_FILMIC_TONE_MAPPING",[qQ]:"AGX_TONE_MAPPING",[EQ]:"NEUTRAL_TONE_MAPPING",[NQ]:"CUSTOM_TONE_MAPPING"};function gU(J,Q,$,Z,W,K){let H=new mJ(Q,$,{type:J,depthBuffer:W,stencilBuffer:K,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,q=new SJ;q.setAttribute("position",new kJ([-1,3,0,-1,-1,0,3,-1,0],3)),q.setAttribute("uv",new kJ([0,2,0,0,2,0],2));let F=new q$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new lJ(q,F),O=new A$(-1,1,1,-1,0,1),k=null,V=null,E=!1,D,z=null,C=[],I=!1,P=performance.now();this.setSize=function(A,N){if(H.setSize(A,N),Y!==null)Y.setSize(A,N);if(X!==null)X.setSize(A,N);for(let L=0;L<C.length;L++){let T=C[L];if(T.setSize)T.setSize(A,N)}},this.setEffects=function(A){C=A,I=C.length>0&&C[0].isRenderPass===!0;let{width:N,height:L}=H;if(C.length>0&&Y===null)Y=new mJ(N,L,{type:X9,depthBuffer:!1,stencilBuffer:!1}),X=new mJ(N,L,{type:X9,depthBuffer:!1,stencilBuffer:!1});let T=W===!0&&C.some((h)=>h.needsDepthTexture===!0);if(T!==(H.depthTexture!==null)){if(T===!0&&U===null){if(U=new y9(N,L),K===!0)U.format=M9,U.type=n9}H.dispose(),H.depthTexture=T?U:null,H.resolveDepthBuffer=T,H.storeMultisampledDepthBuffer=T}for(let h=0;h<C.length;h++){let j=C[h];if(j.setSize)j.setSize(N,L);if(T&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(U)}},this.begin=function(A,N){if(E)return!1;if(A.toneMapping===H9&&C.length===0)return!1;if(z=N,N!==null){let{width:L,height:T}=N;if(H.width!==L||H.height!==T)this.setSize(L,T)}if(I===!1)A.setRenderTarget(H);return D=A.toneMapping,A.toneMapping=H9,!0},this.hasRenderPass=function(){return I},this.end=function(A){A.toneMapping=D,E=!0;let N=performance.now(),L=(N-P)/1000;P=N;let T=H,h=Y;for(let j=0;j<C.length;j++){let l=C[j];if(l.enabled===!1)continue;if(l.render(A,h,T,L),l.needsSwap!==!1)T=h,h=h===Y?X:Y}if(k!==A.outputColorSpace||V!==A.toneMapping){if(k=A.outputColorSpace,V=A.toneMapping,F.defines={},u0.getTransfer(k)===e0)F.defines.SRGB_TRANSFER="";let j=xU[V];if(j)F.defines[j]="";F.needsUpdate=!0}F.uniforms.tDiffuse.value=T.texture,A.setRenderTarget(z),A.render(G,O),z=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();if(U!==null)U.dispose();q.dispose(),F.dispose()}}var RK=new MJ,kK=new y9(1,1),MK=new D7(1),LK=new H7,VK=new Y$,BK=new F7,oW=[],aW=[],rW=new Float32Array(16),tW=new Float32Array(9),eW=new Float32Array(4);function v8(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let W=Q*$,K=oW[W];if(K===void 0)K=new Float32Array(W),oW[W]=K;if(Q!==0){Z.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=$,J[H].toArray(K,Y)}return K}function FJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function DJ(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function A7(J,Q){let $=aW[Q];if($===void 0)$=new Int32Array(Q),aW[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function pU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function mU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(FJ($,Q))return;J.uniform2fv(this.addr,Q),DJ($,Q)}}function lU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(FJ($,Q))return;J.uniform3fv(this.addr,Q),DJ($,Q)}}function dU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(FJ($,Q))return;J.uniform4fv(this.addr,Q),DJ($,Q)}}function uU(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(FJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),DJ($,Q)}else{if(FJ($,Z))return;eW.set(Z),J.uniformMatrix2fv(this.addr,!1,eW),DJ($,Z)}}function cU(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(FJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),DJ($,Q)}else{if(FJ($,Z))return;tW.set(Z),J.uniformMatrix3fv(this.addr,!1,tW),DJ($,Z)}}function nU(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(FJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),DJ($,Q)}else{if(FJ($,Z))return;rW.set(Z),J.uniformMatrix4fv(this.addr,!1,rW),DJ($,Z)}}function sU(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function iU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(FJ($,Q))return;J.uniform2iv(this.addr,Q),DJ($,Q)}}function oU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(FJ($,Q))return;J.uniform3iv(this.addr,Q),DJ($,Q)}}function aU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(FJ($,Q))return;J.uniform4iv(this.addr,Q),DJ($,Q)}}function rU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function tU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(FJ($,Q))return;J.uniform2uiv(this.addr,Q),DJ($,Q)}}function eU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(FJ($,Q))return;J.uniform3uiv(this.addr,Q),DJ($,Q)}}function JG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(FJ($,Q))return;J.uniform4uiv(this.addr,Q),DJ($,Q)}}function w7(J){if(J.version===0)J.compareFunction=$$,J.needsUpdate=!0;return J}function QG(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=w7(kK);else K=RK;$.setTexture2D(Q||K,W)}function $G(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture3D(Q||VK,W)}function ZG(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=w7(MK);else K=BK;$.setTextureCube(Q||K,W)}function WG(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture2DArray(Q||LK,W)}function KG(J){switch(J){case 5126:return pU;case 35664:return mU;case 35665:return lU;case 35666:return dU;case 35674:return uU;case 35675:return cU;case 35676:return nU;case 5124:case 35670:return sU;case 35667:case 35671:return iU;case 35668:case 35672:return oU;case 35669:case 35673:return aU;case 5125:return rU;case 36294:return tU;case 36295:return eU;case 36296:return JG;case 35678:case 36198:case 36298:case 36306:case 35682:return QG;case 35679:case 36299:case 36307:return $G;case 35680:case 36300:case 36308:case 36293:return ZG;case 36289:case 36303:case 36311:case 36292:return WG}}function HG(J,Q){J.uniform1fv(this.addr,Q)}function YG(J,Q){let $=v8(Q,this.size,2);J.uniform2fv(this.addr,$)}function XG(J,Q){let $=v8(Q,this.size,3);J.uniform3fv(this.addr,$)}function UG(J,Q){let $=v8(Q,this.size,4);J.uniform4fv(this.addr,$)}function GG(J,Q){let $=v8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function NG(J,Q){let $=v8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function qG(J,Q){let $=v8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function EG(J,Q){J.uniform1iv(this.addr,Q)}function FG(J,Q){J.uniform2iv(this.addr,Q)}function DG(J,Q){J.uniform3iv(this.addr,Q)}function OG(J,Q){J.uniform4iv(this.addr,Q)}function RG(J,Q){J.uniform1uiv(this.addr,Q)}function kG(J,Q){J.uniform2uiv(this.addr,Q)}function MG(J,Q){J.uniform3uiv(this.addr,Q)}function LG(J,Q){J.uniform4uiv(this.addr,Q)}function VG(J,Q,$){let Z=this.cache,W=Q.length,K=A7($,W);if(!FJ(Z,K))J.uniform1iv(this.addr,K),DJ(Z,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=w7(kK);else H=RK;for(let Y=0;Y!==W;++Y)$.setTexture2D(Q[Y]||H,K[Y])}function BG(J,Q,$){let Z=this.cache,W=Q.length,K=A7($,W);if(!FJ(Z,K))J.uniform1iv(this.addr,K),DJ(Z,K);for(let H=0;H!==W;++H)$.setTexture3D(Q[H]||VK,K[H])}function zG(J,Q,$){let Z=this.cache,W=Q.length,K=A7($,W);if(!FJ(Z,K))J.uniform1iv(this.addr,K),DJ(Z,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=w7(MK);else H=BK;for(let Y=0;Y!==W;++Y)$.setTextureCube(Q[Y]||H,K[Y])}function IG(J,Q,$){let Z=this.cache,W=Q.length,K=A7($,W);if(!FJ(Z,K))J.uniform1iv(this.addr,K),DJ(Z,K);for(let H=0;H!==W;++H)$.setTexture2DArray(Q[H]||LK,K[H])}function AG(J){switch(J){case 5126:return HG;case 35664:return YG;case 35665:return XG;case 35666:return UG;case 35674:return GG;case 35675:return NG;case 35676:return qG;case 5124:case 35670:return EG;case 35667:case 35671:return FG;case 35668:case 35672:return DG;case 35669:case 35673:return OG;case 5125:return RG;case 36294:return kG;case 36295:return MG;case 36296:return LG;case 35678:case 36198:case 36298:case 36306:case 35682:return VG;case 35679:case 36299:case 36307:return BG;case 35680:case 36300:case 36308:case 36293:return zG;case 36289:case 36303:case 36311:case 36292:return IG}}class zK{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=KG(Q.type)}}class IK{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=AG(Q.type)}}class AK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let W=0,K=Z.length;W!==K;++W){let H=Z[W];H.setValue(J,Q[H.id],$)}}}var T$=/(\w+)(\])?(\[|\.)?/g;function JK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function wG(J,Q,$){let Z=J.name,W=Z.length;T$.lastIndex=0;while(!0){let K=T$.exec(Z),H=T$.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===W){JK($,U===void 0?new zK(Y,J,Q):new IK(Y,J,Q));break}else{let F=$.map[Y];if(F===void 0)F=new AK(Y),JK($,F);$=F}}}class X6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);wG(H,Y,this)}let Z=[],W=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(K);else W.push(K);if(Z.length>0)this.seq=Z.concat(W)}setValue(J,Q,$,Z){let W=this.map[Q];if(W!==void 0)W.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let W=0,K=Q.length;W!==K;++W){let H=Q[W],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,W=J.length;Z!==W;++Z){let K=J[Z];if(K.id in Q)$.push(K)}return $}}function QK(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var PG=37297,CG=0;function _G(J,Q){let $=J.split(`
`),Z=[],W=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=W;H<K;H++){let Y=H+1;Z.push(`${Y===Q?">":" "} ${Y}: ${$[H]}`)}return Z.join(`
`)}var $K=new f0;function TG(J){u0._getMatrix($K,u0.workingColorSpace,J);let Q=`mat3( ${$K.elements.map(($)=>$.toFixed(4))} )`;switch(u0.getTransfer(J)){case eQ:return[Q,"LinearTransferOETF"];case e0:return[Q,"sRGBTransferOETF"];default:return j0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function ZK(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(Z&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+_G(J.getShaderSource(Q),Y)}else return K}function SG(J,Q){let $=TG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jG={[YQ]:"Linear",[XQ]:"Reinhard",[UQ]:"Cineon",[GQ]:"ACESFilmic",[qQ]:"AgX",[EQ]:"Neutral",[NQ]:"Custom"};function yG(J,Q){let $=jG[Q];if($===void 0)return j0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var V7=new p;function vG(){u0.getLuminanceCoefficients(V7);let J=V7.x.toFixed(4),Q=V7.y.toFixed(4),$=V7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function fG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Y6).join(`
`)}function bG(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function hG(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<Z;W++){let K=J.getActiveAttrib(Q,W),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return $}function Y6(J){return J!==""}function WK(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function KK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var xG=/^[ \t]*#include +<([\w\d./]+)>/gm;function j$(J){return J.replace(xG,gG)}function gG(J,Q){let $=p0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return j$($)}var pG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function HK(J){return J.replace(pG,mG)}function mG(J,Q,$,Z){let W="";for(let K=parseInt(Q);K<parseInt($);K++)W+=Z.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return W}function YK(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var lG={[s8]:"SHADOWMAP_TYPE_PCF",[w8]:"SHADOWMAP_TYPE_VSM"};function dG(J){return lG[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uG={[S9]:"ENVMAP_MODE_REFRACTION"};function cG(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return uG[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nG={[FW]:"ENVMAP_BLENDING_MULTIPLY",[DW]:"ENVMAP_BLENDING_MIX",[OW]:"ENVMAP_BLENDING_ADD"};function sG(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return nG[J.combine]||"ENVMAP_BLENDING_NONE"}function iG(J,Q,$,Z){let W=J.getContext(),K=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=dG($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",q=cG($),F=sG($),G=fG($),O=bG(K),k=W.createProgram(),V,E,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(V=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(Y6).join(`
`),V.length>0)V+=`
`;if(E=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(Y6).join(`
`),E.length>0)E+=`
`}else V=[YK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Y6).join(`
`),E=[YK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+q:"",$.envMap?"#define "+F:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==H9?"#define TONE_MAPPING":"",$.toneMapping!==H9?p0.tonemapping_pars_fragment:"",$.toneMapping!==H9?yG("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",p0.colorspace_pars_fragment,SG("linearToOutputTexel",$.outputColorSpace),vG(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(Y6).join(`
`);if(H=j$(H),H=WK(H,$),H=KK(H,$),Y=j$(Y),Y=WK(Y,$),Y=KK(Y,$),H=HK(H),Y=HK(Y),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,V=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+V,E=["#define varying in",$.glslVersion===Z$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===Z$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let z=D+V+H,C=D+E+Y,I=QK(W,W.VERTEX_SHADER,z),P=QK(W,W.FRAGMENT_SHADER,C);if(W.attachShader(k,I),W.attachShader(k,P),$.index0AttributeName!==void 0)W.bindAttribLocation(k,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)W.bindAttribLocation(k,0,"position");W.linkProgram(k);function A(h){if(J.debug.checkShaderErrors){let j=W.getProgramInfoLog(k)||"",l=W.getShaderInfoLog(I)||"",f=W.getShaderInfoLog(P)||"",y=j.trim(),n=l.trim(),i=f.trim(),x=!0,t=!0;if(W.getProgramParameter(k,W.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,k,I,P);else{let u=ZK(W,I,"vertex"),r=ZK(W,P,"fragment");S0("WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(k,W.VALIDATE_STATUS)+`

Material Name: `+h.name+`
Material Type: `+h.type+`

Program Info Log: `+y+`
`+u+`
`+r)}else if(y!=="")j0("WebGLProgram: Program Info Log:",y);else if(n===""||i==="")t=!1;if(t)h.diagnostics={runnable:x,programLog:y,vertexShader:{log:n,prefix:V},fragmentShader:{log:i,prefix:E}}}W.deleteShader(I),W.deleteShader(P),N=new X6(W,k),L=hG(W,k)}let N;this.getUniforms=function(){if(N===void 0)A(this);return N};let L;this.getAttributes=function(){if(L===void 0)A(this);return L};let T=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=W.getProgramParameter(k,PG);return T},this.destroy=function(){Z.releaseStatesOfProgram(this),W.deleteProgram(k),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=CG++,this.cacheKey=Q,this.usedTimes=1,this.program=k,this.vertexShader=I,this.fragmentShader=P,this}var oG=0;class wK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new PK(J),Q.set(J,$);return $}}class PK{constructor(J){this.id=oG++,this.code=J,this.usedTimes=0}}function aG(J){return J===i9||J===Q7||J===$7}function rG(J,Q,$,Z,W,K){let H=new Y7,Y=new wK,X=new Set,U=[],q=new Map,F=Z.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(N){if(X.add(N),N===0)return"uv";return`uv${N}`}function k(N,L,T,h,j,l){let f=h.fog,y=j.geometry,n=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?h.environment:null,i=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,x=Q.get(N.envMap||n,i),t=G[N.type],u=Z.precision;if(N.precision!==null){if(u=Z.getMaxPrecision(N.precision),u!==N.precision)j0("WebGLProgram.getParameters:",N.precision,"not supported, using",u,"instead.")}let r=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,M0=r!==void 0?r.length:0,R0=0;if(y.morphAttributes.position!==void 0)R0=1;if(y.morphAttributes.normal!==void 0)R0=2;if(y.morphAttributes.color!==void 0)R0=3;let a,$0,k0,A0;if(t){let q0=G9[t];a=q0.vertexShader,$0=q0.fragmentShader}else{a=N.vertexShader,$0=N.fragmentShader;let q0=Y.getVertexShaderStage(N),m0=Y.getFragmentShaderStage(N);Y.update(N,q0,m0),k0=q0.id,A0=m0.id}let C0=J.getRenderTarget(),Q0=J.state.buffers.depth.getReversed(),_0=j.isInstancedMesh===!0,B0=j.isBatchedMesh===!0,T0=!!N.map,o0=!!N.matcap,n0=!!x,WJ=n0&&x.isPMREMTexture===!0,YJ=!!N.aoMap,GJ=!!N.lightMap,PJ=!!N.bumpMap&&N.wireframe===!1,KJ=!!N.normalMap,UJ=!!N.displacementMap,vJ=!!N.emissiveMap,CJ=!!N.metalnessMap,uJ=!!N.roughnessMap,S=N.anisotropy>0,cJ=N.clearcoat>0,r0=N.diffuseRoughness>0,OJ=N.dispersion>0,G0=N.retroreflectivity>0,JJ=N.iridescence>0,y0=N.sheen>0,b0=N.transmission>0,LJ=S&&!!N.anisotropyMap,B=cJ&&!!N.clearcoatMap,R=cJ&&!!N.clearcoatNormalMap,v=cJ&&!!N.clearcoatRoughnessMap,J0=r0&&!!N.diffuseRoughnessMap,o=JJ&&!!N.iridescenceMap,W0=JJ&&!!N.iridescenceThicknessMap,Y0=y0&&!!N.sheenColorMap,d=y0&&!!N.sheenRoughnessMap,s=!!N.specularMap,H0=!!N.specularColorMap,w0=!!N.specularIntensityMap,w=b0&&!!N.transmissionMap,c=b0&&!!N.thicknessMap,e=!!N.gradientMap,Z0=!!N.alphaMap,N0=N.alphaTest>0,F0=!!N.alphaHash,O0=!!N.extensions,K0=H9;if(N.toneMapped){if(C0===null||C0.isXRRenderTarget===!0)K0=J.toneMapping}let x0=WJ?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I0={shaderID:t,shaderType:N.type,shaderName:N.name,vertexShader:a,fragmentShader:$0,defines:N.defines,customVertexShaderID:k0,customFragmentShaderID:A0,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:u,batching:B0,batchingColor:B0&&j._colorsTexture!==null,instancing:_0,instancingColor:_0&&j.instanceColor!==null,instancingMorph:_0&&j.morphTexture!==null,outputColorSpace:C0===null?J.outputColorSpace:C0.isXRRenderTarget===!0?C0.texture.colorSpace:u0.workingColorSpace,alphaToCoverage:!!N.alphaToCoverage,map:T0,matcap:o0,envMap:n0,envMapMode:n0&&x.mapping,envMapPMREM:WJ,envMapMaxLod:WJ?x0.length-1:null,envMapSize:WJ?x0[0].width:null,aoMap:YJ,lightMap:GJ,bumpMap:PJ,normalMap:KJ,displacementMap:UJ,emissiveMap:vJ,normalMapObjectSpace:KJ&&N.normalMapType===wW,normalMapTangentSpace:KJ&&N.normalMapType===rQ,packedNormalMap:KJ&&N.normalMapType===rQ&&aG(N.normalMap.format),metalnessMap:CJ,roughnessMap:uJ,anisotropy:S,anisotropyMap:LJ,clearcoat:cJ,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:v,diffuseRoughness:r0,diffuseRoughnessMap:J0,dispersion:OJ,retroreflection:G0,iridescence:JJ,iridescenceMap:o,iridescenceThicknessMap:W0,sheen:y0,sheenColorMap:Y0,sheenRoughnessMap:d,specularMap:s,specularColorMap:H0,specularIntensityMap:w0,transmission:b0,transmissionMap:w,thicknessMap:c,gradientMap:e,opaque:N.transparent===!1&&N.blending===i8&&N.alphaToCoverage===!1,alphaMap:Z0,alphaTest:N0,alphaHash:F0,combine:N.combine,mapUv:T0&&O(N.map.channel),aoMapUv:YJ&&O(N.aoMap.channel),lightMapUv:GJ&&O(N.lightMap.channel),bumpMapUv:PJ&&O(N.bumpMap.channel),normalMapUv:KJ&&O(N.normalMap.channel),displacementMapUv:UJ&&O(N.displacementMap.channel),emissiveMapUv:vJ&&O(N.emissiveMap.channel),metalnessMapUv:CJ&&O(N.metalnessMap.channel),roughnessMapUv:uJ&&O(N.roughnessMap.channel),anisotropyMapUv:LJ&&O(N.anisotropyMap.channel),clearcoatMapUv:B&&O(N.clearcoatMap.channel),clearcoatNormalMapUv:R&&O(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&O(N.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J0&&O(N.diffuseRoughnessMap.channel),iridescenceMapUv:o&&O(N.iridescenceMap.channel),iridescenceThicknessMapUv:W0&&O(N.iridescenceThicknessMap.channel),sheenColorMapUv:Y0&&O(N.sheenColorMap.channel),sheenRoughnessMapUv:d&&O(N.sheenRoughnessMap.channel),specularMapUv:s&&O(N.specularMap.channel),specularColorMapUv:H0&&O(N.specularColorMap.channel),specularIntensityMapUv:w0&&O(N.specularIntensityMap.channel),transmissionMapUv:w&&O(N.transmissionMap.channel),thicknessMapUv:c&&O(N.thicknessMap.channel),alphaMapUv:Z0&&O(N.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(KJ||S),vertexNormals:!!y.attributes.normal,vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!y.attributes.uv&&(T0||Z0),fog:!!f,useFog:N.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:N.wireframe===!1&&(N.flatShading===!0||y.attributes.normal===void 0&&KJ===!1&&(N.isMeshLambertMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isMeshPhysicalMaterial)),sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:F,reversedDepthBuffer:Q0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:M0,morphTextureStride:R0,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbeGrids:l.filter((q0)=>q0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:N.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:K0,decodeVideoTexture:T0&&N.map.isVideoTexture===!0&&u0.getTransfer(N.map.colorSpace)===e0,decodeVideoTextureEmissive:vJ&&N.emissiveMap.isVideoTexture===!0&&u0.getTransfer(N.emissiveMap.colorSpace)===e0,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===K9,flipSided:N.side===yJ,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:O0&&N.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O0&&N.extensions.multiDraw===!0||B0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return I0.vertexUv1s=X.has(1),I0.vertexUv2s=X.has(2),I0.vertexUv3s=X.has(3),X.clear(),I0}function V(N){let L=[];if(N.shaderID)L.push(N.shaderID);else L.push(N.customVertexShaderID),L.push(N.customFragmentShaderID);if(N.defines!==void 0)for(let T in N.defines)L.push(T),L.push(N.defines[T]);if(N.isRawShaderMaterial===!1)E(L,N),D(L,N);return L.push(N.customProgramCacheKey),L.join()}function E(N,L){N.push(L.precision),N.push(L.outputColorSpace),N.push(L.envMapMode),N.push(L.envMapPMREM),N.push(L.envMapMaxLod),N.push(L.envMapSize),N.push(L.mapUv),N.push(L.alphaMapUv),N.push(L.lightMapUv),N.push(L.aoMapUv),N.push(L.bumpMapUv),N.push(L.normalMapUv),N.push(L.displacementMapUv),N.push(L.emissiveMapUv),N.push(L.metalnessMapUv),N.push(L.roughnessMapUv),N.push(L.anisotropyMapUv),N.push(L.clearcoatMapUv),N.push(L.clearcoatNormalMapUv),N.push(L.clearcoatRoughnessMapUv),N.push(L.diffuseRoughnessMapUv),N.push(L.iridescenceMapUv),N.push(L.iridescenceThicknessMapUv),N.push(L.sheenColorMapUv),N.push(L.sheenRoughnessMapUv),N.push(L.specularMapUv),N.push(L.specularColorMapUv),N.push(L.specularIntensityMapUv),N.push(L.transmissionMapUv),N.push(L.thicknessMapUv),N.push(L.combine),N.push(L.fogExp2),N.push(L.sizeAttenuation),N.push(L.morphTargetsCount),N.push(L.numSunLights),N.push(L.numDirLights),N.push(L.numPointLights),N.push(L.numSpotLights),N.push(L.numSpotLightMaps),N.push(L.numHemiLights),N.push(L.numRectAreaLights),N.push(L.numSunLightShadows),N.push(L.numDirLightShadows),N.push(L.numPointLightShadows),N.push(L.numSpotLightShadows),N.push(L.numSpotLightShadowsWithMaps),N.push(L.numLightProbeGrids),N.push(L.shadowMapType),N.push(L.toneMapping),N.push(L.numClippingPlanes),N.push(L.numClipIntersection),N.push(L.depthPacking)}function D(N,L){if(H.disableAll(),L.instancing)H.enable(0);if(L.instancingColor)H.enable(1);if(L.instancingMorph)H.enable(2);if(L.matcap)H.enable(3);if(L.envMap)H.enable(4);if(L.normalMapObjectSpace)H.enable(5);if(L.normalMapTangentSpace)H.enable(6);if(L.clearcoat)H.enable(7);if(L.iridescence)H.enable(8);if(L.alphaTest)H.enable(9);if(L.vertexColors)H.enable(10);if(L.vertexAlphas)H.enable(11);if(L.vertexUv1s)H.enable(12);if(L.vertexUv2s)H.enable(13);if(L.vertexUv3s)H.enable(14);if(L.vertexTangents)H.enable(15);if(L.anisotropy)H.enable(16);if(L.alphaHash)H.enable(17);if(L.batching)H.enable(18);if(L.dispersion)H.enable(19);if(L.retroreflection)H.enable(24);if(L.diffuseRoughness)H.enable(25);if(L.batchingColor)H.enable(20);if(L.gradientMap)H.enable(21);if(L.packedNormalMap)H.enable(22);if(L.vertexNormals)H.enable(23);if(N.push(H.mask),H.disableAll(),L.fog)H.enable(0);if(L.useFog)H.enable(1);if(L.flatShading)H.enable(2);if(L.logarithmicDepthBuffer)H.enable(3);if(L.reversedDepthBuffer)H.enable(4);if(L.skinning)H.enable(5);if(L.morphTargets)H.enable(6);if(L.morphNormals)H.enable(7);if(L.morphColors)H.enable(8);if(L.premultipliedAlpha)H.enable(9);if(L.shadowMapEnabled)H.enable(10);if(L.doubleSided)H.enable(11);if(L.flipSided)H.enable(12);if(L.useDepthPacking)H.enable(13);if(L.dithering)H.enable(14);if(L.transmission)H.enable(15);if(L.sheen)H.enable(16);if(L.opaque)H.enable(17);if(L.pointsUvs)H.enable(18);if(L.decodeVideoTexture)H.enable(19);if(L.decodeVideoTextureEmissive)H.enable(20);if(L.alphaToCoverage)H.enable(21);if(L.numLightProbeGrids>0)H.enable(22);if(L.hasPositionAttribute)H.enable(23);N.push(H.mask)}function z(N){let L=G[N.type],T;if(L){let h=G9[L];T=pW.clone(h.uniforms)}else T=N.uniforms;return T}function C(N,L){let T=q.get(L);if(T!==void 0)++T.usedTimes;else T=new iG(J,L,N,W),U.push(T),q.set(L,T);return T}function I(N){if(--N.usedTimes===0){let L=U.indexOf(N);U[L]=U[U.length-1],U.pop(),q.delete(N.cacheKey),N.destroy()}}function P(N){Y.remove(N)}function A(){Y.dispose()}return{getParameters:k,getProgramCacheKey:V,getUniforms:z,acquireProgram:C,releaseProgram:I,releaseShaderCache:P,programs:U,dispose:A}}function tG(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function Z(H){J.delete(H)}function W(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:W,dispose:K}}function eG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function XK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function UK(){let J=[],Q=0,$=[],Z=[],W=[];function K(){Q=0,$.length=0,Z.length=0,W.length=0}function H(G){let O=0;if(G.isInstancedMesh)O+=2;if(G.isSkinnedMesh)O+=1;return O}function Y(G,O,k,V,E,D){let z=J[Q];if(z===void 0)z={id:G.id,object:G,geometry:O,material:k,materialVariant:H(G),groupOrder:V,renderOrder:G.renderOrder,z:E,group:D},J[Q]=z;else z.id=G.id,z.object=G,z.geometry=O,z.material=k,z.materialVariant=H(G),z.groupOrder=V,z.renderOrder=G.renderOrder,z.z=E,z.group=D;return Q++,z}function X(G,O,k,V,E,D,z){if(z.reversedDepth===!0)E=-E;let C=Y(G,O,k,V,E,D);if(k.transmission>0)Z.push(C);else if(k.transparent===!0)W.push(C);else $.push(C)}function U(G,O,k,V,E,D){let z=Y(G,O,k,V,E,D);if(k.transmission>0)Z.unshift(z);else if(k.transparent===!0)W.unshift(z);else $.unshift(z)}function q(G,O){if($.length>1)$.sort(G||eG);if(Z.length>1)Z.sort(O||XK);if(W.length>1)W.sort(O||XK)}function F(){for(let G=Q,O=J.length;G<O;G++){let k=J[G];if(k.id===null)break;k.id=null,k.object=null,k.geometry=null,k.material=null,k.group=null}}return{opaque:$,transmissive:Z,transparent:W,init:K,push:X,unshift:U,finish:F,sort:q}}function J5(){let J=new WeakMap;function Q(Z,W){let K=J.get(Z),H;if(K===void 0)H=new UK,J.set(Z,[H]);else if(W>=K.length)H=new UK,K.push(H);else H=K[W];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function Q5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new p,color:new h0};break;case"SpotLight":$={position:new p,direction:new p,color:new h0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new p,color:new h0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new p,skyColor:new h0,groundColor:new h0};break;case"RectAreaLight":$={color:new h0,position:new p,halfWidth:new p,halfHeight:new p};break}return J[Q.id]=$,$}}}function $5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var Z5=0;function W5(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function K5(J){let Q=new Q5,$=$5(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},W=new p,K=new ZJ,H=new ZJ;function Y(U){let q=0,F=0,G=0,O=0,k=0,V=0,E=0,D=0,z=0,C=0,I=0,P=0,A=0,N=0,L=0,T=0;U.sort(W5);for(let j=0,l=U.length;j<l;j++){let f=U[j],y=f.color,n=f.intensity,i=f.distance,x=null;if(f.shadow&&f.shadow.map)if(f.shadow.map.texture.format===i9)x=f.shadow.map.texture;else x=f.shadow.map.depthTexture||f.shadow.map.texture;if(f.isAmbientLight)q+=y.r*n,F+=y.g*n,G+=y.b*n;else if(f.isSunLight){let t=Q.get(f);if(t.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let u=f.shadow,r=$.get(f);r.shadowIntensity=u.intensity,r.shadowBias=u.bias,r.shadowNormalBias=u.normalBias,r.shadowRadius=u.radius,r.shadowMapSize.copy(u.mapSize).multiply(u.getFrameExtents()),Z.sunShadow[k]=r,Z.sunShadowMap[k]=x;let M0=u.getViewportCount();for(let R0=0;R0<M0;R0++)Z.sunShadowMatrix[V+R0]=u.getMatrix(R0),Z.sunShadowCascade[V+R0]=u._cascadeData[R0];V+=M0,k++}Z.sun[O]=t,O++}else if(f.isDirectionalLight){let t=Q.get(f);if(t.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let u=f.shadow,r=$.get(f);r.shadowIntensity=u.intensity,r.shadowBias=u.bias,r.shadowNormalBias=u.normalBias,r.shadowRadius=u.radius,r.shadowMapSize=u.mapSize,Z.directionalShadow[E]=r,Z.directionalShadowMap[E]=x,Z.directionalShadowMatrix[E]=f.shadow.matrix,P++}Z.directional[E]=t,E++}else if(f.isSpotLight){let t=Q.get(f);t.position.setFromMatrixPosition(f.matrixWorld),t.color.copy(y).multiplyScalar(n),t.distance=i,t.coneCos=Math.cos(f.angle),t.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),t.decay=f.decay,Z.spot[z]=t;let u=f.shadow;if(f.map){if(Z.spotLightMap[L]=f.map,L++,u.updateMatrices(f),f.castShadow)T++}if(Z.spotLightMatrix[z]=u.matrix,f.castShadow){let r=$.get(f);r.shadowIntensity=u.intensity,r.shadowBias=u.bias,r.shadowNormalBias=u.normalBias,r.shadowRadius=u.radius,r.shadowMapSize=u.mapSize,Z.spotShadow[z]=r,Z.spotShadowMap[z]=x,N++}z++}else if(f.isRectAreaLight){let t=Q.get(f);t.color.copy(y).multiplyScalar(n),t.halfWidth.set(f.width*0.5,0,0),t.halfHeight.set(0,f.height*0.5,0),Z.rectArea[C]=t,C++}else if(f.isPointLight){let t=Q.get(f);if(t.color.copy(f.color).multiplyScalar(f.intensity),t.distance=f.distance,t.decay=f.decay,f.castShadow){let u=f.shadow,r=$.get(f);r.shadowIntensity=u.intensity,r.shadowBias=u.bias,r.shadowNormalBias=u.normalBias,r.shadowRadius=u.radius,r.shadowMapSize=u.mapSize,r.shadowCameraNear=u.camera.near,r.shadowCameraFar=u.camera.far,Z.pointShadow[D]=r,Z.pointShadowMap[D]=x,Z.pointShadowMatrix[D]=f.shadow.matrix,A++}Z.point[D]=t,D++}else if(f.isHemisphereLight){let t=Q.get(f);t.skyColor.copy(f.color).multiplyScalar(n),t.groundColor.copy(f.groundColor).multiplyScalar(n),Z.hemi[I]=t,I++}}if(C>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=E0.LTC_FLOAT_1,Z.rectAreaLTC2=E0.LTC_FLOAT_2;else Z.rectAreaLTC1=E0.LTC_HALF_1,Z.rectAreaLTC2=E0.LTC_HALF_2;Z.ambient[0]=q,Z.ambient[1]=F,Z.ambient[2]=G;let h=Z.hash;if(h.sunLength!==O||h.directionalLength!==E||h.pointLength!==D||h.spotLength!==z||h.rectAreaLength!==C||h.hemiLength!==I||h.numSunShadows!==k||h.numDirectionalShadows!==P||h.numPointShadows!==A||h.numSpotShadows!==N||h.numSpotMaps!==L)Z.sun.length=O,Z.directional.length=E,Z.spot.length=z,Z.rectArea.length=C,Z.point.length=D,Z.hemi.length=I,Z.sunShadow.length=k,Z.sunShadowMap.length=k,Z.sunShadowMatrix.length=V,Z.sunShadowCascade.length=V,Z.directionalShadow.length=P,Z.directionalShadowMap.length=P,Z.directionalShadowMatrix.length=P,Z.pointShadow.length=A,Z.pointShadowMap.length=A,Z.pointShadowMatrix.length=A,Z.spotShadow.length=N,Z.spotShadowMap.length=N,Z.spotLightMatrix.length=N+L-T,Z.spotLightMap.length=L,Z.numSpotLightShadowsWithMaps=T,h.sunLength=O,h.directionalLength=E,h.pointLength=D,h.spotLength=z,h.rectAreaLength=C,h.hemiLength=I,h.numSunShadows=k,h.numDirectionalShadows=P,h.numPointShadows=A,h.numSpotShadows=N,h.numSpotMaps=L,Z.version=Z5++}function X(U,q){let F=0,G=0,O=0,k=0,V=0,E=0,D=q.matrixWorldInverse;for(let z=0,C=U.length;z<C;z++){let I=U[z];if(I.isSunLight){let P=Z.sun[F];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(D),F++}else if(I.isDirectionalLight){let P=Z.directional[G];P.direction.setFromMatrixPosition(I.matrixWorld),W.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(W),P.direction.transformDirection(D),G++}else if(I.isSpotLight){let P=Z.spot[k];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(D),P.direction.setFromMatrixPosition(I.matrixWorld),W.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(W),P.direction.transformDirection(D),k++}else if(I.isRectAreaLight){let P=Z.rectArea[V];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(D),H.identity(),K.copy(I.matrixWorld),K.premultiply(D),H.extractRotation(K),P.halfWidth.set(I.width*0.5,0,0),P.halfHeight.set(0,I.height*0.5,0),P.halfWidth.applyMatrix4(H),P.halfHeight.applyMatrix4(H),V++}else if(I.isPointLight){let P=Z.point[O];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(D),O++}else if(I.isHemisphereLight){let P=Z.hemi[E];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(D),E++}}}return{setup:Y,setupView:X,state:Z}}function GK(J){let Q=new K5(J),$=[],Z=[],W=[];function K(F){q.camera=F,$.length=0,Z.length=0,W.length=0}function H(F){if(F.isLightProbeGrid)W.push(F);else $.push(F)}function Y(F){Z.push(F)}function X(){Q.setup($),W.sort((F,G)=>F.priority-G.priority||F.id-G.id)}function U(F){Q.setupView($,F)}let q={lightsArray:$,shadowsArray:Z,lightProbeGridArray:W,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:q,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function H5(J){let Q=new WeakMap;function $(W,K=0){let H=Q.get(W),Y;if(H===void 0)Y=new GK(J),Q.set(W,[Y]);else if(K>=H.length)Y=new GK(J),H.push(Y);else Y=H[K];return Y}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var Y5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X5=`uniform sampler2D shadow_pass;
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
}`,U5=[new p(1,0,0),new p(-1,0,0),new p(0,1,0),new p(0,-1,0),new p(0,0,1),new p(0,0,-1)],G5=[new p(0,-1,0),new p(0,-1,0),new p(0,0,1),new p(0,0,-1),new p(0,-1,0),new p(0,-1,0)],NK=new ZJ,H6=new p,S$=new p;function N5(J,Q,$){let Z=new A8,W=new g0,K=new g0,H=new HJ,Y=new E$,X=new F$,U={},q=$.maxTextureSize,F={[P8]:yJ,[yJ]:P8,[K9]:K9},G=new z9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new g0},radius:{value:4}},vertexShader:Y5,fragmentShader:X5}),O=G.clone();O.defines.HORIZONTAL_PASS=1;let k=new SJ;k.setAttribute("position",new W9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let V=new lJ(k,G),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=s8;let D=this.type;this.render=function(A,N,L){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(A.length===0)return;if(this.type===pZ)j0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=s8;let T=J.getRenderTarget(),h=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),l=J.state;if(l.setBlending(u9),l.buffers.depth.getReversed()===!0)l.buffers.color.setClear(0,0,0,0);else l.buffers.color.setClear(1,1,1,1);l.buffers.depth.setTest(!0),l.setScissorTest(!1);let f=D!==this.type;if(f)N.traverse(function(y){if(y.material)if(Array.isArray(y.material))y.material.forEach((n)=>n.needsUpdate=!0);else y.material.needsUpdate=!0});for(let y=0,n=A.length;y<n;y++){let i=A[y],x=i.shadow;if(x===void 0){j0("WebGLShadowMap:",i,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;W.copy(x.mapSize);let t=x.getFrameExtents();if(W.multiply(t),K.copy(x.mapSize),W.x>q||W.y>q){if(W.x>q)K.x=Math.floor(q/t.x),W.x=K.x*t.x,x.mapSize.x=K.x;if(W.y>q)K.y=Math.floor(q/t.y),W.y=K.y*t.y,x.mapSize.y=K.y}let u=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=u,x.map===null||f===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===w8){if(i.isPointLight){j0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new mJ(W.x,W.y,{format:i9,type:X9,minFilter:pJ,magFilter:pJ,generateMipmaps:!1}),x.map.texture.name=i.name+".shadowMap",x.map.depthTexture=new y9(W.x,W.y,Y9),x.map.depthTexture.name=i.name+".shadowMapDepth",x.map.depthTexture.format=s9,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=AJ,x.map.depthTexture.magFilter=AJ}else{if(i.isPointLight)x.map=new I7(W.x),x.map.depthTexture=new D7(W.x,j9);else x.map=new mJ(W.x,W.y),x.map.depthTexture=new y9(W.x,W.y,j9);if(x.map.depthTexture.name=i.name+".shadowMap",x.map.depthTexture.format=s9,this.type===s8)x.map.depthTexture.compareFunction=u?Q$:J$,x.map.depthTexture.minFilter=pJ,x.map.depthTexture.magFilter=pJ;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=AJ,x.map.depthTexture.magFilter=AJ}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==W.x||x.map.height!==W.y))x.map.setSize(W.x,W.y);let r=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(i.isPointLight!==!0)x.updateMatrices(i,L);let M0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:L.layers;for(let R0=0;R0<r;R0++){let a=x.getCamera(R0);if(i.isPointLight){let{camera:$0,matrix:k0}=x,A0=i.distance||$0.far;if(A0!==$0.far)$0.far=A0,$0.updateProjectionMatrix();H6.setFromMatrixPosition(i.matrixWorld),$0.position.copy(H6),S$.copy($0.position),S$.add(U5[R0]),$0.up.copy(G5[R0]),$0.lookAt(S$),$0.updateMatrixWorld(),k0.makeTranslation(-H6.x,-H6.y,-H6.z),NK.multiplyMatrices($0.projectionMatrix,$0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(NK,$0.coordinateSystem,$0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,R0),J.clear();else{if(R0===0)J.setRenderTarget(x.map),J.clear();let $0=x.getViewport(R0);H.set(K.x*$0.x,K.y*$0.y,K.x*$0.z,K.y*$0.w),l.viewport(H)}Z=x.getFrustum(R0),I(N,L,a,i,M0,this.type)}if(x.isPointLightShadow!==!0&&this.type===w8)z(x,L);x.needsUpdate=!1}D=this.type,E.needsUpdate=!1,J.setRenderTarget(T,h,j)};function z(A,N){let L=Q.update(V);if(G.defines.VSM_SAMPLES!==A.blurSamples)G.defines.VSM_SAMPLES=A.blurSamples,O.defines.VSM_SAMPLES=A.blurSamples,G.needsUpdate=!0,O.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new mJ(W.x,W.y,{format:i9,type:X9});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);G.uniforms.shadow_pass.value=A.map.depthTexture,G.uniforms.resolution.value.set(A.map.width,A.map.height),G.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(N,null,L,G,V,null),O.uniforms.shadow_pass.value=A.mapPass.texture,O.uniforms.resolution.value.set(A.map.width,A.map.height),O.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(N,null,L,O,V,null)}function C(A,N,L,T){let h=null,j=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(j!==void 0)h=j;else if(h=L.isPointLight===!0?X:Y,J.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let l=h.uuid,f=N.uuid,y=U[l];if(y===void 0)y={},U[l]=y;let n=y[f];if(n===void 0)n=h.clone(),y[f]=n,N.addEventListener("dispose",P);h=n}if(h.visible=N.visible,h.wireframe=N.wireframe,T===w8)h.side=N.shadowSide!==null?N.shadowSide:N.side;else h.side=N.shadowSide!==null?N.shadowSide:F[N.side];if(h.alphaMap=N.alphaMap,h.alphaTest=N.alphaToCoverage===!0?0.5:N.alphaTest,h.map=N.map,h.clipShadows=N.clipShadows,h.clippingPlanes=N.clippingPlanes,h.clipIntersection=N.clipIntersection,h.displacementMap=N.displacementMap,h.displacementScale=N.displacementScale,h.displacementBias=N.displacementBias,h.wireframeLinewidth=N.wireframeLinewidth,h.linewidth=N.linewidth,L.isPointLight===!0&&h.isMeshDistanceMaterial===!0){let l=J.properties.get(h);l.light=L}return h}function I(A,N,L,T,h,j){if(A.visible===!1)return;if(A.layers.test(h)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&j===w8)&&(!A.frustumCulled||A.intersectsFrustum(Z))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let y=Q.update(A),n=A.material;if(Array.isArray(n)){let i=y.groups;for(let x=0,t=i.length;x<t;x++){let u=i[x],r=n[u.materialIndex];if(r&&r.visible){let M0=C(A,r,T,j);A.onBeforeShadow(J,A,N,L,y,M0,u),J.renderBufferDirect(L,null,y,M0,A,u),A.onAfterShadow(J,A,N,L,y,M0,u)}}}else if(n.visible){let i=C(A,n,T,j);A.onBeforeShadow(J,A,N,L,y,i,null),J.renderBufferDirect(L,null,y,i,A,null),A.onAfterShadow(J,A,N,L,y,i,null)}}}let f=A.children;for(let y=0,n=f.length;y<n;y++)I(f[y],N,L,T,h,j)}function P(A){A.target.removeEventListener("dispose",P);for(let L in U){let T=U[L],h=A.target.uuid;if(h in T)T[h].dispose(),delete T[h]}}}function q5(J,Q){function $(){let w=!1,c=new HJ,e=null,Z0=new HJ(0,0,0,0);return{setMask:function(N0){if(e!==N0&&!w)J.colorMask(N0,N0,N0,N0),e=N0},setLocked:function(N0){w=N0},setClear:function(N0,F0,O0,K0,x0){if(x0===!0)N0*=K0,F0*=K0,O0*=K0;if(c.set(N0,F0,O0,K0),Z0.equals(c)===!1)J.clearColor(N0,F0,O0,K0),Z0.copy(c)},reset:function(){w=!1,e=null,Z0.set(-1,0,0,0)}}}function Z(){let w=!1,c=!1,e=null,Z0=null,N0=null;return{setReversed:function(F0){if(c!==F0){let O0=Q.get("EXT_clip_control");if(F0)O0.clipControlEXT(O0.LOWER_LEFT_EXT,O0.ZERO_TO_ONE_EXT);else O0.clipControlEXT(O0.LOWER_LEFT_EXT,O0.NEGATIVE_ONE_TO_ONE_EXT);c=F0;let K0=N0;N0=null,this.setClear(K0)}},getReversed:function(){return c},setTest:function(F0){if(F0)Q0(J.DEPTH_TEST);else _0(J.DEPTH_TEST)},setMask:function(F0){if(e!==F0&&!w)J.depthMask(F0),e=F0},setFunc:function(F0){if(c)F0=fW[F0];if(Z0!==F0){switch(F0){case YW:J.depthFunc(J.NEVER);break;case XW:J.depthFunc(J.ALWAYS);break;case UW:J.depthFunc(J.LESS);break;case HQ:J.depthFunc(J.LEQUAL);break;case GW:J.depthFunc(J.EQUAL);break;case NW:J.depthFunc(J.GEQUAL);break;case qW:J.depthFunc(J.GREATER);break;case EW:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Z0=F0}},setLocked:function(F0){w=F0},setClear:function(F0){if(N0!==F0){if(N0=F0,c)F0=1-F0;J.clearDepth(F0)}},reset:function(){w=!1,e=null,Z0=null,N0=null,c=!1}}}function W(){let w=!1,c=null,e=null,Z0=null,N0=null,F0=null,O0=null,K0=null,x0=null;return{setTest:function(I0){if(!w)if(I0)Q0(J.STENCIL_TEST);else _0(J.STENCIL_TEST)},setMask:function(I0){if(c!==I0&&!w)J.stencilMask(I0),c=I0},setFunc:function(I0,q0,m0){if(e!==I0||Z0!==q0||N0!==m0)J.stencilFunc(I0,q0,m0),e=I0,Z0=q0,N0=m0},setOp:function(I0,q0,m0){if(F0!==I0||O0!==q0||K0!==m0)J.stencilOp(I0,q0,m0),F0=I0,O0=q0,K0=m0},setLocked:function(I0){w=I0},setClear:function(I0){if(x0!==I0)J.clearStencil(I0),x0=I0},reset:function(){w=!1,c=null,e=null,Z0=null,N0=null,F0=null,O0=null,K0=null,x0=null}}}let K=new $,H=new Z,Y=new W,X={},U=new WeakMap,q={},F={},G={},O=new WeakMap,k=[],V=null,E=!1,D=null,z=null,C=null,I=null,P=null,A=null,N=null,L=new h0(0,0,0),T=0,h=!1,j=null,l=null,f=null,y=null,n=null,i=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,t=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(u)[1]),x=t>=1;else if(u.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),x=t>=2;let r=null,M0={},R0=J.getParameter(J.SCISSOR_BOX),a=J.getParameter(J.VIEWPORT),$0=new HJ().fromArray(R0),k0=new HJ().fromArray(a);function A0(w,c,e,Z0){let N0=new Uint8Array(4),F0=J.createTexture();J.bindTexture(w,F0),J.texParameteri(w,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(w,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let O0=0;O0<e;O0++)if(w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texImage3D(c,0,J.RGBA,1,1,Z0,0,J.RGBA,J.UNSIGNED_BYTE,N0);else J.texImage2D(c+O0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,N0);return F0}let C0={};C0[J.TEXTURE_2D]=A0(J.TEXTURE_2D,J.TEXTURE_2D,1),C0[J.TEXTURE_CUBE_MAP]=A0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),C0[J.TEXTURE_2D_ARRAY]=A0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),C0[J.TEXTURE_3D]=A0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),Q0(J.DEPTH_TEST),H.setFunc(HQ),KJ(!1),UJ($Q),Q0(J.CULL_FACE),GJ(u9);function Q0(w){if(q[w]!==!0)J.enable(w),q[w]=!0}function _0(w){if(q[w]!==!1)J.disable(w),q[w]=!1}function B0(w,c){if(w===J.FRAMEBUFFER){if(G[J.DRAW_FRAMEBUFFER]===c&&G[J.READ_FRAMEBUFFER]===c)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,c),G[J.DRAW_FRAMEBUFFER]=c,G[J.READ_FRAMEBUFFER]=c,!0}if(G[w]===c)return!1;return J.bindFramebuffer(w,c),G[w]=c,!0}function T0(w){if(w===J.FRAMEBUFFER)w=J.DRAW_FRAMEBUFFER;return G[w]||null}function o0(w,c){let e=k,Z0=!1;if(w){if(e=O.get(c),e===void 0)e=[],O.set(c,e);let N0=w.textures;if(e.length!==N0.length||e[0]!==J.COLOR_ATTACHMENT0){for(let F0=0,O0=N0.length;F0<O0;F0++)e[F0]=J.COLOR_ATTACHMENT0+F0;e.length=N0.length,Z0=!0}}else if(e[0]!==J.BACK)e[0]=J.BACK,Z0=!0;if(Z0)J.drawBuffers(e)}function n0(w){if(V!==w)return J.useProgram(w),V=w,!0;return!1}let WJ={[C8]:J.FUNC_ADD,[lZ]:J.FUNC_SUBTRACT,[dZ]:J.FUNC_REVERSE_SUBTRACT};WJ[uZ]=J.MIN,WJ[cZ]=J.MAX;let YJ={[nZ]:J.ZERO,[sZ]:J.ONE,[iZ]:J.SRC_COLOR,[aZ]:J.SRC_ALPHA,[$W]:J.SRC_ALPHA_SATURATE,[JW]:J.DST_COLOR,[tZ]:J.DST_ALPHA,[oZ]:J.ONE_MINUS_SRC_COLOR,[rZ]:J.ONE_MINUS_SRC_ALPHA,[QW]:J.ONE_MINUS_DST_COLOR,[eZ]:J.ONE_MINUS_DST_ALPHA,[ZW]:J.CONSTANT_COLOR,[WW]:J.ONE_MINUS_CONSTANT_COLOR,[KW]:J.CONSTANT_ALPHA,[HW]:J.ONE_MINUS_CONSTANT_ALPHA};function GJ(w,c,e,Z0,N0,F0,O0,K0,x0,I0){if(w===u9){if(E===!0)_0(J.BLEND),E=!1;return}if(E===!1)Q0(J.BLEND),E=!0;if(w!==mZ){if(w!==D||I0!==h){if(z!==C8||P!==C8)J.blendEquation(J.FUNC_ADD),z=C8,P=C8;if(I0)switch(w){case i8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case ZQ:J.blendFunc(J.ONE,J.ONE);break;case WQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case KQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:S0("WebGLState: Invalid blending: ",w);break}else switch(w){case i8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case ZQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case WQ:S0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case KQ:S0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:S0("WebGLState: Invalid blending: ",w);break}C=null,I=null,A=null,N=null,L.set(0,0,0),T=0,D=w,h=I0}return}if(N0=N0||c,F0=F0||e,O0=O0||Z0,c!==z||N0!==P)J.blendEquationSeparate(WJ[c],WJ[N0]),z=c,P=N0;if(e!==C||Z0!==I||F0!==A||O0!==N)J.blendFuncSeparate(YJ[e],YJ[Z0],YJ[F0],YJ[O0]),C=e,I=Z0,A=F0,N=O0;if(K0.equals(L)===!1||x0!==T)J.blendColor(K0.r,K0.g,K0.b,x0),L.copy(K0),T=x0;D=w,h=!1}function PJ(w,c){w.side===K9?_0(J.CULL_FACE):Q0(J.CULL_FACE);let e=w.side===yJ;if(c)e=!e;KJ(e),w.blending===i8&&w.transparent===!1?GJ(u9):GJ(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),H.setFunc(w.depthFunc),H.setTest(w.depthTest),H.setMask(w.depthWrite),K.setMask(w.colorWrite);let Z0=w.stencilWrite;if(Y.setTest(Z0),Z0)Y.setMask(w.stencilWriteMask),Y.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),Y.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass);CJ(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?Q0(J.SAMPLE_ALPHA_TO_COVERAGE):_0(J.SAMPLE_ALPHA_TO_COVERAGE)}function KJ(w){if(j!==w){if(w)J.frontFace(J.CW);else J.frontFace(J.CCW);j=w}}function UJ(w){if(w!==xZ){if(Q0(J.CULL_FACE),w!==l)if(w===$Q)J.cullFace(J.BACK);else if(w===gZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else _0(J.CULL_FACE);l=w}function vJ(w){if(w!==f){if(x)J.lineWidth(w);f=w}}function CJ(w,c,e){if(w){if(Q0(J.POLYGON_OFFSET_FILL),y!==c||n!==e){if(y=c,n=e,H.getReversed())c=-c,e=-e;J.polygonOffset(c,e)}}else _0(J.POLYGON_OFFSET_FILL)}function uJ(w){if(w)Q0(J.SCISSOR_TEST);else _0(J.SCISSOR_TEST)}function S(w){if(w===void 0)w=J.TEXTURE0+i-1;if(r!==w)J.activeTexture(w),r=w}function cJ(w,c,e){if(e===void 0)if(r===null)e=J.TEXTURE0+i-1;else e=r;let Z0=M0[e];if(Z0===void 0)Z0={type:void 0,texture:void 0},M0[e]=Z0;if(Z0.type!==w||Z0.texture!==c){if(r!==e)J.activeTexture(e),r=e;J.bindTexture(w,c||C0[w]),Z0.type=w,Z0.texture=c}}function r0(){let w=M0[r];if(w!==void 0&&w.type!==void 0)J.bindTexture(w.type,null),w.type=void 0,w.texture=void 0}function OJ(){try{J.compressedTexImage2D(...arguments)}catch(w){S0("WebGLState:",w)}}function G0(){try{J.compressedTexImage3D(...arguments)}catch(w){S0("WebGLState:",w)}}function JJ(){try{J.texSubImage2D(...arguments)}catch(w){S0("WebGLState:",w)}}function y0(){try{J.texSubImage3D(...arguments)}catch(w){S0("WebGLState:",w)}}function b0(){try{J.compressedTexSubImage2D(...arguments)}catch(w){S0("WebGLState:",w)}}function LJ(){try{J.compressedTexSubImage3D(...arguments)}catch(w){S0("WebGLState:",w)}}function B(){try{J.texStorage2D(...arguments)}catch(w){S0("WebGLState:",w)}}function R(){try{J.texStorage3D(...arguments)}catch(w){S0("WebGLState:",w)}}function v(){try{J.texImage2D(...arguments)}catch(w){S0("WebGLState:",w)}}function J0(){try{J.texImage3D(...arguments)}catch(w){S0("WebGLState:",w)}}function o(w){if(F[w]!==void 0)return F[w];else return J.getParameter(w)}function W0(w,c){if(F[w]!==c)J.pixelStorei(w,c),F[w]=c}function Y0(w){if($0.equals(w)===!1)J.scissor(w.x,w.y,w.z,w.w),$0.copy(w)}function d(w){if(k0.equals(w)===!1)J.viewport(w.x,w.y,w.z,w.w),k0.copy(w)}function s(w,c){let e=U.get(c);if(e===void 0)e=new WeakMap,U.set(c,e);let Z0=e.get(w);if(Z0===void 0)Z0=J.getUniformBlockIndex(c,w.name),J.uniformBlockBinding(c,Z0,Z0),e.set(w,Z0)}function H0(w,c,e){let N0=U.get(c).get(w);if(X[N0]!==e)J.bindBufferBase(J.UNIFORM_BUFFER,N0,e),X[N0]=e}function w0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),q={},F={},r=null,M0={},G={},X={},O=new WeakMap,k=[],V=null,E=!1,D=null,z=null,C=null,I=null,P=null,A=null,N=null,L=new h0(0,0,0),T=0,h=!1,j=null,l=null,f=null,y=null,n=null,$0.set(0,0,J.canvas.width,J.canvas.height),k0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:Q0,disable:_0,bindFramebuffer:B0,getBoundFramebuffer:T0,drawBuffers:o0,useProgram:n0,setBlending:GJ,setMaterial:PJ,setFlipSided:KJ,setCullFace:UJ,setLineWidth:vJ,setPolygonOffset:CJ,setScissorTest:uJ,activeTexture:S,bindTexture:cJ,unbindTexture:r0,compressedTexImage2D:OJ,compressedTexImage3D:G0,texImage2D:v,texImage3D:J0,pixelStorei:W0,getParameter:o,updateUBOMapping:s,uniformBlockBinding:H0,texStorage2D:B,texStorage3D:R,texSubImage2D:JJ,texSubImage3D:y0,compressedTexSubImage2D:b0,compressedTexSubImage3D:LJ,scissor:Y0,viewport:d,reset:w0}}function E5(J,Q,$,Z,W,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new g0,q=new WeakMap,F=new Set,G,O=new WeakMap,k=new Set,V=new FinalizationRegistry((B)=>k.delete(B)),E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(B){}function D(B,R){return E?new OffscreenCanvas(B,R):z8("canvas")}function z(B,R,v){let J0=1,o=LJ(B);if(o.width>v||o.height>v)J0=v/Math.max(o.width,o.height);if(J0<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let W0=Math.floor(J0*o.width),Y0=Math.floor(J0*o.height);if(G===void 0)G=D(W0,Y0);let d=R?D(W0,Y0):G;return d.width=W0,d.height=Y0,d.getContext("2d").drawImage(B,0,0,W0,Y0),j0("WebGLRenderer: Texture has been resized from ("+o.width+"x"+o.height+") to ("+W0+"x"+Y0+")."),d}else{if("data"in B)j0("WebGLRenderer: Image in DataTexture is too big ("+o.width+"x"+o.height+").");return B}return B}function C(B){if(B.type===Y9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return B.generateMipmaps}function I(B){J.generateMipmap(B)}function P(B){if(B.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(B.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(B,R,v,J0,o,W0=!1){if(B!==null){if(J[B]!==void 0)return J[B];j0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Y0;if(J0){if(Y0=Q.get("EXT_texture_norm16"),!Y0)j0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let d=R;if(R===J.RED){if(v===J.FLOAT)d=J.R32F;if(v===J.HALF_FLOAT)d=J.R16F;if(v===J.UNSIGNED_BYTE)d=J.R8;if(v===J.UNSIGNED_SHORT&&Y0)d=Y0.R16_EXT;if(v===J.SHORT&&Y0)d=Y0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(v===J.UNSIGNED_BYTE)d=J.R8UI;if(v===J.UNSIGNED_SHORT)d=J.R16UI;if(v===J.UNSIGNED_INT)d=J.R32UI;if(v===J.BYTE)d=J.R8I;if(v===J.SHORT)d=J.R16I;if(v===J.INT)d=J.R32I}if(R===J.RG){if(v===J.FLOAT)d=J.RG32F;if(v===J.HALF_FLOAT)d=J.RG16F;if(v===J.UNSIGNED_BYTE)d=J.RG8;if(v===J.UNSIGNED_SHORT&&Y0)d=Y0.RG16_EXT;if(v===J.SHORT&&Y0)d=Y0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(v===J.UNSIGNED_BYTE)d=J.RG8UI;if(v===J.UNSIGNED_SHORT)d=J.RG16UI;if(v===J.UNSIGNED_INT)d=J.RG32UI;if(v===J.BYTE)d=J.RG8I;if(v===J.SHORT)d=J.RG16I;if(v===J.INT)d=J.RG32I}if(R===J.RGB_INTEGER){if(v===J.UNSIGNED_BYTE)d=J.RGB8UI;if(v===J.UNSIGNED_SHORT)d=J.RGB16UI;if(v===J.UNSIGNED_INT)d=J.RGB32UI;if(v===J.BYTE)d=J.RGB8I;if(v===J.SHORT)d=J.RGB16I;if(v===J.INT)d=J.RGB32I}if(R===J.RGBA_INTEGER){if(v===J.UNSIGNED_BYTE)d=J.RGBA8UI;if(v===J.UNSIGNED_SHORT)d=J.RGBA16UI;if(v===J.UNSIGNED_INT)d=J.RGBA32UI;if(v===J.BYTE)d=J.RGBA8I;if(v===J.SHORT)d=J.RGBA16I;if(v===J.INT)d=J.RGBA32I}if(R===J.RGB){if(v===J.UNSIGNED_SHORT&&Y0)d=Y0.RGB16_EXT;if(v===J.SHORT&&Y0)d=Y0.RGB16_SNORM_EXT;if(v===J.UNSIGNED_INT_5_9_9_9_REV)d=J.RGB9_E5;if(v===J.UNSIGNED_INT_10F_11F_11F_REV)d=J.R11F_G11F_B10F}if(R===J.RGBA){let s=W0?eQ:u0.getTransfer(o);if(v===J.FLOAT)d=J.RGBA32F;if(v===J.HALF_FLOAT)d=J.RGBA16F;if(v===J.UNSIGNED_BYTE)d=s===e0?J.SRGB8_ALPHA8:J.RGBA8;if(v===J.UNSIGNED_SHORT&&Y0)d=Y0.RGBA16_EXT;if(v===J.SHORT&&Y0)d=Y0.RGBA16_SNORM_EXT;if(v===J.UNSIGNED_SHORT_4_4_4_4)d=J.RGBA4;if(v===J.UNSIGNED_SHORT_5_5_5_1)d=J.RGB5_A1}if(d===J.R16F||d===J.R32F||d===J.RG16F||d===J.RG32F||d===J.RGBA16F||d===J.RGBA32F)Q.get("EXT_color_buffer_float");return d}function N(B,R){let v;if(B){if(R===null||R===j9||R===n9)v=J.DEPTH24_STENCIL8;else if(R===Y9)v=J.DEPTH32F_STENCIL8;else if(R===r8)v=J.DEPTH24_STENCIL8,j0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===j9||R===n9)v=J.DEPTH_COMPONENT24;else if(R===Y9)v=J.DEPTH_COMPONENT32F;else if(R===r8)v=J.DEPTH_COMPONENT16;return v}function L(B,R){if(C(B)===!0||B.isFramebufferTexture&&B.minFilter!==AJ&&B.minFilter!==pJ)return Math.log2(Math.max(R.width,R.height))+1;else if(B.mipmaps.length>0)return B.mipmaps.length;else if(B.isCompressedTexture&&Array.isArray(B.image))return R.mipmaps.length;else return 1}function T(B){let R=new WeakRef(B);Z.get(B).__ref=R,k.add(R),V.register(B,R,R)}function h(B){let R=Z.get(B).__ref;if(R===void 0)return;k.delete(R),V.unregister(R)}function j(B){f(B.target)}function l(B){y(B.target)}function f(B){if(B.removeEventListener("dispose",j),h(B),i(B),B.isVideoTexture)q.delete(B);if(B.isHTMLTexture)F.delete(B)}function y(B){B.removeEventListener("dispose",l),h(B),t(B)}function n(){for(let B of k){let R=B.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)y(R);else f(R)}k.clear(),F.clear()}function i(B){let R=Z.get(B);if(R.__webglInit===void 0)return;let v=B.source,J0=O.get(v);if(J0){let o=J0[R.__cacheKey];if(o.usedTimes--,o.usedTimes===0)x(B);if(Object.keys(J0).length===0)O.delete(v)}Z.remove(B)}function x(B){let R=Z.get(B);J.deleteTexture(R.__webglTexture);let v=B.source,J0=O.get(v);delete J0[R.__cacheKey],H.memory.textures--}function t(B){let R=Z.get(B);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let v=B.depthTexture;if(v&&v.renderTarget===B)f(v);if(B.isWebGLCubeRenderTarget)for(let o=0;o<6;o++){if(Array.isArray(R.__webglFramebuffer[o]))for(let W0=0;W0<R.__webglFramebuffer[o].length;W0++)J.deleteFramebuffer(R.__webglFramebuffer[o][W0]);else J.deleteFramebuffer(R.__webglFramebuffer[o]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[o])}else{if(Array.isArray(R.__webglFramebuffer))for(let o=0;o<R.__webglFramebuffer.length;o++)J.deleteFramebuffer(R.__webglFramebuffer[o]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let o=0;o<R.__webglColorRenderbuffer.length;o++)if(R.__webglColorRenderbuffer[o])J.deleteRenderbuffer(R.__webglColorRenderbuffer[o])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let J0=B.textures;for(let o=0,W0=J0.length;o<W0;o++){let Y0=Z.get(J0[o]);if(Y0.__webglTexture)J.deleteTexture(Y0.__webglTexture),H.memory.textures--;Z.remove(J0[o])}Z.remove(B)}let u=0;function r(){u=0}function M0(){return u}function R0(B){u=B}function a(){let B=u;if(B>=W.maxTextures)j0("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+W.maxTextures);return u+=1,B}function $0(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function k0(B,R){let v=Z.get(B);if(B.isVideoTexture)y0(B);if(B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&v.__version!==B.version){let J0=B.image;if(J0===null)j0("WebGLRenderer: Texture marked for update but no image data found.");else if(J0.complete===!1)j0("WebGLRenderer: Texture marked for update but image is incomplete");else{GJ(v,B,R);return}}else if(B.isExternalTexture)v.__webglTexture=B.sourceTexture?B.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,v.__webglTexture,J.TEXTURE0+R)}function A0(B,R){let v=Z.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&v.__version!==B.version){GJ(v,B,R);return}else if(B.isExternalTexture)v.__webglTexture=B.sourceTexture?B.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,v.__webglTexture,J.TEXTURE0+R)}function C0(B,R){let v=Z.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&v.__version!==B.version){GJ(v,B,R);return}$.bindTexture(J.TEXTURE_3D,v.__webglTexture,J.TEXTURE0+R)}function Q0(B,R){let v=Z.get(B);if(B.version>0&&v.__version!==B.version){PJ(v,B,R);return}$.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+R)}let _0={[i6]:J.REPEAT,[o6]:J.CLAMP_TO_EDGE,[RW]:J.MIRRORED_REPEAT},B0={[AJ]:J.NEAREST,[a6]:J.NEAREST_MIPMAP_NEAREST,[FQ]:J.NEAREST_MIPMAP_LINEAR,[pJ]:J.LINEAR,[kW]:J.LINEAR_MIPMAP_NEAREST,[_8]:J.LINEAR_MIPMAP_LINEAR},T0={[PW]:J.NEVER,[$$]:J.ALWAYS,[CW]:J.LESS,[J$]:J.LEQUAL,[_W]:J.EQUAL,[Q$]:J.GEQUAL,[TW]:J.GREATER,[SW]:J.NOTEQUAL};function o0(B,R){let{magFilter:v,minFilter:J0}=R;if(R.type===Y9&&R.format!==s9&&R.format!==M9&&Q.has("OES_texture_float_linear")===!1){if(v!==AJ||J0!==AJ&&J0!==a6)Z9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");v=AJ,J0=J0!==AJ&&J0!==pJ&&R.mipmaps.length>0?a6:AJ}if(J.texParameteri(B,J.TEXTURE_WRAP_S,_0[R.wrapS]),J.texParameteri(B,J.TEXTURE_WRAP_T,_0[R.wrapT]),B===J.TEXTURE_3D||B===J.TEXTURE_2D_ARRAY)J.texParameteri(B,J.TEXTURE_WRAP_R,_0[R.wrapR]);if(J.texParameteri(B,J.TEXTURE_MAG_FILTER,B0[v]),J.texParameteri(B,J.TEXTURE_MIN_FILTER,B0[J0]),R.compareFunction)J.texParameteri(B,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(B,J.TEXTURE_COMPARE_FUNC,T0[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===AJ)return;if(R.minFilter!==FQ&&R.minFilter!==_8)return;if(R.type===Y9&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||Z.get(R).__currentAnisotropy){let o=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(B,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,W.getMaxAnisotropy())),Z.get(R).__currentAnisotropy=R.anisotropy}}}function n0(B,R){let v=!1;if(B.__webglInit===void 0)B.__webglInit=!0,R.addEventListener("dispose",j),T(R);let J0=R.source,o=O.get(J0);if(o===void 0)o={},O.set(J0,o);let W0=$0(R);if(W0!==B.__cacheKey){if(o[W0]===void 0)o[W0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,v=!0;o[W0].usedTimes++;let Y0=o[B.__cacheKey];if(Y0!==void 0){if(o[B.__cacheKey].usedTimes--,Y0.usedTimes===0)x(R)}B.__cacheKey=W0,B.__webglTexture=o[W0].texture}return v}function WJ(B,R,v){return Math.floor(Math.floor(B/v)/R)}function YJ(B,R,v,J0){let W0=B.updateRanges;if(W0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,v,J0,R.data);else{W0.sort((w0,w)=>w0.start-w.start);let Y0=0;for(let w0=1;w0<W0.length;w0++){let w=W0[Y0],c=W0[w0],e=w.start+w.count,Z0=WJ(c.start,R.width,4),N0=WJ(w.start,R.width,4);if(c.start<=e+1&&Z0===N0&&WJ(c.start+c.count-1,R.width,4)===Z0)w.count=Math.max(w.count,c.start+c.count-w.start);else++Y0,W0[Y0]=c}W0.length=Y0+1;let d=$.getParameter(J.UNPACK_ROW_LENGTH),s=$.getParameter(J.UNPACK_SKIP_PIXELS),H0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let w0=0,w=W0.length;w0<w;w0++){let c=W0[w0],e=Math.floor(c.start/4),Z0=Math.ceil(c.count/4),N0=e%R.width,F0=Math.floor(e/R.width),O0=Z0,K0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,N0),$.pixelStorei(J.UNPACK_SKIP_ROWS,F0),$.texSubImage2D(J.TEXTURE_2D,0,N0,F0,O0,1,v,J0,R.data)}B.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,d),$.pixelStorei(J.UNPACK_SKIP_PIXELS,s),$.pixelStorei(J.UNPACK_SKIP_ROWS,H0)}}function GJ(B,R,v){let J0=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)J0=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)J0=J.TEXTURE_3D;let o=n0(B,R),W0=R.source;$.bindTexture(J0,B.__webglTexture,J.TEXTURE0+v);let Y0=Z.get(W0);if(W0.version!==Y0.__version||o===!0){if($.activeTexture(J.TEXTURE0+v),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let K0=u0.getPrimaries(u0.workingColorSpace),x0=R.colorSpace===o9?null:u0.getPrimaries(R.colorSpace),I0=R.colorSpace===o9||K0===x0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,I0)}$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let s=z(R.image,!1,W.maxTextureSize);s=b0(R,s);let H0=K.convert(R.format,R.colorSpace),w0=K.convert(R.type),w=A(R.internalFormat,H0,w0,R.normalized,R.colorSpace,R.isVideoTexture);o0(J0,R);let c,e=R.mipmaps,Z0=R.isVideoTexture!==!0,N0=Y0.__version===void 0||o===!0,F0=W0.dataReady,O0=L(R,s);if(R.isDepthTexture){if(w=N(R.format===M9,R.type),N0)if(Z0)$.texStorage2D(J.TEXTURE_2D,1,w,s.width,s.height);else $.texImage2D(J.TEXTURE_2D,0,w,s.width,s.height,0,H0,w0,null)}else if(R.isDataTexture)if(e.length>0){if(Z0&&N0)$.texStorage2D(J.TEXTURE_2D,O0,w,e[0].width,e[0].height);for(let K0=0,x0=e.length;K0<x0;K0++)if(c=e[K0],Z0){if(F0)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,c.width,c.height,H0,w0,c.data)}else $.texImage2D(J.TEXTURE_2D,K0,w,c.width,c.height,0,H0,w0,c.data);R.generateMipmaps=!1}else if(Z0){if(N0)$.texStorage2D(J.TEXTURE_2D,O0,w,s.width,s.height);if(F0)YJ(R,s,H0,w0)}else $.texImage2D(J.TEXTURE_2D,0,w,s.width,s.height,0,H0,w0,s.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(Z0&&N0)$.texStorage3D(J.TEXTURE_2D_ARRAY,O0,w,e[0].width,e[0].height,s.depth);for(let K0=0,x0=e.length;K0<x0;K0++)if(c=e[K0],R.format!==k9)if(H0!==null)if(Z0){if(F0)if(R.layerUpdates.size>0){let I0=_$(c.width,c.height,R.format,R.type);for(let q0 of R.layerUpdates){let m0=c.data.subarray(q0*I0/c.data.BYTES_PER_ELEMENT,(q0+1)*I0/c.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,q0,c.width,c.height,1,H0,m0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,c.width,c.height,s.depth,H0,c.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,K0,w,c.width,c.height,s.depth,0,c.data,0,0);else j0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z0){if(F0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,c.width,c.height,s.depth,H0,w0,c.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,K0,w,c.width,c.height,s.depth,0,H0,w0,c.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(Z0&&N0)$.texStorage2D(J.TEXTURE_2D,O0,w,e[0].width,e[0].height);for(let K0=0,x0=e.length;K0<x0;K0++)if(c=e[K0],R.format!==k9)if(H0!==null)if(Z0){if(F0)$.compressedTexSubImage2D(J.TEXTURE_2D,K0,0,0,c.width,c.height,H0,c.data)}else $.compressedTexImage2D(J.TEXTURE_2D,K0,w,c.width,c.height,0,c.data);else j0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z0){if(F0)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,c.width,c.height,H0,w0,c.data)}else $.texImage2D(J.TEXTURE_2D,K0,w,c.width,c.height,0,H0,w0,c.data)}else if(R.isDataArrayTexture)if(Z0){if(N0)$.texStorage3D(J.TEXTURE_2D_ARRAY,O0,w,s.width,s.height,s.depth);if(F0)if(R.layerUpdates.size>0){let K0=_$(s.width,s.height,R.format,R.type);for(let x0 of R.layerUpdates){let I0=s.data.subarray(x0*K0/s.data.BYTES_PER_ELEMENT,(x0+1)*K0/s.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,x0,s.width,s.height,1,H0,w0,I0)}R.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,H0,w0,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,w,s.width,s.height,s.depth,0,H0,w0,s.data);else if(R.isData3DTexture)if(Z0){if(N0)$.texStorage3D(J.TEXTURE_3D,O0,w,s.width,s.height,s.depth);if(F0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,H0,w0,s.data)}else $.texImage3D(J.TEXTURE_3D,0,w,s.width,s.height,s.depth,0,H0,w0,s.data);else if(R.isFramebufferTexture){if(N0)if(Z0)$.texStorage2D(J.TEXTURE_2D,O0,w,s.width,s.height);else{let{width:K0,height:x0}=s;for(let I0=0;I0<O0;I0++)$.texImage2D(J.TEXTURE_2D,I0,w,K0,x0,0,H0,w0,null),K0>>=1,x0>>=1}}else if(R.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let K0=J.canvas;if(K0.getAttribute("content")!=="drawable")K0.setAttribute("content","drawable");if(!s.hasAttribute("drawable"))s.setAttribute("drawable","");if(s.parentNode!==K0){K0.appendChild(s),F.add(R),K0.onpaint=(m0)=>{let NJ=m0.changedElements;for(let xJ of F)if(NJ.includes(xJ.image))xJ.needsUpdate=!0},K0.requestPaint();return}let x0;try{x0=K0.getElementImageDefaultSize(s)}catch(m0){if(m0.name!=="InvalidStateError")throw m0;K0.requestPaint();return}let I0=Math.ceil(x0.width),q0=Math.ceil(x0.height);if(I0===0||q0===0)return;if(N0||B.__width!==I0||B.__height!==q0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,I0,q0,0,J.RGBA,J.UNSIGNED_BYTE,null),B.__width=I0,B.__height=q0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,s,{width:I0,height:q0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(e.length>0){if(Z0&&N0){let K0=LJ(e[0]);$.texStorage2D(J.TEXTURE_2D,O0,w,K0.width,K0.height)}for(let K0=0,x0=e.length;K0<x0;K0++)if(c=e[K0],Z0){if(F0)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,H0,w0,c)}else $.texImage2D(J.TEXTURE_2D,K0,w,H0,w0,c);R.generateMipmaps=!1}else if(Z0){if(N0){let K0=LJ(s);$.texStorage2D(J.TEXTURE_2D,O0,w,K0.width,K0.height)}if(F0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,H0,w0,s)}else $.texImage2D(J.TEXTURE_2D,0,w,H0,w0,s);if(C(R)&&R.mipmapsAutoUpdate===!0)I(J0);if(Y0.__version=W0.version,R.onUpdate)R.onUpdate(R)}B.__version=R.version}function PJ(B,R,v){if(R.image.length!==6)return;let J0=n0(B,R),o=R.source;$.bindTexture(J.TEXTURE_CUBE_MAP,B.__webglTexture,J.TEXTURE0+v);let W0=Z.get(o);if(o.version!==W0.__version||J0===!0){$.activeTexture(J.TEXTURE0+v);let Y0=u0.getPrimaries(u0.workingColorSpace),d=R.colorSpace===o9?null:u0.getPrimaries(R.colorSpace),s=R.colorSpace===o9||Y0===d?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let H0=R.isCompressedTexture||R.image[0].isCompressedTexture,w0=R.image[0]&&R.image[0].isDataTexture,w=[];for(let q0=0;q0<6;q0++){if(!H0&&!w0)w[q0]=z(R.image[q0],!0,W.maxCubemapSize);else w[q0]=w0?R.image[q0].image:R.image[q0];w[q0]=b0(R,w[q0])}let c=w[0],e=K.convert(R.format,R.colorSpace),Z0=K.convert(R.type),N0=A(R.internalFormat,e,Z0,R.normalized,R.colorSpace),F0=R.isVideoTexture!==!0,O0=W0.__version===void 0||J0===!0,K0=o.dataReady,x0=L(R,c);o0(J.TEXTURE_CUBE_MAP,R);let I0;if(R.isDepthTexture){if(N0=N(R.format===M9,R.type),O0)if(F0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,N0,c.width,c.height);else for(let q0=0;q0<6;q0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,N0,c.width,c.height,0,e,Z0,null)}else if(H0){if(F0&&O0)$.texStorage2D(J.TEXTURE_CUBE_MAP,x0,N0,c.width,c.height);for(let q0=0;q0<6;q0++){I0=w[q0].mipmaps;for(let m0=0;m0<I0.length;m0++){let NJ=I0[m0];if(R.format!==k9)if(e!==null)if(F0){if(K0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,m0,0,0,NJ.width,NJ.height,e,NJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,m0,N0,NJ.width,NJ.height,0,NJ.data);else j0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(F0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,m0,0,0,NJ.width,NJ.height,e,Z0,NJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,m0,N0,NJ.width,NJ.height,0,e,Z0,NJ.data)}}}else{if(I0=R.mipmaps,F0&&O0){if(I0.length>0)x0++;let q0=LJ(w[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,x0,N0,q0.width,q0.height)}for(let q0=0;q0<6;q0++)if(w0){if(F0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,w[q0].width,w[q0].height,e,Z0,w[q0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,N0,w[q0].width,w[q0].height,0,e,Z0,w[q0].data);for(let m0=0;m0<I0.length;m0++){let xJ=I0[m0].image[q0].image;if(F0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,m0+1,0,0,xJ.width,xJ.height,e,Z0,xJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,m0+1,N0,xJ.width,xJ.height,0,e,Z0,xJ.data)}}else{if(F0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,e,Z0,w[q0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,N0,e,Z0,w[q0]);for(let m0=0;m0<I0.length;m0++){let NJ=I0[m0];if(F0){if(K0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,m0+1,0,0,e,Z0,NJ.image[q0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,m0+1,N0,e,Z0,NJ.image[q0])}}}if(C(R)&&R.mipmapsAutoUpdate===!0)I(J.TEXTURE_CUBE_MAP);if(W0.__version=o.version,R.onUpdate)R.onUpdate(R)}B.__version=R.version}function KJ(B,R,v,J0,o,W0){let Y0=K.convert(v.format,v.colorSpace),d=K.convert(v.type),s=A(v.internalFormat,Y0,d,v.normalized,v.colorSpace),H0=Z.get(R),w0=Z.get(v);if(w0.__renderTarget=R,!H0.__hasExternalTextures){let w=Math.max(1,R.width>>W0),c=Math.max(1,R.height>>W0);if(o===J.TEXTURE_3D||o===J.TEXTURE_2D_ARRAY)$.texImage3D(o,W0,s,w,c,R.depth,0,Y0,d,null);else $.texImage2D(o,W0,s,w,c,0,Y0,d,null)}if($.bindFramebuffer(J.FRAMEBUFFER,B),JJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J0,o,w0.__webglTexture,0,G0(R));else if(o===J.TEXTURE_2D||o>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,J0,o,w0.__webglTexture,W0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function UJ(B,R,v){if(J.bindRenderbuffer(J.RENDERBUFFER,B),R.depthBuffer){let J0=R.depthTexture,o=J0&&J0.isDepthTexture?J0.type:null,W0=N(R.stencilBuffer,o),Y0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(JJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(R),W0,R.width,R.height);else if(v)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(R),W0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,W0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,Y0,J.RENDERBUFFER,B)}else{let J0=R.textures;for(let o=0;o<J0.length;o++){let W0=J0[o],Y0=K.convert(W0.format,W0.colorSpace),d=K.convert(W0.type),s=A(W0.internalFormat,Y0,d,W0.normalized,W0.colorSpace);if(JJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(R),s,R.width,R.height);else if(v)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(R),s,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,s,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function vJ(B,R,v){let J0=R.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let o=Z.get(R.depthTexture);o.__renderTarget=R;let W0=J0?R.depthTexture.image[0]:R.depthTexture.image;if(!o.__webglTexture||W0.width!==R.width||W0.height!==R.height)W0.width=R.width,W0.height=R.height,R.depthTexture.needsUpdate=!0;if(J0)Q0(R.depthTexture,0);else k0(R.depthTexture,0);let Y0=o.__webglTexture,d=G0(R),s=J0?J.TEXTURE_CUBE_MAP_POSITIVE_X+v:J.TEXTURE_2D,H0=R.depthTexture.format===M9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===s9)if(JJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,s,Y0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,s,Y0,0);else if(R.depthTexture.format===M9)if(JJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,s,Y0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,s,Y0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function CJ(B){let R=Z.get(B),v=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let J0=B.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(J0){let o=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J0.removeEventListener("dispose",o)};J0.addEventListener("dispose",o),R.__depthDisposeCallback=o}R.__boundDepthTexture=J0}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if(v)for(let J0=0;J0<6;J0++)vJ(R.__webglFramebuffer[J0],B,J0);else if(B.texture.mipmaps.length>0)vJ(R.__webglFramebuffer[0],B,0);else vJ(R.__webglFramebuffer,B,0);else if(v){R.__webglDepthbuffer=[];for(let J0=0;J0<6;J0++)if($.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[J0]),R.__webglDepthbuffer[J0]===void 0)R.__webglDepthbuffer[J0]=J.createRenderbuffer(),UJ(R.__webglDepthbuffer[J0],B,!1);else{let o=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,W0=R.__webglDepthbuffer[J0];J.bindRenderbuffer(J.RENDERBUFFER,W0),J.framebufferRenderbuffer(J.FRAMEBUFFER,o,J.RENDERBUFFER,W0)}}else{if(B.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),UJ(R.__webglDepthbuffer,B,!1);else{let o=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,W0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,W0),J.framebufferRenderbuffer(J.FRAMEBUFFER,o,J.RENDERBUFFER,W0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function uJ(B,R,v){let J0=Z.get(B);if(R!==void 0)KJ(J0.__webglFramebuffer,B,B.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(v!==void 0)CJ(B)}function S(B){let R=B.texture,v=Z.get(B),J0=Z.get(R);B.addEventListener("dispose",l),T(B);let o=B.textures,W0=B.isWebGLCubeRenderTarget===!0,Y0=o.length>1;if(!Y0){if(J0.__webglTexture===void 0)J0.__webglTexture=J.createTexture();J0.__version=R.version,H.memory.textures++}if(W0){v.__webglFramebuffer=[];for(let d=0;d<6;d++)if(R.mipmaps.length>0){v.__webglFramebuffer[d]=[];for(let s=0;s<R.mipmaps.length;s++)v.__webglFramebuffer[d][s]=J.createFramebuffer()}else v.__webglFramebuffer[d]=J.createFramebuffer()}else{if(R.mipmaps.length>0){v.__webglFramebuffer=[];for(let d=0;d<R.mipmaps.length;d++)v.__webglFramebuffer[d]=J.createFramebuffer()}else v.__webglFramebuffer=J.createFramebuffer();if(Y0)for(let d=0,s=o.length;d<s;d++){let H0=Z.get(o[d]);if(H0.__webglTexture===void 0)H0.__webglTexture=J.createTexture(),H.memory.textures++}if(B.samples>0&&JJ(B)===!1){v.__webglMultisampledFramebuffer=J.createFramebuffer(),v.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let d=0;d<o.length;d++){let s=o[d];v.__webglColorRenderbuffer[d]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,v.__webglColorRenderbuffer[d]);let H0=K.convert(s.format,s.colorSpace),w0=K.convert(s.type),w=A(s.internalFormat,H0,w0,s.normalized,s.colorSpace,B.isXRRenderTarget===!0),c=G0(B);J.renderbufferStorageMultisample(J.RENDERBUFFER,c,w,B.width,B.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+d,J.RENDERBUFFER,v.__webglColorRenderbuffer[d])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),B.depthBuffer)v.__webglDepthRenderbuffer=J.createRenderbuffer(),UJ(v.__webglDepthRenderbuffer,B,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(W0){$.bindTexture(J.TEXTURE_CUBE_MAP,J0.__webglTexture),o0(J.TEXTURE_CUBE_MAP,R);for(let d=0;d<6;d++)if(R.mipmaps.length>0)for(let s=0;s<R.mipmaps.length;s++)KJ(v.__webglFramebuffer[d][s],B,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,s);else KJ(v.__webglFramebuffer[d],B,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,0);if(C(R))I(J.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}else if(Y0){for(let d=0,s=o.length;d<s;d++){let H0=o[d],w0=Z.get(H0),w=J.TEXTURE_2D;if(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)w=B.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(w,w0.__webglTexture),o0(w,H0),KJ(v.__webglFramebuffer,B,H0,J.COLOR_ATTACHMENT0+d,w,0),C(H0))I(w)}$.unbindTexture()}else{let d=J.TEXTURE_2D;if(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)d=B.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(d,J0.__webglTexture),o0(d,R),R.mipmaps.length>0)for(let s=0;s<R.mipmaps.length;s++)KJ(v.__webglFramebuffer[s],B,R,J.COLOR_ATTACHMENT0,d,s);else KJ(v.__webglFramebuffer,B,R,J.COLOR_ATTACHMENT0,d,0);if(C(R))I(d);else if(R.mipmaps.length>0)J.texParameteri(d,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}if(B.depthBuffer)CJ(B)}function cJ(B){let R=B.textures;for(let v=0,J0=R.length;v<J0;v++){let o=R[v];if(C(o)&&o.mipmapsAutoUpdate===!0){let W0=P(B),Y0=Z.get(o).__webglTexture;$.bindTexture(W0,Y0),I(W0),$.unbindTexture()}}}let r0=[];function OJ(B){if(B.samples>0){if(JJ(B)===!1){let{textures:R,width:v,height:J0}=B,o=J.COLOR_BUFFER_BIT,W0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=Z.get(B),d=R.length>1;if(d)for(let H0=0;H0<R.length;H0++)$.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y0.__webglFramebuffer);for(let H0=0;H0<R.length;H0++){if(B.resolveDepthBuffer){if(B.depthBuffer)o|=J.DEPTH_BUFFER_BIT;if(B.stencilBuffer&&B.resolveStencilBuffer)o|=J.STENCIL_BUFFER_BIT}if(d){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,Y0.__webglColorRenderbuffer[H0]);let w0=Z.get(R[H0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,w0,0)}if(J.blitFramebuffer(0,0,v,J0,0,0,v,J0,o,J.NEAREST),X===!0){if(r0.length=0,r0.push(J.COLOR_ATTACHMENT0+H0),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1)r0.push(W0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,r0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),d)for(let H0=0;H0<R.length;H0++){$.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,Y0.__webglColorRenderbuffer[H0]);let w0=Z.get(R[H0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,Y0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,w0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y0.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&X){let R=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function G0(B){return Math.min(W.maxSamples,B.samples)}function JJ(B){let R=Z.get(B);return B.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function y0(B){let R=H.render.frame;if(q.get(B)!==R)q.set(B,R),B.update()}function b0(B,R){let{colorSpace:v,format:J0,type:o}=B;if(B.isCompressedTexture===!0||B.isVideoTexture===!0)return R;if(v!==tQ&&v!==o9)if(u0.getTransfer(v)===e0){if(J0!==k9||o!==rJ)j0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else S0("WebGLTextures: Unsupported texture color space:",v);return R}function LJ(B){if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement)U.width=B.naturalWidth||B.width,U.height=B.naturalHeight||B.height;else if(typeof VideoFrame<"u"&&B instanceof VideoFrame)U.width=B.displayWidth,U.height=B.displayHeight;else U.width=B.width,U.height=B.height;return U}this.allocateTextureUnit=a,this.resetTextureUnits=r,this.getTextureUnits=M0,this.setTextureUnits=R0,this.setTexture2D=k0,this.setTexture2DArray=A0,this.setTexture3D=C0,this.setTextureCube=Q0,this.rebindTextures=uJ,this.setupRenderTarget=S,this.updateRenderTargetMipmap=cJ,this.updateMultisampleRenderTarget=OJ,this.setupDepthRenderbuffer=CJ,this.setupFrameBufferTexture=KJ,this.useMultisampledRTT=JJ,this.dispose=n}function F5(J,Q){function $(Z,W=o9){let K,H=u0.getTransfer(W);if(Z===rJ)return J.UNSIGNED_BYTE;if(Z===OQ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===RQ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===VW)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===BW)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===MW)return J.BYTE;if(Z===LW)return J.SHORT;if(Z===r8)return J.UNSIGNED_SHORT;if(Z===DQ)return J.INT;if(Z===j9)return J.UNSIGNED_INT;if(Z===Y9)return J.FLOAT;if(Z===X9)return J.HALF_FLOAT;if(Z===zW)return J.ALPHA;if(Z===IW)return J.RGB;if(Z===k9)return J.RGBA;if(Z===s9)return J.DEPTH_COMPONENT;if(Z===M9)return J.DEPTH_STENCIL;if(Z===AW)return J.RED;if(Z===kQ)return J.RED_INTEGER;if(Z===i9)return J.RG;if(Z===MQ)return J.RG_INTEGER;if(Z===LQ)return J.RGBA_INTEGER;if(Z===r6||Z===t6||Z===e6||Z===J7)if(H===e0)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(Z===r6)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===t6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===e6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===J7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(Z===r6)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===t6)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===e6)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===J7)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===VQ||Z===BQ||Z===zQ||Z===IQ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(Z===VQ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===BQ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===zQ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===IQ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===AQ||Z===wQ||Z===PQ||Z===CQ||Z===_Q||Z===Q7||Z===TQ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(Z===AQ||Z===wQ)return H===e0?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(Z===PQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(Z===CQ)return K.COMPRESSED_R11_EAC;if(Z===_Q)return K.COMPRESSED_SIGNED_R11_EAC;if(Z===Q7)return K.COMPRESSED_RG11_EAC;if(Z===TQ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===SQ||Z===jQ||Z===yQ||Z===vQ||Z===fQ||Z===bQ||Z===hQ||Z===xQ||Z===gQ||Z===pQ||Z===mQ||Z===lQ||Z===dQ||Z===uQ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(Z===SQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===jQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===yQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===vQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===fQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===bQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===hQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===xQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===gQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===pQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===mQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===lQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===dQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===uQ)return H===e0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===cQ||Z===nQ||Z===sQ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(Z===cQ)return H===e0?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===nQ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===sQ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===iQ||Z===oQ||Z===$7||Z===aQ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(Z===iQ)return K.COMPRESSED_RED_RGTC1_EXT;if(Z===oQ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===$7)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===aQ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===n9)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var D5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O5=`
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

}`;class CK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new O7(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new z9({vertexShader:D5,fragmentShader:O5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new lJ(new v9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _K extends L9{constructor(J,Q){super();let $=this,Z=null,W=1,K=null,H="local-floor",Y=1,X=null,U=null,q=null,F=null,G=null,O=null,k=typeof XRWebGLBinding<"u",V=new CK,E={},D=Q.getContextAttributes(),z=null,C=null,I=[],P=[],A=new g0,N=null,L=null,T=new jJ;T.viewport=new HJ;let h=new jJ;h.viewport=new HJ;let j=[T,h],l=new w$,f=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let $0=I[a];if($0===void 0)$0=new e8,I[a]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(a){let $0=I[a];if($0===void 0)$0=new e8,I[a]=$0;return $0.getGripSpace()},this.getHand=function(a){let $0=I[a];if($0===void 0)$0=new e8,I[a]=$0;return $0.getHandSpace()};function n(a){let $0=P.indexOf(a.inputSource);if($0===-1)return;let k0=I[$0];if(k0!==void 0)k0.update(a.inputSource,a.frame,X||K),k0.dispatchEvent({type:a.type,data:a.inputSource})}function i(){Z.removeEventListener("select",n),Z.removeEventListener("selectstart",n),Z.removeEventListener("selectend",n),Z.removeEventListener("squeeze",n),Z.removeEventListener("squeezestart",n),Z.removeEventListener("squeezeend",n),Z.removeEventListener("end",i),Z.removeEventListener("inputsourceschange",x);for(let a=0;a<I.length;a++){let $0=P[a];if($0===null)continue;P[a]=null,I[a].disconnect($0)}f=null,y=null,V.reset();for(let a in E)delete E[a];if(J.setRenderTarget(z),G=null,F=null,q=null,Z=null,C=null,R0.stop(),$.isPresenting=!1,J.setPixelRatio(N),J.setSize(A.width,A.height,!1),L!==null){let a=L.camera;a.fov=L.fov,a.zoom=L.zoom,a.updateProjectionMatrix(),L=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(W=a,$.isPresenting===!0)j0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(H=a,$.isPresenting===!0)j0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(a){X=a},this.getBaseLayer=function(){return F!==null?F:G},this.getBinding=function(){if(q===null&&k)q=new XRWebGLBinding(Z,Q);return q},this.getFrame=function(){return O},this.getSession=function(){return Z},this.setSession=async function(a){if(Z=a,Z!==null){if(z=J.getRenderTarget(),Z.addEventListener("select",n),Z.addEventListener("selectstart",n),Z.addEventListener("selectend",n),Z.addEventListener("squeeze",n),Z.addEventListener("squeezestart",n),Z.addEventListener("squeezeend",n),Z.addEventListener("end",i),Z.addEventListener("inputsourceschange",x),D.xrCompatible!==!0)await Q.makeXRCompatible();if(N=J.getPixelRatio(),J.getSize(A),!(k&&("createProjectionLayer"in XRWebGLBinding.prototype))){let k0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:W};G=new XRWebGLLayer(Z,Q,k0),Z.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),C=new mJ(G.framebufferWidth,G.framebufferHeight,{format:k9,type:rJ,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let k0=null,A0=null,C0=null;if(D.depth)C0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,k0=D.stencil?M9:s9,A0=D.stencil?n9:j9;let Q0={colorFormat:Q.RGBA8,depthFormat:C0,scaleFactor:W};q=this.getBinding(),F=q.createProjectionLayer(Q0),Z.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),C=new mJ(F.textureWidth,F.textureHeight,{format:k9,type:rJ,depthTexture:new y9(F.textureWidth,F.textureHeight,A0,void 0,void 0,void 0,void 0,void 0,void 0,k0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await Z.requestReferenceSpace(H),R0.setContext(Z),R0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return V.getDepthTexture()};function x(a){for(let $0=0;$0<a.removed.length;$0++){let k0=a.removed[$0],A0=P.indexOf(k0);if(A0>=0)P[A0]=null,I[A0].disconnect(k0)}for(let $0=0;$0<a.added.length;$0++){let k0=a.added[$0],A0=P.indexOf(k0);if(A0===-1){for(let Q0=0;Q0<I.length;Q0++)if(Q0>=P.length){P.push(k0),A0=Q0;break}else if(P[Q0]===null){P[Q0]=k0,A0=Q0;break}if(A0===-1)break}let C0=I[A0];if(C0)C0.connect(k0)}}function t(a,$0){if($0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices($0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(Z===null)return;let{near:$0,far:k0}=a;if(V.texture!==null){if(V.depthNear>0)$0=V.depthNear;if(V.depthFar>0)k0=V.depthFar}if(l.near=h.near=T.near=$0,l.far=h.far=T.far=k0,f!==l.near||y!==l.far)Z.updateRenderState({depthNear:l.near,depthFar:l.far}),f=l.near,y=l.far;l.layers.mask=a.layers.mask|6,T.layers.mask=l.layers.mask&-5,h.layers.mask=l.layers.mask&-3;let A0=a.parent,C0=l.cameras;t(l,A0);for(let Q0=0;Q0<C0.length;Q0++)t(C0[Q0],A0);if(l.projectionMatrix.copy(T.projectionMatrix),l.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&a.isPerspectiveCamera)L={camera:a,fov:a.fov,zoom:a.zoom};u(a,l,A0)};function u(a,$0,k0){if(k0===null)a.matrix.copy($0.matrixWorld);else a.matrix.copy(k0.matrixWorld),a.matrix.invert(),a.matrix.multiply($0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy($0.projectionMatrix),a.projectionMatrixInverse.copy($0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=c6*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return l},this.getFoveation=function(){if(F===null&&G===null)return;return Y},this.setFoveation=function(a){if(Y=a,F!==null)F.fixedFoveation=a;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=a},this.hasDepthSensing=function(){return V.texture!==null},this.getDepthSensingMesh=function(){return V.getMesh(l)},this.getCameraTexture=function(a){return E[a]};let r=null;function M0(a,$0){if(U=$0.getViewerPose(X||K),O=$0,U!==null){let k0=U.views;if(G!==null)J.setRenderTargetFramebuffer(C,G.framebuffer),J.setRenderTarget(C);let A0=!1;if(k0.length!==l.cameras.length)l.cameras.length=0,A0=!0;for(let B0=0;B0<k0.length;B0++){let T0=k0[B0],o0=null;if(G!==null)o0=G.getViewport(T0);else{let WJ=q.getViewSubImage(F,T0);if(o0=WJ.viewport,B0===0)J.setRenderTargetTextures(C,WJ.colorTexture,WJ.depthStencilTexture),J.setRenderTarget(C)}let n0=j[B0];if(n0===void 0)n0=new jJ,n0.layers.enable(B0),n0.viewport=new HJ,j[B0]=n0;if(n0.matrix.fromArray(T0.transform.matrix),n0.matrix.decompose(n0.position,n0.quaternion,n0.scale),n0.projectionMatrix.fromArray(T0.projectionMatrix),n0.projectionMatrixInverse.copy(n0.projectionMatrix).invert(),n0.viewport.set(o0.x,o0.y,o0.width,o0.height),B0===0)l.matrix.copy(n0.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale);if(A0===!0)l.cameras.push(n0)}let C0=Z.enabledFeatures;if(C0&&C0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&k){q=$.getBinding();let B0=q.getDepthInformation(k0[0]);if(B0&&B0.isValid&&B0.texture)V.init(B0,Z.renderState)}if(C0&&C0.includes("camera-access")&&k){J.state.unbindTexture(),q=$.getBinding();for(let B0=0;B0<k0.length;B0++){let T0=k0[B0].camera;if(T0){let o0=E[T0];if(!o0)o0=new O7,E[T0]=o0;let n0=q.getCameraImage(T0);o0.sourceTexture=n0}}}}for(let k0=0;k0<I.length;k0++){let A0=P[k0],C0=I[k0];if(A0!==null&&C0!==void 0)C0.update(A0,$0,X||K)}if(r)r(a,$0);if($0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:$0});O=null}let R0=new qK;R0.setAnimationLoop(M0),this.setAnimationLoop=function(a){r=a},this.dispose=function(){}}}var R5=new ZJ,TK=new f0;TK.set(-1,0,0,0,1,0,0,0,1);function k5(J,Q){function $(E,D){if(E.matrixAutoUpdate===!0)E.updateMatrix();D.value.copy(E.matrix)}function Z(E,D){if(D.color.getRGB(E.fogColor.value,N$(J)),D.isFog)E.fogNear.value=D.near,E.fogFar.value=D.far;else if(D.isFogExp2)E.fogDensity.value=D.density}function W(E,D,z,C,I){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)K(E,D);else if(D.isMeshLambertMaterial){if(K(E,D),D.envMap)E.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)K(E,D),F(E,D);else if(D.isMeshPhongMaterial){if(K(E,D),q(E,D),D.envMap)E.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(K(E,D),G(E,D),D.isMeshPhysicalMaterial)O(E,D,I)}else if(D.isMeshMatcapMaterial)K(E,D),k(E,D);else if(D.isMeshDepthMaterial)K(E,D);else if(D.isMeshDistanceMaterial)K(E,D),V(E,D);else if(D.isMeshNormalMaterial)K(E,D);else if(D.isLineBasicMaterial){if(H(E,D),D.isLineDashedMaterial)Y(E,D)}else if(D.isPointsMaterial)X(E,D,z,C);else if(D.isSpriteMaterial)U(E,D);else if(D.isShadowMaterial)E.color.value.copy(D.color),E.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function K(E,D){if(E.opacity.value=D.opacity,D.color)E.diffuse.value.copy(D.color);if(D.emissive)E.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)E.map.value=D.map,$(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.bumpMap){if(E.bumpMap.value=D.bumpMap,$(D.bumpMap,E.bumpMapTransform),E.bumpScale.value=D.bumpScale,D.side===yJ)E.bumpScale.value*=-1}if(D.normalMap){if(E.normalMap.value=D.normalMap,$(D.normalMap,E.normalMapTransform),E.normalScale.value.copy(D.normalScale),D.side===yJ)E.normalScale.value.negate()}if(D.displacementMap)E.displacementMap.value=D.displacementMap,$(D.displacementMap,E.displacementMapTransform),E.displacementScale.value=D.displacementScale,E.displacementBias.value=D.displacementBias;if(D.emissiveMap)E.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,E.emissiveMapTransform);if(D.specularMap)E.specularMap.value=D.specularMap,$(D.specularMap,E.specularMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest;let z=Q.get(D),C=z.envMap,I=z.envMapRotation;if(C){if(E.envMap.value=C,E.envMapRotation.value.setFromMatrix4(R5.makeRotationFromEuler(I)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1)E.envMapRotation.value.premultiply(TK);E.reflectivity.value=D.reflectivity,E.ior.value=D.ior,E.refractionRatio.value=D.refractionRatio}if(D.lightMap)E.lightMap.value=D.lightMap,E.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,E.lightMapTransform);if(D.aoMap)E.aoMap.value=D.aoMap,E.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,E.aoMapTransform)}function H(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,D.map)E.map.value=D.map,$(D.map,E.mapTransform)}function Y(E,D){E.dashSize.value=D.dashSize,E.totalSize.value=D.dashSize+D.gapSize,E.scale.value=D.scale}function X(E,D,z,C){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.size.value=D.size*z,E.scale.value=C*0.5,D.map)E.map.value=D.map,$(D.map,E.uvTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function U(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.rotation.value=D.rotation,D.map)E.map.value=D.map,$(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function q(E,D){E.specular.value.copy(D.specular),E.shininess.value=Math.max(D.shininess,0.0001)}function F(E,D){if(D.gradientMap)E.gradientMap.value=D.gradientMap}function G(E,D){if(E.metalness.value=D.metalness,D.metalnessMap)E.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=D.roughness,D.roughnessMap)E.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,E.roughnessMapTransform);if(D.envMap)E.envMapIntensity.value=D.envMapIntensity}function O(E,D,z){if(E.ior.value=D.ior,D.diffuseRoughness>0){if(E.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)E.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,E.diffuseRoughnessMapTransform)}if(D.sheen>0){if(E.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),E.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)E.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,E.sheenColorMapTransform);if(D.sheenRoughnessMap)E.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(E.clearcoat.value=D.clearcoat,E.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)E.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,E.clearcoatMapTransform);if(D.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(E.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===yJ)E.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)E.dispersion.value=D.dispersion;if(D.retroreflectivity>0)E.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(E.iridescence.value=D.iridescence,E.iridescenceIOR.value=D.iridescenceIOR,E.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,E.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)E.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,E.iridescenceMapTransform);if(D.iridescenceThicknessMap)E.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(D.transmission>0){if(E.transmission.value=D.transmission,E.transmissionSamplerMap.value=z.texture,E.transmissionSamplerSize.value.set(z.width,z.height),D.transmissionMap)E.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=D.thickness,D.thicknessMap)E.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=D.attenuationDistance,E.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(E.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)E.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=D.specularIntensity,E.specularColor.value.copy(D.specularColor),D.specularColorMap)E.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,E.specularColorMapTransform);if(D.specularIntensityMap)E.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,E.specularIntensityMapTransform)}function k(E,D){if(D.matcap)E.matcap.value=D.matcap}function V(E,D){let z=Q.get(D).light;E.referencePosition.value.setFromMatrixPosition(z.matrixWorld),E.nearDistance.value=z.shadow.camera.near,E.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:W}}function M5(J,Q,$,Z){let W={},K={};function H(z,C){let I=C.program;Z.uniformBlockBinding(z,I,W[z.id])}function Y(z,C){let I=W[z.id];if(I===void 0)k(z),I=X(z),W[z.id]=I,z.addEventListener("dispose",E);let P=C.program;Z.updateUBOMapping(z,P);let A=Q.render.frame;if(K[z.id]!==A)U(z),K[z.id]=A}function X(z){let C=J.createBuffer(),I=z.__size,P=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,I,P),J.bindBuffer(J.UNIFORM_BUFFER,null),C}function U(z){let C=W[z.id],I=z.uniforms,P=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,C);for(let A=0,N=I.length;A<N;A++){let L=I[A];if(Array.isArray(L))for(let T=0,h=L.length;T<h;T++)q(L[T],A,T,P);else q(L,A,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(z,C,I,P){if(G(z,C,I,P)===!0){let{__offset:A,value:N}=z;if(Array.isArray(N)){let L=0;for(let T=0;T<N.length;T++){let h=N[T],j=V(h,!0);F(h,z.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else F(N,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,z.__data)}}function F(z,C,I){if(typeof z==="number"||typeof z==="boolean")C[I]=z;else if(z.isMatrix3)C[I]=z.elements[0],C[I+1]=z.elements[1],C[I+2]=z.elements[2],C[I+3]=0,C[I+4]=z.elements[3],C[I+5]=z.elements[4],C[I+6]=z.elements[5],C[I+7]=0,C[I+8]=z.elements[6],C[I+9]=z.elements[7],C[I+10]=z.elements[8],C[I+11]=0;else if(ArrayBuffer.isView(z))C.set(z.subarray(0,C.length-I),I);else z.toArray(C,I)}function G(z,C,I,P){let A=z.value,N=C+"_"+I;if(Array.isArray(A)){if(P[N]===void 0)P[N]=[];let L=P[N],T=!1;for(let h=0;h<A.length;h++)if(O(A[h],L,h)===!0)T=!0;return T}return O(A,P,N)}function O(z,C,I){if(C[I]===void 0){if(typeof z==="number"||typeof z==="boolean")C[I]=z;else if(ArrayBuffer.isView(z))C[I]=z.slice();else C[I]=z.clone();return!0}else{let P=C[I];if(typeof z==="number"||typeof z==="boolean"){if(P!==z)return C[I]=z,!0}else if(ArrayBuffer.isView(z))return!0;else if(P.equals(z)===!1)return P.copy(z),!0}return!1}function k(z){let C=z.uniforms,I=0,P=16;for(let N=0,L=C.length;N<L;N++){let T=Array.isArray(C[N])?C[N]:[C[N]];for(let h=0,j=T.length;h<j;h++){let l=T[h],f=Array.isArray(l.value)?l.value:[l.value],y=Array.isArray(C[N])||Array.isArray(l.value),n=I;for(let x=0,t=f.length;x<t;x++){let u=f[x],r=V(u,y),M0=I%P,R0=M0%r.boundary,a=M0+R0;if(I+=R0,a!==0&&P-a<r.storage)I+=P-a;if(x===0)n=I;I+=r.storage}let i=l.type==="int"?Int32Array:l.type==="uint"?Uint32Array:Float32Array;l.__data=new i((I-n)/Float32Array.BYTES_PER_ELEMENT),l.__offset=n}}let A=I%P;if(A>0)I+=P-A;return z.__size=I,z.__cache={},this}function V(z,C){let I={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")I.boundary=4,I.storage=4;else if(z.isVector2)I.boundary=8,I.storage=8;else if(z.isVector3||z.isColor)I.boundary=16,I.storage=12;else if(z.isVector4)I.boundary=16,I.storage=16;else if(z.isMatrix3)I.boundary=16,I.storage=48;else if(z.isMatrix4)I.boundary=16,I.storage=64;else if(z.isTexture)j0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))I.boundary=16,I.storage=z.byteLength;else j0("WebGLRenderer: Unsupported uniform value type.",z);if(C===!0)I.boundary=16,I.storage=Math.ceil(I.storage/16)*16;return I}function E(z){let C=z.target;C.removeEventListener("dispose",E),J.deleteBuffer(W[C.id]),delete W[C.id],delete K[C.id]}function D(){for(let z in W)J.deleteBuffer(W[z]);W={},K={}}return{bind:H,update:Y,dispose:D}}var L5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),U9=null;function V5(){if(U9===null)U9=new U$(L5,16,16,i9,X9),U9.name="DFG_LUT",U9.minFilter=pJ,U9.magFilter=pJ,U9.wrapS=o6,U9.wrapT=o6,U9.generateMipmaps=!1,U9.needsUpdate=!0;return U9}class v${constructor(J={}){let{canvas:Q=jW(),context:$=null,depth:Z=!0,stencil:W=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:q=!1,reversedDepthBuffer:F=!1,outputBufferType:G=rJ}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=K;let k=G,V=new Set([LQ,MQ,kQ]),E=new Set([rJ,j9,r8,n9,OQ,RQ]),D=new Uint32Array(4),z=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,P=null,A=[],N=[],L=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=H9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,h=!1,j=null,l=null,f=null,y=null;this._outputColorSpace=Z7;let n=0,i=0,x=null,t=-1,u=null,r=new HJ,M0=new HJ,R0=null,a=new h0(0),$0=0,k0=Q.width,A0=Q.height,C0=1,Q0=null,_0=null,B0=new HJ(0,0,k0,A0),T0=new HJ(0,0,k0,A0),o0=!1,n0=new A8,WJ=new N7,YJ=!1,GJ=!1,PJ=new ZJ,KJ=new p,UJ=new HJ,vJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},CJ=!1;function uJ(){return x===null?C0:1}let S=$;function cJ(M,_){return Q.getContext(M,_)}let r0,OJ,G0,JJ,y0,b0,LJ,B,R,v,J0,o,W0,Y0,d,s,H0,w0,w,c,e,Z0,N0;try{let M={alpha:!0,depth:Z,stencil:W,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:q};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${hZ}`);if(Q.addEventListener("webglcontextlost",K0,!1),Q.addEventListener("webglcontextrestored",x0,!1),Q.addEventListener("webglcontextcreationerror",I0,!1),S===null){if(S=cJ("webgl2",M),S===null)if(cJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}F0()}catch(M){throw Q.removeEventListener("webglcontextlost",K0,!1),Q.removeEventListener("webglcontextrestored",x0,!1),Q.removeEventListener("webglcontextcreationerror",I0,!1),S0("WebGLRenderer: "+M.message),M}function F0(){if(r0=new jU(S),r0.init(),e=new F5(S,r0),OJ=new VU(S,r0,J,e),G0=new q5(S,r0),OJ.reversedDepthBuffer&&F)G0.buffers.depth.setReversed(!0);l=S.createFramebuffer(),f=S.createFramebuffer(),y=S.createFramebuffer(),JJ=new fU(S),y0=new tG,b0=new E5(S,r0,G0,y0,OJ,e,JJ),LJ=new SU(T),B=new vH(S),Z0=new MU(S,B),R=new yU(S,B,JJ,Z0),v=new hU(S,R,B,Z0,JJ),w0=new bU(S,OJ,b0),d=new BU(y0),J0=new rG(T,LJ,r0,OJ,Z0,d),o=new k5(T,y0),W0=new J5,Y0=new H5(r0),H0=new kU(T,LJ,G0,v,O,Y),s=new N5(T,v,OJ),N0=new M5(S,JJ,OJ,G0),w=new LU(S,r0,JJ),c=new vU(S,r0,JJ),JJ.programs=J0.programs,T.capabilities=OJ,T.extensions=r0,T.properties=y0,T.renderLists=W0,T.shadowMap=s,T.state=G0,T.info=JJ}if(k!==rJ)L=new gU(k,Q.width,Q.height,H,Z,W);let O0=new _K(T,S);this.xr=O0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let M=r0.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=r0.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return C0},this.setPixelRatio=function(M){if(M===void 0||M===C0)return;C0=M,this.setSize(k0,A0,!1)},this.getSize=function(M){return M.set(k0,A0)},this.setSize=function(M,_,m=!0){if(O0.isPresenting){j0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(k0=M,A0=_,Q.width=Math.floor(M*C0),Q.height=Math.floor(_*C0),m===!0)Q.style.width=M+"px",Q.style.height=_+"px";if(L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,M,_)},this.getDrawingBufferSize=function(M){return M.set(k0*C0,A0*C0).floor()},this.setDrawingBufferSize=function(M,_,m){if(k0=M,A0=_,C0=m,Q.width=Math.floor(M*m),Q.height=Math.floor(_*m),L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,M,_)},this.setEffects=function(M){if(k===rJ){S0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let _=0;_<M.length;_++)if(M[_].isOutputPass===!0){j0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(r)},this.getViewport=function(M){return M.copy(B0)},this.setViewport=function(M,_,m,b){if(M.isVector4)B0.set(M.x,M.y,M.z,M.w);else B0.set(M,_,m,b);G0.viewport(r.copy(B0).multiplyScalar(uJ()).round())},this.getScissor=function(M){return M.copy(T0)},this.setScissor=function(M,_,m,b){if(M.isVector4)T0.set(M.x,M.y,M.z,M.w);else T0.set(M,_,m,b);G0.scissor(M0.copy(T0).multiplyScalar(uJ()).round())},this.getScissorTest=function(){return o0},this.setScissorTest=function(M){G0.setScissorTest(o0=M)},this.setOpaqueSort=function(M){Q0=M},this.setTransparentSort=function(M){_0=M},this.getClearColor=function(M){return M.copy(H0.getClearColor())},this.setClearColor=function(){H0.setClearColor(...arguments)},this.getClearAlpha=function(){return H0.getClearAlpha()},this.setClearAlpha=function(){H0.setClearAlpha(...arguments)},this.clear=function(M=!0,_=!0,m=!0){let b=0;if(M){let g=!1;if(x!==null){let X0=x.texture.format;g=V.has(X0)}if(g){let X0=x.texture.type,L0=E.has(X0),U0=H0.getClearColor(),D0=H0.getClearAlpha(),P0=U0.r,v0=U0.g,d0=U0.b;if(L0)D[0]=P0,D[1]=v0,D[2]=d0,D[3]=D0,S.clearBufferuiv(S.COLOR,0,D);else z[0]=P0,z[1]=v0,z[2]=d0,z[3]=D0,S.clearBufferiv(S.COLOR,0,z)}else b|=S.COLOR_BUFFER_BIT}if(_)b|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(m)b|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(b!==0)S.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),j=M},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",K0,!1),Q.removeEventListener("webglcontextrestored",x0,!1),Q.removeEventListener("webglcontextcreationerror",I0,!1),L!==null)L.dispose();H0.dispose(),W0.dispose(),Y0.dispose(),b0.dispose(),y0.dispose(),LJ.dispose(),v.dispose(),R.dispose(),Z0.dispose(),N0.dispose(),J0.dispose(),O0.dispose(),O0.removeEventListener("sessionstart",s$),O0.removeEventListener("sessionend",i$),b9.stop()};function K0(M){M.preventDefault(),c8("WebGLRenderer: Context Lost."),h=!0}function x0(){c8("WebGLRenderer: Context Restored."),h=!1;let M=JJ.autoReset,_=s.enabled,m=s.autoUpdate,b=s.needsUpdate,g=s.type;F0(),JJ.autoReset=M,s.enabled=_,s.autoUpdate=m,s.needsUpdate=b,s.type=g}function I0(M){S0("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function q0(M){let _=M.target;_.removeEventListener("dispose",q0),m0(_)}function m0(M){NJ(M),y0.remove(M)}function NJ(M){let _=y0.get(M).programs;if(_!==void 0){if(_.forEach(function(m){J0.releaseProgram(m)}),M.isShaderMaterial||M.isNodeMaterial)J0.releaseShaderCache(M)}}this.renderBufferDirect=function(M,_,m,b,g,X0){if(_===null)_=vJ;let L0=g.isMesh&&g.matrixWorld.determinantAffine()<0,U0=iK(M,_,m,b,g);G0.setMaterial(b,L0);let D0=m.index,P0=1;if(b.wireframe===!0){if(D0=R.getWireframeAttribute(m),D0===void 0)return;P0=2}let v0=m.drawRange,d0=m.attributes.position,z0=v0.start*P0,l0=(v0.start+v0.count)*P0;if(X0!==null)z0=Math.max(z0,X0.start*P0),l0=Math.min(l0,(X0.start+X0.count)*P0);if(D0!==null)z0=Math.max(z0,0),l0=Math.min(l0,D0.count);else if(d0!==void 0&&d0!==null)z0=Math.max(z0,0),l0=Math.min(l0,d0.count);let XJ=l0-z0;if(XJ<0||XJ===1/0)return;Z0.setup(g,b,U0,m,D0);let QJ,t0=w;if(D0!==null)QJ=B.get(D0),t0=c,t0.setIndex(QJ);if(g.isMesh)if(b.wireframe===!0)G0.setLineWidth(b.wireframeLinewidth*uJ()),t0.setMode(S.LINES);else t0.setMode(S.TRIANGLES);else if(g.isLine){let VJ=b.linewidth;if(VJ===void 0)VJ=1;if(G0.setLineWidth(VJ*uJ()),g.isLineSegments)t0.setMode(S.LINES);else if(g.isLineLoop)t0.setMode(S.LINE_LOOP);else t0.setMode(S.LINE_STRIP)}else if(g.isPoints)t0.setMode(S.POINTS);else if(g.isSprite)t0.setMode(S.TRIANGLES);if(g.isBatchedMesh)if(!r0.get("WEBGL_multi_draw")){let{_multiDrawStarts:VJ,_multiDrawCounts:V0,_multiDrawCount:_J}=g,i0=D0?B.get(D0).bytesPerElement:1,h9=y0.get(b).currentProgram.getUniforms();for(let BJ=0;BJ<_J;BJ++)h9.setValue(S,"_gl_DrawID",BJ),t0.render(VJ[BJ]/i0,V0[BJ])}else t0.renderMultiDraw(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount);else if(g.isInstancedMesh)t0.renderInstances(z0,XJ,g.count);else if(m.isInstancedBufferGeometry){let VJ=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,V0=Math.min(m.instanceCount,VJ);t0.renderInstances(z0,XJ,V0)}else t0.render(z0,XJ)};function xJ(M,_,m,b){if(j!==null&&M.isNodeMaterial)j.setObject(b,M);if(YJ===!0)d.setState(M,m,!1);if(M.transparent===!0&&M.side===K9&&M.forceSinglePass===!1)M.side=yJ,M.needsUpdate=!0,b8(M,_,b),M.side=P8,M.needsUpdate=!0,b8(M,_,b),M.side=K9;else b8(M,_,b)}this.compile=function(M,_,m=null){if(m===null)m=M;if(j!==null)j.renderStart(M,_,m);if(P=Y0.get(m),P.init(_),N.push(P),m.traverseVisible(function(g){if(g.isLight&&g.layers.test(_.layers)){if(P.pushLight(g),g.castShadow)P.pushShadow(g)}}),M!==m)M.traverseVisible(function(g){if(g.isLight&&g.layers.test(_.layers)){if(P.pushLight(g),g.castShadow)P.pushShadow(g)}});if(P.setupLights(),j!==null)j.updateLights(P.state.lightsArray);if(GJ=this.localClippingEnabled,YJ=d.init(this.clippingPlanes,GJ),YJ===!0)d.setGlobalState(this.clippingPlanes,_);if(j!==null)s.render(P.state.shadowsArray,m,_);let b=new Set;if(M.traverse(function(g){if(!(g.isMesh||g.isPoints||g.isLine||g.isSprite))return;let X0=g.material;if(X0)if(Array.isArray(X0))for(let L0=0;L0<X0.length;L0++){let U0=X0[L0];xJ(U0,m,_,g),b.add(U0)}else xJ(X0,m,_,g),b.add(X0)}),P=N.pop(),j!==null)j.renderEnd();return b},this.compileAsync=function(M,_,m=null){let b=this.compile(M,_,m);return new Promise((g)=>{function X0(){if(b.forEach(function(L0){let D0=y0.get(L0).currentProgram;if(D0===void 0||D0.isReady())b.delete(L0)}),b.size===0){g(M);return}setTimeout(X0,10)}if(r0.get("KHR_parallel_shader_compile")!==null)X0();else setTimeout(X0,10)})};let C7=null;function nK(M){if(C7)C7(M)}function s$(){b9.stop()}function i$(){b9.start()}let b9=new qK;if(b9.setAnimationLoop(nK),typeof self<"u")b9.setContext(self);this.setAnimationLoop=function(M){C7=M,O0.setAnimationLoop(M),M===null?b9.stop():b9.start()},O0.addEventListener("sessionstart",s$),O0.addEventListener("sessionend",i$),this.render=function(M,_){if(_!==void 0&&_.isCamera!==!0){S0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(h===!0)return;if(j!==null)j.renderStart(M,_);let m=O0.enabled===!0&&O0.isPresenting===!0,b=L!==null&&(x===null||m)&&L.begin(T,x);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(_.parent===null&&_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(O0.enabled===!0&&O0.isPresenting===!0&&(L===null||L.isCompositing()===!1)){if(O0.cameraAutoUpdate===!0)O0.updateCamera(_);_=O0.getCamera()}if(M.isScene===!0)M.onBeforeRender(T,M,_,x);if(P=Y0.get(M,N.length),P.init(_),P.state.textureUnits=b0.getTextureUnits(),N.push(P),PJ.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera)WJ.setFromArrayCamera(_);else n0.setFromProjectionMatrix(PJ,W$,_.reversedDepth);if(GJ=this.localClippingEnabled,YJ=d.init(this.clippingPlanes,GJ),I=W0.get(M,A.length),I.init(),A.push(I),this.info.render.frame++,O0.enabled===!0&&O0.isPresenting===!0){let L0=T.xr.getDepthSensingMesh();if(L0!==null)_7(L0,_,-1/0,T.sortObjects)}if(_7(M,_,0,T.sortObjects),I.finish(),j!==null)j.updateLights(P.state.lightsArray);if(T.sortObjects===!0)I.sort(Q0,_0);if(CJ=O0.enabled===!1||O0.isPresenting===!1||O0.hasDepthSensing()===!1,CJ)H0.addToRenderList(I,M);if(this.info.autoReset===!0)this.info.reset();if(YJ===!0)d.beginShadows();let g=P.state.shadowsArray;if(s.render(g,M,_),YJ===!0)d.endShadows();if((b&&L.hasRenderPass())===!1){let{opaque:L0,transmissive:U0}=I;if(P.setupLights(),_.isArrayCamera){let D0=_.cameras;if(U0.length>0)for(let P0=0,v0=D0.length;P0<v0;P0++){let d0=D0[P0];a$(L0,U0,M,d0)}if(CJ)H0.render(M);for(let P0=0,v0=D0.length;P0<v0;P0++){let d0=D0[P0];o$(I,M,d0,d0.viewport)}}else{if(U0.length>0)a$(L0,U0,M,_);if(CJ)H0.render(M);o$(I,M,_)}}if(x!==null&&i===0)b0.updateMultisampleRenderTarget(x),b0.updateRenderTargetMipmap(x);if(b)L.end(T);if(M.isScene===!0)M.onAfterRender(T,M,_);if(Z0.resetDefaultState(),t=-1,u=null,N.pop(),N.length>0){if(P=N[N.length-1],b0.setTextureUnits(P.state.textureUnits),YJ===!0)d.setGlobalState(T.clippingPlanes,P.state.camera)}else P=null;if(A.pop(),A.length>0)I=A[A.length-1];else I=null;if(j!==null)j.renderEnd()};function _7(M,_,m,b){if(M.visible===!1)return;if(M.layers.test(_.layers)){if(M.isGroup)m=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(_)}else if(M.isLight){if(P.pushLight(M),M.castShadow)P.pushShadow(M)}else if(M.isSprite){let L0=_.isArrayCamera?WJ:n0;if(!M.frustumCulled||M.intersectsFrustum(L0)){if(b)UJ.setFromMatrixPosition(M.matrixWorld).applyMatrix4(PJ);let U0=v.update(M),D0=M.material;if(D0.visible)I.push(M,U0,D0,m,UJ.z,null,_)}}else if(M.isMesh||M.isLine||M.isPoints){let L0=_.isArrayCamera?WJ:n0;if(!M.frustumCulled||M.intersectsFrustum(L0)){let U0=v.update(M),D0=M.material;if(b){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();UJ.copy(M.boundingSphere.center)}else{if(U0.boundingSphere===null)U0.computeBoundingSphere();UJ.copy(U0.boundingSphere.center)}UJ.applyMatrix4(M.matrixWorld).applyMatrix4(PJ)}if(Array.isArray(D0)){let P0=U0.groups;for(let v0=0,d0=P0.length;v0<d0;v0++){let z0=P0[v0],l0=D0[z0.materialIndex];if(l0&&l0.visible)I.push(M,U0,l0,m,UJ.z,z0,_)}}else if(D0.visible)I.push(M,U0,D0,m,UJ.z,null,_)}}}let X0=M.children;for(let L0=0,U0=X0.length;L0<U0;L0++)_7(X0[L0],_,m,b)}function o$(M,_,m,b){let{opaque:g,transmissive:X0,transparent:L0}=M;if(P.setupLightsView(m),YJ===!0)d.setGlobalState(T.clippingPlanes,m);if(b)G0.viewport(r.copy(b));if(g.length>0)G6(g,_,m);if(X0.length>0)G6(X0,_,m);if(L0.length>0)G6(L0,_,m);G0.buffers.depth.setTest(!0),G0.buffers.depth.setMask(!0),G0.buffers.color.setMask(!0),G0.setPolygonOffset(!1)}function a$(M,_,m,b){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[b.id]===void 0){let z0=r0.has("EXT_color_buffer_half_float")||r0.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[b.id]=new mJ(1,1,{generateMipmaps:!0,type:z0?X9:rJ,minFilter:_8,samples:Math.max(4,OJ.samples),stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:u0.workingColorSpace})}let X0=P.state.transmissionRenderTarget[b.id],L0=b.viewport||r;X0.setSize(L0.z*T.transmissionResolutionScale,L0.w*T.transmissionResolutionScale);let U0=T.getRenderTarget(),D0=T.getActiveCubeFace(),P0=T.getActiveMipmapLevel();if(T.setRenderTarget(X0),T.getClearColor(a),$0=T.getClearAlpha(),$0<1)T.setClearColor(16777215,0.5);if(T.clear(),CJ)H0.render(m);let v0=T.toneMapping;T.toneMapping=H9;let d0=b.viewport;if(b.viewport!==void 0)b.viewport=void 0;if(P.setupLightsView(b),YJ===!0)d.setGlobalState(T.clippingPlanes,b);if(G6(M,m,b),b0.updateMultisampleRenderTarget(X0),b0.updateRenderTargetMipmap(X0),r0.has("WEBGL_multisampled_render_to_texture")===!1){let z0=!1;for(let l0=0,XJ=_.length;l0<XJ;l0++){let QJ=_[l0],{object:t0,geometry:VJ,material:V0,group:_J}=QJ;if(V0.side===K9&&t0.layers.test(b.layers)){let i0=V0.side;V0.side=yJ,V0.needsUpdate=!0,r$(t0,m,b,VJ,V0,_J),V0.side=i0,V0.needsUpdate=!0,z0=!0}}if(z0===!0)b0.updateMultisampleRenderTarget(X0),b0.updateRenderTargetMipmap(X0)}if(T.setRenderTarget(U0,D0,P0),T.setClearColor(a,$0),d0!==void 0)b.viewport=d0;T.toneMapping=v0}function G6(M,_,m){let b=_.isScene===!0?_.overrideMaterial:null;for(let g=0,X0=M.length;g<X0;g++){let L0=M[g],{object:U0,geometry:D0,group:P0}=L0,v0=L0.material;if(v0.allowOverride===!0&&b!==null)v0=b;if(U0.layers.test(m.layers))r$(U0,_,m,D0,v0,P0)}}function r$(M,_,m,b,g,X0){if(j!==null&&g.isNodeMaterial)j.setObject(M,g);if(M.onBeforeRender(T,_,m,b,g,X0),M.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),g.onBeforeRender(T,_,m,b,M,X0),g.transparent===!0&&g.side===K9&&g.forceSinglePass===!1)g.side=yJ,g.needsUpdate=!0,T.renderBufferDirect(m,_,b,g,M,X0),g.side=P8,g.needsUpdate=!0,T.renderBufferDirect(m,_,b,g,M,X0),g.side=K9;else T.renderBufferDirect(m,_,b,g,M,X0);M.onAfterRender(T,_,m,b,g,X0)}function t$(M){let _=0;for(let m of M)if(m.texture!==null)_++;return _}function b8(M,_,m){if(_.isScene!==!0)_=vJ;let b=y0.get(M),g=P.state.lights,X0=P.state.shadowsArray,L0=g.state.version,U0=J0.getParameters(M,g.state,X0,_,m,P.state.lightProbeGridArray),D0=J0.getProgramCacheKey(U0),P0=b.programs;b.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?_.environment:null,b.fog=_.fog;let v0=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(b.envMap=LJ.get(M.envMap||b.environment,v0),b.envMapRotation=b.environment!==null&&M.envMap===null?_.environmentRotation:M.envMapRotation,P0===void 0)M.addEventListener("dispose",q0),P0=new Map,b.programs=P0,b.programVariants=new Map;let d0=P0.get(D0);if(d0!==void 0){if(b.currentProgram===d0&&b.lightsStateVersion===L0)return JZ(M,U0),d0}else{if(U0.uniforms=J0.getUniforms(M),j!==null&&M.isNodeMaterial)j.build(M,m,U0);M.onBeforeCompile(U0,T),d0=J0.acquireProgram(U0,D0),P0.set(D0,d0),b.uniforms=U0.uniforms}let z0=b.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)z0.clippingPlanes=d.uniform;if(JZ(M,U0),b.needsLights=aK(M),b.lightsStateVersion=L0,b.needsLights)z0.ambientLightColor.value=g.state.ambient,z0.sunLights.value=g.state.sun,z0.sunLightShadows.value=g.state.sunShadow,z0.directionalLights.value=g.state.directional,z0.directionalLightShadows.value=g.state.directionalShadow,z0.spotLights.value=g.state.spot,z0.spotLightShadows.value=g.state.spotShadow,z0.rectAreaLights.value=g.state.rectArea,z0.ltc_1.value=g.state.rectAreaLTC1,z0.ltc_2.value=g.state.rectAreaLTC2,z0.pointLights.value=g.state.point,z0.pointLightShadows.value=g.state.pointShadow,z0.hemisphereLights.value=g.state.hemi,z0.sunShadowMatrix.value=g.state.sunShadowMatrix,z0.sunShadowCascade.value=g.state.sunShadowCascade,z0.directionalShadowMatrix.value=g.state.directionalShadowMatrix,z0.spotLightMatrix.value=g.state.spotLightMatrix,z0.spotLightMap.value=g.state.spotLightMap,z0.pointShadowMatrix.value=g.state.pointShadowMatrix;return b.numLightProbeGrids=t$(P.state.lightProbeGridArray),b.currentProgram=d0,b.uniformsList=null,d0}function sK(M,_,m,b,g){let X0=y0.get(M),L0=X0.currentProgram.id+","+b+","+g,U0=X0.programVariants.get(L0);if(U0===void 0)U0=b8(M,_,m),X0.programVariants.set(L0,U0);else X0.currentProgram=U0,X0.uniformsList=null,X0.outputColorSpace=b,X0.toneMapping=g;return U0}function e$(M){if(M.uniformsList===null){let _=M.currentProgram.getUniforms();M.uniformsList=X6.seqWithValue(_.seq,M.uniforms)}return M.uniformsList}function JZ(M,_){let m=y0.get(M);m.outputColorSpace=_.outputColorSpace,m.batching=_.batching,m.batchingColor=_.batchingColor,m.instancing=_.instancing,m.instancingColor=_.instancingColor,m.instancingMorph=_.instancingMorph,m.skinning=_.skinning,m.morphTargets=_.morphTargets,m.morphNormals=_.morphNormals,m.morphColors=_.morphColors,m.morphTargetsCount=_.morphTargetsCount,m.numClippingPlanes=_.numClippingPlanes,m.numIntersection=_.numClipIntersection,m.vertexAlphas=_.vertexAlphas,m.vertexTangents=_.vertexTangents,m.toneMapping=_.toneMapping}function iK(M,_,m,b,g){if(_.isScene!==!0)_=vJ;b0.resetTextureUnits();let X0=_.fog,L0=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?_.environment:null,U0=x===null?T.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:u0.workingColorSpace,D0=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,P0=LJ.get(b.envMap||L0,D0),v0=b.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,d0=!!m.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),z0=!!m.morphAttributes.position,l0=!!m.morphAttributes.normal,XJ=!!m.morphAttributes.color,QJ=H9;if(b.toneMapped){if(x===null||x.isXRRenderTarget===!0)QJ=T.toneMapping}let t0=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,VJ=t0!==void 0?t0.length:0,V0=y0.get(b),_J=P.state.lights;if(YJ===!0){if(GJ===!0||M!==u){let $J=M===u&&b.id===t;d.setState(b,M,$J)}}let i0=!1,h9=!1;if(b.version===V0.__version){if(V0.needsLights&&V0.lightsStateVersion!==_J.state.version)i0=!0;else if(g.isBatchedMesh&&V0.batching===!1)i0=!0;else if(!g.isBatchedMesh&&V0.batching===!0)i0=!0;else if(g.isBatchedMesh&&V0.batchingColor===!0&&g._colorsTexture===null)i0=!0;else if(g.isBatchedMesh&&V0.batchingColor===!1&&g._colorsTexture!==null)i0=!0;else if(g.isInstancedMesh&&V0.instancing===!1)i0=!0;else if(!g.isInstancedMesh&&V0.instancing===!0)i0=!0;else if(g.isSkinnedMesh&&V0.skinning===!1)i0=!0;else if(!g.isSkinnedMesh&&V0.skinning===!0)i0=!0;else if(g.isInstancedMesh&&V0.instancingColor===!0&&g.instanceColor===null)i0=!0;else if(g.isInstancedMesh&&V0.instancingColor===!1&&g.instanceColor!==null)i0=!0;else if(g.isInstancedMesh&&V0.instancingMorph===!0&&g.morphTexture===null)i0=!0;else if(g.isInstancedMesh&&V0.instancingMorph===!1&&g.morphTexture!==null)i0=!0;else if(V0.envMap!==P0)i0=!0;else if(b.fog===!0&&V0.fog!==X0)i0=!0;else if(V0.numClippingPlanes!==void 0&&(V0.numClippingPlanes!==d.numPlanes||V0.numIntersection!==d.numIntersection))i0=!0;else if(V0.vertexAlphas!==v0)i0=!0;else if(V0.vertexTangents!==d0)i0=!0;else if(V0.morphTargets!==z0)i0=!0;else if(V0.morphNormals!==l0)i0=!0;else if(V0.morphColors!==XJ)i0=!0;else if(V0.morphTargetsCount!==VJ)i0=!0;else if(V0.numLightProbeGrids!==t$(P.state.lightProbeGridArray))i0=!0;else if(V0.outputColorSpace!==U0||V0.toneMapping!==QJ)h9=!0}else i0=!0,V0.__version=b.version;let BJ=V0.currentProgram;if(i0===!0||h9===!0){if(BJ=h9===!0?sK(b,_,g,U0,QJ):b8(b,_,g),j&&b.isNodeMaterial)j.onUpdateProgram(b,BJ,V0)}let N6=!1,A9=!1,x9=!1,s0=BJ.getUniforms(),RJ=V0.uniforms;if(G0.useProgram(BJ.program))N6=!0,A9=!0,x9=!0;if(b.id!==t)t=b.id,A9=!0;if(N6||u!==M){if(G0.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();s0.setValue(S,"projectionMatrix",M.projectionMatrix),s0.setValue(S,"viewMatrix",M.matrixWorldInverse);let EJ=s0.map.cameraPosition;if(EJ!==void 0)EJ.setValue(S,KJ.setFromMatrixPosition(M.matrixWorld));if(OJ.logarithmicDepthBuffer)s0.setValue(S,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)s0.setValue(S,"isOrthographic",M.isOrthographicCamera===!0);if(u!==M)u=M,A9=!0,x9=!0}if(V0.needsLights){if(_J.state.sunShadowMap.length>0)s0.setValue(S,"sunShadowMap",_J.state.sunShadowMap,b0);if(_J.state.directionalShadowMap.length>0)s0.setValue(S,"directionalShadowMap",_J.state.directionalShadowMap,b0);if(_J.state.spotShadowMap.length>0)s0.setValue(S,"spotShadowMap",_J.state.spotShadowMap,b0);if(_J.state.pointShadowMap.length>0)s0.setValue(S,"pointShadowMap",_J.state.pointShadowMap,b0)}if(g.isSkinnedMesh){s0.setOptional(S,g,"bindMatrix"),s0.setOptional(S,g,"bindMatrixInverse");let $J=g.skeleton;if($J){if($J.boneTexture===null)$J.computeBoneTexture();s0.setValue(S,"boneTexture",$J.boneTexture,b0)}}if(g.isBatchedMesh){if(s0.setOptional(S,g,"batchingTexture"),s0.setValue(S,"batchingTexture",g._matricesTexture,b0),s0.setOptional(S,g,"batchingIdTexture"),s0.setValue(S,"batchingIdTexture",g._indirectTexture,b0),s0.setOptional(S,g,"batchingColorTexture"),g._colorsTexture!==null)s0.setValue(S,"batchingColorTexture",g._colorsTexture,b0)}let nJ=m.morphAttributes;if(nJ.position!==void 0||nJ.normal!==void 0||nJ.color!==void 0)w0.update(g,m,BJ);if(A9||V0.receiveShadow!==g.receiveShadow)V0.receiveShadow=g.receiveShadow,s0.setValue(S,"receiveShadow",g.receiveShadow);if((b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&_.environment!==null)RJ.envMapIntensity.value=_.environmentIntensity;if(RJ.dfgLUT!==void 0)RJ.dfgLUT.value=V5();if(A9){if(s0.setValue(S,"toneMappingExposure",T.toneMappingExposure),V0.needsLights)oK(RJ,x9);if(X0&&b.fog===!0)o.refreshFogUniforms(RJ,X0);if(o.refreshMaterialUniforms(RJ,b,C0,A0,P.state.transmissionRenderTarget[M.id]),V0.needsLights&&V0.numLightProbeGrids>0){let $J=C,EJ=0;for(let tJ of P.state.lightProbeGridArray){if(tJ.texture===null)continue;$J.textures[EJ]=tJ.texture,$J.min[EJ]=tJ.boundingBox.min,$J.max[EJ]=tJ.boundingBox.max,$J.resolution[EJ]=tJ.resolution,$J.intensity[EJ]=tJ.intensity,EJ++}for(let tJ in $J)$J[tJ].length=EJ;RJ.probesSH.value=$J.textures,RJ.probesMin.value=$J.min,RJ.probesMax.value=$J.max,RJ.probesResolution.value=$J.resolution,RJ.probesIntensity.value=$J.intensity}X6.upload(S,e$(V0),RJ,b0)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0)X6.upload(S,e$(V0),RJ,b0),b.uniformsNeedUpdate=!1;if(b.isSpriteMaterial)s0.setValue(S,"center",g.center);if(s0.setValue(S,"modelViewMatrix",g.modelViewMatrix),s0.setValue(S,"normalMatrix",g.normalMatrix),s0.setValue(S,"modelMatrix",g.matrixWorld),b.uniformsGroups!==void 0){let $J=b.uniformsGroups;for(let EJ=0,tJ=$J.length;EJ<tJ;EJ++){let $Z=$J[EJ];N0.update($Z,BJ),N0.bind($Z,BJ)}}return BJ}function oK(M,_){M.ambientLightColor.needsUpdate=_,M.sunLights.needsUpdate=_,M.sunLightShadows.needsUpdate=_,M.directionalLights.needsUpdate=_,M.directionalLightShadows.needsUpdate=_,M.pointLights.needsUpdate=_,M.pointLightShadows.needsUpdate=_,M.spotLights.needsUpdate=_,M.spotLightShadows.needsUpdate=_,M.rectAreaLights.needsUpdate=_,M.hemisphereLights.needsUpdate=_}function aK(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return n},this.getActiveMipmapLevel=function(){return i},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(M,_,m){let b=y0.get(M);if(b.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1)b.__useRenderToTexture=!1;y0.get(M.texture).__webglTexture=_,y0.get(M.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:m,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,_){let m=y0.get(M);m.__webglFramebuffer=_,m.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(M,_=0,m=0){x=M,n=_,i=m;let b=null,g=!1,X0=!1;if(M){let U0=y0.get(M);if(U0.__useDefaultFramebuffer!==void 0){G0.bindFramebuffer(S.FRAMEBUFFER,U0.__webglFramebuffer),r.copy(M.viewport),M0.copy(M.scissor),R0=M.scissorTest,G0.viewport(r),G0.scissor(M0),G0.setScissorTest(R0),t=-1;return}else if(U0.__webglFramebuffer===void 0)b0.setupRenderTarget(M);else if(U0.__hasExternalTextures)b0.rebindTextures(M,y0.get(M.texture).__webglTexture,y0.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let v0=M.depthTexture;if(U0.__boundDepthTexture!==v0){if(v0!==null&&y0.has(v0)&&(M.width!==v0.image.width||M.height!==v0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");b0.setupDepthRenderbuffer(M)}}let D0=M.texture;if(D0.isData3DTexture||D0.isDataArrayTexture||D0.isCompressedArrayTexture)X0=!0;let P0=y0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(P0[_]))b=P0[_][m];else b=P0[_];g=!0}else if(M.samples>0&&b0.useMultisampledRTT(M)===!1)b=y0.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(P0))b=P0[m];else b=P0;r.copy(M.viewport),M0.copy(M.scissor),R0=M.scissorTest}else r.copy(B0).multiplyScalar(C0).round(),M0.copy(T0).multiplyScalar(C0).round(),R0=o0;if(m!==0)b=l;if(G0.bindFramebuffer(S.FRAMEBUFFER,b))G0.drawBuffers(M,b);if(G0.viewport(r),G0.scissor(M0),G0.setScissorTest(R0),g){let U0=y0.get(M.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+_,U0.__webglTexture,m)}else if(X0){let U0=_;for(let D0=0;D0<M.textures.length;D0++){let P0=y0.get(M.textures[D0]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+D0,P0.__webglTexture,m,U0)}}else if(M!==null&&m!==0){let U0=y0.get(M.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,U0.__webglTexture,m)}t=-1};function QZ(M){let _=y0.get(M);if(_.__readFormat!==M.format||_.__readType!==M.type)_.__readFormat=M.format,_.__readType=M.type,_.__formatReadable=OJ.textureFormatReadable(M.format),_.__typeReadable=OJ.textureTypeReadable(M.type);return _}if(this.readRenderTargetPixels=function(M,_,m,b,g,X0,L0,U0=0){if(!(M&&M.isWebGLRenderTarget)){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let D0=y0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&L0!==void 0)D0=D0[L0];if(Array.isArray(D0))D0=D0[0];if(D0){let P0=G0.getBoundFramebuffer(S.READ_FRAMEBUFFER);G0.bindFramebuffer(S.READ_FRAMEBUFFER,D0);try{let v0=M.textures[U0],d0=v0.format,z0=v0.type;if(M.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+U0);let l0=QZ(v0);if(l0.__formatReadable===!1){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(l0.__typeReadable===!1){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(_>=0&&_<=M.width-b&&(m>=0&&m<=M.height-g))S.readPixels(_,m,b,g,e.convert(d0),e.convert(z0),X0)}finally{G0.bindFramebuffer(S.READ_FRAMEBUFFER,P0)}}},this.readRenderTargetPixelsAsync=async function(M,_,m,b,g,X0,L0,U0=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let D0=y0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&L0!==void 0)D0=D0[L0];if(Array.isArray(D0))D0=D0[0];if(D0)if(_>=0&&_<=M.width-b&&(m>=0&&m<=M.height-g)){let P0=G0.getBoundFramebuffer(S.READ_FRAMEBUFFER);G0.bindFramebuffer(S.READ_FRAMEBUFFER,D0);let v0=M.textures[U0],d0=v0.format,z0=v0.type;if(M.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+U0);let l0=QZ(v0);if(l0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(l0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let XJ=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,XJ),S.bufferData(S.PIXEL_PACK_BUFFER,X0.byteLength,S.STREAM_READ),S.readPixels(_,m,b,g,e.convert(d0),e.convert(z0),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),G0.bindFramebuffer(S.READ_FRAMEBUFFER,P0);let QJ=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await vW(S,QJ,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,XJ),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,X0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(XJ),S.deleteSync(QJ),X0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,_=null,m=0){let b=Math.pow(2,-m),g=Math.floor(M.image.width*b),X0=Math.floor(M.image.height*b),L0=_!==null?_.x:0,U0=_!==null?_.y:0;b0.setTexture2D(M,0),G0.activeTexture(S.TEXTURE0),S.copyTexSubImage2D(S.TEXTURE_2D,m,0,0,L0,U0,g,X0),G0.unbindTexture()},this.copyTextureToTexture=function(M,_,m=null,b=null,g=0,X0=0){let L0,U0,D0,P0,v0,d0,z0,l0,XJ,QJ=M.isCompressedTexture?M.mipmaps[X0]:M.image;if(m!==null)L0=m.max.x-m.min.x,U0=m.max.y-m.min.y,D0=m.isBox3?m.max.z-m.min.z:1,P0=m.min.x,v0=m.min.y,d0=m.isBox3?m.min.z:0;else{let s0=Math.pow(2,-g);if(L0=Math.floor(M.width*s0),U0=Math.floor(M.height*s0),M.isDataArrayTexture)D0=QJ.depth;else if(M.isData3DTexture)D0=Math.floor(QJ.depth*s0);else D0=1;P0=0,v0=0,d0=0}if(b!==null)z0=b.x,l0=b.y,XJ=b.z;else z0=0,l0=0,XJ=0;let t0=e.convert(_.format),VJ=e.convert(_.type),V0;if(_.isData3DTexture)b0.setTexture3D(_,0),V0=S.TEXTURE_3D;else if(_.isDataArrayTexture||_.isCompressedArrayTexture)b0.setTexture2DArray(_,0),V0=S.TEXTURE_2D_ARRAY;else b0.setTexture2D(_,0),V0=S.TEXTURE_2D;G0.activeTexture(S.TEXTURE0),G0.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,_.flipY),G0.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),G0.pixelStorei(S.UNPACK_ALIGNMENT,_.unpackAlignment);let _J=G0.getParameter(S.UNPACK_ROW_LENGTH),i0=G0.getParameter(S.UNPACK_IMAGE_HEIGHT),h9=G0.getParameter(S.UNPACK_SKIP_PIXELS),BJ=G0.getParameter(S.UNPACK_SKIP_ROWS),N6=G0.getParameter(S.UNPACK_SKIP_IMAGES);G0.pixelStorei(S.UNPACK_ROW_LENGTH,QJ.width),G0.pixelStorei(S.UNPACK_IMAGE_HEIGHT,QJ.height),G0.pixelStorei(S.UNPACK_SKIP_PIXELS,P0),G0.pixelStorei(S.UNPACK_SKIP_ROWS,v0),G0.pixelStorei(S.UNPACK_SKIP_IMAGES,d0);let A9=M.isDataArrayTexture||M.isData3DTexture,x9=_.isDataArrayTexture||_.isData3DTexture;if(M.isDepthTexture){let s0=y0.get(M),RJ=y0.get(_),nJ=y0.get(s0.__renderTarget),$J=y0.get(RJ.__renderTarget);G0.bindFramebuffer(S.READ_FRAMEBUFFER,nJ.__webglFramebuffer),G0.bindFramebuffer(S.DRAW_FRAMEBUFFER,$J.__webglFramebuffer);for(let EJ=0;EJ<D0;EJ++){if(A9)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,y0.get(M).__webglTexture,g,d0+EJ),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,y0.get(_).__webglTexture,X0,XJ+EJ);S.blitFramebuffer(P0,v0,P0+L0,v0+U0,z0,l0,z0+L0,l0+U0,S.DEPTH_BUFFER_BIT,S.NEAREST)}G0.bindFramebuffer(S.READ_FRAMEBUFFER,null),G0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(g!==0||M.isRenderTargetTexture||y0.has(M)){let s0=y0.get(M),RJ=y0.get(_);G0.bindFramebuffer(S.READ_FRAMEBUFFER,f),G0.bindFramebuffer(S.DRAW_FRAMEBUFFER,y);for(let nJ=0;nJ<D0;nJ++){if(A9)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,s0.__webglTexture,g,d0+nJ);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,s0.__webglTexture,g);if(x9)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,RJ.__webglTexture,X0,XJ+nJ);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,RJ.__webglTexture,X0);if(g!==0)S.blitFramebuffer(P0,v0,P0+L0,v0+U0,z0,l0,z0+L0,l0+U0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(x9)S.copyTexSubImage3D(V0,X0,z0,l0,XJ+nJ,P0,v0,L0,U0);else S.copyTexSubImage2D(V0,X0,z0,l0,P0,v0,L0,U0)}G0.bindFramebuffer(S.READ_FRAMEBUFFER,null),G0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(x9)if(M.isDataTexture||M.isData3DTexture)S.texSubImage3D(V0,X0,z0,l0,XJ,L0,U0,D0,t0,VJ,QJ.data);else if(_.isCompressedArrayTexture)S.compressedTexSubImage3D(V0,X0,z0,l0,XJ,QJ.width,QJ.height,D0,t0,QJ.data);else S.texSubImage3D(V0,X0,z0,l0,XJ,L0,U0,D0,t0,VJ,QJ);else if(M.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,X0,z0,l0,L0,U0,t0,VJ,QJ.data);else if(M.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,X0,z0,l0,QJ.width,QJ.height,t0,QJ.data);else S.texSubImage2D(S.TEXTURE_2D,X0,z0,l0,L0,U0,t0,VJ,QJ);if(G0.pixelStorei(S.UNPACK_ROW_LENGTH,_J),G0.pixelStorei(S.UNPACK_IMAGE_HEIGHT,i0),G0.pixelStorei(S.UNPACK_SKIP_PIXELS,h9),G0.pixelStorei(S.UNPACK_SKIP_ROWS,BJ),G0.pixelStorei(S.UNPACK_SKIP_IMAGES,N6),X0===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0)S.generateMipmap(V0);G0.unbindTexture()},this.initRenderTarget=function(M){if(y0.get(M).__webglFramebuffer===void 0)b0.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)b0.setTextureCube(M,0);else if(M.isData3DTexture)b0.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)b0.setTexture2DArray(M,0);else b0.setTexture2D(M,0);G0.unbindTexture()},this.resetState=function(){n=0,i=0,x=null,G0.reset(),Z0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return W$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=u0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=u0._getUnpackColorSpace()}}function f8(J,Q=1){if(J.magFilter=AJ,J.minFilter=AJ,J.generateMipmaps=!1,J.colorSpace=Z7,Q>1)J.repeat.set(1/Q,1),J.offset.set(0,0);return J.needsUpdate=!0,J}var f$={panel:new h0(3286122),beam:new h0(3114697),text:new h0(16775400)},b$=260,P7=(J)=>{return J.value=J.value*1664525+1013904223>>>0,J.value/4294967296};function h$(J){let Q=new Float32Array(b$*3),$=new Float32Array(b$*3),Z={value:5350647};for(let Y=0;Y<b$;Y++){let X=Y*3;Q[X]=(P7(Z)-0.5)*140,Q[X+1]=(P7(Z)-0.4)*90,Q[X+2]=65+P7(Z)*45;let U=P7(Z),q=U<0.7?f$.panel:U<0.94?f$.beam:f$.text;$[X]=q.r,$[X+1]=q.g,$[X+2]=q.b}let W=new SJ;W.setAttribute("position",new kJ(Q,3)),W.setAttribute("color",new kJ($,3));let K=new Z6({size:Math.max(1,Math.round(J)),sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1}),H=new E7(W,K);return H.frustumCulled=!1,{points:H,setPixelSize:(Y)=>{K.size=Math.max(1,Math.round(Y))},dispose:()=>{W.dispose(),K.dispose()}}}var B5={corridorWidth:10,corridorHeight:12,eventHorizonY:0,ceilingY:12,shipStartY:4.5,shipRadius:0.55,forwardSpeed:14,gravity:-24,boostVelocity:9.5,boostDurationMs:180,boostReducedDurationMs:100,eventHorizonDeathMs:280,crashDeathMs:600,reducedDeathMs:190,skipDeathFromMs:190},I9=B5;var SK=460303,z5=3286122,I5=0.1,jK=3,x$=3,g$=6,f9=2.4,yK=12*Math.PI/180,p$=4,A5=28,vK=[0,0.006,0.026,0.064,0.124,0.214,0.35,0.565],w5=(J)=>{let Q=Math.max(0,Math.min(1,J));if(Q>=1)return 1;return vK[Math.floor(Q*vK.length)]},fK=(J)=>{return 1-(1-Math.max(0,Math.min(1,J)))**3},U6=(J,Q)=>Math.min(1,Math.floor(Math.max(0,Math.min(1,J))*Q)/Q),bK=(J)=>Math.max(1,Math.ceil(J*0.05/16)),P5=(J,Q)=>{let $=[];for(let H=0;H<A5;H++){let Y=(H-2)*p$,X=Y+1.5;$.push(-J,Q,Y,-J,Q,X),$.push(J,Q,Y,J,Q,X)}let Z=new SJ;Z.setAttribute("position",new kJ($,3));let W=new $6({color:z5}),K=new q7(Z,W);return K.frustumCulled=!1,K};function m$(J,Q,$){let Z=new v$({canvas:J,antialias:!1,powerPreference:"high-performance"});Z.setClearColor(new h0(SK),1);let W=new X7;W.background=new h0(SK);let K=new jJ(60,1,0.1,200),H=new k7,Y=f8(H.load("./dist/assets/images/ship.png"),jK),X=f8(H.load("./dist/assets/images/thruster-puff.png"),x$),U=f8(H.load("./dist/assets/images/black-hole-vortex.png"),g$),q=f8(H.load("./dist/assets/images/event-horizon-rim.png"));q.wrapS=i6;let F=I9.corridorWidth*1.6;q.repeat.set(F/1.2,1);let G=new T8({map:Y,transparent:!0,depthWrite:!1}),O=new J6(G);O.scale.set(f9,f9,1),W.add(O);let k=new T8({map:X,transparent:!0,depthWrite:!1}),V=new J6(k);V.position.set(0,-0.8125,-0.01),V.visible=!1,O.add(V);let E=new v9(18,9),D=new S8({map:U,transparent:!0,depthWrite:!1}),z=new lJ(E,D);z.rotation.x=-Math.PI/2,z.position.set(0,I9.eventHorizonY-0.12,2),W.add(z);let C=new v9(F,0.45),I=new S8({map:q,transparent:!0,depthWrite:!1}),P=new lJ(C,I);P.rotation.x=-Math.PI/2,P.position.set(0,I9.eventHorizonY,0),W.add(P);let A=P5(I9.corridorWidth/2,I9.eventHorizonY+0.02);W.add(A);let N=h$(bK(Q.clientHeight||800));W.add(N.points);let L=new Set,T=null,h=$.getState().phase,j=0,l=0,f=0,y=!1,n=matchMedia("(prefers-reduced-motion: reduce)"),i=n.matches;$.setReducedMotion(i);let x=(Q0)=>{i=Q0.matches,$.setReducedMotion(i)};n.addEventListener("change",x);let t=()=>{if(y)return;let Q0=Math.max(1,Q.clientWidth),_0=Math.max(1,Q.clientHeight);K.aspect=Q0/_0,K.updateProjectionMatrix(),Z.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Z.setSize(Q0,_0,!1),N.setPixelSize(bK(_0))};window.addEventListener("resize",t);let u=(Q0)=>{Q0.preventDefault(),A0()};J.addEventListener("webglcontextlost",u),t();let r=(Q0)=>{let{ship:_0,deathElapsedMs:B0}=Q0;if(i){O.position.set(_0.x,_0.y,_0.z),G.opacity=B0<70?1:1-U6((B0-70)/120,3);return}let T0=Q0.deathCause==="crash"?190:0,o0=Q0.deathCause==="crash"?290:160,n0=T0+o0,WJ=120,YJ=I9.eventHorizonY;if(B0<n0){let UJ=w5((B0-T0)/o0);O.position.set(_0.x,Q0.deathStartY+(YJ-Q0.deathStartY)*UJ,_0.z),O.scale.set(f9*(1-0.5*UJ),f9*(1+0.75*UJ),1);return}let GJ=U6((B0-n0)/WJ,3);O.position.set(_0.x,YJ,_0.z),O.scale.set(f9*0.5*(1-GJ),f9*1.75*(1-GJ),1);let PJ=(B0-n0)/(WJ/2),KJ=PJ<1?1+0.15*U6(PJ,2):1.15-0.15*U6(PJ-1,2);z.scale.set(KJ,KJ,1)},M0=(Q0)=>{if(V.visible=!0,i){X.offset.x=0,V.position.y=-0.8125;return}let _0=Q0<60?yK*fK(Q0/60):yK*(1-fK((Q0-60)/120));G.rotation=_0;let B0=Math.min(x$-1,Math.floor(Q0/60));X.offset.x=B0/x$,V.position.y=-0.8125-0.25*U6(Q0/180,4)},R0=(Q0)=>{let{phase:_0,ship:B0}=Q0;if(O.visible=_0!=="gameover",G.opacity=1,G.rotation=0,O.scale.set(f9,f9,1),V.visible=!1,z.scale.set(1,1,1),_0==="gameover")return;let T0=i?0:Math.floor(f/250)%2;if(Y.offset.x=T0/jK,_0==="dying"){r(Q0);return}if(O.position.set(B0.x,B0.y,B0.z),Q0.boostActive)M0(Q0.boostElapsedMs)},a=(Q0)=>{let _0=$.getState(),{z:B0}=_0.ship;K.position.set(0,12,B0-15),K.lookAt(0,5.2,B0+1);let T0=i?0:Math.floor(f/125)%g$;U.offset.x=T0/g$,z.position.z=B0+2,P.position.z=B0,A.position.z=Math.floor(B0/p$)*p$,N.points.position.set(0,0,B0-15),R0(_0);for(let o0 of L)o0(_0,Q0);Z.render(W,K)},$0=(Q0)=>{if(y)return;j=requestAnimationFrame($0);let _0=l===0?0:(Q0-l)/1000;l=Q0;let B0=Math.min(I5,Math.max(0,_0));f+=B0*1000,$.step(B0);let T0=$.getState();if(h!=="dying"&&T0.phase==="dying"&&T0.deathCause)T?.(T0.deathCause);h=T0.phase,a(B0)},k0=()=>{if(y||j!==0)return;l=0,j=requestAnimationFrame($0)},A0=()=>{if(j!==0)cancelAnimationFrame(j),j=0};return{scene:W,camera:K,start:k0,stop:A0,resize:t,dispose:()=>{y=!0,A0(),window.removeEventListener("resize",t),n.removeEventListener("change",x),J.removeEventListener("webglcontextlost",u),Y.dispose(),X.dispose(),U.dispose(),q.dispose(),G.dispose(),k.dispose(),E.dispose(),D.dispose(),C.dispose(),I.dispose(),A.geometry.dispose(),A.material.dispose(),N.dispose(),Z.dispose()},setOnDeath:(Q0)=>{T=Q0},registerUpdater:(Q0)=>{return L.add(Q0),()=>{L.delete(Q0)}}}}var l$=(J,Q)=>({phase:"idle",ship:{x:0,y:J.shipStartY,z:0,vy:0},score:0,forwardSpeed:J.forwardSpeed,deathCause:null,deathStartY:J.shipStartY,deathElapsedMs:0,boostActive:!1,boostElapsedMs:0,reducedMotion:Q,elapsedMs:0});function d$(J={},Q={}){let $={...I9,...J},Z=Q.reducedMotion??!1,W=l$($,Z),K=()=>{W=l$($,Z)},H=()=>{W=l$($,Z),W.phase="playing"},Y=()=>{if(W.phase!=="playing")return!1;return W.ship.vy=$.boostVelocity,W.boostActive=!0,W.boostElapsedMs=0,!0},X=(k)=>{Z=k,W.reducedMotion=k},U=()=>{if(W.phase!=="dying")return!1;if(W.deathElapsedMs+0.000001<$.skipDeathFromMs)return!1;return W.phase="gameover",!0},q=()=>{if(W.reducedMotion)return $.reducedDeathMs;return W.deathCause==="crash"?$.crashDeathMs:$.eventHorizonDeathMs},F=(k)=>{if(W.deathElapsedMs+=k,W.deathElapsedMs+0.000001>=q())W.phase="gameover"},G=(k)=>{let{ship:V}=W,E=V.y-$.eventHorizonY,D=V.vy*V.vy-2*$.gravity*E,z=$.gravity<0&&D>=0&&E>0?Math.min(k,Math.max(0,(-V.vy-Math.sqrt(D))/$.gravity)):0,C=Math.max(0,(k-z)*1000);if(V.z+=W.forwardSpeed*z,V.y=$.eventHorizonY,V.vy=0,W.elapsedMs+=z*1000,W.boostActive=!1,W.phase="dying",W.deathCause="eventHorizon",W.deathStartY=$.eventHorizonY,W.deathElapsedMs=0,C>0)F(C)};return{getState:()=>W,start:H,reset:K,boost:Y,setReducedMotion:X,skipDeath:U,step:(k)=>{if(!Number.isFinite(k)||k<=0)return;let V=k*1000;if(W.phase==="dying"){F(V);return}if(W.phase!=="playing")return;let{ship:E}=W,D=E.y+E.vy*k+0.5*$.gravity*k*k;if(D<=$.eventHorizonY+0.000000001){G(k);return}let z=E.vy+$.gravity*k,C=E.z+W.forwardSpeed*k;if(D>$.ceilingY)E.y=$.ceilingY,E.vy=Math.min(z,0);else E.y=D,E.vy=z;if(E.z=C,W.elapsedMs+=V,W.boostActive){W.boostElapsedMs+=V;let I=W.reducedMotion?$.boostReducedDurationMs:$.boostDurationMs;if(W.boostElapsedMs>=I)W.boostActive=!1}}}}var C5=(J)=>!J.repeat&&(J.key==="ArrowUp"||J.key==="w"||J.key==="W"),hK=C5;var _5="button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay",T5=(J)=>pK().then((Q)=>Q?.savePersonalBest(J)).catch((Q)=>console.warn("Cloud sync failed; scores stay on this device.",Q));function S5(){let J=N9("#startGameBtn"),Q=N9("#overlay"),$=N9("#toggleMusic"),Z=N9("#musicLabel"),W=N9("#toggleSettings"),K=N9("#resetScores"),H=N9("#cScore"),Y=N9(".gameContainer");document.body.classList.add("isMode3d");let X=document.createElement("canvas");X.className="game3dCanvas",X.setAttribute("aria-hidden","true"),Y.appendChild(X);let U=new c$("./dist/assets/audio/bgMusic.ogg"),q=new c$("./dist/assets/audio/hit.mp3"),F=new dK,G=d$(),O=m$(X,Y,G),k=(localStorage.getItem(u$)||"false")==="true",V=()=>{$.setAttribute("aria-pressed",`${k}`),Z.textContent=k?"Music on":"Music off"},E=()=>{k=!k,V(),localStorage.setItem(u$,k.toString())},D=()=>{if(k)U.loopOn(),U.play()},z=()=>!Q.classList.contains("hidden")||W.getAttribute("aria-expanded")==="true",C=()=>{H.textContent="0",Y.classList.remove("isSwallowed","isCrashing","isSwallowing"),G.start(),Q.classList.add("hidden"),J.blur(),D()},I=()=>{if(G.getState().phase==="dying")G.step(1);Q.classList.add("isGameOver"),Q.classList.remove("hidden"),gK(N9(".screen")),J.focus(),mK().catch((L)=>console.warn("Sign-in hint unavailable.",L))},P=(L)=>{if(k)U.stop(),q.play();let T=G.getState().score;xK(Y,L,()=>{try{lK(F,T)}catch(j){console.warn("Could not persist score locally.",j)}uK(T5(T))},I)},A=(L)=>{let T=W.getAttribute("aria-expanded")==="true";if(L.key==="Escape"&&T){n$();return}if(z()||!hK(L))return;if(G.boost())L.preventDefault()},N=(L)=>{if(z())return;if(L.pointerType==="mouse"&&L.button!==0)return;if(L.target instanceof Element&&L.target.closest(_5))return;G.boost()};O.setOnDeath(P),V(),F.updateLeaderboard(),J.addEventListener("click",C),$.addEventListener("click",E),K.addEventListener("click",()=>{F.resetLeaderBoard()}),W.addEventListener("click",n$),document.addEventListener("keydown",A),document.addEventListener("pointerdown",N),O.start(),cK().catch((L)=>console.warn("Sign-in unavailable.",L))}export{S5 as default};
