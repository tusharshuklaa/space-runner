import{b as gZ,c as S8,f as iX,g as oX,h as aX,i as rX,j as tX,k as eX,l as JY,m as QY,n as SQ,o as AZ}from"./app-hd0mddty.js";import{p as pY,t as _Z}from"./app-djk9qpcf.js";var XY=120,xZ=480;function fQ(J,Q){let $=null,K=null,Z=null,U=()=>{if($!==null)clearTimeout($),$=null;if(K!==null)clearTimeout(K),K=null;J.classList.remove("isCleared3d"),Z?.cancel(),Z=null};return{trigger:(X,Y,G)=>{U();let H=Math.round(X),N=Math.round(Y);if(!G)gZ(J,"isCleared3d"),$=setTimeout(()=>{J.classList.remove("isCleared3d"),$=null},XY);if(typeof Q.animate==="function"){let q=G?[{transform:`translate(${H}px, ${N}px)`,opacity:1},{transform:`translate(${H}px, ${N}px)`,opacity:1}]:[{transform:`translate(${H}px, ${N}px)`,opacity:1,offset:0},{transform:`translate(${H}px, ${N-16}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${H}px, ${N-24}px)`,opacity:0,offset:1}];Z=Q.animate(q,{duration:xZ,easing:G?"steps(1)":"steps(8)",fill:"none"}),K=setTimeout(()=>{Z?.cancel(),Z=null,K=null},xZ)}},clear:U}}function bQ(J,Q=6){let $=Array.from({length:Math.max(1,Q)},()=>{let Y=document.createElement("span");return Y.className="scorePop3d scorePopDebris3d",Y.setAttribute("aria-hidden","true"),Y.textContent="+5",J.appendChild(Y),{el:Y,delayTimer:null,endTimer:null,animation:null}}),K=0,Z=(Y)=>{if(Y.delayTimer!==null)clearTimeout(Y.delayTimer),Y.delayTimer=null;if(Y.endTimer!==null)clearTimeout(Y.endTimer),Y.endTimer=null;Y.animation?.cancel(),Y.animation=null},U=()=>{for(let Y of $)Z(Y)};return{trigger:(Y,G,H)=>{let N=$[K];K=(K+1)%$.length,Z(N);let q=Math.round(Y),F=Math.round(G);N.delayTimer=setTimeout(()=>{if(N.delayTimer=null,typeof N.el.animate!=="function")return;let D=H?[{transform:`translate(${q}px, ${F}px)`,opacity:1},{transform:`translate(${q}px, ${F}px)`,opacity:1}]:[{transform:`translate(${q}px, ${F}px)`,opacity:1,offset:0},{transform:`translate(${q}px, ${F-11}px)`,opacity:1,offset:0.6666666666666666},{transform:`translate(${q}px, ${F-16}px)`,opacity:0,offset:1}];N.animation=N.el.animate(D,{duration:400,easing:H?"steps(1)":"steps(8)",fill:"none"}),N.endTimer=setTimeout(()=>{N.animation?.cancel(),N.animation=null,N.endTimer=null},400)},70)},clear:U,dispose:()=>{U();for(let Y of $)Y.el.remove()}}}function yQ(J){let{simulation:Q,isSettingsOpen:$,isMusicOn:K,pauseAudio:Z,resumeAudio:U,resetFrameClock:W,onPauseChange:X}=J;return{isPaused:()=>Q.isPaused(),pause:()=>{if($()||!Q.setPaused(!0))return!1;return Z(),X?.(!0),!0},resume:()=>{if(!Q.setPaused(!1))return!1;if(W(),Q.getState().phase==="playing"&&K())U();return X?.(!1),!0},reset:()=>{let N=Q.setPaused(!1);if(W(),N)X?.(!1)}}}function hQ(J,Q){let $=document.createElement("section");$.className="pauseOverlay hidden",$.setAttribute("role","dialog"),$.setAttribute("aria-modal","true"),$.setAttribute("aria-label","Game paused");let K=document.createElement("div");K.className="pauseCard";let Z=document.createElement("h2");Z.className="pauseTitle",Z.textContent="Paused";let U=document.createElement("button");return U.type="button",U.className="btn btnPrimary pauseResumeBtn",U.textContent="Resume",K.append(Z,U),$.appendChild(K),J.appendChild($),U.addEventListener("click",Q),{show:()=>{$.classList.remove("hidden"),U.focus({preventScroll:!0})},hide:()=>{U.blur(),$.classList.add("hidden")},dispose:()=>{U.removeEventListener("click",Q),$.remove()}}}var r7=Math.PI*2,rJ=(J,Q=0,$=1)=>J<Q?Q:J>$?$:J;var pZ={linear:(J)=>J,inQuad:(J)=>J*J,outQuad:(J)=>1-(1-J)*(1-J),inOutQuad:(J)=>J<0.5?2*J*J:1-Math.pow(-2*J+2,2)/2,inCubic:(J)=>J*J*J,outCubic:(J)=>1-Math.pow(1-J,3),inOutCubic:(J)=>J<0.5?4*J*J*J:1-Math.pow(-2*J+2,3)/2,inQuart:(J)=>J*J*J*J,outQuart:(J)=>1-Math.pow(1-J,4),inExpo:(J)=>J<=0?0:Math.pow(2,10*J-10),outExpo:(J)=>J>=1?1:1-Math.pow(2,-10*J),inSine:(J)=>1-Math.cos(J*Math.PI/2),outSine:(J)=>Math.sin(J*Math.PI/2),inOutSine:(J)=>-(Math.cos(Math.PI*J)-1)/2,inBack:(J,Q=1.70158)=>J<=0?0:J>=1?1:(Q+1)*J*J*J-Q*J*J,outBack:(J,Q=1.70158)=>J<=0?0:J>=1?1:1+(Q+1)*Math.pow(J-1,3)+Q*Math.pow(J-1,2),outElastic:(J)=>J<=0?0:J>=1?1:Math.pow(2,-10*J)*Math.sin((J*10-0.75)*(2*Math.PI/3))+1,outBounce:(J)=>{if(J<0.36363636363636365)return 7.5625*J*J;if(J<0.7272727272727273)return 7.5625*(J-=0.5454545454545454)*J+0.75;if(J<0.9090909090909091)return 7.5625*(J-=0.8181818181818182)*J+0.9375;return 7.5625*(J-=0.9545454545454546)*J+0.984375}};class D7{constructor(J=1){this.s=J>>>0||1}next(){let J=this.s=this.s+1831565813>>>0;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}range(J,Q){return J+(Q-J)*this.next()}int(J,Q){return Math.floor(this.range(J,Q+1))}chance(J){return this.next()<J}sign(){return this.next()<0.5?-1:1}pick(J){return J[Math.floor(this.next()*J.length)]}gauss(){return(this.next()+this.next()+this.next()+this.next()-2)*1.732}}var t7=(J,Q,$)=>-16777216|($&255)<<16|(Q&255)<<8|J&255,w9=(J)=>J&255,P9=(J)=>J>>>8&255,T9=(J)=>J>>>16&255;function a0(J){if(typeof J==="number")return J;let Q=J.replace("#","");if(Q.length===3)Q=Q[0]+Q[0]+Q[1]+Q[1]+Q[2]+Q[2];let $=parseInt(Q.slice(0,6),16);return t7($>>16&255,$>>8&255,$&255)}var mZ=(J)=>"#"+[w9(J),P9(J),T9(J)].map((Q)=>Q.toString(16).padStart(2,"0")).join("");function S9(J,Q,$){return $=rJ($),t7(w9(J)+(w9(Q)-w9(J))*$,P9(J)+(P9(Q)-P9(J))*$,T9(J)+(T9(Q)-T9(J))*$)}var uZ=(J)=>(0.299*w9(J)+0.587*P9(J)+0.114*T9(J))/255,YY=(J)=>J.map(a0);function e7(J,Q){if(J=J.map(a0),J.length===Q)return J;return Array.from({length:Q},($,K)=>J[Math.round(K*(J.length-1)/Math.max(1,Q-1))])}var GY={fire:["#1f0b10","#4a1118","#8c1d1c","#cc3a1a","#f2701f","#ffae35","#ffe27a","#fff8d6"],ember:["#1a0a0e","#3d1012","#701a14","#a8301a","#e0561e","#ff8a2a","#ffc46a"],lava:["#14060a","#380a10","#6e1210","#ac2410","#e8501a","#ff8c2a","#ffd25a"],smoke:["#0e0c12","#1d1a22","#2e2a35","#433e4b","#5c5664","#7b7484","#a39cab"],dust:["#1c1610","#33281c","#4f3f2c","#6e5a40","#927a58","#b89f78","#dcc8a2"],ice:["#0c1430","#162c5c","#1f4f94","#2f7fcc","#58b4ec","#9bdcff","#d8f4ff","#ffffff"],water:["#081830","#0e2e5a","#14508c","#1c76bc","#36a2e0","#78ccf4","#c4ecff","#ffffff"],electric:["#0a0f2e","#172a78","#2550d0","#3f8cff","#7cc8ff","#c8f0ff","#ffffff"],volt:["#24160a","#5e3a0c","#a8680f","#e8a218","#ffd23c","#fff08a","#ffffff"],poison:["#0d1a0c","#173a14","#265e18","#3f8a1e","#6cb82a","#a8e04a","#e0ff8a"],holy:["#2a1c08","#5a3e10","#9a6c18","#d8a428","#ffd84a","#fff09a","#fffbe6","#ffffff"],heal:["#08201a","#0f3f2c","#17663e","#24924e","#3ec466","#7ee88a","#c8ffc4","#ffffff"],arcane:["#140a26","#2b1252","#481c88","#6b2cc0","#9a48ec","#c684ff","#ecc8ff","#ffffff"],shadow:["#050308","#0f0a18","#1c1230","#2c1a4a","#432468","#5e3290","#8048b8","#a970e0"],blood:["#14040a","#3a0a14","#6a101c","#a01824","#d42a30","#ff5a50","#ff9a8a"],earth:["#140e0a","#2a1e14","#47321e","#69492a","#8e6638","#b88a52","#dcb47c"],stone:["#0e0e12","#1c1c24","#2c2c38","#42424f","#5c5c6b","#7d7d8c","#a4a4b2","#d0d0da"],gold:["#1e1206","#4a2c08","#86520c","#c48412","#f0b424","#ffe066","#fff6c4","#ffffff"],leaf:["#0c1a0e","#163418","#225224","#357530","#4f9a3a","#7cc048","#b4e070","#e4ffb0"],wood:["#160c06","#2e1a0c","#4a2c14","#6a421e","#8e5c2c","#b47c40","#d8a464"],metal:["#0c0e14","#1c2230","#2e3648","#4a5468","#6e7a90","#9aa6ba","#d0d8e6","#ffffff"],bone:["#1a1814","#3a352c","#5e5648","#8a806c","#b8ad96","#e4dcc8","#fffaf0"],neon:["#1a0516","#3d0a33","#701560","#b0228f","#f53cd1","#ff86e6","#ffd2f6","#ffffff"],cyber:["#041418","#08303a","#0c5260","#108088","#18b4b0","#4ce8d8","#b4fff0","#ffffff"],matrix:["#020a04","#05200c","#0a3c16","#106624","#1a9a34","#3cd650","#a4ffa8","#e8ffe8"],candy:["#ff4a5a","#ff9a2a","#ffe03c","#5ad84a","#3cc8ff","#7a6cff","#f53cd1"],night:["#07060d","#0c0a18","#131026","#1b1734","#241f44","#2f2956"]},WO=Object.fromEntries(Object.entries(GY).map(([J,Q])=>[J,YY(Q)])),j8=a0("#ffffff"),XO=a0("#000000"),YO=a0("#0b0a10"),GO=a0("#f53cd1");var HY={A:".#.|#.#|###|#.#|#.#",B:"##.|#.#|##.|#.#|##.",C:".##|#..|#..|#..|.##",D:"##.|#.#|#.#|#.#|##.",E:"###|#..|##.|#..|###",F:"###|#..|##.|#..|#..",G:".##|#..|#.#|#.#|.##",H:"#.#|#.#|###|#.#|#.#",I:"###|.#.|.#.|.#.|###",J:"..#|..#|..#|#.#|.#.",K:"#.#|#.#|##.|#.#|#.#",L:"#..|#..|#..|#..|###",M:"#.#|###|###|#.#|#.#",N:"##.|#.#|#.#|#.#|#.#",O:".#.|#.#|#.#|#.#|.#.",P:"##.|#.#|##.|#..|#..",Q:".#.|#.#|#.#|##.|.##",R:"##.|#.#|##.|#.#|#.#",S:".##|#..|.#.|..#|##.",T:"###|.#.|.#.|.#.|.#.",U:"#.#|#.#|#.#|#.#|###",V:"#.#|#.#|#.#|#.#|.#.",W:"#.#|#.#|###|###|#.#",X:"#.#|#.#|.#.|#.#|#.#",Y:"#.#|#.#|.#.|.#.|.#.",Z:"###|..#|.#.|#..|###",0:"###|#.#|#.#|#.#|###",1:".#.|##.|.#.|.#.|###",2:"##.|..#|.#.|#..|###",3:"##.|..#|.#.|..#|##.",4:"#.#|#.#|###|..#|..#",5:"###|#..|##.|..#|##.",6:".##|#..|###|#.#|###",7:"###|..#|.#.|.#.|.#.",8:"###|#.#|###|#.#|###",9:"###|#.#|###|..#|##.","+":"...|.#.|###|.#.|...","-":"...|...|###|...|...","!":"#|#|#|.|#","?":"##.|..#|.#.|...|.#.",".":".|.|.|.|#",",":"..|..|..|.#|#.",":":".|#|.|#|.","/":"..#|..#|.#.|#..|#..","%":"#.#|..#|.#.|#..|#.#",x:"...|#.#|.#.|#.#|...","*":"#.#|.#.|#.#|...|...","'":"#|#|.|.|.","(":".#|#.|#.|#.|.#",")":"#.|.#|.#|.#|#.","<":"..#|.#.|#..|.#.|..#",">":"#..|.#.|..#|.#.|#..","=":"...|###|...|###|...",_:"...|...|...|...|###","#":"#.#|###|#.#|###|#.#"},NY={A:".###.|#...#|#...#|#####|#...#|#...#|#...#",B:"####.|#...#|#...#|####.|#...#|#...#|####.",C:".###.|#...#|#....|#....|#....|#...#|.###.",D:"####.|#...#|#...#|#...#|#...#|#...#|####.",E:"#####|#....|#....|####.|#....|#....|#####",F:"#####|#....|#....|####.|#....|#....|#....",G:".###.|#...#|#....|#.###|#...#|#...#|.####",H:"#...#|#...#|#...#|#####|#...#|#...#|#...#",I:"###|.#.|.#.|.#.|.#.|.#.|###",J:"..###|...#.|...#.|...#.|...#.|#..#.|.##..",K:"#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",L:"#....|#....|#....|#....|#....|#....|#####",M:"#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",N:"#...#|#...#|##..#|#.#.#|#..##|#...#|#...#",O:".###.|#...#|#...#|#...#|#...#|#...#|.###.",P:"####.|#...#|#...#|####.|#....|#....|#....",Q:".###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#",R:"####.|#...#|#...#|####.|#.#..|#..#.|#...#",S:".####|#....|#....|.###.|....#|....#|####.",T:"#####|..#..|..#..|..#..|..#..|..#..|..#..",U:"#...#|#...#|#...#|#...#|#...#|#...#|.###.",V:"#...#|#...#|#...#|#...#|#...#|.#.#.|..#..",W:"#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.",X:"#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",Y:"#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",Z:"#####|....#|...#.|..#..|.#...|#....|#####",0:".###.|#...#|#..##|#.#.#|##..#|#...#|.###.",1:".#.|##.|.#.|.#.|.#.|.#.|###",2:".###.|#...#|....#|...#.|..#..|.#...|#####",3:"#####|...#.|..#..|...#.|....#|#...#|.###.",4:"...#.|..##.|.#.#.|#..#.|#####|...#.|...#.",5:"#####|#....|####.|....#|....#|#...#|.###.",6:"..##.|.#...|#....|####.|#...#|#...#|.###.",7:"#####|....#|...#.|..#..|.#...|.#...|.#...",8:".###.|#...#|#...#|.###.|#...#|#...#|.###.",9:".###.|#...#|#...#|.####|....#|...#.|.##..","!":"#|#|#|#|#|.|#","?":".###.|#...#|....#|...#.|..#..|.....|..#..","+":".....|..#..|..#..|#####|..#..|..#..|.....","-":"....|....|....|####|....|....|....",".":".|.|.|.|.|.|#",",":"..|..|..|..|..|.#|#.",":":".|.|#|.|.|#|.","/":"....#|....#|...#.|..#..|.#...|#....|#....","%":"##...|##..#|...#.|..#..|.#...|#..##|...##",x:".....|.....|#...#|.#.#.|..#..|.#.#.|#...#","*":".....|..#..|#.#.#|.###.|#.#.#|..#..|.....","'":"#|#|.|.|.|.|.","<":"...#|..#.|.#..|#...|.#..|..#.|...#",">":"#...|.#..|..#.|...#|..#.|.#..|#...","=":"....|....|####|....|####|....|....","(":"..#|.#.|#..|#..|#..|.#.|..#",")":"#..|.#.|..#|..#|..#|.#.|#..","#":".#.#.|.#.#.|#####|.#.#.|#####|.#.#.|.#.#."};function lZ(J,Q){let $={};for(let[K,Z]of Object.entries(J)){let U=Z.split("|");if($[K]={w:U[0].length,rows:U.map((W)=>[...W].map((X)=>X==="#"))},U.length!==Q)throw Error(`glyph ${K} has ${U.length} rows, expected ${Q}`)}return $}var F7={mini:{h:5,space:2,gap:1,glyphs:lZ(HY,5)},big:{h:7,space:3,gap:1,glyphs:lZ(NY,7)}};function J6(J,Q="mini"){let $=F7[Q],K=0;for(let Z of String(J)){let U=$.glyphs[Z]??$.glyphs[Z.toUpperCase()];K+=(U?U.w:$.space)+$.gap}return Math.max(0,K-$.gap)}function Q6(J,Q,$){let K=F7[Q],Z=0;for(let U of String(J)){let W=K.glyphs[U]??K.glyphs[U.toUpperCase()];if(!W){Z+=K.space+K.gap;continue}for(let X=0;X<K.h;X++)for(let Y=0;Y<W.w;Y++)if(W.rows[X][Y])$(Z+Y,X);Z+=W.w+K.gap}}var qY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map((J)=>(J+0.5)/16),OY={c:0,a:1,l:0,k:0},dZ=new WeakMap,zJ=(J,...Q)=>typeof J==="function"?J(...Q):J;class $6{constructor(J){this.frame=J,this.reset()}reset(){let J=this.frame;return this.w=J.w,this.h=J.h,this.ox=J.ox|0,this.oy=J.oy|0,this.C=J.color,this.L=J.light,this.tx=0,this.ty=0,this.fx=1,this.cs=1,this.sn=0,this.fade=1,this.lightK=1,this.layer="front",this}place(J,Q,$=!1,K=0){return this.tx=J,this.ty=Q,this.fx=$?-1:1,this.cs=Math.cos(K),this.sn=Math.sin(K),this}toX(J,Q){return this.tx+J*this.fx*this.cs-Q*this.sn}toY(J,Q){return this.ty+J*this.fx*this.sn+Q*this.cs}fromX(J,Q){let $=J-this.tx,K=Q-this.ty;return($*this.cs+K*this.sn)*this.fx}fromY(J,Q){let $=J-this.tx,K=Q-this.ty;return-$*this.sn+K*this.cs}cellX(J,Q){return Math.floor(this.toX(Math.floor(J)+0.5,Math.floor(Q)+0.5))}cellY(J,Q){return Math.floor(this.toY(Math.floor(J)+0.5,Math.floor(Q)+0.5))}put(J,Q,$,K=1){if(!$)return;if(K*=this.fade,K<1&&K<=qY[(Q&3)<<2|J&3])return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;this.C[U*this.w+Z]=$}add(J,Q,$,K=1){if(K*=this.fade*this.lightK,K<=0.004)return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;let W=U*this.w+Z,X=this.L[W],Y=Math.min(255,(X&255)+($&255)*K)|0,G=Math.min(255,(X>>>8&255)+($>>>8&255)*K)|0,H=Math.min(255,(X>>>16&255)+($>>>16&255)*K)|0;this.L[W]=-16777216|H<<16|G<<8|Y}blendPx(J,Q,$,K){if(K*=this.fade,!$||K<=0.004)return;let Z=J-this.ox,U=Q-this.oy;if(Z<0||U<0||Z>=this.w||U>=this.h)return;let W=U*this.w+Z,X=this.C[W],Y=(X>>>24)/255,G=K+Y*(1-K),H=K/G,N=(q)=>($>>>q&255)*H+(X>>>q&255)*(1-H)&255;this.C[W]=(G*255&255)<<24|N(16)<<16|N(8)<<8|N(0)}blend(J,Q,$,K){this.blendPx(this.cellX(J,Q),this.cellY(J,Q),$,K)}disc(J,Q,$,K,Z){if($<0.5)return this.blend(J,Q,zJ(K,0,0),zJ(Z,0,0));this.each(J-$,Q-$,J+$,Q+$,(U,W,X,Y)=>{let G=U-J,H=W-Q,N=G*G+H*H;if(N>$*$)return;let q=Math.sqrt(N)/$,F=Math.atan2(H,G);this.blendPx(X,Y,zJ(K,q,F),zJ(Z,q,F))})}get(J,Q){let $=this.cellX(J,Q)-this.ox,K=this.cellY(J,Q)-this.oy;return $<0||K<0||$>=this.w||K>=this.h?0:this.C[K*this.w+$]}px(J,Q,$){this.put(this.cellX(J,Q),this.cellY(J,Q),$,1)}dot(J,Q,$,K=1){if(K>0)this.put(this.cellX(J,Q),this.cellY(J,Q),$,K)}light(J,Q,$,K=1){this.add(this.cellX(J,Q),this.cellY(J,Q),$,K)}each(J,Q,$,K,Z){let U=1/0,W=-1/0,X=1/0,Y=-1/0;for(let F=0;F<4;F++){let D=F&1?$:J,L=F&2?K:Q,O=this.toX(D,L),E=this.toY(D,L);if(O<U)U=O;if(O>W)W=O;if(E<X)X=E;if(E>Y)Y=E}let G=Math.max(Math.floor(U),this.ox),H=Math.min(Math.ceil(W),this.ox+this.w-1),N=Math.max(Math.floor(X),this.oy),q=Math.min(Math.ceil(Y),this.oy+this.h-1);for(let F=N;F<=q;F++)for(let D=G;D<=H;D++){let L=D+0.5,O=F+0.5;Z(this.fromX(L,O),this.fromY(L,O),D,F)}}shade(J,Q,$,K,Z){let U=OY;this.each(J,Q,$,K,(W,X,Y,G)=>{U.c=0,U.a=1,U.l=0,U.k=0;let H=Z(W,X,U)||U.c;if(H)this.put(Y,G,H,U.a);if(U.k>0)this.add(Y,G,U.l||H,U.k)})}line(J,Q,$,K,Z,U=1){let W=this.cellX(J,Q),X=this.cellY(J,Q),Y=this.cellX($,K),G=this.cellY($,K),H=Math.abs(Y-W),N=-Math.abs(G-X),q=W<Y?1:-1,F=X<G?1:-1,D=Math.max(H,-N)||1,L=typeof Z==="function",O=typeof U==="function",E=H+N,M=0;for(;;){let _=M++/D;if(this.put(W,X,L?Z(_):Z,O?U(_):U),W===Y&&X===G)break;let C=2*E;if(C>=N)E+=N,W+=q;if(C<=H)E+=H,X+=F}}polyline(J,Q,$=1){for(let K=1;K<J.length;K++)this.line(J[K-1][0],J[K-1][1],J[K][0],J[K][1],Q,$)}beam(J,Q,$,K,Z,U,W=1){let X=Z/2,Y=$-J,G=K-Q,H=Y*Y+G*G||0.000000001;this.shade(Math.min(J,$)-X,Math.min(Q,K)-X,Math.max(J,$)+X,Math.max(Q,K)+X,(N,q,F)=>{let D=rJ(((N-J)*Y+(q-Q)*G)/H),L=J+Y*D-N,O=Q+G*D-q,E=L*L+O*O;if(E>X*X)return;let M=Math.sqrt(E)/X;F.c=zJ(U,D,M),F.a=zJ(W,D,M)})}circle(J,Q,$,K,Z=1){if($<0.6)return this.dot(J,Q,zJ(K,0,0),zJ(Z,0,0));this.shade(J-$,Q-$,J+$,Q+$,(U,W,X)=>{let Y=U-J,G=W-Q,H=Y*Y+G*G;if(H>$*$)return;let N=Math.sqrt(H)/$,q=Math.atan2(G,Y);X.c=zJ(K,N,q),X.a=zJ(Z,N,q)})}ellipse(J,Q,$,K,Z,U=1){if($<=0||K<=0)return;this.shade(J-$,Q-K,J+$,Q+K,(W,X,Y)=>{let G=(W-J)/$,H=(X-Q)/K,N=G*G+H*H;if(N>1)return;let q=Math.sqrt(N),F=Math.atan2(H,G);Y.c=zJ(Z,q,F),Y.a=zJ(U,q,F)})}ring(J,Q,$,K,Z,U=1){let W=Math.max(0,$-K);this.shade(J-$,Q-$,J+$,Q+$,(X,Y,G)=>{let H=X-J,N=Y-Q,q=H*H+N*N;if(q>$*$||q<W*W)return;let F=K>0?(Math.sqrt(q)-W)/($-W||1):1,D=Math.atan2(N,H);G.c=zJ(Z,F,D),G.a=zJ(U,F,D)})}arc(J,Q,$,K,Z,U,W,X=1){let Y=U-Z,G=typeof K==="function";this.shade(J-$,Q-$,J+$,Q+$,(H,N,q)=>{let F=H-J,D=N-Q,L=Math.sqrt(F*F+D*D);if(L>$)return;let O=Math.atan2(D,F)-Z;if(O-=Math.floor(O/(Math.PI*2))*Math.PI*2,O>Y)return;let E=O/Y,M=G?K(E):K;if(M<=0||L<$-M)return;let _=(L-($-M))/M;q.c=zJ(W,E,_),q.a=zJ(X,E,_)})}rect(J,Q,$,K,Z,U=1){if(this.sn===0){let W=Math.round(J),X=Math.round(Q),Y=Math.round(J+$),G=Math.round(Q+K);for(let H=X;H<G;H++)for(let N=W;N<Y;N++)this.put(this.cellX(N,H),this.cellY(N,H),Z,U);return}this.shade(J,Q,J+$,Q+K,(W,X,Y)=>{if(W<J||X<Q||W>=J+$||X>=Q+K)return;Y.c=Z,Y.a=U})}poly(J,Q,$=1){let K=1/0,Z=1/0,U=-1/0,W=-1/0;for(let[Y,G]of J){if(Y<K)K=Y;if(Y>U)U=Y;if(G<Z)Z=G;if(G>W)W=G}let X=J.length;this.shade(K,Z,U,W,(Y,G,H)=>{let N=!1;for(let q=0,F=X-1;q<X;F=q++){let[D,L]=J[q],[O,E]=J[F];if(L>G!==E>G&&Y<(O-D)*(G-L)/(E-L)+D)N=!N}if(!N)return;H.c=zJ(Q,Y,G),H.a=zJ($,Y,G)})}tri(J,Q,$,K,Z,U,W,X=1){this.poly([[J,Q],[$,K],[Z,U]],W,X)}glow(J,Q,$,K,Z=0.5){if($<1||Z<=0.004)return;let U=this.toX(J,Q),W=this.toY(J,Q),X=Math.floor(U-$),Y=Math.ceil(U+$),G=Math.floor(W-$),H=Math.ceil(W+$);for(let N=G;N<=H;N++){let q=(N+0.5-W)/$;for(let F=X;F<=Y;F++){let D=(F+0.5-U)/$,L=D*D+q*q;if(L>=1)continue;let O=1-Math.sqrt(L);this.add(F,N,K,O*O*Z)}}}glowLine(J,Q,$,K,Z,U,W=0.5){if(Z<1||W<=0.004)return;let X=this.toX(J,Q),Y=this.toY(J,Q),G=this.toX($,K),H=this.toY($,K),N=G-X,q=H-Y,F=N*N+q*q||0.000000001,D=Math.floor(Math.min(X,G)-Z),L=Math.ceil(Math.max(X,G)+Z),O=Math.floor(Math.min(Y,H)-Z),E=Math.ceil(Math.max(Y,H)+Z);for(let M=O;M<=E;M++)for(let _=D;_<=L;_++){let C=_+0.5,I=M+0.5,A=rJ(((C-X)*N+(I-Y)*q)/F),V=X+N*A-C,B=Y+q*A-I,P=Math.sqrt(V*V+B*B)/Z;if(P>=1)continue;let f=1-P;this.add(_,M,U,f*f*W)}}glowRing(J,Q,$,K,Z,U=0.5){if(K<1||U<=0.004)return;let W=this.toX(J,Q),X=this.toY(J,Q),Y=$+K;for(let G=Math.floor(X-Y);G<=Math.ceil(X+Y);G++)for(let H=Math.floor(W-Y);H<=Math.ceil(W+Y);H++){let N=Math.abs(Math.hypot(H+0.5-W,G+0.5-X)-$)/K;if(N>=1)continue;let q=1-N;this.add(H,G,Z,q*q*U)}}sprite(J,Q,$,K,Z={}){let U=dZ.get(J);if(!U)dZ.set(J,U=J.map((H)=>[...H]));let W=Z.scale??1,X=Z.a??1,Y=U[0]?.length??0,G={};for(let H=0;H<U.length;H++)for(let N=0;N<U[H].length;N++){let q=U[H][N];if(q==="."||q===" ")continue;let F=Z.tint;if(F===void 0){if(F=G[q],F===void 0)F=G[q]=Q[q]===void 0?0:a0(Q[q])}if(!F)continue;let D=Z.flip?Y-1-N:N,L=Z.flipY?U.length-1-H:H;if(W===1)this.dot($+D,K+L,F,X);else this.rect($+D*W,K+L*W,W,W,F,X)}}text(J,Q,$,K,Z={}){let U=Z.font??"mini",W=Z.scale??1,X=Z.a??1,Y=J6(J,U)*W,G=Math.round(Z.align==="center"?Q-Y/2:Z.align==="right"?Q-Y:Q),H=Math.round($),N=Z.outline,q=Z.shadow;if(N!==void 0)Q6(J,U,(F,D)=>this.rect(G+F*W-1,H+D*W-1,W+2,W+2,N,X));if(q!==void 0)Q6(J,U,(F,D)=>this.rect(G+F*W+1,H+D*W+1,W,W,q,X));Q6(J,U,(F,D)=>this.rect(G+F*W,H+D*W,W,W,zJ(K,F,D),X))}measure(J,Q={}){let $=Q.scale??1;return[J6(J,Q.font??"mini")*$,F7[Q.font??"mini"].h*$]}mask(J,Q,$,K,Z=1){for(let U=0;U<J.h;U++)for(let W=0;W<J.w;W++)if(J.data[U*J.w+W])this.dot(Q+W,$+U,zJ(K,W,U),zJ(Z,W,U))}outline(J,Q,$,K,Z=1){let U=(W,X)=>W>=0&&X>=0&&W<J.w&&X<J.h&&J.data[X*J.w+W];for(let W=-1;W<=J.h;W++)for(let X=-1;X<=J.w;X++)if(!U(X,W)&&(U(X-1,W)||U(X+1,W)||U(X,W-1)||U(X,W+1)))this.dot(Q+X,$+W,zJ(K,X,W),zJ(Z,X,W))}}var xQ=["....kkkkk...","..kkhhhhhk..",".khhhhhhhhk.",".khhhhhhhhhk",".khhssssshhk",".khsessesshk",".khsessesshk","..ksssssssk.","...kkSSSkk..","..kttttttk..",".kttTttTttk.",".ksttTTttsk.",".kstttttttk.","..kbbbbbbk..","..kppkkppk..","..kppk.kppk.","..kppk.kppk.","..koook.kook","..kkkkk.kkkk"],sZ={k:"#17121f",h:"#7a4128",s:"#f3c49d",S:"#c98b6c",e:"#17121f",t:"#5f6f94",T:"#46536f",b:"#8a5a32",p:"#38334a",o:"#6a4030",H:"#a35d34",w:"#ffffff",m:"#a3564a",g:"#e8c060",L:"#7f90b6",O:"#8f5a3f",P:"#4b4560",c:"#f53cd1",C:"#ff8fe6",D:"#a31f8a"},j9={k:"#0e0c14",A:"#e4e6ec",B:"#b6b9c3",C:"#868995",D:"#5c5e6a",E:"#6e707c",F:"#4b4d58",G:"#34353f",J:"#2a2b33",m:"#f53cd1"},V7=["...........kkk..........","..........kAABk.........",".........kAAABJk........",".........kABBJJk........",".........kBBBJCDk.......",".........kBCJDDDk.......",".........kkJJJDk........",".......kkkkABBJCkk......","......kAABCJBCCCkDk.....","......kABBCJCCCmDkDk....","......kBBCDDJCDDDkDk....","......kABCDJDDDDDkk.....",".....kAABDkDDDDJkk......",".....kABCDkDDJJGkk......",".....kABCkJJJGGGkk......","....kJJCDkFFFGGGk.......","....kAJJDkJJJGGGk.......","....kJCJJkABBJGGk.......",".....kJCCkBBCDJJJk......",".....kCCCJBBCDJJDk......",".....kCCCDJCCDkJDDk.....","......kCDDJBCDkDDDk.....",".......kDJJJCDkDDDkk....",".......kJBCJCDkDDDkk....",".......kBDJBCDkCDDkk....","........kJJBCDkCDDk.....","........kBBBCDkCCDDk....","........kBBBCDkCCDDk....",".........kBBCDkJDDDk....","........kBJJJJkCJJJk....","........kBBCCDkCCDDk....","........kBBCDDkCDDk.....","........kBBCDkCCDDk.....","........kBCCDkCCDDk.....","........kBCDDkCDDDk.....",".......kJBCJkkkDJkkkk...",".......kAJJAAAAkCCCCCk..","........kkkkkkkkkkkkk..."];function cZ(J,Q=1){let $=J.length*Q,K=J[0].length*Q,Z=new Uint8Array(K*$);return J.forEach((U,W)=>[...U].forEach((X,Y)=>{if(X===".")return;for(let G=0;G<Q*Q;G++)Z[(W*Q+(G/Q|0))*K+Y*Q+G%Q]=1})),{w:K,h:$,data:Z}}var DY={1:cZ(xQ,1),2:cZ(V7,1)};function nZ(J,Q){let $=J[0].length,K=new Uint32Array($*J.length);return J.forEach((Z,U)=>[...Z].forEach((W,X)=>K[U*$+X]=W==="."?0:a0(Q[W]))),K}var FY={1:nZ(xQ,sZ),2:nZ(V7,j9)};function K6(J=1){J=J===2?2:1;let Q=DY[J],$=-Math.floor(Q.w/2),K=-Q.h;return{mask:Q,pixels:FY[J],x:$,y:K,w:Q.w,h:Q.h,k:J,head:[0,K],chest:[0,J===2?-26:K+11],...J===2?{eyes:[[13,3],[15,3]]}:{}}}function Z6(J,Q,$=0,K=0){return{w:J,h:Q,ox:$,oy:K,color:new Uint32Array(J*Q),light:new Uint32Array(J*Q)}}function U6(J){return J.color.fill(0),J.light.fill(0),J}var iZ=new WeakMap;function gQ(J){let Q=iZ.get(J);if(!Q)iZ.set(J,Q=new $6(J));return Q.reset()}var oZ=0.3,aZ=(J)=>Array.isArray(J)&&J.length>0&&J.every((Q)=>typeof Q==="number"||/^#[0-9a-f]{3,8}$/i.test(Q));function rZ(J,Q={}){let $={...J.options??{},...Q};for(let[K,Z]of Object.entries(J.options??{}))if(aZ(Z)&&aZ(Q[K])&&Q[K].length!==Z.length)$[K]=e7(Q[K],Z.length).map(mZ);if(J.actor&&!$.actor)$.actor=K6(J.actor===2?2:1);return $}function E7(J,Q={}){let $=J.meta??{},K=rZ($,Q),Z=J.create?J.create(K):J,U=$.duration??1,W=0,X=1/0;return{meta:$,options:K,get t(){return W},update(Y){if(W+=Y,!Z.update)return;let G=Math.max(1,Math.ceil(Y*120-0.000000001));for(let H=0;H<G;H++)Z.update(Y/G,K)},draw(Y,G){let H=gQ(Y);H.place(K.x??0,K.y??0,!!K.flip,K.angle??0),H.fade=X===1/0?1:rJ(1-(W-X)/oZ),H.lightK=K.light??1;let N=$.loop?W%U:Math.min(W,U);if(G!=="front"&&Z.drawBack)H.layer="back",Z.drawBack(H,N,K);if(G!=="back")H.layer="front",Z.draw(H,N,K)},stop(){if(X===1/0)X=W},done(){return W-X>=oZ||!$.loop&&W>=U}}}function pQ(J,Q,$=null,K=1){let Z=J.w*J.h,U=J.color,W=J.light,X=typeof $==="number";for(let Y=0;Y<Z;Y++){let G=U[Y],H=W[Y]&16777215,N,q,F,D,L=G>>>24;if(L===255)N=G&255,q=G>>>8&255,F=G>>>16&255,D=255;else if($===null)N=G&255,q=G>>>8&255,F=G>>>16&255,D=L;else{let E=X?$:$[Y],M=L/255;N=(G&255)*M+(E&255)*(1-M),q=(G>>>8&255)*M+(E>>>8&255)*(1-M),F=(G>>>16&255)*M+(E>>>16&255)*(1-M),D=255}if(H){let E=(H&255)*K,M=(H>>>8&255)*K,_=(H>>>16&255)*K;if(D<255){let C=D/255,I=N*C+E,A=q*C+M,V=F*C+_,B=Math.min(1,Math.max(C,Math.max(E,M,_)/255));if(B>0)N=Math.min(255,I/B),q=Math.min(255,A/B),F=Math.min(255,V/B),D=B*255}else N=Math.min(255,N+E),q=Math.min(255,q+M),F=Math.min(255,F+_)}let O=Y*4;Q[O]=N,Q[O+1]=q,Q[O+2]=F,Q[O+3]=D}return Q}var lQ={};pY(lQ,{meta:()=>B7,create:()=>lY,act:()=>mY});var SO=["#fff3a6","#ffe26b","#ff8a2a","#f2561d"].map(a0),VY=["#ffffff","#fff3a6","#ffe26b","#ffc23d","#ff8a2a","#f2561d","#c9281f","#8a1f17","#4a1712"].map(a0),EY=["#7b6f72","#5d5660","#433d48","#2b2630","#1a171e"].map(a0);var W6={SPARK:0,MOTE:1,STREAK:2,FLAKE:3,VAPOUR:4,DUST:5,STAR:6,EMBER:7,SMOKE:8,FIRE:9,BRAND:10,GRIT:11};var jO=new Set([W6.VAPOUR,W6.DUST,W6.SMOKE]);class X6{constructor(){this.list=[]}add(J,Q,$,K,Z,U){this.list.push({x:J,y:Q,r:$,color:a0(K),k:Z,life:U,max:U})}update(J){for(let Q=this.list.length-1;Q>=0;Q--)if((this.list[Q].life-=J)<=0)this.list.splice(Q,1)}draw(J){for(let Q of this.list){let $=Q.life/Q.max;J.glow(Q.x,Q.y,Q.r*(0.55+0.45*$),Q.color,Q.k*$*$)}}}var hO=a0("#15131d"),xO=a0("#0d0b14"),gO=a0("#221d33"),pO=a0("#4a4263"),mO=a0("#2b2639"),uO=a0("#211d2d"),lO=a0("#1a1724");var Y8=Object.fromEntries(Object.entries(j9).map(([J,Q])=>[J,a0(Q)>>>0])),sO=Y8.k,iO=Y8.J,oO=Y8.m,aO=[Y8.A,Y8.B,Y8.C,Y8.D],rO=[Y8.E,Y8.F,Y8.G,Y8.G],E8=Math.PI/180;var tJ=(J,Q)=>[J[0]+Q[0],J[1]+Q[1],J[2]+Q[2]],v8=(J,Q)=>[J[0]-Q[0],J[1]-Q[1],J[2]-Q[2]],z8=(J,Q)=>[J[0]*Q,J[1]*Q,J[2]*Q],G6=(J,Q)=>J[0]*Q[0]+J[1]*Q[1]+J[2]*Q[2],L7=(J,Q)=>[J[1]*Q[2]-J[2]*Q[1],J[2]*Q[0]-J[0]*Q[2],J[0]*Q[1]-J[1]*Q[0]],h9=(J)=>Math.hypot(J[0],J[1],J[2]),eJ=(J)=>z8(J,1/(h9(J)||0.000001)),v9=(J)=>{let Q=Math.cos(J),$=Math.sin(J);return[Q,0,$,0,1,0,-$,0,Q]},f9=(J)=>{let Q=Math.cos(J),$=Math.sin(J);return[Q,-$,0,$,Q,0,0,0,1]},b9=(J,Q)=>{let $=[,,,,,,,,,];for(let K=0;K<3;K++)for(let Z=0;Z<3;Z++)$[K*3+Z]=J[K*3]*Q[Z]+J[K*3+1]*Q[3+Z]+J[K*3+2]*Q[6+Z];return $},z7=(J,Q)=>[J[0]*Q[0]+J[1]*Q[1]+J[2]*Q[2],J[3]*Q[0]+J[4]*Q[1]+J[5]*Q[2],J[6]*Q[0]+J[7]*Q[1]+J[8]*Q[2]];var zY=(J)=>Math.max(0,Math.min(1,J)),XJ={pelvis:19.7,spine1:2.8,spine2:4.6,shoulderUp:2.5,shoulderOut:5.9,neckUp:4,headUp:3.1,hipDown:1.1,hipOut:2.8,thigh:8.6,shin:8.3,upper:7.6,fore:7.4,turn:36*E8},M7={lean:0,crouch:0,yaw:0,fx:-3,fy:-15,bx:5,by:-15,ffx:-2,ffy:-4,fbx:3,fby:-4};function R7(J,Q,$,K,Z){let U=v8(Q,J),W=h9(U),X=$+K-0.02;if(W>X)U=z8(U,X/W),W=X;let Y=eJ(U),G=($*$-K*K+W*W)/(2*W),H=Math.sqrt(Math.max(0,$*$-G*G)),N=v8(Z,z8(Y,G6(Z,Y)));return N=h9(N)<0.0001?eJ(L7(Y,[0,0,1])):eJ(N),{joint:tJ(J,tJ(z8(Y,G),z8(N,H))),end:tJ(J,U),u:Y,v:N}}function a8(J,Q){return{t:J,R:Q}}function o8(J,Q,$){let K=eJ(v8(Q,J)),Z=v8($,z8(K,G6($,K)));Z=h9(Z)<0.0001?eJ(L7(K,[0,0,1])):eJ(Z);let U=L7(K,Z);return a8(J,[K[0],Z[0],U[0],K[1],Z[1],U[1],K[2],Z[2],U[2]])}var tZ=(J)=>SY[J];function RY(J){let Q={...M7,...J},$=Q.lean,K=Q.weapon&&tZ(Q.weapon),Z=Q.offWeapon&&tZ(Q.offWeapon),U=Q.sa??0,W=Q.wl??1,X=Math.sqrt(Math.max(0,1-W*W))*(Q.wz??1),Y=[Math.cos(U)*W,-Math.sin(U)*W,X],G=[-Math.sin(U),-Math.cos(U),0],H=!!(Q.two&&K),N=Q.fz??(H?3:4.5),q=(Q.fx-M7.fx)/24,F=H?0:(Q.bx-M7.bx)/22,D=XJ.turn+(q>=0?-44*E8*Math.min(1,q):28*E8*Math.min(1,-q*1.8));if(D+=(F>0?34*E8*Math.min(1,F):0)+(Q.twist??0)*4*E8,Q.turn!==void 0)D=Q.turn;let L=XJ.turn+(D-XJ.turn)*0.45,O=Math.atan2($,13),E=b9(f9(-O*0.25),v9(-L)),M=b9(f9(-O),v9(-D)),_=[Q.ffx,-Q.ffy-1.8,Q.fzz??2.4],C=[Q.fbx,-Q.fby-1.8,Q.bzz??-2.4],I=[$*0.2,XJ.pelvis-Q.crouch,0],A=(f0)=>tJ(I,z7(E,[0,-XJ.hipDown,f0*XJ.hipOut])),V=(XJ.thigh+XJ.shin)*0.995;for(let[f0,T0]of[[1,_],[-1,C]]){let m0=A(f0),KJ=m0[0]-T0[0],OJ=m0[2]-T0[2],UJ=KJ*KJ+OJ*OJ;if(UJ<V*V){let HJ=T0[1]+Math.sqrt(V*V-UJ);if(m0[1]>HJ)I=[I[0],I[1]-(m0[1]-HJ),I[2]]}}let B=tJ(I,[Math.sin(O*0.45)*XJ.spine1,Math.cos(O*0.45)*XJ.spine1,0]),P=tJ(B,[Math.sin(O)*XJ.spine2,Math.cos(O)*XJ.spine2,0]),f=tJ(P,z7(M,[0,XJ.neckUp,0])),S=XJ.turn*0.9+(D-XJ.turn)*0.35,d=O*0.35+(Q.hy??0)*7*E8,y=(Q.hx??0)*7*E8,b=b9(f9(-d-y),v9(-S)),i=tJ(f,z7(b,[0.15,XJ.headUp,0])),e=(f0,T0)=>{let m0=tJ(P,z7(M,[0,XJ.shoulderUp,f0*XJ.shoulderOut])),KJ=v8(T0,m0),OJ=h9(KJ);return tJ(m0,z8(eJ(KJ),Math.min(1.8,Math.max(0,OJ-11)*0.35)))},h=[Q.fx,-Q.fy,N],Q0=H?[Q.fx+Y[0]*K.two,-Q.fy+Y[1]*K.two,N+Y[2]*K.two]:[Q.bx,-Q.by,Q.bz??(Q.armsFront?5.5:-4.5)],n=e(1,h),t=e(-1,Q0),C0=(f0,T0,m0,KJ)=>{let OJ=zY((T0[1]-m0[1]+2)/10),UJ=[-0.55+OJ*1.1,-1+OJ*0.9,f0*(0.45+OJ*0.5)];if(!KJ)return UJ;let HJ=eJ(v8(T0,m0)),IJ=UJ,LJ=1/0;for(let wJ=0;wJ<16;wJ++){let j=wJ/16*Math.PI*2,vJ=eJ(L7(HJ,[0.3,1,0.2])),QJ=L7(HJ,vJ),EJ=tJ(z8(vJ,Math.cos(j)),z8(QJ,Math.sin(j))),a=R7(m0,T0,XJ.upper,XJ.fore,EJ),_0=eJ(v8(a.end,a.joint)),q0=Math.abs(G6(_0,KJ))*0.7+(1-G6(eJ(UJ),EJ))*0.55;if(q0<LJ)LJ=q0,IJ=EJ}return IJ},L0=K?K.across?G:Y:null,v=H?K.across?G:Y:Z?[Math.cos(Q.sb??Math.PI),-Math.sin(Q.sb??Math.PI),0]:null,g=R7(n,h,XJ.upper,XJ.fore,C0(1,h,n,L0)),m=R7(t,Q0,XJ.upper,XJ.fore,C0(-1,Q0,t,v)),K0=(f0)=>z7(E,[1,0,f0*0.35]),$0=A(1),W0=A(-1),b0=R7($0,_,XJ.thigh,XJ.shin,K0(1)),F0=R7(W0,C,XJ.thigh,XJ.shin,K0(-1)),V0=(f0)=>{let T0=L*0.6+f0*8*E8;return[Math.cos(T0),0,Math.sin(T0)]},s0={pelvis:a8(I,E),waist:a8(B,b9(f9(-O*0.6),v9(-(D+L)/2))),chest:a8(P,M),head:a8(i,b),neck:a8(f,b),upperN:o8(n,g.joint,g.v),foreN:o8(g.joint,g.end,g.v),upperF:o8(t,m.joint,m.v),foreF:o8(m.joint,m.end,m.v),thighN:o8($0,b0.joint,b0.v),shinN:o8(b0.joint,b0.end,b0.v),thighF:o8(W0,F0.joint,F0.v),shinF:o8(F0.joint,F0.end,F0.v)};return s0.footN=a8(b0.end,b9(v9(-Math.atan2(V0(1)[2],V0(1)[0])),f9(Q.toeF?-55*E8:0))),s0.footF=a8(F0.end,b9(v9(-Math.atan2(V0(-1)[2],V0(-1)[0])),f9(Q.toeB?-55*E8:0))),{B:s0,W:K,OW:Z,q:Q,axis:Y,side:G,armN:g,armF:m,legN:b0,legF:F0,sN:n,sF:t,hipN:$0,hipF:W0,turn:D}}var f8=300,r8=240,MY=150,LY=180,eZ=new Float32Array(f8*r8),BY=new Float32Array(f8*r8),JU=new Int8Array(f8*r8),CY=new Int8Array(f8*r8),IY=new Int8Array(f8*r8),kY=new Float32Array(f8*r8),_Y=new Float32Array(f8*r8),AY=new Uint32Array(f8*r8),wY=[],tO=eJ([-0.55,0.72,0.5]);var $U=0;var QU=0;function PY(J,Q,$,K,Z,U,W,X){if(QU&&K!==QU)return;if(JU[J]===0)wY.push(J);else if(Q<=eZ[J])return;eZ[J]=Q,BY[J]=$,JU[J]=K,CY[J]=Z,IY[J]=$U,kY[J]=U,_Y[J]=W,AY[J]=X}var TY={pelvis:1,waist:2,chest:3,neck:4,head:5,face:6,upperN:7,elbowN:8,foreN:9,handN:10,upperF:11,elbowF:12,foreF:13,handF:14,thighN:15,kneeN:16,shinN:17,footN:18,thighF:19,kneeF:20,shinF:21,footF:22,weapon:23,offWeapon:24};var S0=Object.fromEntries(Object.entries({hi:"#ffffff",a:"#e8edf6",b:"#a4afc6",d:"#68748f",gold:"#ffd84a",goldD:"#b8862a",grip:"#7a3a2a",gripD:"#4a2018",wood:"#8a5a32",woodD:"#5a3820",dark:"#3a3448",darkD:"#262033",olive:"#58663f",oliveA:"#7d8c58",oliveD:"#3a4529"}).map(([J,Q])=>[J,a0(Q)>>>0]));function Y6(J,Q,$,K){for(let Z=Q;Z<=Q+$+0.01;Z+=0.4){let U=Z-Q,W=U>$-5?Math.max(0,($-U)/5*K):K;for(let X=-W;X<=W+0.01;X+=0.4)J(Z,X,X<-K*0.4?S0.hi:X>K*0.4?S0.d:S0.a)}}var y9=(J,Q,$,K,Z,U=0.8)=>{for(let W=Q;W<=$;W+=0.4)for(let X=-U;X<=U+0.01;X+=0.4)J(W,X,X>0.1?Z:K)},SY={sword:{two:-4.4,draw(J,Q){let $=Q.two?-6.5:-2.6;y9(J,$,2.2,S0.grip,S0.gripD);for(let K=-1.4;K<=1.4;K+=0.4)J($-0.4,K,S0.gold);for(let K=-4.6;K<=4.6;K+=0.4)J(2.6,K,Math.abs(K)>3.8?S0.goldD:S0.gold),J(3,K,S0.goldD);Y6(J,3.2,25,2.2)}},greatsword:{two:-4.8,draw(J){y9(J,-7.2,2.2,S0.grip,S0.gripD);for(let Q=-1.8;Q<=1.8;Q+=0.4)J(-7.6,Q,S0.gold);for(let Q=-6.6;Q<=6.6;Q+=0.4)J(2.6,Q,Math.abs(Q)>5.6?S0.goldD:S0.gold),J(3,Q,S0.goldD);Y6(J,3.2,31,3);for(let Q=4;Q<=28;Q+=0.4)J(Q,0,S0.b)}},dagger:{draw(J){y9(J,-2.4,1.8,S0.grip,S0.gripD);for(let Q=-2.6;Q<=2.6;Q+=0.4)J(2.2,Q,S0.goldD);Y6(J,2.6,10,1.3)}},spear:{two:-12,draw(J){y9(J,-18,36,S0.wood,S0.woodD,0.5),Y6(J,36,11,2);for(let Q=-2.4;Q<=2.4;Q+=0.4)J(36,Q,S0.goldD)}},hammer:{two:-7,draw(J){for(let Q of[-0.8,0,0.8])for(let $=-10;$<=18;$+=0.4)for(let K=-0.8;K<=0.81;K+=0.4)J($,K,K>0.1?S0.woodD:S0.wood,Q);for(let Q=18;Q<=28;Q+=0.4)for(let $=-9;$<=9;$+=0.4){let K=Math.abs($)>7.4?$<0?S0.a:S0.d:Q<20?S0.hi:Q>26.4?S0.d:Math.abs($)<2?S0.gold:S0.b;if(J(Q,$,K,4.5),J(Q,$,K,-4.5),Q<18.4||Q>27.6||Math.abs($)>8.6)for(let Z=-4;Z<=4;Z+=0.4)J(Q,$,$<0?S0.a:Q>27.6?S0.d:S0.b,Z)}}},scythe:{two:-11,draw(J){y9(J,-16,31,S0.dark,S0.darkD,0.5);for(let Q=0;Q<=28;Q+=0.4){let $=Q/28,K=3.2*(1-$)+0.3,Z=31.5-$*$*12;for(let U=-K;U<=K;U+=0.4)J(Z+U,Q+0.8,U>K*0.3?S0.hi:U<-K*0.4?S0.d:S0.b)}}},claw:{draw(J){for(let Q of[-2.4,0,2.4])for(let $=2;$<=9.5;$+=0.4){let K=($-2)/7.5,Z=Q+K*K*1.8;if(J($,Z,K>0.55?S0.hi:S0.a),K<0.6)J($,Z+0.8,S0.d)}}},bow:{across:!0,draw(J,Q,$){for(let X=-1;X<=1.001;X+=0.025){let Y=X*17,G=6*(1-X*X)-1;J(G,Y,Math.abs(X)>0.85?S0.goldD:S0.wood),J(G+0.8,Y,S0.woodD)}let K=J.at(-1,-17),Z=J.at(-1,17),U=Q.pull?$:J.at(-1,0),W=(X,Y,G)=>{let H=Math.max(2,Math.ceil(h9(v8(Y,X))/0.4)),N=S0.a;for(let q=0;q<=H;q++){let F=tJ(X,z8(v8(Y,X),q/H)),D=Math.round(F[0]),L=Math.round(F[1]),O=(LY-L)*f8+(MY+D);$U=-1,PY(O,F[2]+0.05,2,TY.weapon,2,D,L,G??N)}};if(W(K,U),W(Z,U),Q.nocked){let X=U,Y=J.at(13,0);W(X,Y,S0.wood);for(let G=9;G<=13;G+=0.4)for(let H=-(13-G)*0.45;H<=(13-G)*0.45;H+=0.4)J(G,H,S0.hi)}}},pistol:{across:!0,draw(J){for(let Q=-1;Q<=9.5;Q+=0.4)for(let $=-4.2;$<=-2.4;$+=0.4)J(Q,$,$<-3.6?S0.a:$>-2.9?S0.d:S0.b);for(let Q=-1.2;Q<=1.2;Q+=0.4)for(let $=-2.4;$<=2.4;$+=0.4)J(Q,$,S0.gripD);J(9,-4.6,S0.hi)}},launcher:{two:-9,draw(J){for(let Q=-14;Q<=22;Q+=0.4)for(let $=-6;$<=-1;$+=0.4)J(Q,$,$<-4.8?S0.oliveA:$>-2.2?S0.oliveD:Math.abs(Q-3)<1.4?S0.gold:S0.olive);for(let Q=-6.8;Q<=-0.2;Q+=0.4)J(22.4,Q,S0.b),J(-14.4,Q,S0.d)}},handle:{draw(J){y9(J,-2.6,6,S0.grip,S0.gripD);for(let Q=-1.6;Q<=1.6;Q+=0.4)J(-3,Q,S0.gold),J(6.4,Q,S0.gold)}}};var jY=null;jY=RY({}).B;var mQ=38,KU=52,k0=Object.fromEntries(Object.entries({ink:"#0b0a1a",wood:"#724c2e",woodL:"#a0703a",woodD:"#4e331f",straw:"#d2aa55",strawL:"#f0d98a",burlapD:"#86643a",burlap:"#b38b57",burlapL:"#c9a26c",red:"#9a2f3c",redL:"#c4434f",white:"#ffffff"}).map(([J,Q])=>[J,a0(Q)])),UD=["#efe7dc","#c9bfb8","#8f8693","#5a5468"].map(a0),yY=new Uint32Array(mQ*KU);(function(){let Q=(Z,U,W)=>{if(Z>=0&&U>=0&&Z<mQ&&U<KU)yY[U*mQ+Z]=W},$=(Z,U,W,X,Y)=>{for(let G=0;G<X;G++)for(let H=0;H<W;H++)Q(Z+H,U+G,Y)};$(15,38,8,14,k0.ink),$(16,34,6,18,k0.wood),$(16,34,2,18,k0.woodL),$(20,34,2,18,k0.woodD),$(1,18,36,1,k0.ink),$(1,23,36,1,k0.ink),$(1,19,36,4,k0.wood),$(1,19,36,1,k0.woodL),$(1,22,36,1,k0.woodD);for(let[Z,U]of[[0,-1],[33,1]]){$(Z,17,5,8,k0.straw);for(let[W,X,Y]of[[2,16,k0.straw],[3,15,k0.strawL],[1,17,k0.strawL],[2,25,k0.straw],[1,26,k0.strawL],[3,25,k0.burlapD],[2,19,k0.strawL],[3,21,k0.strawL],[1,22,k0.burlapD],[2,23,k0.strawL]])Q(Z+W,X,Y);Q(U<0?Z-1:Z+5,19,k0.straw),Q(U<0?Z-1:Z+5,22,k0.strawL)}let K=(Z,U,W,X)=>{$(Z+1,U,W-2,1,k0.ink),$(Z+1,U+X-1,W-2,1,k0.ink),$(Z,U+1,1,X-2,k0.ink),$(Z+W-1,U+1,1,X-2,k0.ink),$(Z+1,U+1,W-2,X-2,k0.burlap),$(Z+W-4,U+1,3,X-2,k0.burlapD),$(Z+1,U+X-3,W-2,2,k0.burlapD),$(Z+1,U+1,1,X-4,k0.burlapL),$(Z+1,U+1,W-6,1,k0.burlapL);for(let Y=U+2;Y<U+X-2;Y+=3)for(let G=Z+3+Y%2;G<Z+W-4;G+=4)Q(G,Y,k0.burlapD)};K(9,17,20,24);for(let Z=19;Z<36;Z++)for(let U=11;U<27;U++){let W=Math.hypot(U-18.5,Z-27);if(W>4&&W<5.4||W<1.9)Q(U,Z,U+Z<45?k0.redL:k0.red)}for(let Z=10;Z<28;Z++)Q(Z,36,Z&1?k0.woodL:k0.straw),Q(Z,37,Z&1?k0.woodD:k0.wood);for(let[Z,U,W]of[[11,41,k0.straw],[12,42,k0.strawL],[14,41,k0.strawL],[15,42,k0.straw],[23,41,k0.straw],[24,42,k0.strawL],[26,41,k0.straw],[13,43,k0.straw],[25,43,k0.straw]])Q(Z,U,W);K(10,1,18,16);for(let Z of[14,23])for(let U=-2;U<=2;U++)Q(Z+U,7+U,k0.ink),Q(Z-U,7+U,k0.ink);for(let Z=14;Z<24;Z++)Q(Z,12,Z&1?k0.ink:k0.burlapD);for(let Z of[15,18,21])Q(Z,11,k0.ink),Q(Z,13,k0.ink);for(let Z=12;Z<26;Z++)Q(Z,16,Z&1?k0.woodL:k0.straw),Q(Z,17,Z&1?k0.wood:k0.woodD);for(let[Z,U,W]of[[13,0,k0.straw],[15,0,k0.strawL],[18,0,k0.straw],[21,0,k0.strawL],[24,0,k0.straw],[9,4,k0.straw],[28,6,k0.straw],[8,7,k0.strawL],[29,3,k0.strawL]])Q(Z,U,W)})();var hY={flash:[k0.white,1],char:[a0("#1a0c0e"),0.72],ice:[a0("#a8e8ff"),0.72],shadow:[a0("#3a1a70"),0.5],holy:[a0("#fff4c0"),0.5],red:[a0("#ff2040"),0.45],shock:[a0("#8fd6ff"),0.6],poison:[a0("#58c43a"),0.5]},WD=[k0.strawL,k0.straw,k0.straw,k0.burlapD,k0.burlapD];var ZU=new Uint8Array(912),xY=new Uint32Array(912);V7.forEach((J,Q)=>[...J].forEach(($,K)=>{if($!==".")ZU[Q*24+K]=1,xY[Q*24+K]=a0(j9[$])}));var gY=new Int16Array(912).fill(-1);for(let J=0;J<38;J++)for(let Q=0;Q<24;Q++){let $=-1,K=1e9;for(let Z=Math.max(0,J-7);Z<Math.min(38,J+8);Z++)for(let U=Math.max(0,Q-7);U<Math.min(24,Q+8);U++){let W=(U-Q)*(U-Q)+(Z-J)*(Z-J);if(ZU[Z*24+U]&&W<K)K=W,$=Z*24+U}gY[J*24+Q]=$}var H6={crouch:3,fx:11,fy:-21,bx:9,by:-21,ffx:7,fbx:-7};var B7={name:"Hit flash",desc:"The character takes damage: a white frame, then their own colors flushed red and blinking white, cooling off, while comic hit lines jab in at them.",tags:["impact","hit","damage","hurt","flash","blink","actor","comic","one-shot"],size:[80,64],origin:[40,54],duration:0.5,loop:!1,fps:30,bg:"ground",actor:2,options:{palette:["#14040a","#3a0a14","#6a101c","#a01824","#d42a30","#ff5a50","#ff9a8a"],lines:7,side:1,seed:17}},uQ={x:-5,crouch:4,lean:-5,hx:-1,fx:8,fy:-33,bx:-11,by:-27,ffx:9,ffy:-7,fbx:-6},mY={onBody:!0,poses:[[-0.26,{...H6,x:0}],[0,uQ,"snap"],[0.16,{...uQ,x:-8,crouch:5}],[0.42,{...uQ,x:-8,crouch:5,lean:-2,fx:9,fy:-22,bx:6,by:-20,ffy:-4}],[0.86,{...H6,x:0}]],hits:[{t:0,stop:0.07,shake:0.14,amp:2}]},uY=[[0.025,"white"],[0.058,"white2"],[0.125,"red"],[0.158,"rim"],[0.36,"cool"]];function lY(J){let Q=e7(J.palette,7),$=new D7(J.seed),K=J.actor,Z=K.mask,U=K.pixels,W=J.side,[X,Y]=K.chest,G=X+W*12,H=Y-5,N=new X6;N.add(G,H,34,j8,0.6,0.1),N.add(X,Y,30,Q[4],0.5,0.35);let q=new Uint32Array(U.length),F=new Uint32Array(U.length);for(let M=0;M<U.length;M++){if(!U[M])continue;let _=uZ(U[M]|4278190080);q[M]=Q[rJ(Math.round(2+_*5),2,6)],F[M]=S9(U[M]|4278190080,Q[4],0.55)}let D=Array.from({length:J.lines},(M,_)=>{return{a:-Math.PI-0.3+(_+$.range(0.25,0.75))/J.lines*(Math.PI+0.6),d:$.range(15,19),len:$.range(6,9),t0:$.range(0,0.04)}}),L=0,O=()=>{for(let[M,_]of uY)if(L<M)return _;return null},E=(M,_)=>M.mask(Z,K.x,K.y,(C,I)=>_(I*Z.w+C));return{update(M){L+=M,N.update(M)},draw(M){let _=O();if(_==="white"||_==="white2")E(M,()=>j8),M.outline(Z,K.x,K.y,_==="white"?Q[6]:Q[5]);else if(_==="red")E(M,(I)=>q[I]),M.outline(Z,K.x,K.y,Q[5]);else if(_==="rim")M.outline(Z,K.x,K.y,j8);else if(_==="cool"){let I=1-(L-0.158)/0.20199999999999999;if(E(M,(A)=>S9(U[A]|4278190080,F[A],I)),I>0.5)M.outline(Z,K.x,K.y,Q[4],(I-0.5)*2)}if(L<0.07){let I=L<0.035?1:1.3,A=L<0.035?0:1;for(let V=0;V<8;V++){let B=V/8*r7+0.2,P=(V%2?4:9)*I;M.line(G+Math.cos(B)*P*0.45*A,H+Math.sin(B)*P*0.45*A,G+Math.cos(B)*P,H+Math.sin(B)*P,(f)=>f<0.45&&!A?j8:f<0.75?Q[6]:Q[4])}if(!A)for(let[V,B]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])M.px(G+V,H+B,j8);M.glow(G,H,14,Q[6],0.5*(1-L/0.07))}for(let I of D){let A=(L-I.t0)/0.16;if(A<0||A>=1)continue;let V=I.d-6*pZ.outCubic(A),B=I.len*(1-A),P=Math.cos(I.a),f=Math.sin(I.a)*1.15;if(B<1)continue;let S=(2.8-1.6*A)/2,d=-f*S,y=P*S,b=X+P*(V+B),i=Y+f*(V+B),e=X+P*V,h=Y+f*V;M.poly([[e-P,h-f],[b+d*1.5+P,i+y*1.5+f],[b-d*1.5+P,i-y*1.5+f]],Q[3]),M.poly([[e,h],[b+d,i+y],[b-d,i-y]],A<0.5?j8:Q[6])}let C=Math.exp(-L/0.08);if(C>0.02)M.glow(X,Y,26,_==="white"||_==="white2"?j8:Q[5],0.35*C);N.draw(M)}}}var gU="188";var pU=0,V$=1,mU=2;var v7=1,uU=2,W7=3,X7=0,cJ=1,k8=2,F9=0,f7=1,E$=2,z$=3,R$=4,lU=5;var Y7=100,dU=101,cU=102,nU=103,sU=104,iU=200,oU=201,aU=202,rU=203,tU=204,eU=205,JW=206,QW=207,$W=208,KW=209,ZW=210,UW=211,WW=212,XW=213,YW=214,GW=0,HW=1,NW=2,M$=3,qW=4,OW=5,DW=6,FW=7,VW=0,EW=1,zW=2,_8=0,L$=1,B$=2,C$=3,I$=4,k$=5,_$=6,A$=7;var V9=301,K9=302,b7=303,y7=304,u8=1000,s6=1001,RW=1002,xJ=1003,i6=1004;var w$=1005;var Q8=1006,MW=1007;var G7=1008;var O8=1009,LW=1010,BW=1011,h7=1012,P$=1013,Z9=1014,A8=1015,w8=1016,T$=1017,S$=1018,E9=1020,CW=35902,IW=35899,kW=1021,_W=1022,l8=1023,z9=1026,d8=1027,AW=1028,j$=1029,R9=1030,v$=1031;var f$=1033,o6=33776,a6=33777,r6=33778,t6=33779,b$=35840,y$=35841,h$=35842,x$=35843,g$=36196,p$=37492,m$=37496,u$=37488,l$=37489,e6=37490,d$=37491,c$=37808,n$=37809,s$=37810,i$=37811,o$=37812,a$=37813,r$=37814,t$=37815,e$=37816,JK=37817,QK=37818,$K=37819,KK=37820,ZK=37821,UK=36492,WK=36494,XK=36495,YK=36283,GK=36284,JQ=36285,HK=36286;var NK=0,wW=1,M9="",QQ="srgb",qK="srgb-linear",OK="linear",GJ="srgb";var PW=512,TW=513,SW=514,DK=515,jW=516,vW=517,FK=518,VK=519;var EK="300 es",zK=2000;function dY(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var cY={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")cY.Float16Array=Float16Array;function nY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function K7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function fW(){let J=K7("canvas");return J.style.display="block",J}var UU={},Z7=null;function S7(...J){let Q="THREE."+J.shift();if(Z7)Z7("log",Q,...J);else console.log(Q,...J)}function bW(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function g0(...J){J=bW(J);let Q="THREE."+J.shift();if(Z7)Z7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function x0(...J){J=bW(J);let Q="THREE."+J.shift();if(Z7)Z7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function C8(...J){let Q=J.join(" ");if(Q in UU)return;UU[Q]=!0,g0(...J)}function yW(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}var hW={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class c8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var yJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dQ=Math.PI/180,d6=180/Math.PI;function L9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(yJ[J&255]+yJ[J>>8&255]+yJ[J>>16&255]+yJ[J>>24&255]+"-"+yJ[Q&255]+yJ[Q>>8&255]+"-"+yJ[Q>>16&15|64]+yJ[Q>>24&255]+"-"+yJ[$&63|128]+yJ[$>>8&255]+"-"+yJ[$>>16&255]+yJ[$>>24&255]+yJ[K&255]+yJ[K>>8&255]+yJ[K>>16&255]+yJ[K>>24&255]).toLowerCase()}function JJ(J,Q,$){return Math.max(Q,Math.min($,J))}function sY(J,Q){return(J%Q+Q)%Q}function cQ(J,Q,$){return(1-$)*J+$*Q}function $Q(J){return Math.pow(2,Math.floor(Math.log2(J)))}function KQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=KQ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function gW(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=KQ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class c0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(JJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(JJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class n8{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,W){let X=$[K+0],Y=$[K+1],G=$[K+2],H=$[K+3],N=Z[U+0],q=Z[U+1],F=Z[U+2],D=Z[U+3];if(H!==D||X!==N||Y!==q||G!==F){let L=X*N+Y*q+G*F+H*D;if(L<0)N=-N,q=-q,F=-F,D=-D,L=-L;let O=1-W;if(L<0.9995){let E=Math.acos(L),M=Math.sin(E);O=Math.sin(O*E)/M,W=Math.sin(W*E)/M,X=X*O+N*W,Y=Y*O+q*W,G=G*O+F*W,H=H*O+D*W}else{X=X*O+N*W,Y=Y*O+q*W,G=G*O+F*W,H=H*O+D*W;let E=1/Math.sqrt(X*X+Y*Y+G*G+H*H);X*=E,Y*=E,G*=E,H*=E}}J[Q]=X,J[Q+1]=Y,J[Q+2]=G,J[Q+3]=H}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let W=$[K],X=$[K+1],Y=$[K+2],G=$[K+3],H=Z[U],N=Z[U+1],q=Z[U+2],F=Z[U+3];return J[Q]=W*F+G*H+X*q-Y*N,J[Q+1]=X*F+G*N+Y*H-W*q,J[Q+2]=Y*F+G*q+W*N-X*H,J[Q+3]=G*F-W*H-X*N-Y*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,W=Math.cos,X=Math.sin,Y=W($/2),G=W(K/2),H=W(Z/2),N=X($/2),q=X(K/2),F=X(Z/2);switch(U){case"XYZ":this._x=N*G*H+Y*q*F,this._y=Y*q*H-N*G*F,this._z=Y*G*F+N*q*H,this._w=Y*G*H-N*q*F;break;case"YXZ":this._x=N*G*H+Y*q*F,this._y=Y*q*H-N*G*F,this._z=Y*G*F-N*q*H,this._w=Y*G*H+N*q*F;break;case"ZXY":this._x=N*G*H-Y*q*F,this._y=Y*q*H+N*G*F,this._z=Y*G*F+N*q*H,this._w=Y*G*H-N*q*F;break;case"ZYX":this._x=N*G*H-Y*q*F,this._y=Y*q*H+N*G*F,this._z=Y*G*F-N*q*H,this._w=Y*G*H+N*q*F;break;case"YZX":this._x=N*G*H+Y*q*F,this._y=Y*q*H+N*G*F,this._z=Y*G*F-N*q*H,this._w=Y*G*H-N*q*F;break;case"XZY":this._x=N*G*H-Y*q*F,this._y=Y*q*H-N*G*F,this._z=Y*G*F+N*q*H,this._w=Y*G*H+N*q*F;break;default:g0("Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],W=Q[5],X=Q[9],Y=Q[2],G=Q[6],H=Q[10],N=$+W+H;if(N>0){let q=0.5/Math.sqrt(N+1);this._w=0.25/q,this._x=(G-X)*q,this._y=(Z-Y)*q,this._z=(U-K)*q}else if($>W&&$>H){let q=2*Math.sqrt(1+$-W-H);this._w=(G-X)/q,this._x=0.25*q,this._y=(K+U)/q,this._z=(Z+Y)/q}else if(W>H){let q=2*Math.sqrt(1+W-$-H);this._w=(Z-Y)/q,this._x=(K+U)/q,this._y=0.25*q,this._z=(X+G)/q}else{let q=2*Math.sqrt(1+H-$-W);this._w=(U-K)/q,this._x=(Z+Y)/q,this._y=(X+G)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(JJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,W=Q._x,X=Q._y,Y=Q._z,G=Q._w;return this._x=$*G+U*W+K*Y-Z*X,this._y=K*G+U*X+Z*W-$*Y,this._z=Z*G+U*Y+$*X-K*W,this._w=U*G-$*W-K*X-Z*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,W=this.dot(J);if(W<0)$=-$,K=-K,Z=-Z,U=-U,W=-W;let X=1-Q;if(W<0.9995){let Y=Math.acos(W),G=Math.sin(Y);X=Math.sin(X*Y)/G,Q=Math.sin(Q*Y)/G,this._x=this._x*X+$*Q,this._y=this._y*X+K*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+U*Q,this._onChangeCallback()}else this._x=this._x*X+$*Q,this._y=this._y*X+K*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+U*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class u{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(WU.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(WU.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,W=J.z,X=J.w,Y=2*(U*K-W*$),G=2*(W*Q-Z*K),H=2*(Z*$-U*Q);return this.x=Q+X*Y+U*H-W*G,this.y=$+X*G+W*Y-Z*H,this.z=K+X*H+Z*G-U*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this.z=JJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this.z=JJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(JJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,W=Q.y,X=Q.z;return this.x=K*X-Z*W,this.y=Z*U-$*X,this.z=$*W-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return nQ.copy(this).projectOnVector(J),this.sub(nQ)}reflect(J){return this.sub(nQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(JJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var nQ=new u,WU=new n8;class u0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,U,W,X,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,W,X,Y)}set(J,Q,$,K,Z,U,W,X,Y){let G=this.elements;return G[0]=J,G[1]=K,G[2]=W,G[3]=Q,G[4]=Z,G[5]=X,G[6]=$,G[7]=U,G[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],W=$[3],X=$[6],Y=$[1],G=$[4],H=$[7],N=$[2],q=$[5],F=$[8],D=K[0],L=K[3],O=K[6],E=K[1],M=K[4],_=K[7],C=K[2],I=K[5],A=K[8];return Z[0]=U*D+W*E+X*C,Z[3]=U*L+W*M+X*I,Z[6]=U*O+W*_+X*A,Z[1]=Y*D+G*E+H*C,Z[4]=Y*L+G*M+H*I,Z[7]=Y*O+G*_+H*A,Z[2]=N*D+q*E+F*C,Z[5]=N*L+q*M+F*I,Z[8]=N*O+q*_+F*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],W=J[5],X=J[6],Y=J[7],G=J[8];return Q*U*G-Q*W*Y-$*Z*G+$*W*X+K*Z*Y-K*U*X}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],W=J[5],X=J[6],Y=J[7],G=J[8],H=G*U-W*Y,N=W*X-G*Z,q=Y*Z-U*X,F=Q*H+$*N+K*q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/F;return J[0]=H*D,J[1]=(K*Y-G*$)*D,J[2]=(W*$-K*U)*D,J[3]=N*D,J[4]=(G*Q-K*X)*D,J[5]=(K*Z-W*Q)*D,J[6]=q*D,J[7]=($*X-Y*Q)*D,J[8]=(U*Q-$*Z)*D,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,W){let X=Math.cos(Z),Y=Math.sin(Z);return this.set($*X,$*Y,-$*(X*U+Y*W)+U+J,-K*Y,K*X,-K*(-Y*U+X*W)+W+Q,0,0,1),this}scale(J,Q){return C8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sQ.makeScale(J,Q)),this}rotate(J){return C8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sQ.makeRotation(-J)),this}translate(J,Q){return C8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var sQ=new u0,XU=new u0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),YU=new u0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function iY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,W){if(this.enabled===!1||U===W||!U||!W)return Z;if(this.spaces[U].transfer==="srgb")Z.r=m8(Z.r),Z.g=m8(Z.g),Z.b=m8(Z.b);if(this.spaces[U].primaries!==this.spaces[W].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")Z.r=$7(Z.r),Z.g=$7(Z.g),Z.b=$7(Z.b);return Z},workingToColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},colorSpaceToWorking:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,W){return Z.copy(this.spaces[W].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:XU,fromXYZ:YU,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:XU,fromXYZ:YU,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var e0=iY();function m8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function $7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var x9;class RK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(x9===void 0)x9=K7("canvas");x9.width=J.width,x9.height=J.height;let K=x9.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=x9}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=K7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=m8(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(m8(Q[$]/255)*255);else Q[$]=m8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return g0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var oY=0;class x7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oY++}),this.uuid=L9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,W=K.length;U<W;U++)if(K[U].isDataTexture)Z.push(iQ(K[U].image));else Z.push(iQ(K[U]))}else Z=iQ(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function iQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return RK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return g0("Texture: Unable to serialize Texture."),{}}var aY=0,oQ=new u;class TJ extends c8{constructor(J=TJ.DEFAULT_IMAGE,Q=TJ.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,W=1023,X=1009,Y=TJ.DEFAULT_ANISOTROPY,G=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:aY++}),this.uuid=L9(),this.name="",this.source=new x7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=Y,this.format=W,this.internalFormat=null,this.type=X,this.offset=new c0(0,0),this.repeat=new c0(1,1),this.center=new c0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new u0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=G,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oQ).x}get height(){return this.source.getSize(oQ).y}get depth(){return this.source.getSize(oQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){g0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){g0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}TJ.DEFAULT_IMAGE=null;TJ.DEFAULT_MAPPING=300;TJ.DEFAULT_ANISOTROPY=1;class VJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=JJ(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,W=0.1,X=J.elements,Y=X[0],G=X[4],H=X[8],N=X[1],q=X[5],F=X[9],D=X[2],L=X[6],O=X[10];if(Math.abs(G-N)<0.01&&Math.abs(H-D)<0.01&&Math.abs(F-L)<0.01){if(Math.abs(G+N)<0.1&&Math.abs(H+D)<0.1&&Math.abs(F+L)<0.1&&Math.abs(Y+q+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let M=(Y+1)/2,_=(q+1)/2,C=(O+1)/2,I=(G+N)/4,A=(H+D)/4,V=(F+L)/4;if(M>_&&M>C)if(M<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(M),K=I/$,Z=A/$;else if(_>C)if(_<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(_),$=I/K,Z=V/K;else if(C<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(C),$=A/Z,K=V/Z;return this.set($,K,Z,Q),this}let E=Math.sqrt((L-F)*(L-F)+(H-D)*(H-D)+(N-G)*(N-G));if(Math.abs(E)<0.001)E=1;return this.x=(L-F)/E,this.y=(H-D)/E,this.z=(N-G)/E,this.w=Math.acos((Y+q+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this.z=JJ(this.z,J.z,Q.z),this.w=JJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this.z=JJ(this.z,J,Q),this.w=JJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(JJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class MK extends c8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new VJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new VJ(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new TJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,U=this.textures.length;Z<U;Z++){let W=this.textures[Z],X=W.images?W.images[0]:W.image;if(X.width=J,X.height=Q,X.depth=$,W.isData3DTexture!==!0)W.isArrayTexture=X.depth>1}let K=this._depthTexture;if(this.textures.length===0&&K!==null&&K.renderTarget===this)K.image.width=J,K.image.height=Q,K.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new x7(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $8 extends MK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class ZQ extends TJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class LK extends TJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class FJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,U,W,X,Y,G,H,N,q,F,D,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,W,X,Y,G,H,N,q,F,D,L)}set(J,Q,$,K,Z,U,W,X,Y,G,H,N,q,F,D,L){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=K,O[1]=Z,O[5]=U,O[9]=W,O[13]=X,O[2]=Y,O[6]=G,O[10]=H,O[14]=N,O[3]=q,O[7]=F,O[11]=D,O[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new FJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/g9.setFromMatrixColumn(J,0).length(),Z=1/g9.setFromMatrixColumn(J,1).length(),U=1/g9.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),W=Math.sin($),X=Math.cos(K),Y=Math.sin(K),G=Math.cos(Z),H=Math.sin(Z);if(J.order==="XYZ"){let N=U*G,q=U*H,F=W*G,D=W*H;Q[0]=X*G,Q[4]=-X*H,Q[8]=Y,Q[1]=q+F*Y,Q[5]=N-D*Y,Q[9]=-W*X,Q[2]=D-N*Y,Q[6]=F+q*Y,Q[10]=U*X}else if(J.order==="YXZ"){let N=X*G,q=X*H,F=Y*G,D=Y*H;Q[0]=N+D*W,Q[4]=F*W-q,Q[8]=U*Y,Q[1]=U*H,Q[5]=U*G,Q[9]=-W,Q[2]=q*W-F,Q[6]=D+N*W,Q[10]=U*X}else if(J.order==="ZXY"){let N=X*G,q=X*H,F=Y*G,D=Y*H;Q[0]=N-D*W,Q[4]=-U*H,Q[8]=F+q*W,Q[1]=q+F*W,Q[5]=U*G,Q[9]=D-N*W,Q[2]=-U*Y,Q[6]=W,Q[10]=U*X}else if(J.order==="ZYX"){let N=U*G,q=U*H,F=W*G,D=W*H;Q[0]=X*G,Q[4]=F*Y-q,Q[8]=N*Y+D,Q[1]=X*H,Q[5]=D*Y+N,Q[9]=q*Y-F,Q[2]=-Y,Q[6]=W*X,Q[10]=U*X}else if(J.order==="YZX"){let N=U*X,q=U*Y,F=W*X,D=W*Y;Q[0]=X*G,Q[4]=D-N*H,Q[8]=F*H+q,Q[1]=H,Q[5]=U*G,Q[9]=-W*G,Q[2]=-Y*G,Q[6]=q*H+F,Q[10]=N-D*H}else if(J.order==="XZY"){let N=U*X,q=U*Y,F=W*X,D=W*Y;Q[0]=X*G,Q[4]=-H,Q[8]=Y*G,Q[1]=N*H+D,Q[5]=U*G,Q[9]=q*H-F,Q[2]=F*H-q,Q[6]=W*G,Q[10]=D*H+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(rY,J,tY)}lookAt(J,Q,$){let K=this.elements;if(sJ.subVectors(J,Q),sJ.lengthSq()===0)sJ.z=1;if(sJ.normalize(),t8.crossVectors($,sJ),t8.lengthSq()===0){if(Math.abs($.z)===1)sJ.x+=0.0001;else sJ.z+=0.0001;sJ.normalize(),t8.crossVectors($,sJ)}return t8.normalize(),N6.crossVectors(sJ,t8),K[0]=t8.x,K[4]=N6.x,K[8]=sJ.x,K[1]=t8.y,K[5]=N6.y,K[9]=sJ.y,K[2]=t8.z,K[6]=N6.z,K[10]=sJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],W=$[4],X=$[8],Y=$[12],G=$[1],H=$[5],N=$[9],q=$[13],F=$[2],D=$[6],L=$[10],O=$[14],E=$[3],M=$[7],_=$[11],C=$[15],I=K[0],A=K[4],V=K[8],B=K[12],P=K[1],f=K[5],S=K[9],d=K[13],y=K[2],b=K[6],i=K[10],e=K[14],h=K[3],Q0=K[7],n=K[11],t=K[15];return Z[0]=U*I+W*P+X*y+Y*h,Z[4]=U*A+W*f+X*b+Y*Q0,Z[8]=U*V+W*S+X*i+Y*n,Z[12]=U*B+W*d+X*e+Y*t,Z[1]=G*I+H*P+N*y+q*h,Z[5]=G*A+H*f+N*b+q*Q0,Z[9]=G*V+H*S+N*i+q*n,Z[13]=G*B+H*d+N*e+q*t,Z[2]=F*I+D*P+L*y+O*h,Z[6]=F*A+D*f+L*b+O*Q0,Z[10]=F*V+D*S+L*i+O*n,Z[14]=F*B+D*d+L*e+O*t,Z[3]=E*I+M*P+_*y+C*h,Z[7]=E*A+M*f+_*b+C*Q0,Z[11]=E*V+M*S+_*i+C*n,Z[15]=E*B+M*d+_*e+C*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],W=J[5],X=J[9],Y=J[13],G=J[2],H=J[6],N=J[10],q=J[14],F=J[3],D=J[7],L=J[11],O=J[15],E=X*q-Y*N,M=W*q-Y*H,_=W*N-X*H,C=U*q-Y*G,I=U*N-X*G,A=U*H-W*G;return Q*(D*E-L*M+O*_)-$*(F*E-L*C+O*I)+K*(F*M-D*C+O*A)-Z*(F*_-D*I+L*A)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],U=J[5],W=J[9],X=J[2],Y=J[6],G=J[10];return Q*(U*G-W*Y)-$*(Z*G-W*X)+K*(Z*Y-U*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],W=J[5],X=J[6],Y=J[7],G=J[8],H=J[9],N=J[10],q=J[11],F=J[12],D=J[13],L=J[14],O=J[15],E=Q*W-$*U,M=Q*X-K*U,_=Q*Y-Z*U,C=$*X-K*W,I=$*Y-Z*W,A=K*Y-Z*X,V=G*D-H*F,B=G*L-N*F,P=G*O-q*F,f=H*L-N*D,S=H*O-q*D,d=N*O-q*L,y=E*d-M*S+_*f+C*P-I*B+A*V;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/y;return J[0]=(W*d-X*S+Y*f)*b,J[1]=(K*S-$*d-Z*f)*b,J[2]=(D*A-L*I+O*C)*b,J[3]=(N*I-H*A-q*C)*b,J[4]=(X*P-U*d-Y*B)*b,J[5]=(Q*d-K*P+Z*B)*b,J[6]=(L*_-F*A-O*M)*b,J[7]=(G*A-N*_+q*M)*b,J[8]=(U*S-W*P+Y*V)*b,J[9]=($*P-Q*S-Z*V)*b,J[10]=(F*I-D*_+O*E)*b,J[11]=(H*_-G*I-q*E)*b,J[12]=(W*B-U*f-X*V)*b,J[13]=(Q*f-$*B+K*V)*b,J[14]=(D*M-F*C-L*E)*b,J[15]=(G*C-H*M+N*E)*b,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,W=J.y,X=J.z,Y=Z*U,G=Z*W;return this.set(Y*U+$,Y*W-K*X,Y*X+K*W,0,Y*W+K*X,G*W+$,G*X-K*U,0,Y*X-K*W,G*X+K*U,Z*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,W=Q._z,X=Q._w,Y=Z+Z,G=U+U,H=W+W,N=Z*Y,q=Z*G,F=Z*H,D=U*G,L=U*H,O=W*H,E=X*Y,M=X*G,_=X*H,C=$.x,I=$.y,A=$.z;return K[0]=(1-(D+O))*C,K[1]=(q+_)*C,K[2]=(F-M)*C,K[3]=0,K[4]=(q-_)*I,K[5]=(1-(N+O))*I,K[6]=(L+E)*I,K[7]=0,K[8]=(F+M)*A,K[9]=(L-E)*A,K[10]=(1-(N+D))*A,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let U=g9.set(K[0],K[1],K[2]).length(),W=g9.set(K[4],K[5],K[6]).length(),X=g9.set(K[8],K[9],K[10]).length();if(Z<0)U=-U;G8.copy(this);let Y=1/U,G=1/W,H=1/X;return G8.elements[0]*=Y,G8.elements[1]*=Y,G8.elements[2]*=Y,G8.elements[4]*=G,G8.elements[5]*=G,G8.elements[6]*=G,G8.elements[8]*=H,G8.elements[9]*=H,G8.elements[10]*=H,Q.setFromRotationMatrix(G8),$.x=U,$.y=W,$.z=X,this}makePerspective(J,Q,$,K,Z,U,W=2000,X=!1){let Y=this.elements,G=2*Z/(Q-J),H=2*Z/($-K),N=(Q+J)/(Q-J),q=($+K)/($-K),F,D;if(X)F=Z/(U-Z),D=U*Z/(U-Z);else if(W===2000)F=-(U+Z)/(U-Z),D=-2*U*Z/(U-Z);else if(W===2001)F=-U/(U-Z),D=-U*Z/(U-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return Y[0]=G,Y[4]=0,Y[8]=N,Y[12]=0,Y[1]=0,Y[5]=H,Y[9]=q,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=D,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,W=2000,X=!1){let Y=this.elements,G=2/(Q-J),H=2/($-K),N=-(Q+J)/(Q-J),q=-($+K)/($-K),F,D;if(X)F=1/(U-Z),D=U/(U-Z);else if(W===2000)F=-2/(U-Z),D=-(U+Z)/(U-Z);else if(W===2001)F=-1/(U-Z),D=-Z/(U-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return Y[0]=G,Y[4]=0,Y[8]=0,Y[12]=N,Y[1]=0,Y[5]=H,Y[9]=0,Y[13]=q,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=D,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var g9=new u,G8=new FJ,rY=new u(0,0,0),tY=new u(1,1,1),t8=new u,N6=new u,sJ=new u,GU=new FJ,HU=new n8;class $9{constructor(J=0,Q=0,$=0,K=$9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],W=K[8],X=K[1],Y=K[5],G=K[9],H=K[2],N=K[6],q=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(JJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-G,q),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(N,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-JJ(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(W,q),this._z=Math.atan2(X,Y);else this._y=Math.atan2(-H,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(JJ(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-H,q),this._z=Math.atan2(-U,Y);else this._y=0,this._z=Math.atan2(X,Z);break;case"ZYX":if(this._y=Math.asin(-JJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(N,q),this._z=Math.atan2(X,Z);else this._x=0,this._z=Math.atan2(-U,Y);break;case"YZX":if(this._z=Math.asin(JJ(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-G,Y),this._y=Math.atan2(-H,Z);else this._x=0,this._y=Math.atan2(W,q);break;case"XZY":if(this._z=Math.asin(-JJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(N,Y),this._y=Math.atan2(W,Z);else this._x=Math.atan2(-G,q),this._y=0;break;default:g0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return GU.makeRotationFromQuaternion(J),this.setFromRotationMatrix(GU,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return HU.setFromEuler(this),this.setFromQuaternion(HU,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$9.DEFAULT_ORDER="XYZ";class UQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var eY=0,NU=new u,p9=new n8,b8=new FJ,q6=new u,C7=new u,J5=new u,Q5=new n8,qU=new u(1,0,0),OU=new u(0,1,0),DU=new u(0,0,1),FU={type:"added"},$5={type:"removed"},m9={type:"childadded",child:null},aQ={type:"childremoved",child:null},rQ=!0,tQ=!0;class oJ extends c8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:eY++}),this.uuid=L9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oJ.DEFAULT_UP.clone();let J=new u,Q=new $9,$=new n8,K=new u(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new FJ},normalMatrix:{value:new u0}}),this.matrix=new FJ,this.matrixWorld=new FJ,this.matrixAutoUpdate=rQ,this.matrixWorldAutoUpdate=tQ,this.matrixWorldNeedsUpdate=!1,this.layers=new UQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return p9.setFromAxisAngle(J,Q),this.quaternion.multiply(p9),this}rotateOnWorldAxis(J,Q){return p9.setFromAxisAngle(J,Q),this.quaternion.premultiply(p9),this}rotateX(J){return this.rotateOnAxis(qU,J)}rotateY(J){return this.rotateOnAxis(OU,J)}rotateZ(J){return this.rotateOnAxis(DU,J)}translateOnAxis(J,Q){return NU.copy(J).applyQuaternion(this.quaternion),this.position.add(NU.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(qU,J)}translateY(J){return this.translateOnAxis(OU,J)}translateZ(J){return this.translateOnAxis(DU,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(b8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)q6.copy(J);else q6.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),C7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)b8.lookAt(C7,q6,this.up);else b8.lookAt(q6,C7,this.up);if(this.quaternion.setFromRotationMatrix(b8),K)b8.extractRotation(K.matrixWorld),p9.setFromRotationMatrix(b8),this.quaternion.premultiply(p9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return x0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(FU),m9.child=J,this.dispatchEvent(m9),m9.child=null;else x0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent($5),aQ.child=J,this.dispatchEvent(aQ),aQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),b8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),b8.multiply(J.parent.matrixWorld);return J.applyMatrix4(b8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(FU),m9.child=J,this.dispatchEvent(m9),m9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(C7,J,J5),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(C7,Q5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null){if(K.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let U=0,W=Z.length;U<W;U++)Z[U].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,K.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)K.count=this.count;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)K.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((W)=>({...W,boundingBox:W.boundingBox?W.boundingBox.toJSON():void 0,boundingSphere:W.boundingSphere?W.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((W)=>({...W})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(W,X){if(W[X.uuid]===void 0)W[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let X=W.shapes;if(Array.isArray(X))for(let Y=0,G=X.length;Y<G;Y++){let H=X[Y];Z(J.shapes,H)}else Z(J.shapes,X)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let X=0,Y=this.material.length;X<Y;X++)W.push(Z(J.materials,this.material[X]));K.material=W}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let W=0;W<this.children.length;W++)K.children.push(this.children[W].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let W=0;W<this.animations.length;W++){let X=this.animations[W];K.animations.push(Z(J.animations,X))}}if(Q){let W=U(J.geometries),X=U(J.materials),Y=U(J.textures),G=U(J.images),H=U(J.shapes),N=U(J.skeletons),q=U(J.animations),F=U(J.nodes);if(W.length>0)$.geometries=W;if(X.length>0)$.materials=X;if(Y.length>0)$.textures=Y;if(G.length>0)$.images=G;if(H.length>0)$.shapes=H;if(N.length>0)$.skeletons=N;if(q.length>0)$.animations=q;if(F.length>0)$.nodes=F}return $.object=K,$;function U(W){let X=[];for(let Y in W){let G=W[Y];delete G.metadata,X.push(G)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return C8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rQ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){C8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rQ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return C8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tQ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){C8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tQ=J}}oJ.DEFAULT_UP=new u(0,1,0);class p8 extends oJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var K5={type:"move"};class g7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new p8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new p8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new u,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new u;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new p8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new u,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new u,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,W=this._targetRay,X=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){U=!0;for(let D of J.hand.values()){let L=Q.getJointPose(D,$),O=this._getHandJoint(Y,D);if(L!==null)O.matrix.fromArray(L.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=L.radius;O.visible=L!==null}let G=Y.joints["index-finger-tip"],H=Y.joints["thumb-tip"],N=G.position.distanceTo(H.position),q=0.02,F=0.005;if(Y.inputState.pinching&&N>q+F)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&N<=q-F)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(W!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(W.matrix.fromArray(K.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,K.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(K.linearVelocity);else W.hasLinearVelocity=!1;if(K.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(K.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(K5)}}}if(W!==null)W.visible=K!==null;if(X!==null)X.visible=Z!==null;if(Y!==null)Y.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new p8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var pW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},H8={h:0,s:0,l:0},H9={h:0,s:0,l:0};function eQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class l0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,e0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=e0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,e0.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=e0.workingColorSpace){if(J=sY(J,1),Q=JJ(Q,0,1),$=JJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=eQ(U,Z,J+0.3333333333333333),this.g=eQ(U,Z,J),this.b=eQ(U,Z,J-0.3333333333333333)}return e0.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)g0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],W=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(W))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:g0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else g0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=pW[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else g0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=m8(J.r),this.g=m8(J.g),this.b=m8(J.b),this}copyLinearToSRGB(J){return this.r=$7(J.r),this.g=$7(J.g),this.b=$7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return e0.workingToColorSpace(hJ.copy(this),J),Math.round(JJ(hJ.r*255,0,255))*65536+Math.round(JJ(hJ.g*255,0,255))*256+Math.round(JJ(hJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=e0.workingColorSpace){e0.workingToColorSpace(hJ.copy(this),Q);let{r:$,g:K,b:Z}=hJ,U=Math.max($,K,Z),W=Math.min($,K,Z),X,Y,G=(W+U)/2;if(W===U)X=0,Y=0;else{let H=U-W;switch(Y=G<=0.5?H/(U+W):H/(2-U-W),U){case $:X=(K-Z)/H+(K<Z?6:0);break;case K:X=(Z-$)/H+2;break;case Z:X=($-K)/H+4;break}X/=6}return J.h=X,J.s=Y,J.l=G,J}getRGB(J,Q=e0.workingColorSpace){return e0.workingToColorSpace(hJ.copy(this),Q),J.r=hJ.r,J.g=hJ.g,J.b=hJ.b,J}getStyle(J="srgb"){e0.workingToColorSpace(hJ.copy(this),J);let{r:Q,g:$,b:K}=hJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(H8),this.setHSL(H8.h+J,H8.s+Q,H8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(H8),J.getHSL(H9),H8.s===0)H8.h=H9.h;if(H9.s===0)H9.h=H8.h;let $=cQ(H8.h,H9.h,Q),K=cQ(H8.s,H9.s,Q),Z=cQ(H8.l,H9.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var hJ=new l0;l0.NAMES=pW;class WQ extends oJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $9,this.environmentIntensity=1,this.environmentRotation=new $9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var N8=new u,y8=new u,J$=new u,h8=new u,u9=new u,l9=new u,VU=new u,Q$=new u,$$=new u,K$=new u,Z$=new VJ,U$=new VJ,W$=new VJ;class B8{constructor(J=new u,Q=new u,$=new u){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),N8.subVectors(J,Q),K.cross(N8);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){N8.subVectors(K,Q),y8.subVectors($,Q),J$.subVectors(J,Q);let U=N8.dot(N8),W=N8.dot(y8),X=N8.dot(J$),Y=y8.dot(y8),G=y8.dot(J$),H=U*Y-W*W;if(H===0)return Z.set(0,0,0),null;let N=1/H,q=(Y*X-W*G)*N,F=(U*G-W*X)*N;return Z.set(1-q-F,F,q)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,h8)===null)return!1;return h8.x>=0&&h8.y>=0&&h8.x+h8.y<=1}static getInterpolation(J,Q,$,K,Z,U,W,X){if(this.getBarycoord(J,Q,$,K,h8)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(Z,h8.x),X.addScaledVector(U,h8.y),X.addScaledVector(W,h8.z),X}static getInterpolatedAttribute(J,Q,$,K,Z,U){return Z$.setScalar(0),U$.setScalar(0),W$.setScalar(0),Z$.fromBufferAttribute(J,Q),U$.fromBufferAttribute(J,$),W$.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(Z$,Z.x),U.addScaledVector(U$,Z.y),U.addScaledVector(W$,Z.z),U}static isFrontFacing(J,Q,$,K){return N8.subVectors($,Q),y8.subVectors(J,Q),N8.cross(y8).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return N8.subVectors(this.c,this.b),y8.subVectors(this.a,this.b),N8.cross(y8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return B8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return B8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return B8.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return B8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return B8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,W;u9.subVectors(K,$),l9.subVectors(Z,$),Q$.subVectors(J,$);let X=u9.dot(Q$),Y=l9.dot(Q$);if(X<=0&&Y<=0)return Q.copy($);$$.subVectors(J,K);let G=u9.dot($$),H=l9.dot($$);if(G>=0&&H<=G)return Q.copy(K);let N=X*H-G*Y;if(N<=0&&X>=0&&G<=0&&X-G>0)return U=X/(X-G),Q.copy($).addScaledVector(u9,U);K$.subVectors(J,Z);let q=u9.dot(K$),F=l9.dot(K$);if(F>=0&&q<=F)return Q.copy(Z);let D=q*Y-X*F;if(D<=0&&Y>=0&&F<=0)return W=Y/(Y-F),Q.copy($).addScaledVector(l9,W);let L=G*F-q*H;if(L<=0&&H-G>=0&&q-F>=0)return VU.subVectors(Z,K),W=(H-G)/(H-G+(q-F)),Q.copy(K).addScaledVector(VU,W);let O=1/(L+D+N);return U=D*O,W=N*O,Q.copy($).addScaledVector(u9,U).addScaledVector(l9,W)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class B9{constructor(J=new u(1/0,1/0,1/0),Q=new u(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(q8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(q8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=q8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let U=0,W=Z.count;U<W;U++){if(J.isMesh===!0)J.getVertexPosition(U,q8);else q8.fromBufferAttribute(Z,U);q8.applyMatrix4(J.matrixWorld),this.expandByPoint(q8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();O6.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();O6.copy($.boundingBox)}O6.applyMatrix4(J.matrixWorld),this.union(O6)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,q8),q8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(I7),D6.subVectors(this.max,I7),d9.subVectors(J.a,I7),c9.subVectors(J.b,I7),n9.subVectors(J.c,I7),!X$(Z5,d9,c9,n9,D6))return!1;e8.subVectors(c9,d9),J9.subVectors(n9,c9),N9.subVectors(d9,n9);let Q=[0,-e8.z,e8.y,0,-J9.z,J9.y,0,-N9.z,N9.y,e8.z,0,-e8.x,J9.z,0,-J9.x,N9.z,0,-N9.x,-e8.y,e8.x,0,-J9.y,J9.x,0,-N9.y,N9.x,0];if(!X$(Q,d9,c9,n9,D6))return!1;return F6.crossVectors(e8,J9),Q=[F6.x,F6.y,F6.z],X$(Q,d9,c9,n9,D6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,q8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(q8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return x8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),x8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),x8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),x8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),x8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),x8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),x8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),x8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(x8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var x8=[new u,new u,new u,new u,new u,new u,new u,new u],q8=new u,O6=new B9,d9=new u,c9=new u,n9=new u,e8=new u,J9=new u,N9=new u,I7=new u,D6=new u,F6=new u,q9=new u,Z5=[1,0,0,0,1,0,0,0,1];function X$(J,Q,$,K,Z){for(let U=0,W=J.length-3;U<=W;U+=3){q9.fromArray(J,U);let X=Z.x*Math.abs(q9.x)+Z.y*Math.abs(q9.y)+Z.z*Math.abs(q9.z),Y=Q.dot(q9),G=$.dot(q9),H=K.dot(q9);if(Math.max(-Math.max(Y,G,H),Math.min(Y,G,H))>X)return!1}return!0}var CJ=new u,V6=new c0,U5=0;class I8 extends c8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?KQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)V6.fromBufferAttribute(this,Q),V6.applyMatrix3(J),this.setXY(Q,V6.x,V6.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)CJ.fromBufferAttribute(this,Q),CJ.applyMatrix3(J),this.setXYZ(Q,CJ.x,CJ.y,CJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)CJ.fromBufferAttribute(this,Q),CJ.applyMatrix4(J),this.setXYZ(Q,CJ.x,CJ.y,CJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)CJ.fromBufferAttribute(this,Q),CJ.applyNormalMatrix(J),this.setXYZ(Q,CJ.x,CJ.y,CJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)CJ.fromBufferAttribute(this,Q),CJ.transformDirection(J),this.setXYZ(Q,CJ.x,CJ.y,CJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):xW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):gW(J,this.array)}}class XQ extends I8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class YQ extends I8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class SJ extends I8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var W5=new B9,k7=new u,Y$=new u;class C9{constructor(J=new u,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else W5.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;k7.subVectors(J,this.center);let Q=k7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(k7,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else Y$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(k7.copy(J.center).add(Y$)),this.expandByPoint(k7.copy(J.center).sub(Y$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var X5=0,J8=new FJ,G$=new oJ,s9=new u,iJ=new B9,_7=new B9,R8=new u,E6=new u,z6=new u;class uJ extends c8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X5++}),this.uuid=L9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((dY(J))?YQ:XQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new u0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return J8.makeRotationFromQuaternion(J),this.applyMatrix4(J8),this}rotateX(J){return J8.makeRotationX(J),this.applyMatrix4(J8),this}rotateY(J){return J8.makeRotationY(J),this.applyMatrix4(J8),this}rotateZ(J){return J8.makeRotationZ(J),this.applyMatrix4(J8),this}translate(J,Q,$){return J8.makeTranslation(J,Q,$),this.applyMatrix4(J8),this}scale(J,Q,$){return J8.makeScale(J,Q,$),this.applyMatrix4(J8),this}lookAt(J){return G$.lookAt(J),G$.updateMatrix(),this.applyMatrix4(G$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(s9).negate(),this.translate(s9.x,s9.y,s9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new SJ($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)g0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new B9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new u(-1/0,-1/0,-1/0),new u(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(iJ.setFromBufferAttribute(Z),this.morphTargetsRelative)E6.addVectors(this.boundingBox.min,iJ.min),z6.addVectors(this.boundingBox.max,iJ.max),this.boundingBox.expandByPoint(E6),this.boundingBox.expandByPoint(z6);else this.boundingBox.expandByPoint(iJ.min),this.boundingBox.expandByPoint(iJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))x0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new C9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new u,1/0);return}if(J){let $=this.boundingSphere.center;if(iJ.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let W=Q[Z];if(_7.setFromBufferAttribute(W),this.morphTargetsRelative)E6.addVectors(iJ.min,_7.min),z6.addVectors(iJ.max,_7.max),iJ.expandByPoint(E6),iJ.expandByPoint(z6);else iJ.expandByPoint(_7.min),iJ.expandByPoint(_7.max)}iJ.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)R8.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(R8));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let W=Q[Z],X=this.morphTargetsRelative;for(let Y=0,G=W.count;Y<G;Y++){if(R8.fromBufferAttribute(W,Y),X)s9.fromBufferAttribute(J,Y),R8.add(s9);K=Math.max(K,$.distanceToSquared(R8))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))x0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){x0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,U=this.getAttribute("tangent");if(U===void 0||U.count!==$.count)U=new I8(new Float32Array(4*$.count),4),this.setAttribute("tangent",U);let W=[],X=[],Y=new Uint8Array($.count);for(let B=0;B<$.count;B++)W[B]=new u,X[B]=new u;let G=new u,H=new u,N=new u,q=new c0,F=new c0,D=new c0,L=new u,O=new u;function E(B,P,f){Y[B]=Y[P]=Y[f]=1,G.fromBufferAttribute($,B),H.fromBufferAttribute($,P),N.fromBufferAttribute($,f),q.fromBufferAttribute(Z,B),F.fromBufferAttribute(Z,P),D.fromBufferAttribute(Z,f),H.sub(G),N.sub(G),F.sub(q),D.sub(q);let S=1/(F.x*D.y-D.x*F.y);if(!isFinite(S))return;L.copy(H).multiplyScalar(D.y).addScaledVector(N,-F.y).multiplyScalar(S),O.copy(N).multiplyScalar(F.x).addScaledVector(H,-D.x).multiplyScalar(S),W[B].add(L),W[P].add(L),W[f].add(L),X[B].add(O),X[P].add(O),X[f].add(O)}let M=this.groups;if(M.length===0)M=[{start:0,count:J.count}];for(let B=0,P=M.length;B<P;++B){let f=M[B],S=f.start,d=f.count;for(let y=S,b=Math.min(J.count,S+d);y<b;y+=3)E(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let _=new u,C=new u,I=new u,A=new u;function V(B){I.fromBufferAttribute(K,B),A.copy(I);let P=W[B];if(_.copy(P),_.sub(I.multiplyScalar(I.dot(P))).normalize(),_.lengthSq()===0){if(Math.abs(A.x)<0.9)_.set(1,0,0);else _.set(0,1,0);_.crossVectors(A,_).normalize()}C.crossVectors(A,P);let S=C.dot(X[B])<0?-1:1;U.setXYZW(B,_.x,_.y,_.z,S)}for(let B=0,P=$.count;B<P;++B)if(Y[B])V(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new I8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,q=$.count;N<q;N++)$.setXYZ(N,0,0,0);let K=new u,Z=new u,U=new u,W=new u,X=new u,Y=new u,G=new u,H=new u;if(J)for(let N=0,q=J.count;N<q;N+=3){let F=J.getX(N+0),D=J.getX(N+1),L=J.getX(N+2);K.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,D),U.fromBufferAttribute(Q,L),G.subVectors(U,Z),H.subVectors(K,Z),G.cross(H),W.fromBufferAttribute($,F),X.fromBufferAttribute($,D),Y.fromBufferAttribute($,L),W.add(G),X.add(G),Y.add(G),$.setXYZ(F,W.x,W.y,W.z),$.setXYZ(D,X.x,X.y,X.z),$.setXYZ(L,Y.x,Y.y,Y.z)}else for(let N=0,q=Q.count;N<q;N+=3)K.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),U.fromBufferAttribute(Q,N+2),G.subVectors(U,Z),H.subVectors(K,Z),G.cross(H),$.setXYZ(N+0,G.x,G.y,G.z),$.setXYZ(N+1,G.x,G.y,G.z),$.setXYZ(N+2,G.x,G.y,G.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)R8.fromBufferAttribute(J,Q),R8.normalize(),J.setXYZ(Q,R8.x,R8.y,R8.z)}toNonIndexed(){function J(W,X){let{array:Y,itemSize:G,normalized:H}=W,N=new Y.constructor(X.length*G),q=0,F=0;for(let D=0,L=X.length;D<L;D++){if(W.isInterleavedBufferAttribute)q=X[D]*W.data.stride+W.offset;else q=X[D]*G;for(let O=0;O<G;O++)N[F++]=Y[q++]}return new I8(N,G,H)}if(this.index===null)return g0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new uJ,$=this.index.array,K=this.attributes;for(let W in K){let X=K[W],Y=J(X,$);Q.setAttribute(W,Y)}let Z=this.morphAttributes;for(let W in Z){let X=[],Y=Z[W];for(let G=0,H=Y.length;G<H;G++){let N=Y[G],q=J(N,$);X.push(q)}Q.morphAttributes[W]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let W=0,X=U.length;W<X;W++){let Y=U[W];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let Y in X)if(X[Y]!==void 0)J[Y]=X[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let Y=$[X];J.data.attributes[X]=Y.toJSON(J.data)}let K={},Z=!1;for(let X in this.morphAttributes){let Y=this.morphAttributes[X],G=[];for(let H=0,N=Y.length;H<N;H++){let q=Y[H];G.push(q.toJSON(J.data))}if(G.length>0)K[X]=G,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let W=this.boundingSphere;if(W!==null)J.data.boundingSphere=W.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let Y in K){let G=K[Y];this.setAttribute(Y,G.clone(Q))}let Z=J.morphAttributes;for(let Y in Z){let G=[],H=Z[Y];for(let N=0,q=H.length;N<q;N++)G.push(H[N].clone(Q));this.morphAttributes[Y]=G}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let Y=0,G=U.length;Y<G;Y++){let H=U[Y];this.addGroup(H.start,H.count,H.materialIndex)}let W=J.boundingBox;if(W!==null)this.boundingBox=W.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class BK{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=L9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=EU(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=EU(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function EU(J){if(J.buffer._uuid===void 0)J.buffer._uuid=L9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var mJ=new u;class j7{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?KQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)mJ.fromBufferAttribute(this,Q),mJ.applyMatrix4(J),this.setXYZ(Q,mJ.x,mJ.y,mJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)mJ.fromBufferAttribute(this,Q),mJ.applyNormalMatrix(J),this.setXYZ(Q,mJ.x,mJ.y,mJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)mJ.fromBufferAttribute(this,Q),mJ.transformDirection(J),this.setXYZ(Q,mJ.x,mJ.y,mJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){S7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new I8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new j7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){S7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):xW(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):gW(J,this.data.array)}}var H$=new u,Y5=new u,G5=new u0;class L8{constructor(J=new u(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=H$.subVectors($,Q).cross(Y5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(H$),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(U<0||U>1))return null;return Q.copy(J.start).addScaledVector(K,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||G5.getNormalMatrix(J),K=this.coplanarPoint(H$).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var H5=0;class s8 extends c8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:H5++}),this.uuid=L9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new l0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){g0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){g0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let W in Z){let X=Z[W];delete X.metadata,U.push(X)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new l0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new L8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new c0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new c0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class K8 extends s8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new l0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var i9,A7=new u,o9=new u,a9=new u,r9=new c0,w7=new c0,mW=new FJ,R6=new u,P7=new u,M6=new u,zU=new c0,N$=new c0,RU=new c0;class D8 extends oJ{constructor(J=new K8){super();if(this.isSprite=!0,this.type="Sprite",i9===void 0){i9=new uJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new BK(Q,5);i9.setIndex([0,1,2,0,2,3]),i9.setAttribute("position",new j7($,3,0,!1)),i9.setAttribute("uv",new j7($,2,3,!1))}this.geometry=i9,this.material=J,this.center=new c0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)x0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(o9.setFromMatrixScale(this.matrixWorld),mW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),a9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)o9.multiplyScalar(-a9.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let U=this.center;L6(R6.set(-0.5,-0.5,0),a9,U,o9,K,Z),L6(P7.set(0.5,-0.5,0),a9,U,o9,K,Z),L6(M6.set(0.5,0.5,0),a9,U,o9,K,Z),zU.set(0,0),N$.set(1,0),RU.set(1,1);let W=J.ray.intersectTriangle(R6,P7,M6,!1,A7);if(W===null){if(L6(P7.set(-0.5,0.5,0),a9,U,o9,K,Z),N$.set(0,1),W=J.ray.intersectTriangle(R6,M6,P7,!1,A7),W===null)return}let X=J.ray.origin.distanceTo(A7);if(X<J.near||X>J.far)return;Q.push({distance:X,point:A7.clone(),uv:B8.getInterpolation(A7,R6,P7,M6,zU,N$,RU,new c0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this.count=J.count,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q.object.count=this.count,Q}}function L6(J,Q,$,K,Z,U){if(r9.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)w7.x=U*r9.x-Z*r9.y,w7.y=Z*r9.x+U*r9.y;else w7.copy(r9);J.copy(Q),J.x+=w7.x,J.y+=w7.y,J.applyMatrix4(mW)}var g8=new u,q$=new u,B6=new u,C6=new u;class p7{constructor(J=new u,Q=new u(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,g8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=g8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return g8.copy(this.origin).addScaledVector(this.direction,Q),g8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){q$.copy(J).add(Q).multiplyScalar(0.5),B6.copy(Q).sub(J).normalize(),C6.copy(this.origin).sub(q$);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(B6),W=C6.dot(this.direction),X=-C6.dot(B6),Y=C6.lengthSq(),G=Math.abs(1-U*U),H,N,q,F;if(G>0)if(H=U*X-W,N=U*W-X,F=Z*G,H>=0)if(N>=-F)if(N<=F){let D=1/G;H*=D,N*=D,q=H*(H+U*N+2*W)+N*(U*H+N+2*X)+Y}else N=Z,H=Math.max(0,-(U*N+W)),q=-H*H+N*(N+2*X)+Y;else N=-Z,H=Math.max(0,-(U*N+W)),q=-H*H+N*(N+2*X)+Y;else if(N<=-F)H=Math.max(0,-(-U*Z+W)),N=H>0?-Z:Math.min(Math.max(-Z,-X),Z),q=-H*H+N*(N+2*X)+Y;else if(N<=F)H=0,N=Math.min(Math.max(-Z,-X),Z),q=N*(N+2*X)+Y;else H=Math.max(0,-(U*Z+W)),N=H>0?Z:Math.min(Math.max(-Z,-X),Z),q=-H*H+N*(N+2*X)+Y;else N=U>0?-Z:Z,H=Math.max(0,-(U*N+W)),q=-H*H+N*(N+2*X)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,H);if(K)K.copy(q$).addScaledVector(B6,N);return q}intersectSphere(J,Q){if(J.radius<0)return null;g8.subVectors(J.center,this.origin);let $=g8.dot(this.direction),K=g8.dot(g8)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),W=$-U,X=$+U;if(X<0)return null;if(W<0)return this.at(X,Q);return this.at(W,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,W,X,Y=1/this.direction.x,G=1/this.direction.y,H=1/this.direction.z,N=this.origin;if(Y>=0)$=(J.min.x-N.x)*Y,K=(J.max.x-N.x)*Y;else $=(J.max.x-N.x)*Y,K=(J.min.x-N.x)*Y;if(G>=0)Z=(J.min.y-N.y)*G,U=(J.max.y-N.y)*G;else Z=(J.max.y-N.y)*G,U=(J.min.y-N.y)*G;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(H>=0)W=(J.min.z-N.z)*H,X=(J.max.z-N.z)*H;else W=(J.max.z-N.z)*H,X=(J.min.z-N.z)*H;if($>X||W>K)return null;if(W>$||$!==$)$=W;if(X<K||K!==K)K=X;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,g8)!==null}intersectTriangle(J,Q,$,K,Z){let U=this.origin,W=this.direction,X=W.x,Y=W.y,G=W.z,H=J.x-U.x,N=J.y-U.y,q=J.z-U.z,F=Q.x-U.x,D=Q.y-U.y,L=Q.z-U.z,O=$.x-U.x,E=$.y-U.y,M=$.z-U.z,_=Math.abs(X),C=Math.abs(Y),I=Math.abs(G),A,V,B,P,f,S,d,y,b,i,e,h;if(_>=C&&_>=I)if(B=X,S=H,b=F,h=O,X>=0)A=Y,V=G,P=N,f=q,d=D,y=L,i=E,e=M;else A=G,V=Y,P=q,f=N,d=L,y=D,i=M,e=E;else if(C>=I)if(B=Y,S=N,b=D,h=E,Y>=0)A=G,V=X,P=q,f=H,d=L,y=F,i=M,e=O;else A=X,V=G,P=H,f=q,d=F,y=L,i=O,e=M;else if(B=G,S=q,b=L,h=M,G>=0)A=X,V=Y,P=H,f=N,d=F,y=D,i=O,e=E;else A=Y,V=X,P=N,f=H,d=D,y=F,i=E,e=O;if(B===0)return null;let Q0=A/B,n=V/B,t=1/B,C0=P-Q0*S,L0=f-n*S,v=d-Q0*b,g=y-n*b,m=i-Q0*h,K0=e-n*h,$0=m*g-K0*v,W0=C0*K0-L0*m,b0=v*L0-g*C0;if(K){if($0<0||W0<0||b0<0)return null}else if(($0<0||W0<0||b0<0)&&($0>0||W0>0||b0>0))return null;let F0=$0+W0+b0;if(F0===0)return null;let V0=t*($0*S+W0*b+b0*h);if(F0>0?V0<0:V0>0)return null;return this.at(V0/F0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nJ extends s8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new l0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var MU=new FJ,O9=new p7,I6=new C9,LU=new u,k6=new u,_6=new u,A6=new u,BU=new u,CU=new u,IU=new u,w6=new c0,P6=new c0,T6=new c0,O$=new VJ,S6=new VJ,kU=new u,j6=new u;class RJ extends oJ{constructor(J=new uJ,Q=new nJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let W=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=Z}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let K=this.geometry,Z=K.attributes[J],U=K.morphAttributes[J],W=K.morphTargetsRelative;$.fromBufferAttribute(Z,Q);let X=this.morphTargetInfluences;if(U&&X){S6.setScalar(0);for(let Y=0,G=U.length;Y<G;Y++){let H=X[Y];if(H===0)continue;if(O$.fromBufferAttribute(U[Y],Q),W)S6.addScaledVector(O$,H);else S6.addScaledVector(O$.sub($),H)}$.add(S6)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(I6.copy($.boundingSphere),I6.applyMatrix4(Z),O9.copy(J.ray).recast(J.near),I6.containsPoint(O9.origin)===!1){if(O9.intersectSphere(I6,LU)===null)return;if(O9.origin.distanceToSquared(LU)>(J.far-J.near)**2)return}if(MU.copy(Z).invert(),O9.copy(J.ray).applyMatrix4(MU),$.boundingBox!==null){if(O9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,O9)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,W=Z.index,X=Z.attributes.position,Y=Z.attributes.uv,G=Z.attributes.uv1,H=Z.attributes.normal,N=Z.groups,q=Z.drawRange;if(W!==null)if(Array.isArray(U))for(let F=0,D=N.length;F<D;F++){let L=N[F],O=U[L.materialIndex],E=Math.max(L.start,q.start),M=Math.min(W.count,Math.min(L.start+L.count,q.start+q.count));for(let _=E,C=M;_<C;_+=3){let I=W.getX(_),A=W.getX(_+1),V=W.getX(_+2);if(K=v6(this,O,J,$,Y,G,H,I,A,V),K)K.faceIndex=Math.floor(_/3),K.face.materialIndex=L.materialIndex,Q.push(K)}}else{let F=Math.max(0,q.start),D=Math.min(W.count,q.start+q.count);for(let L=F,O=D;L<O;L+=3){let E=W.getX(L),M=W.getX(L+1),_=W.getX(L+2);if(K=v6(this,U,J,$,Y,G,H,E,M,_),K)K.faceIndex=Math.floor(L/3),Q.push(K)}}else if(X!==void 0)if(Array.isArray(U))for(let F=0,D=N.length;F<D;F++){let L=N[F],O=U[L.materialIndex],E=Math.max(L.start,q.start),M=Math.min(X.count,Math.min(L.start+L.count,q.start+q.count));for(let _=E,C=M;_<C;_+=3){let I=_,A=_+1,V=_+2;if(K=v6(this,O,J,$,Y,G,H,I,A,V),K)K.faceIndex=Math.floor(_/3),K.face.materialIndex=L.materialIndex,Q.push(K)}}else{let F=Math.max(0,q.start),D=Math.min(X.count,q.start+q.count);for(let L=F,O=D;L<O;L+=3){let E=L,M=L+1,_=L+2;if(K=v6(this,U,J,$,Y,G,H,E,M,_),K)K.faceIndex=Math.floor(L/3),Q.push(K)}}}}function N5(J,Q,$,K,Z,U,W,X){let Y;if(Q.side===1)Y=K.intersectTriangle(W,U,Z,!0,X);else Y=K.intersectTriangle(Z,U,W,Q.side===0,X);if(Y===null)return null;j6.copy(X),j6.applyMatrix4(J.matrixWorld);let G=$.ray.origin.distanceTo(j6);if(G<$.near||G>$.far)return null;return{distance:G,point:j6.clone(),object:J}}function v6(J,Q,$,K,Z,U,W,X,Y,G){J.getVertexAttribute("position",X,k6),J.getVertexAttribute("position",Y,_6),J.getVertexAttribute("position",G,A6);let H=N5(J,Q,$,K,k6,_6,A6,kU);if(H){let N=new u;if(B8.getBarycoord(kU,k6,_6,A6,N),Z)J.getVertexAttribute("uv",X,w6),J.getVertexAttribute("uv",Y,P6),J.getVertexAttribute("uv",G,T6),H.uv=new c0().addScaledVector(w6,N.x).addScaledVector(P6,N.y).addScaledVector(T6,N.z);if(U)J.getVertexAttribute("uv1",X,w6),J.getVertexAttribute("uv1",Y,P6),J.getVertexAttribute("uv1",G,T6),H.uv1=new c0().addScaledVector(w6,N.x).addScaledVector(P6,N.y).addScaledVector(T6,N.z);if(W){if(J.getVertexAttribute("normal",X,BU),J.getVertexAttribute("normal",Y,CU),J.getVertexAttribute("normal",G,IU),H.normal=new u().addScaledVector(BU,N.x).addScaledVector(CU,N.y).addScaledVector(IU,N.z),H.normal.dot(K.direction)>0)H.normal.multiplyScalar(-1)}let q={a:X,b:Y,c:G,normal:new u,materialIndex:0};B8.getNormal(k6,_6,A6,q.normal),H.face=q,H.barycoord=N}return H}class CK extends TJ{constructor(J=null,Q=1,$=1,K,Z,U,W,X,Y=1003,G=1003,H,N){super(null,U,W,X,Y,G,K,Z,H,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var D9=new C9,q5=new c0(0.5,0.5),f6=new u;class U7{constructor(J=new L8,Q=new L8,$=new L8,K=new L8,Z=new L8,U=new L8){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let W=this.planes;return W[0].copy(J),W[1].copy(Q),W[2].copy($),W[3].copy(K),W[4].copy(Z),W[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,U=Z[0],W=Z[1],X=Z[2],Y=Z[3],G=Z[4],H=Z[5],N=Z[6],q=Z[7],F=Z[8],D=Z[9],L=Z[10],O=Z[11],E=Z[12],M=Z[13],_=Z[14],C=Z[15];if(K[0].setComponents(Y-U,q-G,O-F,C-E).normalize(),K[1].setComponents(Y+U,q+G,O+F,C+E).normalize(),K[2].setComponents(Y+W,q+H,O+D,C+M).normalize(),K[3].setComponents(Y-W,q-H,O-D,C-M).normalize(),$)K[4].setComponents(X,N,L,_).normalize(),K[5].setComponents(Y-X,q-N,O-L,C-_).normalize();else if(K[4].setComponents(Y-X,q-N,O-L,C-_).normalize(),Q===2000)K[5].setComponents(Y+X,q+N,O+L,C+_).normalize();else if(Q===2001)K[5].setComponents(X,N,L,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();D9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();D9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(D9)}intersectsSprite(J){D9.center.set(0,0,0);let Q=q5.distanceTo(J.center);return D9.radius=0.7071067811865476+Q,D9.applyMatrix4(J.matrixWorld),this.intersectsSphere(D9)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(f6.x=K.normal.x>0?J.max.x:J.min.x,f6.y=K.normal.y>0?J.max.y:J.min.y,f6.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(f6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var _U=new FJ;class GQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if(_U.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new U7;$[K].setFromProjectionMatrix(_U,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new U7;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new GQ().copy(this)}}class m7 extends s8{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new l0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var c6=new u,n6=new u,AU=new FJ,T7=new p7,b6=new C9,D$=new u,wU=new u;class IK extends oJ{constructor(J=new uJ,Q=new m7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let K=1,Z=Q.count;K<Z;K++)c6.fromBufferAttribute(Q,K-1),n6.fromBufferAttribute(Q,K),$[K]=$[K-1],$[K]+=c6.distanceTo(n6);J.setAttribute("lineDistance",new SJ($,1))}else g0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Line.threshold,U=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(b6.copy($.boundingSphere),b6.applyMatrix4(K),b6.radius+=Z,J.ray.intersectsSphere(b6)===!1)return;AU.copy(K).invert(),T7.copy(J.ray).applyMatrix4(AU);let W=Z/K.getMaxScaleOnAxis(),X=W*W,Y=this.isLineSegments?2:1,G=$.index,N=$.attributes.position;if(G!==null){let q=Math.max(0,U.start),F=Math.min(G.count,U.start+U.count);for(let D=q,L=F-1;D<L;D+=Y){let O=G.getX(D),E=G.getX(D+1),M=y6(this,J,T7,X,O,E,D);if(M)Q.push(M)}if(this.isLineLoop){let D=G.getX(F-1),L=G.getX(q),O=y6(this,J,T7,X,D,L,F-1);if(O)Q.push(O)}}else{let q=Math.max(0,U.start),F=Math.min(N.count,U.start+U.count);for(let D=q,L=F-1;D<L;D+=Y){let O=y6(this,J,T7,X,D,D+1,D);if(O)Q.push(O)}if(this.isLineLoop){let D=y6(this,J,T7,X,F-1,q,F-1);if(D)Q.push(D)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let W=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=Z}}}}}function y6(J,Q,$,K,Z,U,W){let X=J.geometry.attributes.position;if(c6.fromBufferAttribute(X,Z),n6.fromBufferAttribute(X,U),$.distanceSqToSegment(c6,n6,D$,wU)>K)return;D$.applyMatrix4(J.matrixWorld);let G=Q.ray.origin.distanceTo(D$);if(G<Q.near||G>Q.far)return;return{distance:G,point:wU.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var PU=new u,TU=new u;class HQ extends IK{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let K=0,Z=Q.count;K<Z;K+=2)PU.fromBufferAttribute(Q,K),TU.fromBufferAttribute(Q,K+1),$[K]=K===0?0:$[K-1],$[K+1]=$[K]+PU.distanceTo(TU);J.setAttribute("lineDistance",new SJ($,1))}else g0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class u7 extends s8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new l0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var SU=new FJ,F$=new p7,h6=new C9,x6=new u;class NQ extends oJ{constructor(J=new uJ,Q=new u7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,U=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(h6.copy($.boundingSphere),h6.applyMatrix4(K),h6.radius+=Z,J.ray.intersectsSphere(h6)===!1)return;SU.copy(K).invert(),F$.copy(J.ray).applyMatrix4(SU);let W=Z/K.getMaxScaleOnAxis(),X=W*W,Y=$.index,H=$.attributes.position;if(Y!==null){let N=Math.max(0,U.start),q=Math.min(Y.count,U.start+U.count);for(let F=N,D=q;F<D;F++){let L=Y.getX(F);x6.fromBufferAttribute(H,L),jU(x6,L,X,K,J,Q,this)}}else{let N=Math.max(0,U.start),q=Math.min(H.count,U.start+U.count);for(let F=N,D=q;F<D;F++)x6.fromBufferAttribute(H,F),jU(x6,F,X,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let W=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=Z}}}}}function jU(J,Q,$,K,Z,U,W){let X=F$.distanceSqToPoint(J);if(X<$){let Y=new u;F$.closestPointToPoint(J,Y),Y.applyMatrix4(K);let G=Z.ray.origin.distanceTo(Y);if(G<Z.near||G>Z.far)return;U.push({distance:G,distanceToRay:Math.sqrt(X),point:Y,index:Q,face:null,faceIndex:null,barycoord:null,object:W})}}class qQ extends TJ{constructor(J=[],Q=301,$,K,Z,U,W,X,Y,G){super(J,Q,$,K,Z,U,W,X,Y,G);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class OQ extends TJ{constructor(J,Q,$,K,Z,U,W,X,Y){super(J,Q,$,K,Z,U,W,X,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class U9 extends TJ{constructor(J,Q,$=1014,K,Z,U,W=1003,X=1003,Y,G=1026,H=1){if(G!==1026&&G!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:H};super(N,K,Z,U,W,X,G,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new x7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class DQ extends U9{constructor(J,Q=1014,$=301,K,Z,U=1003,W=1003,X,Y=1026){let G={width:J,height:J,depth:1},H=[G,G,G,G,G,G];super(J,J,Q,$,K,Z,U,W,X,Y);this.image=H,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class FQ extends TJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class Z8 extends uJ{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let W=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let X=[],Y=[],G=[],H=[],N=0,q=0;F("z","y","x",-1,-1,$,Q,J,U,Z,0),F("z","y","x",1,-1,$,Q,-J,U,Z,1),F("x","z","y",1,1,J,$,Q,K,U,2),F("x","z","y",1,-1,J,$,-Q,K,U,3),F("x","y","z",1,-1,J,Q,$,K,Z,4),F("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(X),this.setAttribute("position",new SJ(Y,3)),this.setAttribute("normal",new SJ(G,3)),this.setAttribute("uv",new SJ(H,2));function F(D,L,O,E,M,_,C,I,A,V,B){let P=_/A,f=C/V,S=_/2,d=C/2,y=I/2,b=A+1,i=V+1,e=0,h=0,Q0=new u;for(let n=0;n<i;n++){let t=n*f-d;for(let C0=0;C0<b;C0++){let L0=C0*P-S;Q0[D]=L0*E,Q0[L]=t*M,Q0[O]=y,Y.push(Q0.x,Q0.y,Q0.z),Q0[D]=0,Q0[L]=0,Q0[O]=I>0?1:-1,G.push(Q0.x,Q0.y,Q0.z),H.push(C0/A),H.push(1-n/V),e+=1}}for(let n=0;n<V;n++)for(let t=0;t<A;t++){let C0=N+t+b*n,L0=N+t+b*(n+1),v=N+(t+1)+b*(n+1),g=N+(t+1)+b*n;X.push(C0,L0,g),X.push(L0,v,g),h+=6}W.addGroup(q,h,B),q+=h,N+=e}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Z8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class U8 extends uJ{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,W=Math.floor($),X=Math.floor(K),Y=W+1,G=X+1,H=J/W,N=Q/X,q=[],F=[],D=[],L=[];for(let O=0;O<G;O++){let E=O*N-U;for(let M=0;M<Y;M++){let _=M*H-Z;F.push(_,-E,0),D.push(0,0,1),L.push(M/W),L.push(1-O/X)}}for(let O=0;O<X;O++)for(let E=0;E<W;E++){let M=E+Y*O,_=E+Y*(O+1),C=E+1+Y*(O+1),I=E+1+Y*O;q.push(M,_,I),q.push(_,C,I)}this.setIndex(q),this.setAttribute("position",new SJ(F,3)),this.setAttribute("normal",new SJ(D,3)),this.setAttribute("uv",new SJ(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U8(J.width,J.height,J.widthSegments,J.heightSegments)}}function I9(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(vU(Z))if(Z.isRenderTargetTexture)g0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(vU(Z[0])){let U=[];for(let W=0,X=Z.length;W<X;W++)U[W]=Z[W].clone();Q[$][K]=U}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function gJ(J){let Q={};for(let $=0;$<J.length;$++){let K=I9(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function vU(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function O5(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function kK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return e0.workingColorSpace}var uW={clone:I9,merge:gJ},D5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class F8 extends s8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D5,this.fragmentShader=F5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=I9(J.uniforms),this.uniformsGroups=O5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new l0().setHex(K.value);break;case"v2":this.uniforms[$].value=new c0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new u().fromArray(K.value);break;case"v4":this.uniforms[$].value=new VJ().fromArray(K.value);break;case"m3":this.uniforms[$].value=new u0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new FJ().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class _K extends F8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class AK extends s8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class wK extends s8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function t9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function g6(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class k9{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let W=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===W)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let W=Q[1];if(J<W)$=2,Z=W;for(let X=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let W=$+U>>>1;if(J<Q[W])U=W;else $=W+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class PK extends k9{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,W=K[Z],X=K[U];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,W=2*Q-$;break;case 2402:Z=K.length-2,W=Q+K[Z]-K[Z+1];break;default:Z=J,W=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,X=2*$-Q;break;case 2402:U=1,X=$+K[1]-K[0];break;default:U=J-1,X=Q}let Y=($-Q)*0.5,G=this.valueSize;this._weightPrev=Y/(Q-W),this._weightNext=Y/(X-$),this._offsetPrev=Z*G,this._offsetNext=U*G}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,W=this.valueSize,X=J*W,Y=X-W,G=this._offsetPrev,H=this._offsetNext,N=this._weightPrev,q=this._weightNext,F=($-Q)/(K-Q),D=F*F,L=D*F,O=-N*L+2*N*D-N*F,E=(1+N)*L+(-1.5-2*N)*D+(-0.5+N)*F+1,M=(-1-q)*L+(1.5+q)*D+0.5*F,_=q*L-q*D;for(let C=0;C!==W;++C)Z[C]=O*U[G+C]+E*U[Y+C]+M*U[X+C]+_*U[H+C];return Z}}class TK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,W=this.valueSize,X=J*W,Y=X-W,G=($-Q)/(K-Q),H=1-G;for(let N=0;N!==W;++N)Z[N]=U[Y+N]*H+U[X+N]*G;return Z}}class SK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class jK extends k9{interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,W=this.valueSize,X=J*W,Y=X-W,G=this.inTangents,H=this.outTangents;if(!G||!H){let F=($-Q)/(K-Q),D=1-F;for(let L=0;L!==W;++L)Z[L]=U[Y+L]*D+U[X+L]*F;return Z}let N=W*2,q=J-1;for(let F=0;F!==W;++F){let D=U[Y+F],L=U[X+F],O=q*N+F*2,E=H[O],M=H[O+1],_=J*N+F*2,C=G[_],I=G[_+1],A=E5($,Q,E,C,K);Z[F]=lW(A,D,M,I,L)}return Z}}function lW(J,Q,$,K,Z){let U=1-J;return U*U*U*Q+3*U*U*J*$+3*U*J*J*K+J*J*J*Z}function V5(J,Q,$,K,Z){let U=1-J;return 3*U*U*($-Q)+6*U*J*(K-$)+3*J*J*(Z-K)}function E5(J,Q,$,K,Z){let U=(J-Q)/(Z-Q);for(let W=0;W<8;W++){let X=lW(U,Q,$,K,Z)-J;if(Math.abs(X)<0.0000000001)break;let Y=V5(U,Q,$,K,Z);if(Math.abs(Y)<0.0000000001)break;U=Math.max(0,Math.min(1,U-X/Y))}return U}class W8{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=t9(Q,this.TimeBufferType),this.values=t9($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:t9(J.times,Array),values:t9(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(g6(J.settings))$.settings={inTangents:t9(J.settings.inTangents,Array),outTangents:t9(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new SK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new TK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new PK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new jK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return g0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(g6(this.settings))fU(this.settings.inTangents,J),fU(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(g6(this.settings))bU(this.settings.inTangents,J),bU(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let W=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*W,U*W)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)x0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)x0("KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let W=0;W!==Z;W++){let X=$[W];if(typeof X==="number"&&isNaN(X)){x0("KeyframeTrack: Time is not a valid number.",this,W,X),J=!1;break}if(U!==null&&U>X){x0("KeyframeTrack: Out of order keys.",this,W,X,U),J=!1;break}U=X}if(K!==void 0){if(nY(K))for(let W=0,X=K.length;W!==X;++W){let Y=K[W];if(isNaN(Y)){x0("KeyframeTrack: Value is not a valid number.",this,W,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let W=1;W<Z;++W){let X=!1,Y=J[W],G=J[W+1];if(Y!==G&&(W!==1||Y!==J[0]))if(!K){let H=W*$,N=H-$,q=H+$;for(let F=0;F!==$;++F){let D=Q[H+F];if(D!==Q[N+F]||D!==Q[q+F]){X=!0;break}}}else X=!0;if(X){if(W!==U){J[U]=J[W];let H=W*$,N=U*$;for(let q=0;q!==$;++q)Q[N+q]=Q[H+q]}++U}}if(Z>0){J[U]=J[Z];for(let W=Z*$,X=U*$,Y=0;Y!==$;++Y)Q[X+Y]=Q[W+Y];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,g6(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function fU(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function bU(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}W8.prototype.ValueTypeName="";W8.prototype.TimeBufferType=Float32Array;W8.prototype.ValueBufferType=Float32Array;W8.prototype.DefaultInterpolation=2301;class _9 extends W8{constructor(J,Q,$){super(J,Q,$)}}_9.prototype.ValueTypeName="bool";_9.prototype.ValueBufferType=Array;_9.prototype.DefaultInterpolation=2300;_9.prototype.InterpolantFactoryMethodLinear=void 0;_9.prototype.InterpolantFactoryMethodSmooth=void 0;class vK extends W8{constructor(J,Q,$,K){super(J,Q,$,K)}}vK.prototype.ValueTypeName="color";class fK extends W8{constructor(J,Q,$,K){super(J,Q,$,K)}}fK.prototype.ValueTypeName="number";class bK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,W=this.valueSize,X=($-Q)/(K-Q),Y=J*W;for(let G=Y+W;Y!==G;Y+=4)n8.slerpFlat(Z,0,U,Y-W,U,Y,X);return Z}}class VQ extends W8{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new bK(this.times,this.values,this.getValueSize(),J)}}VQ.prototype.ValueTypeName="quaternion";VQ.prototype.InterpolantFactoryMethodSmooth=void 0;class A9 extends W8{constructor(J,Q,$){super(J,Q,$)}}A9.prototype.ValueTypeName="string";A9.prototype.ValueBufferType=Array;A9.prototype.DefaultInterpolation=2300;A9.prototype.InterpolantFactoryMethodLinear=void 0;A9.prototype.InterpolantFactoryMethodSmooth=void 0;class yK extends W8{constructor(J,Q,$,K){super(J,Q,$,K)}}yK.prototype.ValueTypeName="vector";var l6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(yU(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(yU(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function yU(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class hK{constructor(J,Q,$){let K=this,Z=!1,U=0,W=0,X=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(G){if(W++,Z===!1){if(K.onStart!==void 0)K.onStart(G,U,W)}Z=!0},this.itemEnd=function(G){if(U++,K.onProgress!==void 0)K.onProgress(G,U,W);if(U===W){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(G){if(K.onError!==void 0)K.onError(G)},this.resolveURL=function(G){if(G=G.normalize("NFC"),X)return X(G);return G},this.setURLModifier=function(G){return X=G,this},this.addHandler=function(G,H){return Y.push(G,H),this},this.removeHandler=function(G){let H=Y.indexOf(G);if(H!==-1)Y.splice(H,2);return this},this.getHandler=function(G){for(let H=0,N=Y.length;H<N;H+=2){let q=Y[H],F=Y[H+1];if(q.global)q.lastIndex=0;if(q.test(G))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var dW=new hK;class l7{constructor(J){if(this.manager=J!==void 0?J:dW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}l7.DEFAULT_MATERIAL_NAME="__DEFAULT";var e9=new WeakMap;class xK extends l7{constructor(J){super(J)}load(J,Q,$,K){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,U=l6.get(`image:${J}`);if(U!==void 0){if(U.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(U);Z.manager.itemEnd(J)},0);else{let H=e9.get(U);if(H===void 0)H=[],e9.set(U,H);H.push({onLoad:Q,onError:K})}return U}let W=K7("img");function X(){if(G(),Q)Q(this);let H=e9.get(this)||[];for(let N=0;N<H.length;N++){let q=H[N];if(q.onLoad)q.onLoad(this)}e9.delete(this),Z.manager.itemEnd(J)}function Y(H){if(G(),K)K(H);l6.remove(`image:${J}`);let N=e9.get(this)||[];for(let q=0;q<N.length;q++){let F=N[q];if(F.onError)F.onError(H)}e9.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function G(){W.removeEventListener("load",X,!1),W.removeEventListener("error",Y,!1)}if(W.addEventListener("load",X,!1),W.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)W.crossOrigin=this.crossOrigin}return l6.add(`image:${J}`,W),Z.manager.itemStart(J),W.fetchPriority=this.priority,W.src=J,W}}class EQ extends l7{constructor(J){super(J)}load(J,Q,$,K){let Z=new TJ,U=new xK(this.manager);return U.setPriority(this.priority),U.setCache(this.cache),U.setCrossOrigin(this.crossOrigin),U.setPath(this.path),U.load(J,function(W){if(Z.image=W,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,K),Z}}var p6=new u,m6=new n8,M8=new u;class zQ extends oJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new FJ,this.projectionMatrix=new FJ,this.projectionMatrixInverse=new FJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(p6,m6,M8),M8.x===1&&M8.y===1&&M8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(p6,m6,M8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let K=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(p6,m6,M8),M8.x===1&&M8.y===1&&M8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(p6,m6,M8.set(1,1,1)).invert();return K}clone(){return new this.constructor().copy(this)}}var Q9=new u,hU=new c0,xU=new c0;class dJ extends zQ{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=d6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(dQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return d6*2*Math.atan(Math.tan(dQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){Q9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(Q9.x,Q9.y).multiplyScalar(-J/Q9.z),Q9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(Q9.x,Q9.y).multiplyScalar(-J/Q9.z)}getViewSize(J,Q){return this.getViewBounds(J,hU,xU),Q.subVectors(xU,hU)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(dQ*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:Y}=U;Z+=U.offsetX*K/X,Q-=U.offsetY*$/Y,K*=U.width/X,$*=U.height/Y}let W=this.filmOffset;if(W!==0)Z+=J*W/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class gK extends zQ{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,W=K+Q,X=K-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,G=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=Y*this.view.offsetX,U=Z+Y*this.view.width,W-=G*this.view.offsetY,X=W-G*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,W,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var J7=-90,Q7=1;class d7 extends oJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new dJ(J7,Q7,J,Q);K.layers=this.layers,this.add(K);let Z=new dJ(J7,Q7,J,Q);Z.layers=this.layers,this.add(Z);let U=new dJ(J7,Q7,J,Q);U.layers=this.layers,this.add(U);let W=new dJ(J7,Q7,J,Q);W.layers=this.layers,this.add(W);let X=new dJ(J7,Q7,J,Q);X.layers=this.layers,this.add(X);let Y=new dJ(J7,Q7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,W,X]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,W,X,Y,G]=this.children,H=J.getRenderTarget(),N=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let D=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,2,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,3,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,4,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=D,J.setRenderTarget($,5,K),L&&J.autoClear===!1)J.clearDepth();J.render(Q,G),J.setRenderTarget(H,N,q),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class pK extends dJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var mK="\\[\\]\\.:\\/",z5=new RegExp("["+mK+"]","g"),uK="[^"+mK+"]",R5="[^"+mK.replace("\\.","")+"]",M5=/((?:WC+[\/:])*)/.source.replace("WC",uK),L5=/(WCOD+)?/.source.replace("WCOD",R5),B5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uK),C5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uK),I5=new RegExp("^"+M5+L5+B5+C5+"$"),k5=["material","materials","bones","map"],u6=["__proto__","constructor","prototype"];class cW{constructor(J,Q,$){let K=$||WJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class WJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||WJ.parseTrackName(Q),this.node=WJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new WJ(J,Q,$);else return new WJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(z5,"")}static parseTrackName(J){let Q=I5.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(k5.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let W=Z[U];if(W.name===Q||W.uuid===Q)return W;let X=$(W.children);if(X)return X}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=WJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){g0("PropertyBinding: No target node found for track: "+this.path+".");return}if(u6.includes($)||u6.includes(Q.objectIndex)||u6.includes(K)||u6.includes(Z)){x0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){x0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){x0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let G=0;G<J.length;G++)if(J[G].name===Y){Y=G;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){x0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){x0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){x0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let U=J[K];if(U===void 0){let Y=Q.nodeName;x0("PropertyBinding: Trying to update property for track: "+Y+"."+K+" but it wasn't found.",J);return}let W=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}if(U[Z]===void 0){x0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}X=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))X=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}WJ.Composite=cW;WJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};WJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};WJ.prototype.GetterByBindingType=[WJ.prototype._getValue_direct,WJ.prototype._getValue_array,WJ.prototype._getValue_arrayElement,WJ.prototype._getValue_toArray];WJ.prototype.SetterByBindingTypeAndVersioning=[[WJ.prototype._setValue_direct,WJ.prototype._setValue_direct_setNeedsUpdate,WJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[WJ.prototype._setValue_array,WJ.prototype._setValue_array_setNeedsUpdate,WJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[WJ.prototype._setValue_arrayElement,WJ.prototype._setValue_arrayElement_setNeedsUpdate,WJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[WJ.prototype._setValue_fromArray,WJ.prototype._setValue_fromArray_setNeedsUpdate,WJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rD=new Float32Array(1);class nW{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}function lK(J,Q,$,K){let Z=_5(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function _5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)g0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function DX(){let J=null,Q=!1,$=null,K=null;function Z(U,W){K=J.requestAnimationFrame(Z),$(U,W)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function A5(J){let Q=new WeakMap;function $(Y,G){let{array:H,usage:N}=Y,q=H.byteLength,F=J.createBuffer();J.bindBuffer(G,F),J.bufferData(G,H,N),Y.onUploadCallback();let D;if(H instanceof Float32Array)D=J.FLOAT;else if(typeof Float16Array<"u"&&H instanceof Float16Array)D=J.HALF_FLOAT;else if(H instanceof Uint16Array)D=J.UNSIGNED_SHORT;else if(H instanceof Int16Array)D=J.SHORT;else if(H instanceof Uint32Array)D=J.UNSIGNED_INT;else if(H instanceof Int32Array)D=J.INT;else if(H instanceof Int8Array)D=J.BYTE;else if(H instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:F,type:D,bytesPerElement:H.BYTES_PER_ELEMENT,version:Y.version,size:q}}function K(Y,G,H){let{array:N,updateRanges:q}=G;if(J.bindBuffer(H,Y),q.length===0)J.bufferSubData(H,0,N);else{q.sort(Z);let F=0;for(let D=1;D<q.length;D++){let L=q[F],O=q[D];if(O.start<=L.start+L.count+1)L.count=Math.max(L.count,O.start+O.count-L.start);else++F,q[F]=O}q.length=F+1;for(let D=0,L=q.length;D<L;D++){let O=q[D];J.bufferSubData(H,O.start*N.BYTES_PER_ELEMENT,N,O.start,O.count)}G.clearUpdateRanges()}G.onUploadCallback()}function Z(Y,G){return Y.start-G.start}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let G=Q.get(Y);if(G)J.deleteBuffer(G.buffer),Q.delete(Y)}function X(Y,G){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let N=Q.get(Y);if(!N||N.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let H=Q.get(Y);if(H===void 0)Q.set(Y,$(Y,G));else if(H.version<Y.version){if(H.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(H.buffer,Y,G),H.version=Y.version}}return{get:U,remove:W,update:X}}var w5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P5=`#ifdef USE_ALPHAHASH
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
#endif`,T5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f5=`#ifdef USE_AOMAP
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
#endif`,b5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y5=`#ifdef USE_BATCHING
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
#endif`,h5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m5=`#ifdef USE_IRIDESCENCE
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
#endif`,u5=`#ifdef USE_BUMPMAP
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
#endif`,l5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r5=`#define PI 3.141592653589793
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
} // validated`,t5=`vec3 transformedNormal = objectNormal;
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
#endif`,e5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,JG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$G=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KG="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,UG=`#ifdef USE_ENVMAP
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
#endif`,WG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,XG=`#ifdef USE_ENVMAP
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
#endif`,YG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,GG=`#ifdef USE_ENVMAP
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
#endif`,HG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DG=`#ifdef USE_GRADIENTMAP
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
}`,FG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,EG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zG=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,RG=`#ifdef USE_ANISOTROPY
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
#endif`,MG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,BG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IG=`PhysicalMaterial material;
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
#endif`,kG=`uniform sampler2D dfgLUT;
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
}`,_G=`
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
#endif`,AG=`#if defined( RE_IndirectDiffuse )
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
#endif`,wG=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,PG=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,TG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,SG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fG=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yG=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hG=`#if defined( USE_POINTS_UV )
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
#endif`,xG=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gG=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pG=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mG=`#if defined( USE_MORPHCOLORS )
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
#endif`,uG=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lG=`#ifdef USE_MORPHTARGETS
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
#endif`,dG=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cG=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nG=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oG=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,aG=`#ifdef USE_NORMALMAP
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
#endif`,rG=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tG=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eG=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$H=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,UH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qH=`float getShadowMask() {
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
}`,OH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DH=`#ifdef USE_SKINNING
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
#endif`,FH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VH=`#ifdef USE_SKINNING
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
#endif`,EH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,LH=`#ifdef USE_TRANSMISSION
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
#endif`,BH=`#ifdef USE_TRANSMISSION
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
#endif`,CH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_H=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wH=`uniform sampler2D t2D;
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
}`,PH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TH=`uniform float backgroundBlurriness;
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
}`,SH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vH=`#include <common>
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
}`,fH=`#if DEPTH_PACKING == 3200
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
}`,bH=`#define DISTANCE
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
}`,yH=`#define DISTANCE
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
}`,hH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gH=`uniform float scale;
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
}`,pH=`uniform vec3 diffuse;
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
}`,mH=`#include <common>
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
}`,uH=`uniform vec3 diffuse;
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
}`,lH=`#define LAMBERT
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
}`,dH=`#define LAMBERT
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
}`,cH=`#define MATCAP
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
}`,nH=`#define MATCAP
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
}`,sH=`#define NORMAL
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
}`,iH=`#define NORMAL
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
}`,oH=`#define PHONG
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
}`,aH=`#define PHONG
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
}`,rH=`#define STANDARD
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
}`,tH=`#define STANDARD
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
}`,eH=`#define TOON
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
}`,JN=`#define TOON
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
}`,QN=`uniform float size;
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
}`,$N=`uniform vec3 diffuse;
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
}`,KN=`#include <common>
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
}`,ZN=`uniform vec3 color;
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
}`,UN=`uniform float rotation;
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
}`,WN=`uniform vec3 diffuse;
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
}`,n0={alphahash_fragment:w5,alphahash_pars_fragment:P5,alphamap_fragment:T5,alphamap_pars_fragment:S5,alphatest_fragment:j5,alphatest_pars_fragment:v5,aomap_fragment:f5,aomap_pars_fragment:b5,batching_pars_vertex:y5,batching_vertex:h5,begin_vertex:x5,beginnormal_vertex:g5,bsdfs:p5,iridescence_fragment:m5,bumpmap_pars_fragment:u5,clipping_planes_fragment:l5,clipping_planes_pars_fragment:d5,clipping_planes_pars_vertex:c5,clipping_planes_vertex:n5,color_fragment:s5,color_pars_fragment:i5,color_pars_vertex:o5,color_vertex:a5,common:r5,defaultnormal_vertex:t5,displacementmap_pars_vertex:e5,displacementmap_vertex:JG,emissivemap_fragment:QG,emissivemap_pars_fragment:$G,colorspace_fragment:KG,colorspace_pars_fragment:ZG,envmap_fragment:UG,envmap_common_pars_fragment:WG,envmap_pars_fragment:XG,envmap_pars_vertex:YG,envmap_physical_pars_fragment:RG,envmap_vertex:GG,fog_vertex:HG,fog_pars_vertex:NG,fog_fragment:qG,fog_pars_fragment:OG,gradientmap_pars_fragment:DG,lightmap_pars_fragment:FG,lights_lambert_fragment:VG,lights_lambert_pars_fragment:EG,lights_pars_begin:zG,lights_toon_fragment:MG,lights_toon_pars_fragment:LG,lights_phong_fragment:BG,lights_phong_pars_fragment:CG,lights_physical_fragment:IG,lights_physical_pars_fragment:kG,lights_fragment_begin:_G,lights_fragment_maps:AG,lights_fragment_end:wG,lightprobes_pars_fragment:PG,logdepthbuf_fragment:TG,logdepthbuf_pars_fragment:SG,logdepthbuf_pars_vertex:jG,logdepthbuf_vertex:vG,map_fragment:fG,map_pars_fragment:bG,map_particle_fragment:yG,map_particle_pars_fragment:hG,metalnessmap_fragment:xG,metalnessmap_pars_fragment:gG,morphinstance_vertex:pG,morphcolor_vertex:mG,morphnormal_vertex:uG,morphtarget_pars_vertex:lG,morphtarget_vertex:dG,normal_fragment_begin:cG,normal_fragment_maps:nG,normal_pars_fragment:sG,normal_pars_vertex:iG,normal_vertex:oG,normalmap_pars_fragment:aG,clearcoat_normal_fragment_begin:rG,clearcoat_normal_fragment_maps:tG,clearcoat_pars_fragment:eG,iridescence_pars_fragment:JH,opaque_fragment:QH,packing:$H,premultiplied_alpha_fragment:KH,project_vertex:ZH,dithering_fragment:UH,dithering_pars_fragment:WH,roughnessmap_fragment:XH,roughnessmap_pars_fragment:YH,shadowmap_pars_fragment:GH,shadowmap_pars_vertex:HH,shadowmap_vertex:NH,shadowmask_pars_fragment:qH,skinbase_vertex:OH,skinning_pars_vertex:DH,skinning_vertex:FH,skinnormal_vertex:VH,specularmap_fragment:EH,specularmap_pars_fragment:zH,tonemapping_fragment:RH,tonemapping_pars_fragment:MH,transmission_fragment:LH,transmission_pars_fragment:BH,uv_pars_fragment:CH,uv_pars_vertex:IH,uv_vertex:kH,worldpos_vertex:_H,background_vert:AH,background_frag:wH,backgroundCube_vert:PH,backgroundCube_frag:TH,cube_vert:SH,cube_frag:jH,depth_vert:vH,depth_frag:fH,distance_vert:bH,distance_frag:yH,equirect_vert:hH,equirect_frag:xH,linedashed_vert:gH,linedashed_frag:pH,meshbasic_vert:mH,meshbasic_frag:uH,meshlambert_vert:lH,meshlambert_frag:dH,meshmatcap_vert:cH,meshmatcap_frag:nH,meshnormal_vert:sH,meshnormal_frag:iH,meshphong_vert:oH,meshphong_frag:aH,meshphysical_vert:rH,meshphysical_frag:tH,meshtoon_vert:eH,meshtoon_frag:JN,points_vert:QN,points_frag:$N,shadow_vert:KN,shadow_frag:ZN,sprite_vert:UN,sprite_frag:WN};class CQ extends $8{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new qQ(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new Z8(5,5,5),Z=new F8({name:"CubemapFromEquirect",uniforms:I9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:cJ,blending:F9});Z.uniforms.tEquirect.value=Q;let U=new RJ(K,Z),W=Q.minFilter;if(Q.minFilter===G7)Q.minFilter=Q8;return new d7(1,10,this).update(J,U),Q.minFilter=W,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}class sK{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new d7(1,10,null),this._boxMesh=new RJ(new Z8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===V9||J.mapping===K9){if(this._cubemapMaterial===null)this._cubemapMaterial=iW(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=sW(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let U=J.width>>Q;J.viewport.set(0,0,U,U),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=iW(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=sW(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function LQ(J,Q,$){return new CQ(J,{minFilter:G7,generateMipmaps:Q,type:w8,colorSpace:qK,depthBuffer:$})}function H7(J,Q,$){return new F8({name:J,uniforms:Q,vertexShader:n0.cube_vert,fragmentShader:$,side:cJ,blending:F9,depthTest:!1,depthWrite:!1})}function sW(J){return H7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function iW(J){return H7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var XN=256,oW=256,YN=512;class FX{constructor(J){this._cubeMapGenerator=new sK(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let K=Q*9-1,Z=(K<0?Math.max(K+1,0):Math.pow(2,K))/64,U=Math.min(Math.max($Q(6/Z),16),XN),W=Math.min(2*U,oW),X=2/W,Y=2/U,G=Math.max(Math.sqrt(Math.max(Z*Z-Y*Y/3-X*X/6,0)),0.25*Y);if($!==null&&$.width!==U)$.dispose(),$=null;if($===null)$=LQ(U,!1,!1),$.texture.minFilter=Q8;let H=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=GN();let N=this._blurMaterial.uniforms;return N.envMap.value=H.texture,N.falloff.value=-0.5/(G*G),N.level.value=Math.log2(H.width/W),N.sourceSize.value=W,N.radius.value=U>16?Math.ceil(4*G/X):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,K=J.mapping===V9||J.mapping===K9?Q[0].width||Q[0].image.width:Q.width/8,Z=Math.min(Math.max($Q(K),oW),YN);if(this._sourceTarget!==null&&this._sourceTarget.width!==Z)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=LQ(Z,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function GN(){return H7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var R0={common:{diffuse:{value:new l0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new u0}},envmap:{envMap:{value:null},envMapRotation:{value:new u0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new u0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new u0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new u0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new u0},normalScale:{value:new c0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new u0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new u0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new u0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new u0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new l0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new l0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0},uvTransform:{value:new u0}},sprite:{diffuse:{value:new l0(16777215)},opacity:{value:1},center:{value:new c0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}}},T8={basic:{uniforms:gJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.fog]),vertexShader:n0.meshbasic_vert,fragmentShader:n0.meshbasic_frag},lambert:{uniforms:gJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new l0(0)},envMapIntensity:{value:1}}]),vertexShader:n0.meshlambert_vert,fragmentShader:n0.meshlambert_frag},phong:{uniforms:gJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new l0(0)},specular:{value:new l0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:n0.meshphong_vert,fragmentShader:n0.meshphong_frag},standard:{uniforms:gJ([R0.common,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.roughnessmap,R0.metalnessmap,R0.fog,R0.lights,{emissive:{value:new l0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:n0.meshphysical_vert,fragmentShader:n0.meshphysical_frag},toon:{uniforms:gJ([R0.common,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.gradientmap,R0.fog,R0.lights,{emissive:{value:new l0(0)}}]),vertexShader:n0.meshtoon_vert,fragmentShader:n0.meshtoon_frag},matcap:{uniforms:gJ([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,{matcap:{value:null}}]),vertexShader:n0.meshmatcap_vert,fragmentShader:n0.meshmatcap_frag},points:{uniforms:gJ([R0.points,R0.fog]),vertexShader:n0.points_vert,fragmentShader:n0.points_frag},dashed:{uniforms:gJ([R0.common,R0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:n0.linedashed_vert,fragmentShader:n0.linedashed_frag},depth:{uniforms:gJ([R0.common,R0.displacementmap]),vertexShader:n0.depth_vert,fragmentShader:n0.depth_frag},normal:{uniforms:gJ([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,{opacity:{value:1}}]),vertexShader:n0.meshnormal_vert,fragmentShader:n0.meshnormal_frag},sprite:{uniforms:gJ([R0.sprite,R0.fog]),vertexShader:n0.sprite_vert,fragmentShader:n0.sprite_frag},background:{uniforms:{uvTransform:{value:new u0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:n0.background_vert,fragmentShader:n0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new u0}},vertexShader:n0.backgroundCube_vert,fragmentShader:n0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:n0.cube_vert,fragmentShader:n0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:n0.equirect_vert,fragmentShader:n0.equirect_frag},distance:{uniforms:gJ([R0.common,R0.displacementmap,{referencePosition:{value:new u},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:n0.distance_vert,fragmentShader:n0.distance_frag},shadow:{uniforms:gJ([R0.lights,R0.fog,{color:{value:new l0(0)},opacity:{value:1}}]),vertexShader:n0.shadow_vert,fragmentShader:n0.shadow_frag}};T8.physical={uniforms:gJ([T8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new u0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new u0},clearcoatNormalScale:{value:new c0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new u0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new u0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new u0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new u0},sheen:{value:0},sheenColor:{value:new l0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new u0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new u0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new u0},transmissionSamplerSize:{value:new c0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new u0},attenuationDistance:{value:0},attenuationColor:{value:new l0(0)},specularColor:{value:new l0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new u0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new u0},anisotropyVector:{value:new c0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new u0}}]),vertexShader:n0.meshphysical_vert,fragmentShader:n0.meshphysical_frag};var RQ={r:0,b:0,g:0},HN=new FJ,VX=new u0;VX.set(-1,0,0,0,1,0,0,0,1);function NN(J,Q,$,K,Z,U){let W=new l0(0),X=Z===!0?0:1,Y,G,H=null,N=0,q=null,F=new WeakMap,D=null;function L(I){let A=I.isScene===!0?I.background:null;if(A&&A.isTexture){let V=A.mapping;if((V===V9||V===K9||V===b7||V===y7)&&I.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=O(I);else A=Q.get(A)}return A}function O(I){let A=I.background,V=F.get(I);if(V===void 0)V={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){V.texture.removeEventListener("dispose",V.onTextureDispose),V.texture=null,V.renderTarget.dispose(),V.renderTarget=null}},F.set(I,V);let B=I.backgroundBlurriness;if(V.texture!==A||V.version!==A.pmremVersion||V.blurriness!==B){let P=A.image;if(!(P&&(A.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;if(D===null)D=new FX(J);if(V.renderTarget=D.fromTexture(A,B,V.renderTarget),V.texture!==A){if(V.texture!==null)V.texture.removeEventListener("dispose",V.onTextureDispose);A.addEventListener("dispose",V.onTextureDispose),V.texture=A}V.version=A.pmremVersion,V.blurriness=B}return V.renderTarget.texture}function E(I){let A=!1,V=L(I);if(V===null)_(W,X);else if(V&&V.isColor)_(V,1),A=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")$.buffers.color.setClear(0,0,0,1,U);else if(B==="alpha-blend")$.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||A)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(I,A){let V=L(A);if(V&&V.isCubeTexture){if(G===void 0)G=new RJ(new Z8(1,1,1),new F8({name:"BackgroundCubeMaterial",uniforms:I9(T8.backgroundCube.uniforms),vertexShader:T8.backgroundCube.vertexShader,fragmentShader:T8.backgroundCube.fragmentShader,side:cJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(B,P,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(G);if(G.material.uniforms.envMap.value=V,G.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(HN.makeRotationFromEuler(A.backgroundRotation)).transpose(),V.isRenderTargetTexture===!1)G.material.uniforms.backgroundRotation.value.premultiply(VX);if(G.material.toneMapped=e0.getTransfer(V.colorSpace)!==GJ,H!==V||N!==V.version||q!==J.toneMapping)G.material.needsUpdate=!0,H=V,N=V.version,q=J.toneMapping;G.layers.enableAll(),I.unshift(G,G.geometry,G.material,0,0,null)}else if(V&&V.isTexture){if(Y===void 0)Y=new RJ(new U8(2,2),new F8({name:"BackgroundMaterial",uniforms:I9(T8.background.uniforms),vertexShader:T8.background.vertexShader,fragmentShader:T8.background.fragmentShader,side:X7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(Y);if(Y.material.uniforms.t2D.value=V,Y.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,Y.material.toneMapped=e0.getTransfer(V.colorSpace)!==GJ,V.matrixAutoUpdate===!0)V.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(V.matrix),H!==V||N!==V.version||q!==J.toneMapping)Y.material.needsUpdate=!0,H=V,N=V.version,q=J.toneMapping;Y.layers.enableAll(),I.unshift(Y,Y.geometry,Y.material,0,0,null)}}function _(I,A){I.getRGB(RQ,kK(J)),$.buffers.color.setClear(RQ.r,RQ.g,RQ.b,A,U)}function C(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(F=new WeakMap,D!==null)D.dispose(),D=null}return{getClearColor:function(){return W},setClearColor:function(I,A=1){W.set(I),X=A,_(W,X)},getClearAlpha:function(){return X},setClearAlpha:function(I){X=I,_(W,X)},render:E,addToRenderList:M,dispose:C}}function qN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=q(null),U=Z,W=!1;function X(S,d,y,b,i){let e=!1,h=N(S,b,y,d);if(U!==h)U=h,G(U.object);if(e=F(S,b,y,i),e)D(S,b,y,i);if(i!==null)Q.update(i,J.ELEMENT_ARRAY_BUFFER);if(e||W){if(W=!1,C(S,d,y,b),i!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(i).buffer)}}function Y(){return J.createVertexArray()}function G(S){return J.bindVertexArray(S)}function H(S){return J.deleteVertexArray(S)}function N(S,d,y,b){let i=b.wireframe===!0,e=K[d.id];if(e===void 0)e={},K[d.id]=e;let h=S.isInstancedMesh===!0?S.id:0,Q0=e[h];if(Q0===void 0)Q0={},e[h]=Q0;let n=Q0[y.id];if(n===void 0)n={},Q0[y.id]=n;let t=n[i];if(t===void 0)t=q(Y()),n[i]=t;return t}function q(S){let d=[],y=[],b=[];for(let i=0;i<$;i++)d[i]=0,y[i]=0,b[i]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:d,enabledAttributes:y,attributeDivisors:b,object:S,attributes:{},index:null}}function F(S,d,y,b){let i=U.attributes,e=d.attributes,h=0,Q0=y.getAttributes();for(let n in Q0)if(Q0[n].location>=0){let C0=i[n],L0=e[n];if(L0===void 0){if(n==="instanceMatrix"&&S.instanceMatrix)L0=S.instanceMatrix;if(n==="instanceColor"&&S.instanceColor)L0=S.instanceColor}if(C0===void 0)return!0;if(C0.attribute!==L0)return!0;if(L0&&C0.data!==L0.data)return!0;h++}if(U.attributesNum!==h)return!0;if(U.index!==b)return!0;return!1}function D(S,d,y,b){let i={},e=d.attributes,h=0,Q0=y.getAttributes();for(let n in Q0)if(Q0[n].location>=0){let C0=e[n];if(C0===void 0){if(n==="instanceMatrix"&&S.instanceMatrix)C0=S.instanceMatrix;if(n==="instanceColor"&&S.instanceColor)C0=S.instanceColor}let L0={};if(L0.attribute=C0,C0&&C0.data)L0.data=C0.data;i[n]=L0,h++}U.attributes=i,U.attributesNum=h,U.index=b}function L(){let S=U.newAttributes;for(let d=0,y=S.length;d<y;d++)S[d]=0}function O(S){E(S,0)}function E(S,d){let{newAttributes:y,enabledAttributes:b,attributeDivisors:i}=U;if(y[S]=1,b[S]===0)J.enableVertexAttribArray(S),b[S]=1;if(i[S]!==d)J.vertexAttribDivisor(S,d),i[S]=d}function M(){let{newAttributes:S,enabledAttributes:d}=U;for(let y=0,b=d.length;y<b;y++)if(d[y]!==S[y])J.disableVertexAttribArray(y),d[y]=0}function _(S,d,y,b,i,e,h){if(h===!0)J.vertexAttribIPointer(S,d,y,i,e);else J.vertexAttribPointer(S,d,y,b,i,e)}function C(S,d,y,b){L();let i=b.attributes,e=y.getAttributes(),h=d.defaultAttributeValues;for(let Q0 in e){let n=e[Q0];if(n.location>=0){let t=i[Q0];if(t===void 0){if(Q0==="instanceMatrix"&&S.instanceMatrix)t=S.instanceMatrix;if(Q0==="instanceColor"&&S.instanceColor)t=S.instanceColor}if(t!==void 0){let{normalized:C0,itemSize:L0}=t,v=Q.get(t);if(v===void 0)continue;let{buffer:g,type:m,bytesPerElement:K0}=v,$0=m===J.INT||m===J.UNSIGNED_INT||t.gpuType===P$;if(t.isInterleavedBufferAttribute){let W0=t.data,b0=W0.isInterleavedBuffer===!0?W0.stride:W0.itemSize,F0=t.offset;if(W0.isInstancedInterleavedBuffer||W0.isInstancedBufferAttribute){for(let V0=0;V0<n.locationSize;V0++)E(n.location+V0,W0.meshPerAttribute);if(S.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=W0.meshPerAttribute*W0.count}else for(let V0=0;V0<n.locationSize;V0++)O(n.location+V0);J.bindBuffer(J.ARRAY_BUFFER,g);for(let V0=0;V0<n.locationSize;V0++)_(n.location+V0,L0/n.locationSize,m,C0,b0*K0,(F0+L0/n.locationSize*V0)*K0,$0)}else{if(t.isInstancedBufferAttribute){for(let W0=0;W0<n.locationSize;W0++)E(n.location+W0,t.meshPerAttribute);if(S.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=t.meshPerAttribute*t.count}else for(let W0=0;W0<n.locationSize;W0++)O(n.location+W0);J.bindBuffer(J.ARRAY_BUFFER,g);for(let W0=0;W0<n.locationSize;W0++)_(n.location+W0,L0/n.locationSize,m,C0,L0*K0,L0/n.locationSize*W0*K0,$0)}}else if(h!==void 0){let C0=h[Q0];if(C0!==void 0)switch(C0.length){case 2:J.vertexAttrib2fv(n.location,C0);break;case 3:J.vertexAttrib3fv(n.location,C0);break;case 4:J.vertexAttrib4fv(n.location,C0);break;default:J.vertexAttrib1fv(n.location,C0)}}}}M()}function I(){P();for(let S in K){let d=K[S];for(let y in d){let b=d[y];for(let i in b){let e=b[i];for(let h in e)H(e[h].object),delete e[h];delete b[i]}}delete K[S]}}function A(S){if(K[S.id]===void 0)return;let d=K[S.id];for(let y in d){let b=d[y];for(let i in b){let e=b[i];for(let h in e)H(e[h].object),delete e[h];delete b[i]}}delete K[S.id]}function V(S){for(let d in K){let y=K[d];for(let b in y){let i=y[b];if(i[S.id]===void 0)continue;let e=i[S.id];for(let h in e)H(e[h].object),delete e[h];delete i[S.id]}}}function B(S){for(let d in K){let y=K[d],b=S.isInstancedMesh===!0?S.id:0,i=y[b];if(i===void 0)continue;for(let e in i){let h=i[e];for(let Q0 in h)H(h[Q0].object),delete h[Q0];delete i[e]}if(delete y[b],Object.keys(y).length===0)delete K[d]}}function P(){if(f(),W=!0,U===Z)return;U=Z,G(U.object)}function f(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:X,reset:P,resetDefaultState:f,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:B,releaseStatesOfProgram:V,initAttributes:L,enableAttribute:O,disableUnusedAttributes:M}}function ON(J,Q,$){let K;function Z(Y){K=Y}function U(Y,G){J.drawArrays(K,Y,G),$.update(G,K,1)}function W(Y,G,H){if(H===0)return;J.drawArraysInstanced(K,Y,G,H),$.update(G,K,H)}function X(Y,G,H){if(H===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,Y,0,G,0,H);let q=0;for(let F=0;F<H;F++)q+=G[F];$.update(q,K,1)}this.setMode=Z,this.render=U,this.renderInstances=W,this.renderMultiDraw=X}function DN(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let V=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function W(V){if(V!==l8&&K.convert(V)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(V){let B=V===w8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(V!==O8&&V!==A8&&!B&&K.convert(V)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(V){if(V==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";V="mediump"}if(V==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let G=$.precision!==void 0?$.precision:"highp",H=Y(G);if(H!==G)g0("WebGLRenderer:",G,"not supported, using",H,"instead."),G=H;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)g0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)g0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),D=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),_=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),I=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:Y,textureFormatReadable:W,textureTypeReadable:X,precision:G,logarithmicDepthBuffer:q,reversedDepthBuffer:N,maxTextures:F,maxVertexTextures:D,maxTextureSize:L,maxCubemapSize:O,maxAttributes:E,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:C,maxSamples:I,samples:A}}function FN(J){let Q=this,$=null,K=0,Z=!1,U=!1,W=new L8,X=new u0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(N,q){let F=N.length!==0||q||K!==0||Z;return Z=q,K=N.length,F},this.beginShadows=function(){U=!0,H(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(N,q){$=H(N,q,0)},this.setState=function(N,q,F){let{clippingPlanes:D,clipIntersection:L,clipShadows:O}=N,E=J.get(N);if(!Z||D===null||D.length===0||U&&!O)if(U)H(null);else G();else{let M=U?0:K,_=M*4,C=E.clippingState||null;Y.value=C,C=H(D,q,_,F);for(let I=0;I!==_;++I)C[I]=$[I];E.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=M}};function G(){if(Y.value!==$)Y.value=$,Y.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function H(N,q,F,D){let L=N!==null?N.length:0,O=null;if(L!==0){if(O=Y.value,D!==!0||O===null){let E=F+L*4,M=q.matrixWorldInverse;if(X.getNormalMatrix(M),O===null||O.length<E)O=new Float32Array(E);for(let _=0,C=F;_!==L;++_,C+=4)W.copy(N[_]).applyMatrix4(M,X),W.normal.toArray(O,C),O[C+3]=W.constant}Y.value=O,Y.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,O}}var aW=256,VN=3,EN=20,EX=256,zX=16,zN=3,RN=new u,MN=new l0;class BQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sK(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:U=256,position:W=RN}=Z,X=this._renderer;this._setSize(U);let Y=this._allocateTarget(),G=this._getSourceTarget(!0);if(Q>0)G.texture.mipmapsAutoUpdate=!1;let{autoClear:H,autoClearColor:N,autoClearDepth:q,autoClearStencil:F}=X,D=J.background;if(X.autoClear=!0,X.autoClearColor=!0,X.autoClearDepth=!0,X.autoClearStencil=!0,D===null)J.background=X.getClearColor(MN);let L=new d7($,K,G);if(L.position.copy(W),L.update(X,J),X.autoClear=H,X.autoClearColor=N,X.autoClearDepth=q,X.autoClearStencil=F,J.background=D,Q>0)G.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(aW,$Q(J))}_fromTexture(J,Q){if(J.mapping===V9||J.mapping===K9)this._setSize(J.image.length===0?aW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=LQ(J,!1,!1),$=Math.log2(J)-VN;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=LQ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=LN(),this._integrationMaterial=BN();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/zX);for(let U=0;U<=$;U++){let W=BQ.lodToRoughness(U,$);if(U>$-zN)Z.roughness.value=W,this._cubeMapGenerator.render(J,U,this._integrationMaterial);else{let X=W>0?Math.log2(Q)+0.5*Math.log2(6/(EX*Math.pow(W,4)))+0.5:0;K.roughness.value=W,K.lodBias.value=X,this._cubeMapGenerator.render(J,U,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=CN();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._cubeMapGenerator.render(J,0,$),K.envMap.value=J.texture,this._cubeMapGenerator.render(Z,0,$)}}function LN(){return H7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${EX}u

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
	`)}function BN(){return H7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zX}},`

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
	`)}function CN(){return H7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${EN}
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
	`)}function IN(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(q,F=!1){if(q===null||q===void 0)return null;if(F)return W(q);return U(q)}function U(q){if(q&&q.isTexture){let F=q.mapping;if(F===b7||F===y7)if(Q.has(q)){let D=Q.get(q).texture;return X(D,q.mapping)}else{let D=q.image;if(D&&D.height>0){let L=new CQ(D.height);return L.fromEquirectangularTexture(J,q),Q.set(q,L),q.addEventListener("dispose",G),X(L.texture,q.mapping)}else return null}}return q}function W(q){if(q&&q.isTexture&&q.isPMREMTexture!==!0){let F=q.mapping,D=F===b7||F===y7,L=F===V9||F===K9;if(D||L){let O=$.get(q),E=O!==void 0?O.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==E){if(K===null)K=new BQ(J);return O=D?K.fromEquirectangular(q,O):K.fromCubemap(q,O),O.texture.pmremVersion=q.pmremVersion,$.set(q,O),O.texture}else if(O!==void 0)return O.texture;else{let M=q.image;if(D&&M&&M.height>0||L&&M&&Y(M)){if(K===null)K=new BQ(J);return O=D?K.fromEquirectangular(q):K.fromCubemap(q),O.texture.pmremVersion=q.pmremVersion,$.set(q,O),q.addEventListener("dispose",H),O.texture}else return null}}}return q}function X(q,F){if(F===b7)q.mapping=V9;else if(F===y7)q.mapping=K9;return q}function Y(q){let F=0,D=6;for(let L=0;L<D;L++)if(q[L]!==void 0)F++;return F===D}function G(q){let F=q.target;F.removeEventListener("dispose",G);let D=Q.get(F);if(D!==void 0)Q.delete(F),D.dispose()}function H(q){let F=q.target;F.removeEventListener("dispose",H);let D=$.get(F);if(D!==void 0)$.delete(F),D.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:N}}function kN(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)C8("WebGLRenderer: "+K+" extension not supported.");return Z}}}function _N(J,Q,$,K){let Z={},U=new WeakMap,W=new FinalizationRegistry((D)=>delete Z[D]);function X(D){Y(D.target)}function Y(D){if(D.index!==null)Q.remove(D.index);for(let O in D.attributes)Q.remove(D.attributes[O]);D.removeEventListener("dispose",X),delete Z[D.id],W.unregister(D);let L=U.get(D);if(L)Q.remove(L),U.delete(D);if(K.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0)delete D._maxInstanceCount;$.memory.geometries--}function G(D,L){if(Z[L.id]!==void 0)return L;return L.addEventListener("dispose",X),Z[L.id]=new WeakRef(L),W.register(L,L.id,L),$.memory.geometries++,L}function H(D){let L=D.attributes;for(let O in L)Q.update(L[O],J.ARRAY_BUFFER)}function N(D){let L=D.index,O=D.attributes.position,E=0;if(O===void 0)return;let M=L!==null?L.count:O.count-1,C=new(O.count>=65535?YQ:XQ)(Math.ceil(M/3)*6,1),I=C.array;if(L!==null){let V=L.array;E=L.version;for(let B=0,P=0;B<M;B+=3){let f=V[B+0],S=V[B+1],d=V[B+2];I[P++]=f,I[P++]=S,I[P++]=S,I[P++]=d,I[P++]=d,I[P++]=f}}else{E=O.version;for(let V=0,B=0;V<M;V+=3){let P=V+0,f=V+1,S=V+2;I[B++]=P,I[B++]=f,I[B++]=f,I[B++]=S,I[B++]=S,I[B++]=P}}C.version=E;let A=U.get(D);if(A)Q.remove(A);U.set(D,C)}function q(D){let L=U.get(D);if(L){let O=D.index;if(O!==null){if(L.version<O.version)N(D)}}else N(D);return U.get(D)}function F(){for(let D in Z){let L=Z[D].deref();if(L!==void 0)Y(L)}}return{get:G,update:H,getWireframeAttribute:q,dispose:F}}function AN(J,Q,$){let K;function Z(N){K=N}let U,W;function X(N){U=N.type,W=N.bytesPerElement}function Y(N,q){J.drawElements(K,q,U,N*W),$.update(q,K,1)}function G(N,q,F){if(F===0)return;J.drawElementsInstanced(K,q,U,N*W,F),$.update(q,K,F)}function H(N,q,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,q,0,U,N,0,F);let L=0;for(let O=0;O<F;O++)L+=q[O];$.update(L,K,1)}this.setMode=Z,this.setIndex=X,this.render=Y,this.renderInstances=G,this.renderMultiDraw=H}function wN(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,W,X){switch($.calls++,W){case J.TRIANGLES:$.triangles+=X*(U/3);break;case J.LINES:$.lines+=X*(U/2);break;case J.LINE_STRIP:$.lines+=X*(U-1);break;case J.LINE_LOOP:$.lines+=X*U;break;case J.POINTS:$.points+=X*U;break;default:x0("WebGLInfo: Unknown draw mode:",W);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function PN(J,Q,$){let K=new WeakMap,Z=new VJ;function U(W,X,Y){let G=W.morphTargetInfluences,H=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,N=H!==void 0?H.length:0,q=K.get(X);if(q===void 0||q.count!==N){let P=function(){V.dispose(),K.delete(X),X.removeEventListener("dispose",P)};if(q!==void 0)q.texture.dispose();let F=X.morphAttributes.position!==void 0,D=X.morphAttributes.normal!==void 0,L=X.morphAttributes.color!==void 0,O=X.morphAttributes.position||[],E=X.morphAttributes.normal||[],M=X.morphAttributes.color||[],_=0;if(F===!0)_=1;if(D===!0)_=2;if(L===!0)_=3;let C=X.attributes.position.count*_,I=1;if(C>Q.maxTextureSize)I=Math.ceil(C/Q.maxTextureSize),C=Q.maxTextureSize;let A=new Float32Array(C*I*4*N),V=new ZQ(A,C,I,N);V.type=A8,V.needsUpdate=!0;let B=_*4;for(let f=0;f<N;f++){let S=O[f],d=E[f],y=M[f],b=C*I*4*f;for(let i=0;i<S.count;i++){let e=i*B;if(F===!0)Z.fromBufferAttribute(S,i),A[b+e+0]=Z.x,A[b+e+1]=Z.y,A[b+e+2]=Z.z,A[b+e+3]=0;if(D===!0)Z.fromBufferAttribute(d,i),A[b+e+4]=Z.x,A[b+e+5]=Z.y,A[b+e+6]=Z.z,A[b+e+7]=0;if(L===!0)Z.fromBufferAttribute(y,i),A[b+e+8]=Z.x,A[b+e+9]=Z.y,A[b+e+10]=Z.z,A[b+e+11]=y.itemSize===4?Z.w:1}}q={count:N,texture:V,size:new c0(C,I)},K.set(X,q),X.addEventListener("dispose",P)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",W.morphTexture,$);else{let F=0;for(let L=0;L<G.length;L++)F+=G[L];let D=X.morphTargetsRelative?1:1-F;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",D),Y.getUniforms().setValue(J,"morphTargetInfluences",G)}Y.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:U}}function TN(J,Q,$,K,Z){let U=new WeakMap;function W(G){let H=Z.render.frame,N=G.geometry,q=Q.get(G,N);if(U.get(q)!==H)Q.update(q),U.set(q,H);if(G.isInstancedMesh){if(G.hasEventListener("dispose",Y)===!1)G.addEventListener("dispose",Y);if(U.get(G)!==H){if($.update(G.instanceMatrix,J.ARRAY_BUFFER),G.instanceColor!==null)$.update(G.instanceColor,J.ARRAY_BUFFER);U.set(G,H)}}if(G.isSkinnedMesh){let F=G.skeleton;if(U.get(F)!==H)F.update(),U.set(F,H)}return q}function X(){U=new WeakMap}function Y(G){let H=G.target;if(H.removeEventListener("dispose",Y),K.releaseStatesOfObject(H),$.remove(H.instanceMatrix),H.instanceColor!==null)$.remove(H.instanceColor)}return{update:W,dispose:X}}var SN={[L$]:"LINEAR_TONE_MAPPING",[B$]:"REINHARD_TONE_MAPPING",[C$]:"CINEON_TONE_MAPPING",[I$]:"ACES_FILMIC_TONE_MAPPING",[_$]:"AGX_TONE_MAPPING",[A$]:"NEUTRAL_TONE_MAPPING",[k$]:"CUSTOM_TONE_MAPPING"};function jN(J,Q,$,K,Z,U){let W=new $8(Q,$,{type:J,depthBuffer:Z,stencilBuffer:U,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,Y=null,G=null,H=new uJ;H.setAttribute("position",new SJ([-1,3,0,-1,-1,0,3,-1,0],3)),H.setAttribute("uv",new SJ([0,2,0,0,2,0],2));let N=new _K({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new RJ(H,N),F=new gK(-1,1,1,-1,0,1),D=null,L=null,O=!1,E,M=null,_=[],C=!1,I=performance.now();this.setSize=function(A,V){if(W.setSize(A,V),X!==null)X.setSize(A,V);if(Y!==null)Y.setSize(A,V);for(let B=0;B<_.length;B++){let P=_[B];if(P.setSize)P.setSize(A,V)}},this.setEffects=function(A){_=A,C=_.length>0&&_[0].isRenderPass===!0;let{width:V,height:B}=W;if(_.length>0&&X===null)X=new $8(V,B,{type:w8,depthBuffer:!1,stencilBuffer:!1}),Y=new $8(V,B,{type:w8,depthBuffer:!1,stencilBuffer:!1});let P=Z===!0&&_.some((f)=>f.needsDepthTexture===!0);if(P!==(W.depthTexture!==null)){if(P===!0&&G===null){if(G=new U9(V,B),U===!0)G.format=d8,G.type=E9}W.dispose(),W.depthTexture=P?G:null,W.resolveDepthBuffer=P,W.storeMultisampledDepthBuffer=P}for(let f=0;f<_.length;f++){let S=_[f];if(S.setSize)S.setSize(V,B);if(P&&S.needsDepthTexture===!0&&S.setDepthTexture)S.setDepthTexture(G)}},this.begin=function(A,V){if(O)return!1;if(A.toneMapping===_8&&_.length===0)return!1;if(M=V,V!==null){let{width:B,height:P}=V;if(W.width!==B||W.height!==P)this.setSize(B,P)}if(C===!1)A.setRenderTarget(W);return E=A.toneMapping,A.toneMapping=_8,!0},this.hasRenderPass=function(){return C},this.end=function(A){A.toneMapping=E,O=!0;let V=performance.now(),B=(V-I)/1000;I=V;let P=W,f=X;for(let S=0;S<_.length;S++){let d=_[S];if(d.enabled===!1)continue;if(d.render(A,f,P,B),d.needsSwap!==!1)P=f,f=f===X?Y:X}if(D!==A.outputColorSpace||L!==A.toneMapping){if(D=A.outputColorSpace,L=A.toneMapping,N.defines={},e0.getTransfer(D)===GJ)N.defines.SRGB_TRANSFER="";let S=SN[L];if(S)N.defines[S]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=P.texture,A.setRenderTarget(M),A.render(q,F),M=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(W.dispose(),X!==null)X.dispose();if(Y!==null)Y.dispose();if(G!==null)G.dispose();H.dispose(),N.dispose()}}var RX=new TJ,MX=new U9(1,1),LX=new DQ(1),BX=new ZQ,CX=new LK,IX=new qQ,rW=[],tW=[],eW=new Float32Array(16),JX=new Float32Array(9),QX=new Float32Array(4);function N7(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=rW[Z];if(U===void 0)U=new Float32Array(Z),rW[Z]=U;if(Q!==0){K.toArray(U,0);for(let W=1,X=0;W!==Q;++W)X+=$,J[W].toArray(U,X)}return U}function _J(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function AJ(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function IQ(J,Q){let $=tW[Q];if($===void 0)$=new Int32Array(Q),tW[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function vN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function fN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(_J($,Q))return;J.uniform2fv(this.addr,Q),AJ($,Q)}}function bN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(_J($,Q))return;J.uniform3fv(this.addr,Q),AJ($,Q)}}function yN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(_J($,Q))return;J.uniform4fv(this.addr,Q),AJ($,Q)}}function hN(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(_J($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),AJ($,Q)}else{if(_J($,K))return;QX.set(K),J.uniformMatrix2fv(this.addr,!1,QX),AJ($,K)}}function xN(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(_J($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),AJ($,Q)}else{if(_J($,K))return;JX.set(K),J.uniformMatrix3fv(this.addr,!1,JX),AJ($,K)}}function gN(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(_J($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),AJ($,Q)}else{if(_J($,K))return;eW.set(K),J.uniformMatrix4fv(this.addr,!1,eW),AJ($,K)}}function pN(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function mN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(_J($,Q))return;J.uniform2iv(this.addr,Q),AJ($,Q)}}function uN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(_J($,Q))return;J.uniform3iv(this.addr,Q),AJ($,Q)}}function lN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(_J($,Q))return;J.uniform4iv(this.addr,Q),AJ($,Q)}}function dN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function cN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(_J($,Q))return;J.uniform2uiv(this.addr,Q),AJ($,Q)}}function nN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(_J($,Q))return;J.uniform3uiv(this.addr,Q),AJ($,Q)}}function sN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(_J($,Q))return;J.uniform4uiv(this.addr,Q),AJ($,Q)}}function kQ(J){if(J.version===0)J.compareFunction=VK,J.needsUpdate=!0;return J}function iN(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)U=kQ(MX);else U=RX;$.setTexture2D(Q||U,Z)}function oN(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||CX,Z)}function aN(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=kQ(LX);else U=IX;$.setTextureCube(Q||U,Z)}function rN(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||BX,Z)}function tN(J){switch(J){case 5126:return vN;case 35664:return fN;case 35665:return bN;case 35666:return yN;case 35674:return hN;case 35675:return xN;case 35676:return gN;case 5124:case 35670:return pN;case 35667:case 35671:return mN;case 35668:case 35672:return uN;case 35669:case 35673:return lN;case 5125:return dN;case 36294:return cN;case 36295:return nN;case 36296:return sN;case 35678:case 36198:case 36298:case 36306:case 35682:return iN;case 35679:case 36299:case 36307:return oN;case 35680:case 36300:case 36308:case 36293:return aN;case 36289:case 36303:case 36311:case 36292:return rN}}function eN(J,Q){J.uniform1fv(this.addr,Q)}function Jq(J,Q){let $=N7(Q,this.size,2);J.uniform2fv(this.addr,$)}function Qq(J,Q){let $=N7(Q,this.size,3);J.uniform3fv(this.addr,$)}function $q(J,Q){let $=N7(Q,this.size,4);J.uniform4fv(this.addr,$)}function Kq(J,Q){let $=N7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function Zq(J,Q){let $=N7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function Uq(J,Q){let $=N7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function Wq(J,Q){J.uniform1iv(this.addr,Q)}function Xq(J,Q){J.uniform2iv(this.addr,Q)}function Yq(J,Q){J.uniform3iv(this.addr,Q)}function Gq(J,Q){J.uniform4iv(this.addr,Q)}function Hq(J,Q){J.uniform1uiv(this.addr,Q)}function Nq(J,Q){J.uniform2uiv(this.addr,Q)}function qq(J,Q){J.uniform3uiv(this.addr,Q)}function Oq(J,Q){J.uniform4uiv(this.addr,Q)}function Dq(J,Q,$){let K=this.cache,Z=Q.length,U=IQ($,Z);if(!_J(K,U))J.uniform1iv(this.addr,U),AJ(K,U);let W;if(this.type===J.SAMPLER_2D_SHADOW)W=kQ(MX);else W=RX;for(let X=0;X!==Z;++X)$.setTexture2D(Q[X]||W,U[X])}function Fq(J,Q,$){let K=this.cache,Z=Q.length,U=IQ($,Z);if(!_J(K,U))J.uniform1iv(this.addr,U),AJ(K,U);for(let W=0;W!==Z;++W)$.setTexture3D(Q[W]||CX,U[W])}function Vq(J,Q,$){let K=this.cache,Z=Q.length,U=IQ($,Z);if(!_J(K,U))J.uniform1iv(this.addr,U),AJ(K,U);let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=kQ(LX);else W=IX;for(let X=0;X!==Z;++X)$.setTextureCube(Q[X]||W,U[X])}function Eq(J,Q,$){let K=this.cache,Z=Q.length,U=IQ($,Z);if(!_J(K,U))J.uniform1iv(this.addr,U),AJ(K,U);for(let W=0;W!==Z;++W)$.setTexture2DArray(Q[W]||BX,U[W])}function zq(J){switch(J){case 5126:return eN;case 35664:return Jq;case 35665:return Qq;case 35666:return $q;case 35674:return Kq;case 35675:return Zq;case 35676:return Uq;case 5124:case 35670:return Wq;case 35667:case 35671:return Xq;case 35668:case 35672:return Yq;case 35669:case 35673:return Gq;case 5125:return Hq;case 36294:return Nq;case 36295:return qq;case 36296:return Oq;case 35678:case 36198:case 36298:case 36306:case 35682:return Dq;case 35679:case 36299:case 36307:return Fq;case 35680:case 36300:case 36308:case 36293:return Vq;case 36289:case 36303:case 36311:case 36292:return Eq}}class kX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=tN(Q.type)}}class _X{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=zq(Q.type)}}class AX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let W=K[Z];W.setValue(J,Q[W.id],$)}}}var dK=/(\w+)(\])?(\[|\.)?/g;function $X(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function Rq(J,Q,$){let K=J.name,Z=K.length;dK.lastIndex=0;while(!0){let U=dK.exec(K),W=dK.lastIndex,X=U[1],Y=U[2]==="]",G=U[3];if(Y)X=X|0;if(G===void 0||G==="["&&W+2===Z){$X($,G===void 0?new kX(X,J,Q):new _X(X,J,Q));break}else{let N=$.map[X];if(N===void 0)N=new AX(X),$X($,N);$=N}}}class s7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let U=0;U<$;++U){let W=J.getActiveUniform(Q,U),X=J.getUniformLocation(Q,W.name);Rq(W,X,this)}let K=[],Z=[];for(let U of this.seq)if(U.type===J.SAMPLER_2D_SHADOW||U.type===J.SAMPLER_CUBE_SHADOW||U.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(U);else Z.push(U);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let W=Q[Z],X=$[W.id];if(X.needsUpdate!==!1)W.setValue(J,X.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function KX(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var Mq=37297,Lq=0;function Bq(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let W=Z;W<U;W++){let X=W+1;K.push(`${X===Q?">":" "} ${X}: ${$[W]}`)}return K.join(`
`)}var ZX=new u0;function Cq(J){e0._getMatrix(ZX,e0.workingColorSpace,J);let Q=`mat3( ${ZX.elements.map(($)=>$.toFixed(4))} )`;switch(e0.getTransfer(J)){case OK:return[Q,"LinearTransferOETF"];case GJ:return[Q,"sRGBTransferOETF"];default:return g0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function UX(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=(J.getShaderInfoLog(Q)||"").trim();if(K&&U==="")return"";let W=/ERROR: 0:(\d+)/.exec(U);if(W){let X=parseInt(W[1]);return $.toUpperCase()+`

`+U+`

`+Bq(J.getShaderSource(Q),X)}else return U}function Iq(J,Q){let $=Cq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kq={[L$]:"Linear",[B$]:"Reinhard",[C$]:"Cineon",[I$]:"ACESFilmic",[_$]:"AgX",[A$]:"Neutral",[k$]:"Custom"};function _q(J,Q){let $=kq[Q];if($===void 0)return g0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var MQ=new u;function Aq(){e0.getLuminanceCoefficients(MQ);let J=MQ.x.toFixed(4),Q=MQ.y.toFixed(4),$=MQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function wq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(n7).join(`
`)}function Pq(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function Tq(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),W=U.name,X=1;if(U.type===J.FLOAT_MAT2)X=2;if(U.type===J.FLOAT_MAT3)X=3;if(U.type===J.FLOAT_MAT4)X=4;$[W]={type:U.type,location:J.getAttribLocation(Q,W),locationSize:X}}return $}function n7(J){return J!==""}function WX(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function XX(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var Sq=/^[ \t]*#include +<([\w\d./]+)>/gm;function nK(J){return J.replace(Sq,jq)}function jq(J,Q){let $=n0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return nK($)}var vq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function YX(J){return J.replace(vq,fq)}function fq(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function GX(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var bq={[v7]:"SHADOWMAP_TYPE_PCF",[W7]:"SHADOWMAP_TYPE_VSM"};function yq(J){return bq[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hq={[K9]:"ENVMAP_MODE_REFRACTION"};function xq(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return hq[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gq={[VW]:"ENVMAP_BLENDING_MULTIPLY",[EW]:"ENVMAP_BLENDING_MIX",[zW]:"ENVMAP_BLENDING_ADD"};function pq(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return gq[J.combine]||"ENVMAP_BLENDING_NONE"}function mq(J,Q,$,K){let Z=J.getContext(),U=$.defines,W=$.vertexShader,X=$.fragmentShader,Y=yq($),G=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",H=xq($),N=pq($),q=wq($),F=Pq(U),D=Z.createProgram(),L,O,E=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(n7).join(`
`),L.length>0)L+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(n7).join(`
`),O.length>0)O+=`
`}else L=[GX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+H:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(n7).join(`
`),O=[GX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.envMap?"#define "+H:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==_8?"#define TONE_MAPPING":"",$.toneMapping!==_8?n0.tonemapping_pars_fragment:"",$.toneMapping!==_8?_q("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",n0.colorspace_pars_fragment,Iq("linearToOutputTexel",$.outputColorSpace),Aq(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(n7).join(`
`);if(W=nK(W),W=WX(W,$),W=XX(W,$),X=nK(X),X=WX(X,$),X=XX(X,$),W=YX(W),X=YX(X),$.isRawShaderMaterial!==!0)E=`#version 300 es
`,L=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,O=["#define varying in",$.glslVersion===EK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===EK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let M=E+L+W,_=E+O+X,C=KX(Z,Z.VERTEX_SHADER,M),I=KX(Z,Z.FRAGMENT_SHADER,_);if(Z.attachShader(D,C),Z.attachShader(D,I),$.index0AttributeName!==void 0)Z.bindAttribLocation(D,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(D,0,"position");Z.linkProgram(D);function A(f){if(J.debug.checkShaderErrors){let S=Z.getProgramInfoLog(D)||"",d=Z.getShaderInfoLog(C)||"",y=Z.getShaderInfoLog(I)||"",b=S.trim(),i=d.trim(),e=y.trim(),h=!0,Q0=!0;if(Z.getProgramParameter(D,Z.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,D,C,I);else{let n=UX(Z,C,"vertex"),t=UX(Z,I,"fragment");x0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(D,Z.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+b+`
`+n+`
`+t)}else if(b!=="")g0("WebGLProgram: Program Info Log:",b);else if(i===""||e==="")Q0=!1;if(Q0)f.diagnostics={runnable:h,programLog:b,vertexShader:{log:i,prefix:L},fragmentShader:{log:e,prefix:O}}}Z.deleteShader(C),Z.deleteShader(I),V=new s7(Z,D),B=Tq(Z,D)}let V;this.getUniforms=function(){if(V===void 0)A(this);return V};let B;this.getAttributes=function(){if(B===void 0)A(this);return B};let P=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=Z.getProgramParameter(D,Mq);return P},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(D),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=Lq++,this.cacheKey=Q,this.usedTimes=1,this.program=D,this.vertexShader=C,this.fragmentShader=I,this}var uq=0;class wX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new PX(J),Q.set(J,$);return $}}class PX{constructor(J){this.id=uq++,this.code=J,this.usedTimes=0}}function lq(J){return J===R9||J===e6||J===JQ}function dq(J,Q,$,K,Z,U){let W=new UQ,X=new wX,Y=new Set,G=[],H=new Map,N=K.logarithmicDepthBuffer,q={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(V){if(Y.add(V),V===0)return"uv";return`uv${V}`}function D(V,B,P,f,S,d){let y=f.fog,b=S.geometry,i=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?f.environment:null,e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,h=Q.get(V.envMap||i,e),Q0=q[V.type],n=K.precision;if(V.precision!==null){if(n=K.getMaxPrecision(V.precision),n!==V.precision)g0("WebGLProgram.getParameters:",V.precision,"not supported, using",n,"instead.")}let t=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,C0=t!==void 0?t.length:0,L0=0;if(b.morphAttributes.position!==void 0)L0=1;if(b.morphAttributes.normal!==void 0)L0=2;if(b.morphAttributes.color!==void 0)L0=3;let v,g,m,K0;if(Q0){let z0=T8[Q0];v=z0.vertexShader,g=z0.fragmentShader}else{v=V.vertexShader,g=V.fragmentShader;let z0=X.getVertexShaderStage(V),i0=X.getFragmentShaderStage(V);X.update(V,z0,i0),m=z0.id,K0=i0.id}let $0=J.getRenderTarget(),W0=J.state.buffers.depth.getReversed(),b0=S.isInstancedMesh===!0,F0=S.isBatchedMesh===!0,V0=!!V.map,s0=!!V.matcap,f0=!!h,T0=f0&&h.isPMREMTexture===!0,m0=!!V.aoMap,KJ=!!V.lightMap,OJ=!!V.bumpMap&&V.wireframe===!1,UJ=!!V.normalMap,HJ=!!V.displacementMap,IJ=!!V.emissiveMap,LJ=!!V.metalnessMap,wJ=!!V.roughnessMap,j=V.anisotropy>0,vJ=V.clearcoat>0,QJ=V.diffuseRoughness>0,EJ=V.dispersion>0,a=V.retroreflectivity>0,_0=V.iridescence>0,q0=V.sheen>0,I0=V.transmission>0,r0=j&&!!V.anisotropyMap,k=vJ&&!!V.clearcoatMap,z=vJ&&!!V.clearcoatNormalMap,x=vJ&&!!V.clearcoatRoughnessMap,U0=QJ&&!!V.diffuseRoughnessMap,J0=_0&&!!V.iridescenceMap,X0=_0&&!!V.iridescenceThicknessMap,G0=q0&&!!V.sheenColorMap,s=q0&&!!V.sheenRoughnessMap,r=!!V.specularMap,N0=!!V.specularColorMap,y0=!!V.specularIntensityMap,w=I0&&!!V.transmissionMap,o=I0&&!!V.thicknessMap,Z0=!!V.gradientMap,Y0=!!V.alphaMap,E0=V.alphaTest>0,M0=!!V.alphaHash,A0=!!V.extensions,H0=_8;if(V.toneMapped){if($0===null||$0.isXRRenderTarget===!0)H0=J.toneMapping}let d0=T0?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,v0={shaderID:Q0,shaderType:V.type,shaderName:V.name,vertexShader:v,fragmentShader:g,defines:V.defines,customVertexShaderID:m,customFragmentShaderID:K0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:n,batching:F0,batchingColor:F0&&S._colorsTexture!==null,instancing:b0,instancingColor:b0&&S.instanceColor!==null,instancingMorph:b0&&S.morphTexture!==null,outputColorSpace:$0===null?J.outputColorSpace:$0.isXRRenderTarget===!0?$0.texture.colorSpace:e0.workingColorSpace,alphaToCoverage:!!V.alphaToCoverage,map:V0,matcap:s0,envMap:f0,envMapMode:f0&&h.mapping,envMapPMREM:T0,envMapMaxLod:T0?d0.length-1:null,envMapSize:T0?d0[0].width:null,aoMap:m0,lightMap:KJ,bumpMap:OJ,normalMap:UJ,displacementMap:HJ,emissiveMap:IJ,normalMapObjectSpace:UJ&&V.normalMapType===wW,normalMapTangentSpace:UJ&&V.normalMapType===NK,packedNormalMap:UJ&&V.normalMapType===NK&&lq(V.normalMap.format),metalnessMap:LJ,roughnessMap:wJ,anisotropy:j,anisotropyMap:r0,clearcoat:vJ,clearcoatMap:k,clearcoatNormalMap:z,clearcoatRoughnessMap:x,diffuseRoughness:QJ,diffuseRoughnessMap:U0,dispersion:EJ,retroreflection:a,iridescence:_0,iridescenceMap:J0,iridescenceThicknessMap:X0,sheen:q0,sheenColorMap:G0,sheenRoughnessMap:s,specularMap:r,specularColorMap:N0,specularIntensityMap:y0,transmission:I0,transmissionMap:w,thicknessMap:o,gradientMap:Z0,opaque:V.transparent===!1&&V.blending===f7&&V.alphaToCoverage===!1,alphaMap:Y0,alphaTest:E0,alphaHash:M0,combine:V.combine,mapUv:V0&&F(V.map.channel),aoMapUv:m0&&F(V.aoMap.channel),lightMapUv:KJ&&F(V.lightMap.channel),bumpMapUv:OJ&&F(V.bumpMap.channel),normalMapUv:UJ&&F(V.normalMap.channel),displacementMapUv:HJ&&F(V.displacementMap.channel),emissiveMapUv:IJ&&F(V.emissiveMap.channel),metalnessMapUv:LJ&&F(V.metalnessMap.channel),roughnessMapUv:wJ&&F(V.roughnessMap.channel),anisotropyMapUv:r0&&F(V.anisotropyMap.channel),clearcoatMapUv:k&&F(V.clearcoatMap.channel),clearcoatNormalMapUv:z&&F(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:x&&F(V.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U0&&F(V.diffuseRoughnessMap.channel),iridescenceMapUv:J0&&F(V.iridescenceMap.channel),iridescenceThicknessMapUv:X0&&F(V.iridescenceThicknessMap.channel),sheenColorMapUv:G0&&F(V.sheenColorMap.channel),sheenRoughnessMapUv:s&&F(V.sheenRoughnessMap.channel),specularMapUv:r&&F(V.specularMap.channel),specularColorMapUv:N0&&F(V.specularColorMap.channel),specularIntensityMapUv:y0&&F(V.specularIntensityMap.channel),transmissionMapUv:w&&F(V.transmissionMap.channel),thicknessMapUv:o&&F(V.thicknessMap.channel),alphaMapUv:Y0&&F(V.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(UJ||j),vertexNormals:!!b.attributes.normal,vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!b.attributes.uv&&(V0||Y0),fog:!!y,useFog:V.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:V.wireframe===!1&&(V.flatShading===!0||b.attributes.normal===void 0&&UJ===!1&&(V.isMeshLambertMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isMeshPhysicalMaterial)),sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:W0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:C0,morphTextureStride:L0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:d.filter((z0)=>z0.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&P.length>0,shadowMapType:J.shadowMap.type,toneMapping:H0,decodeVideoTexture:V0&&V.map.isVideoTexture===!0&&e0.getTransfer(V.map.colorSpace)===GJ,decodeVideoTextureEmissive:IJ&&V.emissiveMap.isVideoTexture===!0&&e0.getTransfer(V.emissiveMap.colorSpace)===GJ,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===k8,flipSided:V.side===cJ,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:A0&&V.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(A0&&V.extensions.multiDraw===!0||F0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return v0.vertexUv1s=Y.has(1),v0.vertexUv2s=Y.has(2),v0.vertexUv3s=Y.has(3),Y.clear(),v0}function L(V){let B=[];if(V.shaderID)B.push(V.shaderID);else B.push(V.customVertexShaderID),B.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let P in V.defines)B.push(P),B.push(V.defines[P]);if(V.isRawShaderMaterial===!1)O(B,V),E(B,V);return B.push(V.customProgramCacheKey),B.join()}function O(V,B){V.push(B.precision),V.push(B.outputColorSpace),V.push(B.envMapMode),V.push(B.envMapPMREM),V.push(B.envMapMaxLod),V.push(B.envMapSize),V.push(B.mapUv),V.push(B.alphaMapUv),V.push(B.lightMapUv),V.push(B.aoMapUv),V.push(B.bumpMapUv),V.push(B.normalMapUv),V.push(B.displacementMapUv),V.push(B.emissiveMapUv),V.push(B.metalnessMapUv),V.push(B.roughnessMapUv),V.push(B.anisotropyMapUv),V.push(B.clearcoatMapUv),V.push(B.clearcoatNormalMapUv),V.push(B.clearcoatRoughnessMapUv),V.push(B.diffuseRoughnessMapUv),V.push(B.iridescenceMapUv),V.push(B.iridescenceThicknessMapUv),V.push(B.sheenColorMapUv),V.push(B.sheenRoughnessMapUv),V.push(B.specularMapUv),V.push(B.specularColorMapUv),V.push(B.specularIntensityMapUv),V.push(B.transmissionMapUv),V.push(B.thicknessMapUv),V.push(B.combine),V.push(B.fogExp2),V.push(B.sizeAttenuation),V.push(B.morphTargetsCount),V.push(B.numSunLights),V.push(B.numDirLights),V.push(B.numPointLights),V.push(B.numSpotLights),V.push(B.numSpotLightMaps),V.push(B.numHemiLights),V.push(B.numRectAreaLights),V.push(B.numSunLightShadows),V.push(B.numDirLightShadows),V.push(B.numPointLightShadows),V.push(B.numSpotLightShadows),V.push(B.numSpotLightShadowsWithMaps),V.push(B.numLightProbeGrids),V.push(B.shadowMapType),V.push(B.toneMapping),V.push(B.numClippingPlanes),V.push(B.numClipIntersection),V.push(B.depthPacking)}function E(V,B){if(W.disableAll(),B.instancing)W.enable(0);if(B.instancingColor)W.enable(1);if(B.instancingMorph)W.enable(2);if(B.matcap)W.enable(3);if(B.envMap)W.enable(4);if(B.normalMapObjectSpace)W.enable(5);if(B.normalMapTangentSpace)W.enable(6);if(B.clearcoat)W.enable(7);if(B.iridescence)W.enable(8);if(B.alphaTest)W.enable(9);if(B.vertexColors)W.enable(10);if(B.vertexAlphas)W.enable(11);if(B.vertexUv1s)W.enable(12);if(B.vertexUv2s)W.enable(13);if(B.vertexUv3s)W.enable(14);if(B.vertexTangents)W.enable(15);if(B.anisotropy)W.enable(16);if(B.alphaHash)W.enable(17);if(B.batching)W.enable(18);if(B.dispersion)W.enable(19);if(B.retroreflection)W.enable(24);if(B.diffuseRoughness)W.enable(25);if(B.batchingColor)W.enable(20);if(B.gradientMap)W.enable(21);if(B.packedNormalMap)W.enable(22);if(B.vertexNormals)W.enable(23);if(V.push(W.mask),W.disableAll(),B.fog)W.enable(0);if(B.useFog)W.enable(1);if(B.flatShading)W.enable(2);if(B.logarithmicDepthBuffer)W.enable(3);if(B.reversedDepthBuffer)W.enable(4);if(B.skinning)W.enable(5);if(B.morphTargets)W.enable(6);if(B.morphNormals)W.enable(7);if(B.morphColors)W.enable(8);if(B.premultipliedAlpha)W.enable(9);if(B.shadowMapEnabled)W.enable(10);if(B.doubleSided)W.enable(11);if(B.flipSided)W.enable(12);if(B.useDepthPacking)W.enable(13);if(B.dithering)W.enable(14);if(B.transmission)W.enable(15);if(B.sheen)W.enable(16);if(B.opaque)W.enable(17);if(B.pointsUvs)W.enable(18);if(B.decodeVideoTexture)W.enable(19);if(B.decodeVideoTextureEmissive)W.enable(20);if(B.alphaToCoverage)W.enable(21);if(B.numLightProbeGrids>0)W.enable(22);if(B.hasPositionAttribute)W.enable(23);V.push(W.mask)}function M(V){let B=q[V.type],P;if(B){let f=T8[B];P=uW.clone(f.uniforms)}else P=V.uniforms;return P}function _(V,B){let P=H.get(B);if(P!==void 0)++P.usedTimes;else P=new mq(J,B,V,Z),G.push(P),H.set(B,P);return P}function C(V){if(--V.usedTimes===0){let B=G.indexOf(V);G[B]=G[G.length-1],G.pop(),H.delete(V.cacheKey),V.destroy()}}function I(V){X.remove(V)}function A(){X.dispose()}return{getParameters:D,getProgramCacheKey:L,getUniforms:M,acquireProgram:_,releaseProgram:C,releaseShaderCache:I,programs:G,dispose:A}}function cq(){let J=new WeakMap;function Q(W){return J.has(W)}function $(W){let X=J.get(W);if(X===void 0)X={},J.set(W,X);return X}function K(W){J.delete(W)}function Z(W,X,Y){J.get(W)[X]=Y}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function nq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function HX(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function NX(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function W(q){let F=0;if(q.isInstancedMesh)F+=2;if(q.isSkinnedMesh)F+=1;return F}function X(q,F,D,L,O,E){let M=J[Q];if(M===void 0)M={id:q.id,object:q,geometry:F,material:D,materialVariant:W(q),groupOrder:L,renderOrder:q.renderOrder,z:O,group:E},J[Q]=M;else M.id=q.id,M.object=q,M.geometry=F,M.material=D,M.materialVariant=W(q),M.groupOrder=L,M.renderOrder=q.renderOrder,M.z=O,M.group=E;return Q++,M}function Y(q,F,D,L,O,E,M){if(M.reversedDepth===!0)O=-O;let _=X(q,F,D,L,O,E);if(D.transmission>0)K.push(_);else if(D.transparent===!0)Z.push(_);else $.push(_)}function G(q,F,D,L,O,E){let M=X(q,F,D,L,O,E);if(D.transmission>0)K.unshift(M);else if(D.transparent===!0)Z.unshift(M);else $.unshift(M)}function H(q,F){if($.length>1)$.sort(q||nq);if(K.length>1)K.sort(F||HX);if(Z.length>1)Z.sort(F||HX)}function N(){for(let q=Q,F=J.length;q<F;q++){let D=J[q];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:Y,unshift:G,finish:N,sort:H}}function sq(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),W;if(U===void 0)W=new NX,J.set(K,[W]);else if(Z>=U.length)W=new NX,U.push(W);else W=U[Z];return W}function $(){J=new WeakMap}return{get:Q,dispose:$}}function iq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new u,color:new l0};break;case"SpotLight":$={position:new u,direction:new u,color:new l0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new u,color:new l0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new u,skyColor:new l0,groundColor:new l0};break;case"RectAreaLight":$={color:new l0,position:new u,halfWidth:new u,halfHeight:new u};break}return J[Q.id]=$,$}}}function oq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new c0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new c0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new c0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var aq=0;function rq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function tq(J){let Q=new iq,$=oq(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Z=new u,U=new FJ,W=new FJ;function X(G){let H=0,N=0,q=0,F=0,D=0,L=0,O=0,E=0,M=0,_=0,C=0,I=0,A=0,V=0,B=0,P=0;G.sort(rq);for(let S=0,d=G.length;S<d;S++){let y=G[S],b=y.color,i=y.intensity,e=y.distance,h=null;if(y.shadow&&y.shadow.map)if(y.shadow.map.texture.format===R9)h=y.shadow.map.texture;else h=y.shadow.map.depthTexture||y.shadow.map.texture;if(y.isAmbientLight)H+=b.r*i,N+=b.g*i,q+=b.b*i;else if(y.isSunLight){let Q0=Q.get(y);if(Q0.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let n=y.shadow,t=$.get(y);t.shadowIntensity=n.intensity,t.shadowBias=n.bias,t.shadowNormalBias=n.normalBias,t.shadowRadius=n.radius,t.shadowMapSize.copy(n.mapSize).multiply(n.getFrameExtents()),K.sunShadow[D]=t,K.sunShadowMap[D]=h;let C0=n.getViewportCount();for(let L0=0;L0<C0;L0++)K.sunShadowMatrix[L+L0]=n.getMatrix(L0),K.sunShadowCascade[L+L0]=n._cascadeData[L0];L+=C0,D++}K.sun[F]=Q0,F++}else if(y.isDirectionalLight){let Q0=Q.get(y);if(Q0.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let n=y.shadow,t=$.get(y);t.shadowIntensity=n.intensity,t.shadowBias=n.bias,t.shadowNormalBias=n.normalBias,t.shadowRadius=n.radius,t.shadowMapSize=n.mapSize,K.directionalShadow[O]=t,K.directionalShadowMap[O]=h,K.directionalShadowMatrix[O]=y.shadow.matrix,I++}K.directional[O]=Q0,O++}else if(y.isSpotLight){let Q0=Q.get(y);Q0.position.setFromMatrixPosition(y.matrixWorld),Q0.color.copy(b).multiplyScalar(i),Q0.distance=e,Q0.coneCos=Math.cos(y.angle),Q0.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),Q0.decay=y.decay,K.spot[M]=Q0;let n=y.shadow;if(y.map){if(K.spotLightMap[B]=y.map,B++,n.updateMatrices(y),y.castShadow)P++}if(K.spotLightMatrix[M]=n.matrix,y.castShadow){let t=$.get(y);t.shadowIntensity=n.intensity,t.shadowBias=n.bias,t.shadowNormalBias=n.normalBias,t.shadowRadius=n.radius,t.shadowMapSize=n.mapSize,K.spotShadow[M]=t,K.spotShadowMap[M]=h,V++}M++}else if(y.isRectAreaLight){let Q0=Q.get(y);Q0.color.copy(b).multiplyScalar(i),Q0.halfWidth.set(y.width*0.5,0,0),Q0.halfHeight.set(0,y.height*0.5,0),K.rectArea[_]=Q0,_++}else if(y.isPointLight){let Q0=Q.get(y);if(Q0.color.copy(y.color).multiplyScalar(y.intensity),Q0.distance=y.distance,Q0.decay=y.decay,y.castShadow){let n=y.shadow,t=$.get(y);t.shadowIntensity=n.intensity,t.shadowBias=n.bias,t.shadowNormalBias=n.normalBias,t.shadowRadius=n.radius,t.shadowMapSize=n.mapSize,t.shadowCameraNear=n.camera.near,t.shadowCameraFar=n.camera.far,K.pointShadow[E]=t,K.pointShadowMap[E]=h,K.pointShadowMatrix[E]=y.shadow.matrix,A++}K.point[E]=Q0,E++}else if(y.isHemisphereLight){let Q0=Q.get(y);Q0.skyColor.copy(y.color).multiplyScalar(i),Q0.groundColor.copy(y.groundColor).multiplyScalar(i),K.hemi[C]=Q0,C++}}if(_>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=R0.LTC_FLOAT_1,K.rectAreaLTC2=R0.LTC_FLOAT_2;else K.rectAreaLTC1=R0.LTC_HALF_1,K.rectAreaLTC2=R0.LTC_HALF_2;K.ambient[0]=H,K.ambient[1]=N,K.ambient[2]=q;let f=K.hash;if(f.sunLength!==F||f.directionalLength!==O||f.pointLength!==E||f.spotLength!==M||f.rectAreaLength!==_||f.hemiLength!==C||f.numSunShadows!==D||f.numDirectionalShadows!==I||f.numPointShadows!==A||f.numSpotShadows!==V||f.numSpotMaps!==B)K.sun.length=F,K.directional.length=O,K.spot.length=M,K.rectArea.length=_,K.point.length=E,K.hemi.length=C,K.sunShadow.length=D,K.sunShadowMap.length=D,K.sunShadowMatrix.length=L,K.sunShadowCascade.length=L,K.directionalShadow.length=I,K.directionalShadowMap.length=I,K.directionalShadowMatrix.length=I,K.pointShadow.length=A,K.pointShadowMap.length=A,K.pointShadowMatrix.length=A,K.spotShadow.length=V,K.spotShadowMap.length=V,K.spotLightMatrix.length=V+B-P,K.spotLightMap.length=B,K.numSpotLightShadowsWithMaps=P,f.sunLength=F,f.directionalLength=O,f.pointLength=E,f.spotLength=M,f.rectAreaLength=_,f.hemiLength=C,f.numSunShadows=D,f.numDirectionalShadows=I,f.numPointShadows=A,f.numSpotShadows=V,f.numSpotMaps=B,K.version=aq++}function Y(G,H){let N=0,q=0,F=0,D=0,L=0,O=0,E=H.matrixWorldInverse;for(let M=0,_=G.length;M<_;M++){let C=G[M];if(C.isSunLight){let I=K.sun[N];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(E),N++}else if(C.isDirectionalLight){let I=K.directional[q];I.direction.setFromMatrixPosition(C.matrixWorld),Z.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(Z),I.direction.transformDirection(E),q++}else if(C.isSpotLight){let I=K.spot[D];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(C.matrixWorld),Z.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(Z),I.direction.transformDirection(E),D++}else if(C.isRectAreaLight){let I=K.rectArea[L];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),W.identity(),U.copy(C.matrixWorld),U.premultiply(E),W.extractRotation(U),I.halfWidth.set(C.width*0.5,0,0),I.halfHeight.set(0,C.height*0.5,0),I.halfWidth.applyMatrix4(W),I.halfHeight.applyMatrix4(W),L++}else if(C.isPointLight){let I=K.point[F];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),F++}else if(C.isHemisphereLight){let I=K.hemi[O];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(E),O++}}}return{setup:X,setupView:Y,state:K}}function qX(J){let Q=new tq(J),$=[],K=[],Z=[];function U(N){H.camera=N,$.length=0,K.length=0,Z.length=0}function W(N){if(N.isLightProbeGrid)Z.push(N);else $.push(N)}function X(N){K.push(N)}function Y(){Q.setup($),Z.sort((N,q)=>N.priority-q.priority||N.id-q.id)}function G(N){Q.setupView($,N)}let H={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:H,setupLights:Y,setupLightsView:G,pushLight:W,pushShadow:X}}function eq(J){let Q=new WeakMap;function $(Z,U=0){let W=Q.get(Z),X;if(W===void 0)X=new qX(J),Q.set(Z,[X]);else if(U>=W.length)X=new qX(J),W.push(X);else X=W[U];return X}function K(){Q=new WeakMap}return{get:$,dispose:K}}var J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`,$1=[new u(1,0,0),new u(-1,0,0),new u(0,1,0),new u(0,-1,0),new u(0,0,1),new u(0,0,-1)],K1=[new u(0,-1,0),new u(0,-1,0),new u(0,0,1),new u(0,0,-1),new u(0,-1,0),new u(0,-1,0)],OX=new FJ,c7=new u,cK=new u;function Z1(J,Q,$){let K=new U7,Z=new c0,U=new c0,W=new VJ,X=new AK,Y=new wK,G={},H=$.maxTextureSize,N={[X7]:cJ,[cJ]:X7,[k8]:k8},q=new F8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new c0},radius:{value:4}},vertexShader:J1,fragmentShader:Q1}),F=q.clone();F.defines.HORIZONTAL_PASS=1;let D=new uJ;D.setAttribute("position",new I8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new RJ(D,q),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=v7;let E=this.type;this.render=function(A,V,B){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(A.length===0)return;if(this.type===uU)g0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=v7;let P=J.getRenderTarget(),f=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),d=J.state;if(d.setBlending(F9),d.buffers.depth.getReversed()===!0)d.buffers.color.setClear(0,0,0,0);else d.buffers.color.setClear(1,1,1,1);d.buffers.depth.setTest(!0),d.setScissorTest(!1);let y=E!==this.type;if(y)V.traverse(function(b){if(b.material)if(Array.isArray(b.material))b.material.forEach((i)=>i.needsUpdate=!0);else b.material.needsUpdate=!0});for(let b=0,i=A.length;b<i;b++){let e=A[b],h=e.shadow;if(h===void 0){g0("WebGLShadowMap:",e,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;Z.copy(h.mapSize);let Q0=h.getFrameExtents();if(Z.multiply(Q0),U.copy(h.mapSize),Z.x>H||Z.y>H){if(Z.x>H)U.x=Math.floor(H/Q0.x),Z.x=U.x*Q0.x,h.mapSize.x=U.x;if(Z.y>H)U.y=Math.floor(H/Q0.y),Z.y=U.y*Q0.y,h.mapSize.y=U.y}let n=J.state.buffers.depth.getReversed();if(h.camera._reversedDepth=n,h.map===null||y===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===W7){if(e.isPointLight){g0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new $8(Z.x,Z.y,{format:R9,type:w8,minFilter:Q8,magFilter:Q8,generateMipmaps:!1}),h.map.texture.name=e.name+".shadowMap",h.map.depthTexture=new U9(Z.x,Z.y,A8),h.map.depthTexture.name=e.name+".shadowMapDepth",h.map.depthTexture.format=z9,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=xJ,h.map.depthTexture.magFilter=xJ}else{if(e.isPointLight)h.map=new CQ(Z.x),h.map.depthTexture=new DQ(Z.x,Z9);else h.map=new $8(Z.x,Z.y),h.map.depthTexture=new U9(Z.x,Z.y,Z9);if(h.map.depthTexture.name=e.name+".shadowMap",h.map.depthTexture.format=z9,this.type===v7)h.map.depthTexture.compareFunction=n?FK:DK,h.map.depthTexture.minFilter=Q8,h.map.depthTexture.magFilter=Q8;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=xJ,h.map.depthTexture.magFilter=xJ}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==Z.x||h.map.height!==Z.y))h.map.setSize(Z.x,Z.y);let t=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(e.isPointLight!==!0)h.updateMatrices(e,B);let C0=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:B.layers;for(let L0=0;L0<t;L0++){let v=h.getCamera(L0);if(e.isPointLight){let{camera:g,matrix:m}=h,K0=e.distance||g.far;if(K0!==g.far)g.far=K0,g.updateProjectionMatrix();c7.setFromMatrixPosition(e.matrixWorld),g.position.copy(c7),cK.copy(g.position),cK.add($1[L0]),g.up.copy(K1[L0]),g.lookAt(cK),g.updateMatrixWorld(),m.makeTranslation(-c7.x,-c7.y,-c7.z),OX.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),h._frustum.setFromProjectionMatrix(OX,g.coordinateSystem,g.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)J.setRenderTarget(h.map,L0),J.clear();else{if(L0===0)J.setRenderTarget(h.map),J.clear();let g=h.getViewport(L0);W.set(U.x*g.x,U.y*g.y,U.x*g.z,U.y*g.w),d.viewport(W)}K=h.getFrustum(L0),C(V,B,v,e,C0,this.type)}if(h.isPointLightShadow!==!0&&this.type===W7)M(h,B);h.needsUpdate=!1}E=this.type,O.needsUpdate=!1,J.setRenderTarget(P,f,S)};function M(A,V){let B=Q.update(L);if(q.defines.VSM_SAMPLES!==A.blurSamples)q.defines.VSM_SAMPLES=A.blurSamples,F.defines.VSM_SAMPLES=A.blurSamples,q.needsUpdate=!0,F.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new $8(Z.x,Z.y,{format:R9,type:w8});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);q.uniforms.shadow_pass.value=A.map.depthTexture,q.uniforms.resolution.value.set(A.map.width,A.map.height),q.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(V,null,B,q,L,null),F.uniforms.shadow_pass.value=A.mapPass.texture,F.uniforms.resolution.value.set(A.map.width,A.map.height),F.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(V,null,B,F,L,null)}function _(A,V,B,P){let f=null,S=B.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)f=S;else if(f=B.isPointLight===!0?Y:X,J.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let d=f.uuid,y=V.uuid,b=G[d];if(b===void 0)b={},G[d]=b;let i=b[y];if(i===void 0)i=f.clone(),b[y]=i,V.addEventListener("dispose",I);f=i}if(f.visible=V.visible,f.wireframe=V.wireframe,P===W7)f.side=V.shadowSide!==null?V.shadowSide:V.side;else f.side=V.shadowSide!==null?V.shadowSide:N[V.side];if(f.alphaMap=V.alphaMap,f.alphaTest=V.alphaToCoverage===!0?0.5:V.alphaTest,f.map=V.map,f.clipShadows=V.clipShadows,f.clippingPlanes=V.clippingPlanes,f.clipIntersection=V.clipIntersection,f.displacementMap=V.displacementMap,f.displacementScale=V.displacementScale,f.displacementBias=V.displacementBias,f.wireframeLinewidth=V.wireframeLinewidth,f.linewidth=V.linewidth,B.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let d=J.properties.get(f);d.light=B}return f}function C(A,V,B,P,f,S){if(A.visible===!1)return;if(A.layers.test(f)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&S===W7)&&(!A.frustumCulled||A.intersectsFrustum(K))){A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld);let b=Q.update(A),i=A.material;if(Array.isArray(i)){let e=b.groups;for(let h=0,Q0=e.length;h<Q0;h++){let n=e[h],t=i[n.materialIndex];if(t&&t.visible){let C0=_(A,t,P,S);A.onBeforeShadow(J,A,V,B,b,C0,n),J.renderBufferDirect(B,null,b,C0,A,n),A.onAfterShadow(J,A,V,B,b,C0,n)}}}else if(i.visible){let e=_(A,i,P,S);A.onBeforeShadow(J,A,V,B,b,e,null),J.renderBufferDirect(B,null,b,e,A,null),A.onAfterShadow(J,A,V,B,b,e,null)}}}let y=A.children;for(let b=0,i=y.length;b<i;b++)C(y[b],V,B,P,f,S)}function I(A){A.target.removeEventListener("dispose",I);for(let B in G){let P=G[B],f=A.target.uuid;if(f in P)P[f].dispose(),delete P[f]}}}function U1(J,Q){function $(){let w=!1,o=new VJ,Z0=null,Y0=new VJ(0,0,0,0);return{setMask:function(E0){if(Z0!==E0&&!w)J.colorMask(E0,E0,E0,E0),Z0=E0},setLocked:function(E0){w=E0},setClear:function(E0,M0,A0,H0,d0){if(d0===!0)E0*=H0,M0*=H0,A0*=H0;if(o.set(E0,M0,A0,H0),Y0.equals(o)===!1)J.clearColor(E0,M0,A0,H0),Y0.copy(o)},reset:function(){w=!1,Z0=null,Y0.set(-1,0,0,0)}}}function K(){let w=!1,o=!1,Z0=null,Y0=null,E0=null;return{setReversed:function(M0){if(o!==M0){let A0=Q.get("EXT_clip_control");if(M0)A0.clipControlEXT(A0.LOWER_LEFT_EXT,A0.ZERO_TO_ONE_EXT);else A0.clipControlEXT(A0.LOWER_LEFT_EXT,A0.NEGATIVE_ONE_TO_ONE_EXT);o=M0;let H0=E0;E0=null,this.setClear(H0)}},getReversed:function(){return o},setTest:function(M0){if(M0)W0(J.DEPTH_TEST);else b0(J.DEPTH_TEST)},setMask:function(M0){if(Z0!==M0&&!w)J.depthMask(M0),Z0=M0},setFunc:function(M0){if(o)M0=hW[M0];if(Y0!==M0){switch(M0){case GW:J.depthFunc(J.NEVER);break;case HW:J.depthFunc(J.ALWAYS);break;case NW:J.depthFunc(J.LESS);break;case M$:J.depthFunc(J.LEQUAL);break;case qW:J.depthFunc(J.EQUAL);break;case OW:J.depthFunc(J.GEQUAL);break;case DW:J.depthFunc(J.GREATER);break;case FW:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Y0=M0}},setLocked:function(M0){w=M0},setClear:function(M0){if(E0!==M0){if(E0=M0,o)M0=1-M0;J.clearDepth(M0)}},reset:function(){w=!1,Z0=null,Y0=null,E0=null,o=!1}}}function Z(){let w=!1,o=null,Z0=null,Y0=null,E0=null,M0=null,A0=null,H0=null,d0=null;return{setTest:function(v0){if(!w)if(v0)W0(J.STENCIL_TEST);else b0(J.STENCIL_TEST)},setMask:function(v0){if(o!==v0&&!w)J.stencilMask(v0),o=v0},setFunc:function(v0,z0,i0){if(Z0!==v0||Y0!==z0||E0!==i0)J.stencilFunc(v0,z0,i0),Z0=v0,Y0=z0,E0=i0},setOp:function(v0,z0,i0){if(M0!==v0||A0!==z0||H0!==i0)J.stencilOp(v0,z0,i0),M0=v0,A0=z0,H0=i0},setLocked:function(v0){w=v0},setClear:function(v0){if(d0!==v0)J.clearStencil(v0),d0=v0},reset:function(){w=!1,o=null,Z0=null,Y0=null,E0=null,M0=null,A0=null,H0=null,d0=null}}}let U=new $,W=new K,X=new Z,Y={},G=new WeakMap,H={},N={},q={},F=new WeakMap,D=[],L=null,O=!1,E=null,M=null,_=null,C=null,I=null,A=null,V=null,B=new l0(0,0,0),P=0,f=!1,S=null,d=null,y=null,b=null,i=null,e=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,Q0=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)Q0=parseFloat(/^WebGL (\d)/.exec(n)[1]),h=Q0>=1;else if(n.indexOf("OpenGL ES")!==-1)Q0=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),h=Q0>=2;let t=null,C0={},L0=J.getParameter(J.SCISSOR_BOX),v=J.getParameter(J.VIEWPORT),g=new VJ().fromArray(L0),m=new VJ().fromArray(v);function K0(w,o,Z0,Y0){let E0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(w,M0),J.texParameteri(w,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(w,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let A0=0;A0<Z0;A0++)if(w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texImage3D(o,0,J.RGBA,1,1,Y0,0,J.RGBA,J.UNSIGNED_BYTE,E0);else J.texImage2D(o+A0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,E0);return M0}let $0={};$0[J.TEXTURE_2D]=K0(J.TEXTURE_2D,J.TEXTURE_2D,1),$0[J.TEXTURE_CUBE_MAP]=K0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),$0[J.TEXTURE_2D_ARRAY]=K0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),$0[J.TEXTURE_3D]=K0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),W.setClear(1),X.setClear(0),W0(J.DEPTH_TEST),W.setFunc(M$),UJ(!1),HJ(V$),W0(J.CULL_FACE),KJ(F9);function W0(w){if(H[w]!==!0)J.enable(w),H[w]=!0}function b0(w){if(H[w]!==!1)J.disable(w),H[w]=!1}function F0(w,o){if(w===J.FRAMEBUFFER){if(q[J.DRAW_FRAMEBUFFER]===o&&q[J.READ_FRAMEBUFFER]===o)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,o),q[J.DRAW_FRAMEBUFFER]=o,q[J.READ_FRAMEBUFFER]=o,!0}if(q[w]===o)return!1;return J.bindFramebuffer(w,o),q[w]=o,!0}function V0(w){if(w===J.FRAMEBUFFER)w=J.DRAW_FRAMEBUFFER;return q[w]||null}function s0(w,o){let Z0=D,Y0=!1;if(w){if(Z0=F.get(o),Z0===void 0)Z0=[],F.set(o,Z0);let E0=w.textures;if(Z0.length!==E0.length||Z0[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,A0=E0.length;M0<A0;M0++)Z0[M0]=J.COLOR_ATTACHMENT0+M0;Z0.length=E0.length,Y0=!0}}else if(Z0[0]!==J.BACK)Z0[0]=J.BACK,Y0=!0;if(Y0)J.drawBuffers(Z0)}function f0(w){if(L!==w)return J.useProgram(w),L=w,!0;return!1}let T0={[Y7]:J.FUNC_ADD,[dU]:J.FUNC_SUBTRACT,[cU]:J.FUNC_REVERSE_SUBTRACT};T0[nU]=J.MIN,T0[sU]=J.MAX;let m0={[iU]:J.ZERO,[oU]:J.ONE,[aU]:J.SRC_COLOR,[tU]:J.SRC_ALPHA,[ZW]:J.SRC_ALPHA_SATURATE,[$W]:J.DST_COLOR,[JW]:J.DST_ALPHA,[rU]:J.ONE_MINUS_SRC_COLOR,[eU]:J.ONE_MINUS_SRC_ALPHA,[KW]:J.ONE_MINUS_DST_COLOR,[QW]:J.ONE_MINUS_DST_ALPHA,[UW]:J.CONSTANT_COLOR,[WW]:J.ONE_MINUS_CONSTANT_COLOR,[XW]:J.CONSTANT_ALPHA,[YW]:J.ONE_MINUS_CONSTANT_ALPHA};function KJ(w,o,Z0,Y0,E0,M0,A0,H0,d0,v0){if(w===F9){if(O===!0)b0(J.BLEND),O=!1;return}if(O===!1)W0(J.BLEND),O=!0;if(w!==lU){if(w!==E||v0!==f){if(M!==Y7||I!==Y7)J.blendEquation(J.FUNC_ADD),M=Y7,I=Y7;if(v0)switch(w){case f7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case E$:J.blendFunc(J.ONE,J.ONE);break;case z$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case R$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:x0("WebGLState: Invalid blending: ",w);break}else switch(w){case f7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case E$:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case z$:x0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case R$:x0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:x0("WebGLState: Invalid blending: ",w);break}_=null,C=null,A=null,V=null,B.set(0,0,0),P=0,E=w,f=v0}return}if(E0=E0||o,M0=M0||Z0,A0=A0||Y0,o!==M||E0!==I)J.blendEquationSeparate(T0[o],T0[E0]),M=o,I=E0;if(Z0!==_||Y0!==C||M0!==A||A0!==V)J.blendFuncSeparate(m0[Z0],m0[Y0],m0[M0],m0[A0]),_=Z0,C=Y0,A=M0,V=A0;if(H0.equals(B)===!1||d0!==P)J.blendColor(H0.r,H0.g,H0.b,d0),B.copy(H0),P=d0;E=w,f=!1}function OJ(w,o){w.side===k8?b0(J.CULL_FACE):W0(J.CULL_FACE);let Z0=w.side===cJ;if(o)Z0=!Z0;UJ(Z0),w.blending===f7&&w.transparent===!1?KJ(F9):KJ(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),W.setFunc(w.depthFunc),W.setTest(w.depthTest),W.setMask(w.depthWrite),U.setMask(w.colorWrite);let Y0=w.stencilWrite;if(X.setTest(Y0),Y0)X.setMask(w.stencilWriteMask),X.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),X.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass);LJ(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?W0(J.SAMPLE_ALPHA_TO_COVERAGE):b0(J.SAMPLE_ALPHA_TO_COVERAGE)}function UJ(w){if(S!==w){if(w)J.frontFace(J.CW);else J.frontFace(J.CCW);S=w}}function HJ(w){if(w!==pU){if(W0(J.CULL_FACE),w!==d)if(w===V$)J.cullFace(J.BACK);else if(w===mU)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else b0(J.CULL_FACE);d=w}function IJ(w){if(w!==y){if(h)J.lineWidth(w);y=w}}function LJ(w,o,Z0){if(w){if(W0(J.POLYGON_OFFSET_FILL),b!==o||i!==Z0){if(b=o,i=Z0,W.getReversed())o=-o,Z0=-Z0;J.polygonOffset(o,Z0)}}else b0(J.POLYGON_OFFSET_FILL)}function wJ(w){if(w)W0(J.SCISSOR_TEST);else b0(J.SCISSOR_TEST)}function j(w){if(w===void 0)w=J.TEXTURE0+e-1;if(t!==w)J.activeTexture(w),t=w}function vJ(w,o,Z0){if(Z0===void 0)if(t===null)Z0=J.TEXTURE0+e-1;else Z0=t;let Y0=C0[Z0];if(Y0===void 0)Y0={type:void 0,texture:void 0},C0[Z0]=Y0;if(Y0.type!==w||Y0.texture!==o){if(t!==Z0)J.activeTexture(Z0),t=Z0;J.bindTexture(w,o||$0[w]),Y0.type=w,Y0.texture=o}}function QJ(){let w=C0[t];if(w!==void 0&&w.type!==void 0)J.bindTexture(w.type,null),w.type=void 0,w.texture=void 0}function EJ(){try{J.compressedTexImage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function a(){try{J.compressedTexImage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function _0(){try{J.texSubImage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function q0(){try{J.texSubImage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function I0(){try{J.compressedTexSubImage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function r0(){try{J.compressedTexSubImage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function k(){try{J.texStorage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function z(){try{J.texStorage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function x(){try{J.texImage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function U0(){try{J.texImage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function J0(w){if(N[w]!==void 0)return N[w];else return J.getParameter(w)}function X0(w,o){if(N[w]!==o)J.pixelStorei(w,o),N[w]=o}function G0(w){if(g.equals(w)===!1)J.scissor(w.x,w.y,w.z,w.w),g.copy(w)}function s(w){if(m.equals(w)===!1)J.viewport(w.x,w.y,w.z,w.w),m.copy(w)}function r(w,o){let Z0=G.get(o);if(Z0===void 0)Z0=new WeakMap,G.set(o,Z0);let Y0=Z0.get(w);if(Y0===void 0)Y0=J.getUniformBlockIndex(o,w.name),J.uniformBlockBinding(o,Y0,Y0),Z0.set(w,Y0)}function N0(w,o,Z0){let E0=G.get(o).get(w);if(Y[E0]!==Z0)J.bindBufferBase(J.UNIFORM_BUFFER,E0,Z0),Y[E0]=Z0}function y0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),W.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),H={},N={},t=null,C0={},q={},Y={},F=new WeakMap,D=[],L=null,O=!1,E=null,M=null,_=null,C=null,I=null,A=null,V=null,B=new l0(0,0,0),P=0,f=!1,S=null,d=null,y=null,b=null,i=null,g.set(0,0,J.canvas.width,J.canvas.height),m.set(0,0,J.canvas.width,J.canvas.height),U.reset(),W.reset(),X.reset()}return{buffers:{color:U,depth:W,stencil:X},enable:W0,disable:b0,bindFramebuffer:F0,getBoundFramebuffer:V0,drawBuffers:s0,useProgram:f0,setBlending:KJ,setMaterial:OJ,setFlipSided:UJ,setCullFace:HJ,setLineWidth:IJ,setPolygonOffset:LJ,setScissorTest:wJ,activeTexture:j,bindTexture:vJ,unbindTexture:QJ,compressedTexImage2D:EJ,compressedTexImage3D:a,texImage2D:x,texImage3D:U0,pixelStorei:X0,getParameter:J0,updateUBOMapping:r,uniformBlockBinding:N0,texStorage2D:k,texStorage3D:z,texSubImage2D:_0,texSubImage3D:q0,compressedTexSubImage2D:I0,compressedTexSubImage3D:r0,scissor:G0,viewport:s,reset:y0}}function W1(J,Q,$,K,Z,U,W){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),G=new c0,H=new WeakMap,N=new Set,q,F=new WeakMap,D=new Set,L=new FinalizationRegistry((k)=>D.delete(k)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(k){}function E(k,z){return O?new OffscreenCanvas(k,z):K7("canvas")}function M(k,z,x){let U0=1,J0=r0(k);if(J0.width>x||J0.height>x)U0=x/Math.max(J0.width,J0.height);if(U0<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let X0=Math.floor(U0*J0.width),G0=Math.floor(U0*J0.height);if(q===void 0)q=E(X0,G0);let s=z?E(X0,G0):q;return s.width=X0,s.height=G0,s.getContext("2d").drawImage(k,0,0,X0,G0),g0("WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+X0+"x"+G0+")."),s}else{if("data"in k)g0("WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return k}return k}function _(k){if(k.type===A8&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return k.generateMipmaps}function C(k){J.generateMipmap(k)}function I(k){if(k.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(k.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(k,z,x,U0,J0,X0=!1){if(k!==null){if(J[k]!==void 0)return J[k];g0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let G0;if(U0){if(G0=Q.get("EXT_texture_norm16"),!G0)g0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let s=z;if(z===J.RED){if(x===J.FLOAT)s=J.R32F;if(x===J.HALF_FLOAT)s=J.R16F;if(x===J.UNSIGNED_BYTE)s=J.R8;if(x===J.UNSIGNED_SHORT&&G0)s=G0.R16_EXT;if(x===J.SHORT&&G0)s=G0.R16_SNORM_EXT}if(z===J.RED_INTEGER){if(x===J.UNSIGNED_BYTE)s=J.R8UI;if(x===J.UNSIGNED_SHORT)s=J.R16UI;if(x===J.UNSIGNED_INT)s=J.R32UI;if(x===J.BYTE)s=J.R8I;if(x===J.SHORT)s=J.R16I;if(x===J.INT)s=J.R32I}if(z===J.RG){if(x===J.FLOAT)s=J.RG32F;if(x===J.HALF_FLOAT)s=J.RG16F;if(x===J.UNSIGNED_BYTE)s=J.RG8;if(x===J.UNSIGNED_SHORT&&G0)s=G0.RG16_EXT;if(x===J.SHORT&&G0)s=G0.RG16_SNORM_EXT}if(z===J.RG_INTEGER){if(x===J.UNSIGNED_BYTE)s=J.RG8UI;if(x===J.UNSIGNED_SHORT)s=J.RG16UI;if(x===J.UNSIGNED_INT)s=J.RG32UI;if(x===J.BYTE)s=J.RG8I;if(x===J.SHORT)s=J.RG16I;if(x===J.INT)s=J.RG32I}if(z===J.RGB_INTEGER){if(x===J.UNSIGNED_BYTE)s=J.RGB8UI;if(x===J.UNSIGNED_SHORT)s=J.RGB16UI;if(x===J.UNSIGNED_INT)s=J.RGB32UI;if(x===J.BYTE)s=J.RGB8I;if(x===J.SHORT)s=J.RGB16I;if(x===J.INT)s=J.RGB32I}if(z===J.RGBA_INTEGER){if(x===J.UNSIGNED_BYTE)s=J.RGBA8UI;if(x===J.UNSIGNED_SHORT)s=J.RGBA16UI;if(x===J.UNSIGNED_INT)s=J.RGBA32UI;if(x===J.BYTE)s=J.RGBA8I;if(x===J.SHORT)s=J.RGBA16I;if(x===J.INT)s=J.RGBA32I}if(z===J.RGB){if(x===J.UNSIGNED_SHORT&&G0)s=G0.RGB16_EXT;if(x===J.SHORT&&G0)s=G0.RGB16_SNORM_EXT;if(x===J.UNSIGNED_INT_5_9_9_9_REV)s=J.RGB9_E5;if(x===J.UNSIGNED_INT_10F_11F_11F_REV)s=J.R11F_G11F_B10F}if(z===J.RGBA){let r=X0?OK:e0.getTransfer(J0);if(x===J.FLOAT)s=J.RGBA32F;if(x===J.HALF_FLOAT)s=J.RGBA16F;if(x===J.UNSIGNED_BYTE)s=r===GJ?J.SRGB8_ALPHA8:J.RGBA8;if(x===J.UNSIGNED_SHORT&&G0)s=G0.RGBA16_EXT;if(x===J.SHORT&&G0)s=G0.RGBA16_SNORM_EXT;if(x===J.UNSIGNED_SHORT_4_4_4_4)s=J.RGBA4;if(x===J.UNSIGNED_SHORT_5_5_5_1)s=J.RGB5_A1}if(s===J.R16F||s===J.R32F||s===J.RG16F||s===J.RG32F||s===J.RGBA16F||s===J.RGBA32F)Q.get("EXT_color_buffer_float");return s}function V(k,z){let x;if(k){if(z===null||z===Z9||z===E9)x=J.DEPTH24_STENCIL8;else if(z===A8)x=J.DEPTH32F_STENCIL8;else if(z===h7)x=J.DEPTH24_STENCIL8,g0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(z===null||z===Z9||z===E9)x=J.DEPTH_COMPONENT24;else if(z===A8)x=J.DEPTH_COMPONENT32F;else if(z===h7)x=J.DEPTH_COMPONENT16;return x}function B(k,z){if(_(k)===!0||k.isFramebufferTexture&&k.minFilter!==xJ&&k.minFilter!==Q8)return Math.log2(Math.max(z.width,z.height))+1;else if(k.mipmaps.length>0)return k.mipmaps.length;else if(k.isCompressedTexture&&Array.isArray(k.image))return z.mipmaps.length;else return 1}function P(k){let z=new WeakRef(k);K.get(k).__ref=z,D.add(z),L.register(k,z,z)}function f(k){let z=K.get(k).__ref;if(z===void 0)return;D.delete(z),L.unregister(z)}function S(k){y(k.target)}function d(k){b(k.target)}function y(k){if(k.removeEventListener("dispose",S),f(k),e(k),k.isVideoTexture)H.delete(k);if(k.isHTMLTexture)N.delete(k)}function b(k){k.removeEventListener("dispose",d),f(k),Q0(k)}function i(){for(let k of D){let z=k.deref();if(z===void 0)continue;if(z.isRenderTarget===!0)b(z);else y(z)}D.clear(),N.clear()}function e(k){let z=K.get(k);if(z.__webglInit===void 0)return;let x=k.source,U0=F.get(x);if(U0){let J0=U0[z.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)h(k);if(Object.keys(U0).length===0)F.delete(x)}K.remove(k)}function h(k){let z=K.get(k);J.deleteTexture(z.__webglTexture);let x=k.source,U0=F.get(x);delete U0[z.__cacheKey],W.memory.textures--}function Q0(k){let z=K.get(k);if(z.__depthDisposeCallback)z.__depthDisposeCallback();let x=k.depthTexture;if(x&&x.renderTarget===k)y(x);if(k.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(z.__webglFramebuffer[J0]))for(let X0=0;X0<z.__webglFramebuffer[J0].length;X0++)J.deleteFramebuffer(z.__webglFramebuffer[J0][X0]);else J.deleteFramebuffer(z.__webglFramebuffer[J0]);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer[J0])}else{if(Array.isArray(z.__webglFramebuffer))for(let J0=0;J0<z.__webglFramebuffer.length;J0++)J.deleteFramebuffer(z.__webglFramebuffer[J0]);else J.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer);if(z.__webglMultisampledFramebuffer)J.deleteFramebuffer(z.__webglMultisampledFramebuffer);if(z.__webglColorRenderbuffer){for(let J0=0;J0<z.__webglColorRenderbuffer.length;J0++)if(z.__webglColorRenderbuffer[J0])J.deleteRenderbuffer(z.__webglColorRenderbuffer[J0])}if(z.__webglDepthRenderbuffer)J.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let U0=k.textures;for(let J0=0,X0=U0.length;J0<X0;J0++){let G0=K.get(U0[J0]);if(G0.__webglTexture)J.deleteTexture(G0.__webglTexture),W.memory.textures--;K.remove(U0[J0])}K.remove(k)}let n=0;function t(){n=0}function C0(){return n}function L0(k){n=k}function v(){let k=n;if(k>=Z.maxTextures)g0("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+Z.maxTextures);return n+=1,k}function g(k){let z=[];return z.push(k.wrapS),z.push(k.wrapT),z.push(k.wrapR||0),z.push(k.magFilter),z.push(k.minFilter),z.push(k.anisotropy),z.push(k.internalFormat),z.push(k.format),z.push(k.type),z.push(k.generateMipmaps),z.push(k.mipmapsAutoUpdate),z.push(k.premultiplyAlpha),z.push(k.flipY),z.push(k.unpackAlignment),z.push(k.colorSpace),z.join()}function m(k,z){let x=K.get(k);if(k.isVideoTexture)q0(k);if(k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&x.__version!==k.version){let U0=k.image;if(U0===null)g0("WebGLRenderer: Texture marked for update but no image data found.");else if(U0.complete===!1)g0("WebGLRenderer: Texture marked for update but image is incomplete");else{KJ(x,k,z);return}}else if(k.isExternalTexture)x.__webglTexture=k.sourceTexture?k.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,x.__webglTexture,J.TEXTURE0+z)}function K0(k,z){let x=K.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&x.__version!==k.version){KJ(x,k,z);return}else if(k.isExternalTexture)x.__webglTexture=k.sourceTexture?k.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,x.__webglTexture,J.TEXTURE0+z)}function $0(k,z){let x=K.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&x.__version!==k.version){KJ(x,k,z);return}$.bindTexture(J.TEXTURE_3D,x.__webglTexture,J.TEXTURE0+z)}function W0(k,z){let x=K.get(k);if(k.version>0&&x.__version!==k.version){OJ(x,k,z);return}$.bindTexture(J.TEXTURE_CUBE_MAP,x.__webglTexture,J.TEXTURE0+z)}let b0={[u8]:J.REPEAT,[s6]:J.CLAMP_TO_EDGE,[RW]:J.MIRRORED_REPEAT},F0={[xJ]:J.NEAREST,[i6]:J.NEAREST_MIPMAP_NEAREST,[w$]:J.NEAREST_MIPMAP_LINEAR,[Q8]:J.LINEAR,[MW]:J.LINEAR_MIPMAP_NEAREST,[G7]:J.LINEAR_MIPMAP_LINEAR},V0={[PW]:J.NEVER,[VK]:J.ALWAYS,[TW]:J.LESS,[DK]:J.LEQUAL,[SW]:J.EQUAL,[FK]:J.GEQUAL,[jW]:J.GREATER,[vW]:J.NOTEQUAL};function s0(k,z){let{magFilter:x,minFilter:U0}=z;if(z.type===A8&&z.format!==z9&&z.format!==d8&&Q.has("OES_texture_float_linear")===!1){if(x!==xJ||U0!==xJ&&U0!==i6)C8("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");x=xJ,U0=U0!==xJ&&U0!==Q8&&z.mipmaps.length>0?i6:xJ}if(J.texParameteri(k,J.TEXTURE_WRAP_S,b0[z.wrapS]),J.texParameteri(k,J.TEXTURE_WRAP_T,b0[z.wrapT]),k===J.TEXTURE_3D||k===J.TEXTURE_2D_ARRAY)J.texParameteri(k,J.TEXTURE_WRAP_R,b0[z.wrapR]);if(J.texParameteri(k,J.TEXTURE_MAG_FILTER,F0[x]),J.texParameteri(k,J.TEXTURE_MIN_FILTER,F0[U0]),z.compareFunction)J.texParameteri(k,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(k,J.TEXTURE_COMPARE_FUNC,V0[z.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===xJ)return;if(z.minFilter!==w$&&z.minFilter!==G7)return;if(z.type===A8&&Q.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||K.get(z).__currentAnisotropy){let J0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(k,J0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,Z.getMaxAnisotropy())),K.get(z).__currentAnisotropy=z.anisotropy}}}function f0(k,z){let x=!1;if(k.__webglInit===void 0)k.__webglInit=!0,z.addEventListener("dispose",S),P(z);let U0=z.source,J0=F.get(U0);if(J0===void 0)J0={},F.set(U0,J0);let X0=g(z);if(X0!==k.__cacheKey){if(J0[X0]===void 0)J0[X0]={texture:J.createTexture(),usedTimes:0},W.memory.textures++,x=!0;J0[X0].usedTimes++;let G0=J0[k.__cacheKey];if(G0!==void 0){if(J0[k.__cacheKey].usedTimes--,G0.usedTimes===0)h(z)}k.__cacheKey=X0,k.__webglTexture=J0[X0].texture}return x}function T0(k,z,x){return Math.floor(Math.floor(k/x)/z)}function m0(k,z,x,U0){let X0=k.updateRanges;if(X0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,z.width,z.height,x,U0,z.data);else{X0.sort((y0,w)=>y0.start-w.start);let G0=0;for(let y0=1;y0<X0.length;y0++){let w=X0[G0],o=X0[y0],Z0=w.start+w.count,Y0=T0(o.start,z.width,4),E0=T0(w.start,z.width,4);if(o.start<=Z0+1&&Y0===E0&&T0(o.start+o.count-1,z.width,4)===Y0)w.count=Math.max(w.count,o.start+o.count-w.start);else++G0,X0[G0]=o}X0.length=G0+1;let s=$.getParameter(J.UNPACK_ROW_LENGTH),r=$.getParameter(J.UNPACK_SKIP_PIXELS),N0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,z.width);for(let y0=0,w=X0.length;y0<w;y0++){let o=X0[y0],Z0=Math.floor(o.start/4),Y0=Math.ceil(o.count/4),E0=Z0%z.width,M0=Math.floor(Z0/z.width),A0=Y0,H0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,E0),$.pixelStorei(J.UNPACK_SKIP_ROWS,M0),$.texSubImage2D(J.TEXTURE_2D,0,E0,M0,A0,1,x,U0,z.data)}k.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,s),$.pixelStorei(J.UNPACK_SKIP_PIXELS,r),$.pixelStorei(J.UNPACK_SKIP_ROWS,N0)}}function KJ(k,z,x){let U0=J.TEXTURE_2D;if(z.isDataArrayTexture||z.isCompressedArrayTexture)U0=J.TEXTURE_2D_ARRAY;if(z.isData3DTexture)U0=J.TEXTURE_3D;let J0=f0(k,z),X0=z.source;$.bindTexture(U0,k.__webglTexture,J.TEXTURE0+x);let G0=K.get(X0);if(X0.version!==G0.__version||J0===!0){if($.activeTexture(J.TEXTURE0+x),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let H0=e0.getPrimaries(e0.workingColorSpace),d0=z.colorSpace===M9?null:e0.getPrimaries(z.colorSpace),v0=z.colorSpace===M9||H0===d0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,v0)}$.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment);let r=M(z.image,!1,Z.maxTextureSize);r=I0(z,r);let N0=U.convert(z.format,z.colorSpace),y0=U.convert(z.type),w=A(z.internalFormat,N0,y0,z.normalized,z.colorSpace,z.isVideoTexture);s0(U0,z);let o,Z0=z.mipmaps,Y0=z.isVideoTexture!==!0,E0=G0.__version===void 0||J0===!0,M0=X0.dataReady,A0=B(z,r);if(z.isDepthTexture){if(w=V(z.format===d8,z.type),E0)if(Y0)$.texStorage2D(J.TEXTURE_2D,1,w,r.width,r.height);else $.texImage2D(J.TEXTURE_2D,0,w,r.width,r.height,0,N0,y0,null)}else if(z.isDataTexture)if(Z0.length>0){if(Y0&&E0)$.texStorage2D(J.TEXTURE_2D,A0,w,Z0[0].width,Z0[0].height);for(let H0=0,d0=Z0.length;H0<d0;H0++)if(o=Z0[H0],Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,o.width,o.height,N0,y0,o.data)}else $.texImage2D(J.TEXTURE_2D,H0,w,o.width,o.height,0,N0,y0,o.data);z.generateMipmaps=!1}else if(Y0){if(E0)$.texStorage2D(J.TEXTURE_2D,A0,w,r.width,r.height);if(M0)m0(z,r,N0,y0)}else $.texImage2D(J.TEXTURE_2D,0,w,r.width,r.height,0,N0,y0,r.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){if(Y0&&E0)$.texStorage3D(J.TEXTURE_2D_ARRAY,A0,w,Z0[0].width,Z0[0].height,r.depth);for(let H0=0,d0=Z0.length;H0<d0;H0++)if(o=Z0[H0],z.format!==l8)if(N0!==null)if(Y0){if(M0)if(z.layerUpdates.size>0){let v0=lK(o.width,o.height,z.format,z.type);for(let z0 of z.layerUpdates){let i0=o.data.subarray(z0*v0/o.data.BYTES_PER_ELEMENT,(z0+1)*v0/o.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,z0,o.width,o.height,1,N0,i0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,o.width,o.height,r.depth,N0,o.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,H0,w,o.width,o.height,r.depth,0,o.data,0,0);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(M0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,o.width,o.height,r.depth,N0,y0,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,H0,w,o.width,o.height,r.depth,0,N0,y0,o.data);if(z.layerUpdates.size>0)z.clearLayerUpdates()}else{if(Y0&&E0)$.texStorage2D(J.TEXTURE_2D,A0,w,Z0[0].width,Z0[0].height);for(let H0=0,d0=Z0.length;H0<d0;H0++)if(o=Z0[H0],z.format!==l8)if(N0!==null)if(Y0){if(M0)$.compressedTexSubImage2D(J.TEXTURE_2D,H0,0,0,o.width,o.height,N0,o.data)}else $.compressedTexImage2D(J.TEXTURE_2D,H0,w,o.width,o.height,0,o.data);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,o.width,o.height,N0,y0,o.data)}else $.texImage2D(J.TEXTURE_2D,H0,w,o.width,o.height,0,N0,y0,o.data)}else if(z.isDataArrayTexture)if(Y0){if(E0)$.texStorage3D(J.TEXTURE_2D_ARRAY,A0,w,r.width,r.height,r.depth);if(M0)if(z.layerUpdates.size>0){let H0=lK(r.width,r.height,z.format,z.type);for(let d0 of z.layerUpdates){let v0=r.data.subarray(d0*H0/r.data.BYTES_PER_ELEMENT,(d0+1)*H0/r.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,d0,r.width,r.height,1,N0,y0,v0)}z.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,N0,y0,r.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,w,r.width,r.height,r.depth,0,N0,y0,r.data);else if(z.isData3DTexture)if(Y0){if(E0)$.texStorage3D(J.TEXTURE_3D,A0,w,r.width,r.height,r.depth);if(M0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,N0,y0,r.data)}else $.texImage3D(J.TEXTURE_3D,0,w,r.width,r.height,r.depth,0,N0,y0,r.data);else if(z.isFramebufferTexture){if(E0)if(Y0)$.texStorage2D(J.TEXTURE_2D,A0,w,r.width,r.height);else{let{width:H0,height:d0}=r;for(let v0=0;v0<A0;v0++)$.texImage2D(J.TEXTURE_2D,v0,w,H0,d0,0,N0,y0,null),H0>>=1,d0>>=1}}else if(z.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let H0=J.canvas;if(H0.getAttribute("content")!=="drawable")H0.setAttribute("content","drawable");if(!r.hasAttribute("drawable"))r.setAttribute("drawable","");if(r.parentNode!==H0){H0.appendChild(r),N.add(z),H0.onpaint=(i0)=>{let BJ=i0.changedElements;for(let aJ of N)if(BJ.includes(aJ.image))aJ.needsUpdate=!0},H0.requestPaint();return}let d0;try{d0=H0.getElementImageDefaultSize(r)}catch(i0){if(i0.name!=="InvalidStateError")throw i0;H0.requestPaint();return}let v0=Math.ceil(d0.width),z0=Math.ceil(d0.height);if(v0===0||z0===0)return;if(E0||k.__width!==v0||k.__height!==z0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,v0,z0,0,J.RGBA,J.UNSIGNED_BYTE,null),k.__width=v0,k.__height=z0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,r,{width:v0,height:z0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(Z0.length>0){if(Y0&&E0){let H0=r0(Z0[0]);$.texStorage2D(J.TEXTURE_2D,A0,w,H0.width,H0.height)}for(let H0=0,d0=Z0.length;H0<d0;H0++)if(o=Z0[H0],Y0){if(M0)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,N0,y0,o)}else $.texImage2D(J.TEXTURE_2D,H0,w,N0,y0,o);z.generateMipmaps=!1}else if(Y0){if(E0){let H0=r0(r);$.texStorage2D(J.TEXTURE_2D,A0,w,H0.width,H0.height)}if(M0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,N0,y0,r)}else $.texImage2D(J.TEXTURE_2D,0,w,N0,y0,r);if(_(z)&&z.mipmapsAutoUpdate===!0)C(U0);if(G0.__version=X0.version,z.onUpdate)z.onUpdate(z)}k.__version=z.version}function OJ(k,z,x){if(z.image.length!==6)return;let U0=f0(k,z),J0=z.source;$.bindTexture(J.TEXTURE_CUBE_MAP,k.__webglTexture,J.TEXTURE0+x);let X0=K.get(J0);if(J0.version!==X0.__version||U0===!0){$.activeTexture(J.TEXTURE0+x);let G0=e0.getPrimaries(e0.workingColorSpace),s=z.colorSpace===M9?null:e0.getPrimaries(z.colorSpace),r=z.colorSpace===M9||G0===s?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,r);let N0=z.isCompressedTexture||z.image[0].isCompressedTexture,y0=z.image[0]&&z.image[0].isDataTexture,w=[];for(let z0=0;z0<6;z0++){if(!N0&&!y0)w[z0]=M(z.image[z0],!0,Z.maxCubemapSize);else w[z0]=y0?z.image[z0].image:z.image[z0];w[z0]=I0(z,w[z0])}let o=w[0],Z0=U.convert(z.format,z.colorSpace),Y0=U.convert(z.type),E0=A(z.internalFormat,Z0,Y0,z.normalized,z.colorSpace),M0=z.isVideoTexture!==!0,A0=X0.__version===void 0||U0===!0,H0=J0.dataReady,d0=B(z,o);s0(J.TEXTURE_CUBE_MAP,z);let v0;if(z.isDepthTexture){if(E0=V(z.format===d8,z.type),A0)if(M0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,E0,o.width,o.height);else for(let z0=0;z0<6;z0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,0,E0,o.width,o.height,0,Z0,Y0,null)}else if(N0){if(M0&&A0)$.texStorage2D(J.TEXTURE_CUBE_MAP,d0,E0,o.width,o.height);for(let z0=0;z0<6;z0++){v0=w[z0].mipmaps;for(let i0=0;i0<v0.length;i0++){let BJ=v0[i0];if(z.format!==l8)if(Z0!==null)if(M0){if(H0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,i0,0,0,BJ.width,BJ.height,Z0,BJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,i0,E0,BJ.width,BJ.height,0,BJ.data);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(M0){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,i0,0,0,BJ.width,BJ.height,Z0,Y0,BJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,i0,E0,BJ.width,BJ.height,0,Z0,Y0,BJ.data)}}}else{if(v0=z.mipmaps,M0&&A0){if(v0.length>0)d0++;let z0=r0(w[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,d0,E0,z0.width,z0.height)}for(let z0=0;z0<6;z0++)if(y0){if(M0){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,0,0,0,w[z0].width,w[z0].height,Z0,Y0,w[z0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,0,E0,w[z0].width,w[z0].height,0,Z0,Y0,w[z0].data);for(let i0=0;i0<v0.length;i0++){let aJ=v0[i0].image[z0].image;if(M0){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,i0+1,0,0,aJ.width,aJ.height,Z0,Y0,aJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,i0+1,E0,aJ.width,aJ.height,0,Z0,Y0,aJ.data)}}else{if(M0){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,0,0,0,Z0,Y0,w[z0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,0,E0,Z0,Y0,w[z0]);for(let i0=0;i0<v0.length;i0++){let BJ=v0[i0];if(M0){if(H0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,i0+1,0,0,Z0,Y0,BJ.image[z0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,i0+1,E0,Z0,Y0,BJ.image[z0])}}}if(_(z)&&z.mipmapsAutoUpdate===!0)C(J.TEXTURE_CUBE_MAP);if(X0.__version=J0.version,z.onUpdate)z.onUpdate(z)}k.__version=z.version}function UJ(k,z,x,U0,J0,X0){let G0=U.convert(x.format,x.colorSpace),s=U.convert(x.type),r=A(x.internalFormat,G0,s,x.normalized,x.colorSpace),N0=K.get(z),y0=K.get(x);if(y0.__renderTarget=z,!N0.__hasExternalTextures){let w=Math.max(1,z.width>>X0),o=Math.max(1,z.height>>X0);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)$.texImage3D(J0,X0,r,w,o,z.depth,0,G0,s,null);else $.texImage2D(J0,X0,r,w,o,0,G0,s,null)}if($.bindFramebuffer(J.FRAMEBUFFER,k),_0(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,J0,y0.__webglTexture,0,a(z));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,U0,J0,y0.__webglTexture,X0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function HJ(k,z,x){if(J.bindRenderbuffer(J.RENDERBUFFER,k),z.depthBuffer){let U0=z.depthTexture,J0=U0&&U0.isDepthTexture?U0.type:null,X0=V(z.stencilBuffer,J0),G0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(_0(z))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a(z),X0,z.width,z.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,a(z),X0,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,X0,z.width,z.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,G0,J.RENDERBUFFER,k)}else{let U0=z.textures;for(let J0=0;J0<U0.length;J0++){let X0=U0[J0],G0=U.convert(X0.format,X0.colorSpace),s=U.convert(X0.type),r=A(X0.internalFormat,G0,s,X0.normalized,X0.colorSpace);if(_0(z))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a(z),r,z.width,z.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,a(z),r,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,r,z.width,z.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function IJ(k,z,x){let U0=z.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,k),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J0=K.get(z.depthTexture);J0.__renderTarget=z;let X0=U0?z.depthTexture.image[0]:z.depthTexture.image;if(!J0.__webglTexture||X0.width!==z.width||X0.height!==z.height)X0.width=z.width,X0.height=z.height,z.depthTexture.needsUpdate=!0;if(U0)W0(z.depthTexture,0);else m(z.depthTexture,0);let G0=J0.__webglTexture,s=a(z),r=U0?J.TEXTURE_CUBE_MAP_POSITIVE_X+x:J.TEXTURE_2D,N0=z.depthTexture.format===d8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(z.depthTexture.format===z9)if(_0(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,N0,r,G0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,N0,r,G0,0);else if(z.depthTexture.format===d8)if(_0(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,N0,r,G0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,N0,r,G0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function LJ(k){let z=K.get(k),x=k.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==k.depthTexture){let U0=k.depthTexture;if(z.__depthDisposeCallback)z.__depthDisposeCallback();if(U0){let J0=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,U0.removeEventListener("dispose",J0)};U0.addEventListener("dispose",J0),z.__depthDisposeCallback=J0}z.__boundDepthTexture=U0}if(k.depthTexture&&!z.__autoAllocateDepthBuffer)if(x)for(let U0=0;U0<6;U0++)IJ(z.__webglFramebuffer[U0],k,U0);else if(k.texture.mipmaps.length>0)IJ(z.__webglFramebuffer[0],k,0);else IJ(z.__webglFramebuffer,k,0);else if(x){z.__webglDepthbuffer=[];for(let U0=0;U0<6;U0++)if($.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[U0]),z.__webglDepthbuffer[U0]===void 0)z.__webglDepthbuffer[U0]=J.createRenderbuffer(),HJ(z.__webglDepthbuffer[U0],k,!1);else{let J0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=z.__webglDepthbuffer[U0];J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,X0)}}else{if(k.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer);if(z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=J.createRenderbuffer(),HJ(z.__webglDepthbuffer,k,!1);else{let J0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=z.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,X0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function wJ(k,z,x){let U0=K.get(k);if(z!==void 0)UJ(U0.__webglFramebuffer,k,k.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(x!==void 0)LJ(k)}function j(k){let z=k.texture,x=K.get(k),U0=K.get(z);k.addEventListener("dispose",d),P(k);let J0=k.textures,X0=k.isWebGLCubeRenderTarget===!0,G0=J0.length>1;if(!G0){if(U0.__webglTexture===void 0)U0.__webglTexture=J.createTexture();U0.__version=z.version,W.memory.textures++}if(X0){x.__webglFramebuffer=[];for(let s=0;s<6;s++)if(z.mipmaps.length>0){x.__webglFramebuffer[s]=[];for(let r=0;r<z.mipmaps.length;r++)x.__webglFramebuffer[s][r]=J.createFramebuffer()}else x.__webglFramebuffer[s]=J.createFramebuffer()}else{if(z.mipmaps.length>0){x.__webglFramebuffer=[];for(let s=0;s<z.mipmaps.length;s++)x.__webglFramebuffer[s]=J.createFramebuffer()}else x.__webglFramebuffer=J.createFramebuffer();if(G0)for(let s=0,r=J0.length;s<r;s++){let N0=K.get(J0[s]);if(N0.__webglTexture===void 0)N0.__webglTexture=J.createTexture(),W.memory.textures++}if(k.samples>0&&_0(k)===!1){x.__webglMultisampledFramebuffer=J.createFramebuffer(),x.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let s=0;s<J0.length;s++){let r=J0[s];x.__webglColorRenderbuffer[s]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,x.__webglColorRenderbuffer[s]);let N0=U.convert(r.format,r.colorSpace),y0=U.convert(r.type),w=A(r.internalFormat,N0,y0,r.normalized,r.colorSpace,k.isXRRenderTarget===!0),o=a(k);J.renderbufferStorageMultisample(J.RENDERBUFFER,o,w,k.width,k.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+s,J.RENDERBUFFER,x.__webglColorRenderbuffer[s])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),k.depthBuffer)x.__webglDepthRenderbuffer=J.createRenderbuffer(),HJ(x.__webglDepthRenderbuffer,k,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(X0){$.bindTexture(J.TEXTURE_CUBE_MAP,U0.__webglTexture),s0(J.TEXTURE_CUBE_MAP,z);for(let s=0;s<6;s++)if(z.mipmaps.length>0)for(let r=0;r<z.mipmaps.length;r++)UJ(x.__webglFramebuffer[s][r],k,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,r);else UJ(x.__webglFramebuffer[s],k,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0);if(_(z))C(J.TEXTURE_CUBE_MAP);else if(z.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,z.mipmaps.length-1);$.unbindTexture()}else if(G0){for(let s=0,r=J0.length;s<r;s++){let N0=J0[s],y0=K.get(N0),w=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)w=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(w,y0.__webglTexture),s0(w,N0),UJ(x.__webglFramebuffer,k,N0,J.COLOR_ATTACHMENT0+s,w,0),_(N0))C(w)}$.unbindTexture()}else{let s=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)s=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,U0.__webglTexture),s0(s,z),z.mipmaps.length>0)for(let r=0;r<z.mipmaps.length;r++)UJ(x.__webglFramebuffer[r],k,z,J.COLOR_ATTACHMENT0,s,r);else UJ(x.__webglFramebuffer,k,z,J.COLOR_ATTACHMENT0,s,0);if(_(z))C(s);else if(z.mipmaps.length>0)J.texParameteri(s,J.TEXTURE_MAX_LEVEL,z.mipmaps.length-1);$.unbindTexture()}if(k.depthBuffer)LJ(k)}function vJ(k){let z=k.textures;for(let x=0,U0=z.length;x<U0;x++){let J0=z[x];if(_(J0)&&J0.mipmapsAutoUpdate===!0){let X0=I(k),G0=K.get(J0).__webglTexture;$.bindTexture(X0,G0),C(X0),$.unbindTexture()}}}let QJ=[];function EJ(k){if(k.samples>0){if(_0(k)===!1){let{textures:z,width:x,height:U0}=k,J0=J.COLOR_BUFFER_BIT,X0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,G0=K.get(k),s=z.length>1;if(s)for(let N0=0;N0<z.length;N0++)$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,G0.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer);for(let N0=0;N0<z.length;N0++){if(k.resolveDepthBuffer){if(k.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(k.stencilBuffer&&k.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(s){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[N0]);let y0=K.get(z[N0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,y0,0)}if(J.blitFramebuffer(0,0,x,U0,0,0,x,U0,J0,J.NEAREST),Y===!0){if(QJ.length=0,QJ.push(J.COLOR_ATTACHMENT0+N0),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1)QJ.push(X0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,QJ)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),s)for(let N0=0;N0<z.length;N0++){$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[N0]);let y0=K.get(z[N0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.TEXTURE_2D,y0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Y){let z=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[z])}}}function a(k){return Math.min(Z.maxSamples,k.samples)}function _0(k){let z=K.get(k);return k.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function q0(k){let z=W.render.frame;if(H.get(k)!==z)H.set(k,z),k.update()}function I0(k,z){let{colorSpace:x,format:U0,type:J0}=k;if(k.isCompressedTexture===!0||k.isVideoTexture===!0)return z;if(x!==qK&&x!==M9)if(e0.getTransfer(x)===GJ){if(U0!==l8||J0!==O8)g0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else x0("WebGLTextures: Unsupported texture color space:",x);return z}function r0(k){if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement)G.width=k.naturalWidth||k.width,G.height=k.naturalHeight||k.height;else if(typeof VideoFrame<"u"&&k instanceof VideoFrame)G.width=k.displayWidth,G.height=k.displayHeight;else G.width=k.width,G.height=k.height;return G}this.allocateTextureUnit=v,this.resetTextureUnits=t,this.getTextureUnits=C0,this.setTextureUnits=L0,this.setTexture2D=m,this.setTexture2DArray=K0,this.setTexture3D=$0,this.setTextureCube=W0,this.rebindTextures=wJ,this.setupRenderTarget=j,this.updateRenderTargetMipmap=vJ,this.updateMultisampleRenderTarget=EJ,this.setupDepthRenderbuffer=LJ,this.setupFrameBufferTexture=UJ,this.useMultisampledRTT=_0,this.dispose=i}function X1(J,Q){function $(K,Z=M9){let U,W=e0.getTransfer(Z);if(K===O8)return J.UNSIGNED_BYTE;if(K===T$)return J.UNSIGNED_SHORT_4_4_4_4;if(K===S$)return J.UNSIGNED_SHORT_5_5_5_1;if(K===CW)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===IW)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===LW)return J.BYTE;if(K===BW)return J.SHORT;if(K===h7)return J.UNSIGNED_SHORT;if(K===P$)return J.INT;if(K===Z9)return J.UNSIGNED_INT;if(K===A8)return J.FLOAT;if(K===w8)return J.HALF_FLOAT;if(K===kW)return J.ALPHA;if(K===_W)return J.RGB;if(K===l8)return J.RGBA;if(K===z9)return J.DEPTH_COMPONENT;if(K===d8)return J.DEPTH_STENCIL;if(K===AW)return J.RED;if(K===j$)return J.RED_INTEGER;if(K===R9)return J.RG;if(K===v$)return J.RG_INTEGER;if(K===f$)return J.RGBA_INTEGER;if(K===o6||K===a6||K===r6||K===t6)if(W===GJ)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===o6)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===a6)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===r6)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===t6)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===o6)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===a6)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===r6)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===t6)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===b$||K===y$||K===h$||K===x$)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===b$)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===y$)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===h$)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===x$)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===g$||K===p$||K===m$||K===u$||K===l$||K===e6||K===d$)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===g$||K===p$)return W===GJ?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===m$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if(K===u$)return U.COMPRESSED_R11_EAC;if(K===l$)return U.COMPRESSED_SIGNED_R11_EAC;if(K===e6)return U.COMPRESSED_RG11_EAC;if(K===d$)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===c$||K===n$||K===s$||K===i$||K===o$||K===a$||K===r$||K===t$||K===e$||K===JK||K===QK||K===$K||K===KK||K===ZK)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===c$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===n$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===s$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===i$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===o$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===a$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===r$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===t$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===e$)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===JK)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===QK)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===$K)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===KK)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===ZK)return W===GJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===UK||K===WK||K===XK)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===UK)return W===GJ?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===WK)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===XK)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===YK||K===GK||K===JQ||K===HK)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===YK)return U.COMPRESSED_RED_RGTC1_EXT;if(K===GK)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===JQ)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===HK)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===E9)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`;class TX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new FQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new F8({vertexShader:Y1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new RJ(new U8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SX extends c8{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,W="local-floor",X=1,Y=null,G=null,H=null,N=null,q=null,F=null,D=typeof XRWebGLBinding<"u",L=new TX,O={},E=Q.getContextAttributes(),M=null,_=null,C=[],I=[],A=new c0,V=null,B=null,P=new dJ;P.viewport=new VJ;let f=new dJ;f.viewport=new VJ;let S=[P,f],d=new pK,y=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(v){let g=C[v];if(g===void 0)g=new g7,C[v]=g;return g.getTargetRaySpace()},this.getControllerGrip=function(v){let g=C[v];if(g===void 0)g=new g7,C[v]=g;return g.getGripSpace()},this.getHand=function(v){let g=C[v];if(g===void 0)g=new g7,C[v]=g;return g.getHandSpace()};function i(v){let g=I.indexOf(v.inputSource);if(g===-1)return;let m=C[g];if(m!==void 0)m.update(v.inputSource,v.frame,Y||U),m.dispatchEvent({type:v.type,data:v.inputSource})}function e(){K.removeEventListener("select",i),K.removeEventListener("selectstart",i),K.removeEventListener("selectend",i),K.removeEventListener("squeeze",i),K.removeEventListener("squeezestart",i),K.removeEventListener("squeezeend",i),K.removeEventListener("end",e),K.removeEventListener("inputsourceschange",h);for(let v=0;v<C.length;v++){let g=I[v];if(g===null)continue;I[v]=null,C[v].disconnect(g)}y=null,b=null,L.reset();for(let v in O)delete O[v];if(J.setRenderTarget(M),q=null,N=null,H=null,K=null,_=null,L0.stop(),$.isPresenting=!1,J.setPixelRatio(V),J.setSize(A.width,A.height,!1),B!==null){let v=B.camera;v.fov=B.fov,v.zoom=B.zoom,v.updateProjectionMatrix(),B=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(v){if(Z=v,$.isPresenting===!0)g0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(v){if(W=v,$.isPresenting===!0)g0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||U},this.setReferenceSpace=function(v){Y=v},this.getBaseLayer=function(){return N!==null?N:q},this.getBinding=function(){if(H===null&&D)H=new XRWebGLBinding(K,Q);return H},this.getFrame=function(){return F},this.getSession=function(){return K},this.setSession=async function(v){if(K=v,K!==null){if(M=J.getRenderTarget(),K.addEventListener("select",i),K.addEventListener("selectstart",i),K.addEventListener("selectend",i),K.addEventListener("squeeze",i),K.addEventListener("squeezestart",i),K.addEventListener("squeezeend",i),K.addEventListener("end",e),K.addEventListener("inputsourceschange",h),E.xrCompatible!==!0)await Q.makeXRCompatible();if(V=J.getPixelRatio(),J.getSize(A),!(D&&("createProjectionLayer"in XRWebGLBinding.prototype))){let m={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:Z};q=new XRWebGLLayer(K,Q,m),K.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),_=new $8(q.framebufferWidth,q.framebufferHeight,{format:l8,type:O8,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}else{let m=null,K0=null,$0=null;if(E.depth)$0=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,m=E.stencil?d8:z9,K0=E.stencil?E9:Z9;let W0={colorFormat:Q.RGBA8,depthFormat:$0,scaleFactor:Z};H=this.getBinding(),N=H.createProjectionLayer(W0),K.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),_=new $8(N.textureWidth,N.textureHeight,{format:l8,type:O8,depthTexture:new U9(N.textureWidth,N.textureHeight,K0,void 0,void 0,void 0,void 0,void 0,void 0,m),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(X),Y=null,U=await K.requestReferenceSpace(W),L0.setContext(K),L0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function h(v){for(let g=0;g<v.removed.length;g++){let m=v.removed[g],K0=I.indexOf(m);if(K0>=0)I[K0]=null,C[K0].disconnect(m)}for(let g=0;g<v.added.length;g++){let m=v.added[g],K0=I.indexOf(m);if(K0===-1){for(let W0=0;W0<C.length;W0++)if(W0>=I.length){I.push(m),K0=W0;break}else if(I[W0]===null){I[W0]=m,K0=W0;break}if(K0===-1)break}let $0=C[K0];if($0)$0.connect(m)}}function Q0(v,g){if(g===null)v.matrixWorld.copy(v.matrix);else v.matrixWorld.multiplyMatrices(g.matrixWorld,v.matrix);v.matrixWorldInverse.copy(v.matrixWorld).invert()}this.updateCamera=function(v){if(K===null)return;let{near:g,far:m}=v;if(L.texture!==null){if(L.depthNear>0)g=L.depthNear;if(L.depthFar>0)m=L.depthFar}if(d.near=f.near=P.near=g,d.far=f.far=P.far=m,y!==d.near||b!==d.far)K.updateRenderState({depthNear:d.near,depthFar:d.far}),y=d.near,b=d.far;d.layers.mask=v.layers.mask|6,P.layers.mask=d.layers.mask&-5,f.layers.mask=d.layers.mask&-3;let K0=v.parent,$0=d.cameras;Q0(d,K0);for(let W0=0;W0<$0.length;W0++)Q0($0[W0],K0);if(d.projectionMatrix.copy(P.projectionMatrix),d.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&v.isPerspectiveCamera)B={camera:v,fov:v.fov,zoom:v.zoom};n(v,d,K0)};function n(v,g,m){if(m===null)v.matrix.copy(g.matrixWorld);else v.matrix.copy(m.matrixWorld),v.matrix.invert(),v.matrix.multiply(g.matrixWorld);if(v.matrix.decompose(v.position,v.quaternion,v.scale),v.updateMatrixWorld(!0),v.projectionMatrix.copy(g.projectionMatrix),v.projectionMatrixInverse.copy(g.projectionMatrixInverse),v.isPerspectiveCamera)v.fov=d6*2*Math.atan(1/v.projectionMatrix.elements[5]),v.zoom=1}this.getCamera=function(){return d},this.getFoveation=function(){if(N===null&&q===null)return;return X},this.setFoveation=function(v){if(X=v,N!==null)N.fixedFoveation=v;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=v},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(d)},this.getCameraTexture=function(v){return O[v]};let t=null;function C0(v,g){if(G=g.getViewerPose(Y||U),F=g,G!==null){let m=G.views;if(q!==null)J.setRenderTargetFramebuffer(_,q.framebuffer),J.setRenderTarget(_);let K0=!1;if(m.length!==d.cameras.length)d.cameras.length=0,K0=!0;for(let F0=0;F0<m.length;F0++){let V0=m[F0],s0=null;if(q!==null)s0=q.getViewport(V0);else{let T0=H.getViewSubImage(N,V0);if(s0=T0.viewport,F0===0)J.setRenderTargetTextures(_,T0.colorTexture,T0.depthStencilTexture),J.setRenderTarget(_)}let f0=S[F0];if(f0===void 0)f0=new dJ,f0.layers.enable(F0),f0.viewport=new VJ,S[F0]=f0;if(f0.matrix.fromArray(V0.transform.matrix),f0.matrix.decompose(f0.position,f0.quaternion,f0.scale),f0.projectionMatrix.fromArray(V0.projectionMatrix),f0.projectionMatrixInverse.copy(f0.projectionMatrix).invert(),f0.viewport.set(s0.x,s0.y,s0.width,s0.height),F0===0)d.matrix.copy(f0.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale);if(K0===!0)d.cameras.push(f0)}let $0=K.enabledFeatures;if($0&&$0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&D){H=$.getBinding();let F0=H.getDepthInformation(m[0]);if(F0&&F0.isValid&&F0.texture)L.init(F0,K.renderState)}if($0&&$0.includes("camera-access")&&D){J.state.unbindTexture(),H=$.getBinding();for(let F0=0;F0<m.length;F0++){let V0=m[F0].camera;if(V0){let s0=O[V0];if(!s0)s0=new FQ,O[V0]=s0;let f0=H.getCameraImage(V0);s0.sourceTexture=f0}}}}for(let m=0;m<C.length;m++){let K0=I[m],$0=C[m];if(K0!==null&&$0!==void 0)$0.update(K0,g,Y||U)}if(t)t(v,g);if(g.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:g});F=null}let L0=new DX;L0.setAnimationLoop(C0),this.setAnimationLoop=function(v){t=v},this.dispose=function(){}}}var H1=new FJ,jX=new u0;jX.set(-1,0,0,0,1,0,0,0,1);function N1(J,Q){function $(O,E){if(O.matrixAutoUpdate===!0)O.updateMatrix();E.value.copy(O.matrix)}function K(O,E){if(E.color.getRGB(O.fogColor.value,kK(J)),E.isFog)O.fogNear.value=E.near,O.fogFar.value=E.far;else if(E.isFogExp2)O.fogDensity.value=E.density}function Z(O,E,M,_,C){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)U(O,E);else if(E.isMeshLambertMaterial){if(U(O,E),E.envMap)O.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)U(O,E),N(O,E);else if(E.isMeshPhongMaterial){if(U(O,E),H(O,E),E.envMap)O.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(U(O,E),q(O,E),E.isMeshPhysicalMaterial)F(O,E,C)}else if(E.isMeshMatcapMaterial)U(O,E),D(O,E);else if(E.isMeshDepthMaterial)U(O,E);else if(E.isMeshDistanceMaterial)U(O,E),L(O,E);else if(E.isMeshNormalMaterial)U(O,E);else if(E.isLineBasicMaterial){if(W(O,E),E.isLineDashedMaterial)X(O,E)}else if(E.isPointsMaterial)Y(O,E,M,_);else if(E.isSpriteMaterial)G(O,E);else if(E.isShadowMaterial)O.color.value.copy(E.color),O.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function U(O,E){if(O.opacity.value=E.opacity,E.color)O.diffuse.value.copy(E.color);if(E.emissive)O.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)O.map.value=E.map,$(E.map,O.mapTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,$(E.alphaMap,O.alphaMapTransform);if(E.bumpMap){if(O.bumpMap.value=E.bumpMap,$(E.bumpMap,O.bumpMapTransform),O.bumpScale.value=E.bumpScale,E.side===cJ)O.bumpScale.value*=-1}if(E.normalMap){if(O.normalMap.value=E.normalMap,$(E.normalMap,O.normalMapTransform),O.normalScale.value.copy(E.normalScale),E.side===cJ)O.normalScale.value.negate()}if(E.displacementMap)O.displacementMap.value=E.displacementMap,$(E.displacementMap,O.displacementMapTransform),O.displacementScale.value=E.displacementScale,O.displacementBias.value=E.displacementBias;if(E.emissiveMap)O.emissiveMap.value=E.emissiveMap,$(E.emissiveMap,O.emissiveMapTransform);if(E.specularMap)O.specularMap.value=E.specularMap,$(E.specularMap,O.specularMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest;let M=Q.get(E),_=M.envMap,C=M.envMapRotation;if(_){if(O.envMap.value=_,O.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(C)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(jX);O.reflectivity.value=E.reflectivity,O.ior.value=E.ior,O.refractionRatio.value=E.refractionRatio}if(E.lightMap)O.lightMap.value=E.lightMap,O.lightMapIntensity.value=E.lightMapIntensity,$(E.lightMap,O.lightMapTransform);if(E.aoMap)O.aoMap.value=E.aoMap,O.aoMapIntensity.value=E.aoMapIntensity,$(E.aoMap,O.aoMapTransform)}function W(O,E){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,E.map)O.map.value=E.map,$(E.map,O.mapTransform)}function X(O,E){O.dashSize.value=E.dashSize,O.totalSize.value=E.dashSize+E.gapSize,O.scale.value=E.scale}function Y(O,E,M,_){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,O.size.value=E.size*M,O.scale.value=_*0.5,E.map)O.map.value=E.map,$(E.map,O.uvTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,$(E.alphaMap,O.alphaMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest}function G(O,E){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,O.rotation.value=E.rotation,E.map)O.map.value=E.map,$(E.map,O.mapTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,$(E.alphaMap,O.alphaMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest}function H(O,E){O.specular.value.copy(E.specular),O.shininess.value=Math.max(E.shininess,0.0001)}function N(O,E){if(E.gradientMap)O.gradientMap.value=E.gradientMap}function q(O,E){if(O.metalness.value=E.metalness,E.metalnessMap)O.metalnessMap.value=E.metalnessMap,$(E.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=E.roughness,E.roughnessMap)O.roughnessMap.value=E.roughnessMap,$(E.roughnessMap,O.roughnessMapTransform);if(E.envMap)O.envMapIntensity.value=E.envMapIntensity}function F(O,E,M){if(O.ior.value=E.ior,E.diffuseRoughness>0){if(O.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)O.diffuseRoughnessMap.value=E.diffuseRoughnessMap,$(E.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(E.sheen>0){if(O.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),O.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)O.sheenColorMap.value=E.sheenColorMap,$(E.sheenColorMap,O.sheenColorMapTransform);if(E.sheenRoughnessMap)O.sheenRoughnessMap.value=E.sheenRoughnessMap,$(E.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(O.clearcoat.value=E.clearcoat,O.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)O.clearcoatMap.value=E.clearcoatMap,$(E.clearcoatMap,O.clearcoatMapTransform);if(E.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,$(E.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(O.clearcoatNormalMap.value=E.clearcoatNormalMap,$(E.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===cJ)O.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)O.dispersion.value=E.dispersion;if(E.retroreflectivity>0)O.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(O.iridescence.value=E.iridescence,O.iridescenceIOR.value=E.iridescenceIOR,O.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)O.iridescenceMap.value=E.iridescenceMap,$(E.iridescenceMap,O.iridescenceMapTransform);if(E.iridescenceThicknessMap)O.iridescenceThicknessMap.value=E.iridescenceThicknessMap,$(E.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(E.transmission>0){if(O.transmission.value=E.transmission,O.transmissionSamplerMap.value=M.texture,O.transmissionSamplerSize.value.set(M.width,M.height),E.transmissionMap)O.transmissionMap.value=E.transmissionMap,$(E.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=E.thickness,E.thicknessMap)O.thicknessMap.value=E.thicknessMap,$(E.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=E.attenuationDistance,O.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(O.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)O.anisotropyMap.value=E.anisotropyMap,$(E.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=E.specularIntensity,O.specularColor.value.copy(E.specularColor),E.specularColorMap)O.specularColorMap.value=E.specularColorMap,$(E.specularColorMap,O.specularColorMapTransform);if(E.specularIntensityMap)O.specularIntensityMap.value=E.specularIntensityMap,$(E.specularIntensityMap,O.specularIntensityMapTransform)}function D(O,E){if(E.matcap)O.matcap.value=E.matcap}function L(O,E){let M=Q.get(E).light;O.referencePosition.value.setFromMatrixPosition(M.matrixWorld),O.nearDistance.value=M.shadow.camera.near,O.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function q1(J,Q,$,K){let Z={},U={};function W(M,_){let C=_.program;K.uniformBlockBinding(M,C,Z[M.id])}function X(M,_){let C=Z[M.id];if(C===void 0)D(M),C=Y(M),Z[M.id]=C,M.addEventListener("dispose",O);let I=_.program;K.updateUBOMapping(M,I);let A=Q.render.frame;if(U[M.id]!==A)G(M),U[M.id]=A}function Y(M){let _=J.createBuffer(),C=M.__size,I=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,_),J.bufferData(J.UNIFORM_BUFFER,C,I),J.bindBuffer(J.UNIFORM_BUFFER,null),_}function G(M){let _=Z[M.id],C=M.uniforms,I=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,_);for(let A=0,V=C.length;A<V;A++){let B=C[A];if(Array.isArray(B))for(let P=0,f=B.length;P<f;P++)H(B[P],A,P,I);else H(B,A,0,I)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function H(M,_,C,I){if(q(M,_,C,I)===!0){let{__offset:A,value:V}=M;if(Array.isArray(V)){let B=0;for(let P=0;P<V.length;P++){let f=V[P],S=L(f,!0);N(f,M.__data,B),B+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else N(V,M.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,M.__data)}}function N(M,_,C){if(typeof M==="number"||typeof M==="boolean")_[C]=M;else if(M.isMatrix3)_[C]=M.elements[0],_[C+1]=M.elements[1],_[C+2]=M.elements[2],_[C+3]=0,_[C+4]=M.elements[3],_[C+5]=M.elements[4],_[C+6]=M.elements[5],_[C+7]=0,_[C+8]=M.elements[6],_[C+9]=M.elements[7],_[C+10]=M.elements[8],_[C+11]=0;else if(ArrayBuffer.isView(M))_.set(M.subarray(0,_.length-C),C);else M.toArray(_,C)}function q(M,_,C,I){let A=M.value,V=_+"_"+C;if(Array.isArray(A)){if(I[V]===void 0)I[V]=[];let B=I[V],P=!1;for(let f=0;f<A.length;f++)if(F(A[f],B,f)===!0)P=!0;return P}return F(A,I,V)}function F(M,_,C){if(_[C]===void 0){if(typeof M==="number"||typeof M==="boolean")_[C]=M;else if(ArrayBuffer.isView(M))_[C]=M.slice();else _[C]=M.clone();return!0}else{let I=_[C];if(typeof M==="number"||typeof M==="boolean"){if(I!==M)return _[C]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(I.equals(M)===!1)return I.copy(M),!0}return!1}function D(M){let _=M.uniforms,C=0,I=16;for(let V=0,B=_.length;V<B;V++){let P=Array.isArray(_[V])?_[V]:[_[V]];for(let f=0,S=P.length;f<S;f++){let d=P[f],y=Array.isArray(d.value)?d.value:[d.value],b=Array.isArray(_[V])||Array.isArray(d.value),i=C;for(let h=0,Q0=y.length;h<Q0;h++){let n=y[h],t=L(n,b),C0=C%I,L0=C0%t.boundary,v=C0+L0;if(C+=L0,v!==0&&I-v<t.storage)C+=I-v;if(h===0)i=C;C+=t.storage}let e=d.type==="int"?Int32Array:d.type==="uint"?Uint32Array:Float32Array;d.__data=new e((C-i)/Float32Array.BYTES_PER_ELEMENT),d.__offset=i}}let A=C%I;if(A>0)C+=I-A;return M.__size=C,M.__cache={},this}function L(M,_){let C={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")C.boundary=4,C.storage=4;else if(M.isVector2)C.boundary=8,C.storage=8;else if(M.isVector3||M.isColor)C.boundary=16,C.storage=12;else if(M.isVector4)C.boundary=16,C.storage=16;else if(M.isMatrix3)C.boundary=16,C.storage=48;else if(M.isMatrix4)C.boundary=16,C.storage=64;else if(M.isTexture)g0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))C.boundary=16,C.storage=M.byteLength;else g0("WebGLRenderer: Unsupported uniform value type.",M);if(_===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function O(M){let _=M.target;_.removeEventListener("dispose",O),J.deleteBuffer(Z[_.id]),delete Z[_.id],delete U[_.id]}function E(){for(let M in Z)J.deleteBuffer(Z[M]);Z={},U={}}return{bind:W,update:X,dispose:E}}var O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),P8=null;function D1(){if(P8===null)P8=new CK(O1,16,16,R9,w8),P8.name="DFG_LUT",P8.minFilter=Q8,P8.magFilter=Q8,P8.wrapS=s6,P8.wrapT=s6,P8.generateMipmaps=!1,P8.needsUpdate=!0;return P8}class iK{constructor(J={}){let{canvas:Q=fW(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:W=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:Y=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:H=!1,reversedDepthBuffer:N=!1,outputBufferType:q=O8}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=U;let D=q,L=new Set([f$,v$,j$]),O=new Set([O8,Z9,h7,E9,T$,S$]),E=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,I=null,A=[],V=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,f=!1,S=null,d=null,y=null,b=null;this._outputColorSpace=QQ;let i=0,e=0,h=null,Q0=-1,n=null,t=new VJ,C0=new VJ,L0=null,v=new l0(0),g=0,m=Q.width,K0=Q.height,$0=1,W0=null,b0=null,F0=new VJ(0,0,m,K0),V0=new VJ(0,0,m,K0),s0=!1,f0=new U7,T0=new GQ,m0=!1,KJ=!1,OJ=new FJ,UJ=new u,HJ=new VJ,IJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},LJ=!1;function wJ(){return h===null?$0:1}let j=$;function vJ(R,T){return Q.getContext(R,T)}let QJ,EJ,a,_0,q0,I0,r0,k,z,x,U0,J0,X0,G0,s,r,N0,y0,w,o,Z0,Y0,E0;try{let R={alpha:!0,depth:K,stencil:Z,antialias:W,premultipliedAlpha:X,preserveDrawingBuffer:Y,powerPreference:G,failIfMajorPerformanceCaveat:H};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${gU}`);if(Q.addEventListener("webglcontextlost",H0,!1),Q.addEventListener("webglcontextrestored",d0,!1),Q.addEventListener("webglcontextcreationerror",v0,!1),j===null){if(j=vJ("webgl2",R),j===null)if(vJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}M0()}catch(R){throw Q.removeEventListener("webglcontextlost",H0,!1),Q.removeEventListener("webglcontextrestored",d0,!1),Q.removeEventListener("webglcontextcreationerror",v0,!1),x0("WebGLRenderer: "+R.message),R}function M0(){if(QJ=new kN(j),QJ.init(),Z0=new X1(j,QJ),EJ=new DN(j,QJ,J,Z0),a=new U1(j,QJ),EJ.reversedDepthBuffer&&N)a.buffers.depth.setReversed(!0);d=j.createFramebuffer(),y=j.createFramebuffer(),b=j.createFramebuffer(),_0=new wN(j),q0=new cq,I0=new W1(j,QJ,a,q0,EJ,Z0,_0),r0=new IN(P),k=new A5(j),Y0=new qN(j,k),z=new _N(j,k,_0,Y0),x=new TN(j,z,k,Y0,_0),y0=new PN(j,EJ,I0),s=new FN(q0),U0=new dq(P,r0,QJ,EJ,Y0,s),J0=new N1(P,q0),X0=new sq,G0=new eq(QJ),N0=new NN(P,r0,a,x,F,X),r=new Z1(P,x,EJ),E0=new q1(j,_0,EJ,a),w=new ON(j,QJ,_0),o=new AN(j,QJ,_0),_0.programs=U0.programs,P.capabilities=EJ,P.extensions=QJ,P.properties=q0,P.renderLists=X0,P.shadowMap=r,P.state=a,P.info=_0}if(D!==O8)B=new jN(D,Q.width,Q.height,W,K,Z);let A0=new SX(P,j);this.xr=A0,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let R=QJ.get("WEBGL_lose_context");if(R)R.loseContext()},this.forceContextRestore=function(){let R=QJ.get("WEBGL_lose_context");if(R)R.restoreContext()},this.getPixelRatio=function(){return $0},this.setPixelRatio=function(R){if(R===void 0||R===$0)return;$0=R,this.setSize(m,K0,!1)},this.getSize=function(R){return R.set(m,K0)},this.setSize=function(R,T,c=!0){if(A0.isPresenting){g0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(m=R,K0=T,Q.width=Math.floor(R*$0),Q.height=Math.floor(T*$0),c===!0)Q.style.width=R+"px",Q.style.height=T+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,R,T)},this.getDrawingBufferSize=function(R){return R.set(m*$0,K0*$0).floor()},this.setDrawingBufferSize=function(R,T,c){if(m=R,K0=T,$0=c,Q.width=Math.floor(R*c),Q.height=Math.floor(T*c),B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,R,T)},this.setEffects=function(R){if(D===O8){x0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let T=0;T<R.length;T++)if(R[T].isOutputPass===!0){g0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(t)},this.getViewport=function(R){return R.copy(F0)},this.setViewport=function(R,T,c,p){if(R.isVector4)F0.set(R.x,R.y,R.z,R.w);else F0.set(R,T,c,p);a.viewport(t.copy(F0).multiplyScalar(wJ()).round())},this.getScissor=function(R){return R.copy(V0)},this.setScissor=function(R,T,c,p){if(R.isVector4)V0.set(R.x,R.y,R.z,R.w);else V0.set(R,T,c,p);a.scissor(C0.copy(V0).multiplyScalar(wJ()).round())},this.getScissorTest=function(){return s0},this.setScissorTest=function(R){a.setScissorTest(s0=R)},this.setOpaqueSort=function(R){W0=R},this.setTransparentSort=function(R){b0=R},this.getClearColor=function(R){return R.copy(N0.getClearColor())},this.setClearColor=function(){N0.setClearColor(...arguments)},this.getClearAlpha=function(){return N0.getClearAlpha()},this.setClearAlpha=function(){N0.setClearAlpha(...arguments)},this.clear=function(R=!0,T=!0,c=!0){let p=0;if(R){let l=!1;if(h!==null){let O0=h.texture.format;l=L.has(O0)}if(l){let O0=h.texture.type,w0=O.has(O0),D0=N0.getClearColor(),B0=N0.getClearAlpha(),h0=D0.r,p0=D0.g,t0=D0.b;if(w0)E[0]=h0,E[1]=p0,E[2]=t0,E[3]=B0,j.clearBufferuiv(j.COLOR,0,E);else M[0]=h0,M[1]=p0,M[2]=t0,M[3]=B0,j.clearBufferiv(j.COLOR,0,M)}else p|=j.COLOR_BUFFER_BIT}if(T)p|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(c)p|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(p!==0)j.clear(p)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),S=R},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",H0,!1),Q.removeEventListener("webglcontextrestored",d0,!1),Q.removeEventListener("webglcontextcreationerror",v0,!1),B!==null)B.dispose();N0.dispose(),X0.dispose(),G0.dispose(),I0.dispose(),q0.dispose(),r0.dispose(),x.dispose(),z.dispose(),Y0.dispose(),E0.dispose(),U0.dispose(),A0.dispose(),A0.removeEventListener("sessionstart",wZ),A0.removeEventListener("sessionend",PZ),X9.stop()};function H0(R){R.preventDefault(),S7("WebGLRenderer: Context Lost."),f=!0}function d0(){S7("WebGLRenderer: Context Restored."),f=!1;let R=_0.autoReset,T=r.enabled,c=r.autoUpdate,p=r.needsUpdate,l=r.type;M0(),_0.autoReset=R,r.enabled=T,r.autoUpdate=c,r.needsUpdate=p,r.type=l}function v0(R){x0("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function z0(R){let T=R.target;T.removeEventListener("dispose",z0),i0(T)}function i0(R){BJ(R),q0.remove(R)}function BJ(R){let T=q0.get(R).programs;if(T!==void 0){if(T.forEach(function(c){U0.releaseProgram(c)}),R.isShaderMaterial||R.isNodeMaterial)U0.releaseShaderCache(R)}}this.renderBufferDirect=function(R,T,c,p,l,O0){if(T===null)T=IJ;let w0=l.isMesh&&l.matrixWorld.determinantAffine()<0,D0=ZY(R,T,c,p,l);a.setMaterial(p,w0);let B0=c.index,h0=1;if(p.wireframe===!0){if(B0=z.getWireframeAttribute(c),B0===void 0)return;h0=2}let p0=c.drawRange,t0=c.attributes.position,j0=p0.start*h0,o0=(p0.start+p0.count)*h0;if(O0!==null)j0=Math.max(j0,O0.start*h0),o0=Math.min(o0,(O0.start+O0.count)*h0);if(B0!==null)j0=Math.max(j0,0),o0=Math.min(o0,B0.count);else if(t0!==void 0&&t0!==null)j0=Math.max(j0,0),o0=Math.min(o0,t0.count);let MJ=o0-j0;if(MJ<0||MJ===1/0)return;Y0.setup(l,p,D0,c,B0);let NJ,YJ=w;if(B0!==null)NJ=k.get(B0),YJ=o,YJ.setIndex(NJ);if(l.isMesh)if(p.wireframe===!0)a.setLineWidth(p.wireframeLinewidth*wJ()),YJ.setMode(j.LINES);else YJ.setMode(j.TRIANGLES);else if(l.isLine){let fJ=p.linewidth;if(fJ===void 0)fJ=1;if(a.setLineWidth(fJ*wJ()),l.isLineSegments)YJ.setMode(j.LINES);else if(l.isLineLoop)YJ.setMode(j.LINE_LOOP);else YJ.setMode(j.LINE_STRIP)}else if(l.isPoints)YJ.setMode(j.POINTS);else if(l.isSprite)YJ.setMode(j.TRIANGLES);if(l.isBatchedMesh)if(!QJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:fJ,_multiDrawCounts:P0,_multiDrawCount:pJ}=l,ZJ=B0?k.get(B0).bytesPerElement:1,Y9=q0.get(p).currentProgram.getUniforms();for(let bJ=0;bJ<pJ;bJ++)Y9.setValue(j,"_gl_DrawID",bJ),YJ.render(fJ[bJ]/ZJ,P0[bJ])}else YJ.renderMultiDraw(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount);else if(l.isInstancedMesh)YJ.renderInstances(j0,MJ,l.count);else if(c.isInstancedBufferGeometry){let fJ=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,P0=Math.min(c.instanceCount,fJ);YJ.renderInstances(j0,MJ,P0)}else YJ.render(j0,MJ)};function aJ(R,T,c,p){if(S!==null&&R.isNodeMaterial)S.setObject(p,R);if(m0===!0)s.setState(R,c,!1);if(R.transparent===!0&&R.side===k8&&R.forceSinglePass===!1)R.side=cJ,R.needsUpdate=!0,O7(R,T,p),R.side=X7,R.needsUpdate=!0,O7(R,T,p),R.side=k8;else O7(R,T,p)}this.compile=function(R,T,c=null){if(c===null)c=R;if(S!==null)S.renderStart(R,T,c);if(I=G0.get(c),I.init(T),V.push(I),c.traverseVisible(function(l){if(l.isLight&&l.layers.test(T.layers)){if(I.pushLight(l),l.castShadow)I.pushShadow(l)}}),R!==c)R.traverseVisible(function(l){if(l.isLight&&l.layers.test(T.layers)){if(I.pushLight(l),l.castShadow)I.pushShadow(l)}});if(I.setupLights(),S!==null)S.updateLights(I.state.lightsArray);if(KJ=this.localClippingEnabled,m0=s.init(this.clippingPlanes,KJ),m0===!0)s.setGlobalState(this.clippingPlanes,T);if(S!==null)r.render(I.state.shadowsArray,c,T);let p=new Set;if(R.traverse(function(l){if(!(l.isMesh||l.isPoints||l.isLine||l.isSprite))return;let O0=l.material;if(O0)if(Array.isArray(O0))for(let w0=0;w0<O0.length;w0++){let D0=O0[w0];aJ(D0,c,T,l),p.add(D0)}else aJ(O0,c,T,l),p.add(O0)}),I=V.pop(),S!==null)S.renderEnd();return p},this.compileAsync=function(R,T,c=null){let p=this.compile(R,T,c);return new Promise((l)=>{function O0(){if(p.forEach(function(w0){let B0=q0.get(w0).currentProgram;if(B0===void 0||B0.isReady())p.delete(w0)}),p.size===0){l(R);return}setTimeout(O0,10)}if(QJ.get("KHR_parallel_shader_compile")!==null)O0();else setTimeout(O0,10)})};let jQ=null;function $Y(R){if(jQ)jQ(R)}function wZ(){X9.stop()}function PZ(){X9.start()}let X9=new DX;if(X9.setAnimationLoop($Y),typeof self<"u")X9.setContext(self);this.setAnimationLoop=function(R){jQ=R,A0.setAnimationLoop(R),R===null?X9.stop():X9.start()},A0.addEventListener("sessionstart",wZ),A0.addEventListener("sessionend",PZ),this.render=function(R,T){if(T!==void 0&&T.isCamera!==!0){x0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(S!==null)S.renderStart(R,T);let c=A0.enabled===!0&&A0.isPresenting===!0,p=B!==null&&(h===null||c)&&B.begin(P,h);if(R.matrixWorldAutoUpdate===!0)R.updateMatrixWorld();if(T.parent===null&&T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(A0.enabled===!0&&A0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(A0.cameraAutoUpdate===!0)A0.updateCamera(T);T=A0.getCamera()}if(R.isScene===!0)R.onBeforeRender(P,R,T,h);if(I=G0.get(R,V.length),I.init(T),I.state.textureUnits=I0.getTextureUnits(),V.push(I),OJ.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera)T0.setFromArrayCamera(T);else f0.setFromProjectionMatrix(OJ,zK,T.reversedDepth);if(KJ=this.localClippingEnabled,m0=s.init(this.clippingPlanes,KJ),C=X0.get(R,A.length),C.init(),A.push(C),this.info.render.frame++,A0.enabled===!0&&A0.isPresenting===!0){let w0=P.xr.getDepthSensingMesh();if(w0!==null)vQ(w0,T,-1/0,P.sortObjects)}if(vQ(R,T,0,P.sortObjects),C.finish(),S!==null)S.updateLights(I.state.lightsArray);if(P.sortObjects===!0)C.sort(W0,b0);if(LJ=A0.enabled===!1||A0.isPresenting===!1||A0.hasDepthSensing()===!1,LJ)N0.addToRenderList(C,R);if(this.info.autoReset===!0)this.info.reset();if(m0===!0)s.beginShadows();let l=I.state.shadowsArray;if(r.render(l,R,T),m0===!0)s.endShadows();if((p&&B.hasRenderPass())===!1){let{opaque:w0,transmissive:D0}=C;if(I.setupLights(),T.isArrayCamera){let B0=T.cameras;if(D0.length>0)for(let h0=0,p0=B0.length;h0<p0;h0++){let t0=B0[h0];SZ(w0,D0,R,t0)}if(LJ)N0.render(R);for(let h0=0,p0=B0.length;h0<p0;h0++){let t0=B0[h0];TZ(C,R,t0,t0.viewport)}}else{if(D0.length>0)SZ(w0,D0,R,T);if(LJ)N0.render(R);TZ(C,R,T)}}if(h!==null&&e===0)I0.updateMultisampleRenderTarget(h),I0.updateRenderTargetMipmap(h);if(p)B.end(P);if(R.isScene===!0)R.onAfterRender(P,R,T);if(Y0.resetDefaultState(),Q0=-1,n=null,V.pop(),V.length>0){if(I=V[V.length-1],I0.setTextureUnits(I.state.textureUnits),m0===!0)s.setGlobalState(P.clippingPlanes,I.state.camera)}else I=null;if(A.pop(),A.length>0)C=A[A.length-1];else C=null;if(S!==null)S.renderEnd()};function vQ(R,T,c,p){if(R.visible===!1)return;if(R.layers.test(T.layers)){if(R.isGroup)c=R.renderOrder;else if(R.isLOD){if(R.autoUpdate===!0)R.update(T)}else if(R.isLight){if(I.pushLight(R),R.castShadow)I.pushShadow(R)}else if(R.isSprite){let w0=T.isArrayCamera?T0:f0;if(!R.frustumCulled||R.intersectsFrustum(w0)){if(p)HJ.setFromMatrixPosition(R.matrixWorld).applyMatrix4(OJ);let D0=x.update(R),B0=R.material;if(B0.visible)C.push(R,D0,B0,c,HJ.z,null,T)}}else if(R.isMesh||R.isLine||R.isPoints){let w0=T.isArrayCamera?T0:f0;if(!R.frustumCulled||R.intersectsFrustum(w0)){let D0=x.update(R),B0=R.material;if(p){if(R.boundingSphere!==void 0){if(R.boundingSphere===null)R.computeBoundingSphere();HJ.copy(R.boundingSphere.center)}else{if(D0.boundingSphere===null)D0.computeBoundingSphere();HJ.copy(D0.boundingSphere.center)}HJ.applyMatrix4(R.matrixWorld).applyMatrix4(OJ)}if(Array.isArray(B0)){let h0=D0.groups;for(let p0=0,t0=h0.length;p0<t0;p0++){let j0=h0[p0],o0=B0[j0.materialIndex];if(o0&&o0.visible)C.push(R,D0,o0,c,HJ.z,j0,T)}}else if(B0.visible)C.push(R,D0,B0,c,HJ.z,null,T)}}}let O0=R.children;for(let w0=0,D0=O0.length;w0<D0;w0++)vQ(O0[w0],T,c,p)}function TZ(R,T,c,p){let{opaque:l,transmissive:O0,transparent:w0}=R;if(I.setupLightsView(c),m0===!0)s.setGlobalState(P.clippingPlanes,c);if(p)a.viewport(t.copy(p));if(l.length>0)o7(l,T,c);if(O0.length>0)o7(O0,T,c);if(w0.length>0)o7(w0,T,c);a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),a.setPolygonOffset(!1)}function SZ(R,T,c,p){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[p.id]===void 0){let j0=QJ.has("EXT_color_buffer_half_float")||QJ.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[p.id]=new $8(1,1,{generateMipmaps:!0,type:j0?w8:O8,minFilter:G7,samples:Math.max(4,EJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:e0.workingColorSpace})}let O0=I.state.transmissionRenderTarget[p.id],w0=p.viewport||t;O0.setSize(w0.z*P.transmissionResolutionScale,w0.w*P.transmissionResolutionScale);let D0=P.getRenderTarget(),B0=P.getActiveCubeFace(),h0=P.getActiveMipmapLevel();if(P.setRenderTarget(O0),P.getClearColor(v),g=P.getClearAlpha(),g<1)P.setClearColor(16777215,0.5);if(P.clear(),LJ)N0.render(c);let p0=P.toneMapping;P.toneMapping=_8;let t0=p.viewport;if(p.viewport!==void 0)p.viewport=void 0;if(I.setupLightsView(p),m0===!0)s.setGlobalState(P.clippingPlanes,p);if(o7(R,c,p),I0.updateMultisampleRenderTarget(O0),I0.updateRenderTargetMipmap(O0),QJ.has("WEBGL_multisampled_render_to_texture")===!1){let j0=!1;for(let o0=0,MJ=T.length;o0<MJ;o0++){let NJ=T[o0],{object:YJ,geometry:fJ,material:P0,group:pJ}=NJ;if(P0.side===k8&&YJ.layers.test(p.layers)){let ZJ=P0.side;P0.side=cJ,P0.needsUpdate=!0,jZ(YJ,c,p,fJ,P0,pJ),P0.side=ZJ,P0.needsUpdate=!0,j0=!0}}if(j0===!0)I0.updateMultisampleRenderTarget(O0),I0.updateRenderTargetMipmap(O0)}if(P.setRenderTarget(D0,B0,h0),P.setClearColor(v,g),t0!==void 0)p.viewport=t0;P.toneMapping=p0}function o7(R,T,c){let p=T.isScene===!0?T.overrideMaterial:null;for(let l=0,O0=R.length;l<O0;l++){let w0=R[l],{object:D0,geometry:B0,group:h0}=w0,p0=w0.material;if(p0.allowOverride===!0&&p!==null)p0=p;if(D0.layers.test(c.layers))jZ(D0,T,c,B0,p0,h0)}}function jZ(R,T,c,p,l,O0){if(S!==null&&l.isNodeMaterial)S.setObject(R,l);if(R.onBeforeRender(P,T,c,p,l,O0),R.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),l.onBeforeRender(P,T,c,p,R,O0),l.transparent===!0&&l.side===k8&&l.forceSinglePass===!1)l.side=cJ,l.needsUpdate=!0,P.renderBufferDirect(c,T,p,l,R,O0),l.side=X7,l.needsUpdate=!0,P.renderBufferDirect(c,T,p,l,R,O0),l.side=k8;else P.renderBufferDirect(c,T,p,l,R,O0);R.onAfterRender(P,T,c,p,l,O0)}function vZ(R){let T=0;for(let c of R)if(c.texture!==null)T++;return T}function O7(R,T,c){if(T.isScene!==!0)T=IJ;let p=q0.get(R),l=I.state.lights,O0=I.state.shadowsArray,w0=l.state.version,D0=U0.getParameters(R,l.state,O0,T,c,I.state.lightProbeGridArray),B0=U0.getProgramCacheKey(D0),h0=p.programs;p.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?T.environment:null,p.fog=T.fog;let p0=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;if(p.envMap=r0.get(R.envMap||p.environment,p0),p.envMapRotation=p.environment!==null&&R.envMap===null?T.environmentRotation:R.envMapRotation,h0===void 0)R.addEventListener("dispose",z0),h0=new Map,p.programs=h0,p.programVariants=new Map;let t0=h0.get(B0);if(t0!==void 0){if(p.currentProgram===t0&&p.lightsStateVersion===w0)return bZ(R,D0),t0}else{if(D0.uniforms=U0.getUniforms(R),S!==null&&R.isNodeMaterial)S.build(R,c,D0);R.onBeforeCompile(D0,P),t0=U0.acquireProgram(D0,B0),h0.set(B0,t0),p.uniforms=D0.uniforms}let j0=p.uniforms;if(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)j0.clippingPlanes=s.uniform;if(bZ(R,D0),p.needsLights=WY(R),p.lightsStateVersion=w0,p.needsLights)j0.ambientLightColor.value=l.state.ambient,j0.sunLights.value=l.state.sun,j0.sunLightShadows.value=l.state.sunShadow,j0.directionalLights.value=l.state.directional,j0.directionalLightShadows.value=l.state.directionalShadow,j0.spotLights.value=l.state.spot,j0.spotLightShadows.value=l.state.spotShadow,j0.rectAreaLights.value=l.state.rectArea,j0.ltc_1.value=l.state.rectAreaLTC1,j0.ltc_2.value=l.state.rectAreaLTC2,j0.pointLights.value=l.state.point,j0.pointLightShadows.value=l.state.pointShadow,j0.hemisphereLights.value=l.state.hemi,j0.sunShadowMatrix.value=l.state.sunShadowMatrix,j0.sunShadowCascade.value=l.state.sunShadowCascade,j0.directionalShadowMatrix.value=l.state.directionalShadowMatrix,j0.spotLightMatrix.value=l.state.spotLightMatrix,j0.spotLightMap.value=l.state.spotLightMap,j0.pointShadowMatrix.value=l.state.pointShadowMatrix;return p.numLightProbeGrids=vZ(I.state.lightProbeGridArray),p.currentProgram=t0,p.uniformsList=null,t0}function KY(R,T,c,p,l){let O0=q0.get(R),w0=O0.currentProgram.id+","+p+","+l,D0=O0.programVariants.get(w0);if(D0===void 0)D0=O7(R,T,c),O0.programVariants.set(w0,D0);else O0.currentProgram=D0,O0.uniformsList=null,O0.outputColorSpace=p,O0.toneMapping=l;return D0}function fZ(R){if(R.uniformsList===null){let T=R.currentProgram.getUniforms();R.uniformsList=s7.seqWithValue(T.seq,R.uniforms)}return R.uniformsList}function bZ(R,T){let c=q0.get(R);c.outputColorSpace=T.outputColorSpace,c.batching=T.batching,c.batchingColor=T.batchingColor,c.instancing=T.instancing,c.instancingColor=T.instancingColor,c.instancingMorph=T.instancingMorph,c.skinning=T.skinning,c.morphTargets=T.morphTargets,c.morphNormals=T.morphNormals,c.morphColors=T.morphColors,c.morphTargetsCount=T.morphTargetsCount,c.numClippingPlanes=T.numClippingPlanes,c.numIntersection=T.numClipIntersection,c.vertexAlphas=T.vertexAlphas,c.vertexTangents=T.vertexTangents,c.toneMapping=T.toneMapping}function ZY(R,T,c,p,l){if(T.isScene!==!0)T=IJ;I0.resetTextureUnits();let O0=T.fog,w0=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,D0=h===null?P.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:e0.workingColorSpace,B0=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,h0=r0.get(p.envMap||w0,B0),p0=p.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,t0=!!c.attributes.tangent&&(!!p.normalMap||p.anisotropy>0),j0=!!c.morphAttributes.position,o0=!!c.morphAttributes.normal,MJ=!!c.morphAttributes.color,NJ=_8;if(p.toneMapped){if(h===null||h.isXRRenderTarget===!0)NJ=P.toneMapping}let YJ=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,fJ=YJ!==void 0?YJ.length:0,P0=q0.get(p),pJ=I.state.lights;if(m0===!0){if(KJ===!0||R!==n){let DJ=R===n&&p.id===Q0;s.setState(p,R,DJ)}}let ZJ=!1,Y9=!1;if(p.version===P0.__version){if(P0.needsLights&&P0.lightsStateVersion!==pJ.state.version)ZJ=!0;else if(l.isBatchedMesh&&P0.batching===!1)ZJ=!0;else if(!l.isBatchedMesh&&P0.batching===!0)ZJ=!0;else if(l.isBatchedMesh&&P0.batchingColor===!0&&l._colorsTexture===null)ZJ=!0;else if(l.isBatchedMesh&&P0.batchingColor===!1&&l._colorsTexture!==null)ZJ=!0;else if(l.isInstancedMesh&&P0.instancing===!1)ZJ=!0;else if(!l.isInstancedMesh&&P0.instancing===!0)ZJ=!0;else if(l.isSkinnedMesh&&P0.skinning===!1)ZJ=!0;else if(!l.isSkinnedMesh&&P0.skinning===!0)ZJ=!0;else if(l.isInstancedMesh&&P0.instancingColor===!0&&l.instanceColor===null)ZJ=!0;else if(l.isInstancedMesh&&P0.instancingColor===!1&&l.instanceColor!==null)ZJ=!0;else if(l.isInstancedMesh&&P0.instancingMorph===!0&&l.morphTexture===null)ZJ=!0;else if(l.isInstancedMesh&&P0.instancingMorph===!1&&l.morphTexture!==null)ZJ=!0;else if(P0.envMap!==h0)ZJ=!0;else if(p.fog===!0&&P0.fog!==O0)ZJ=!0;else if(P0.numClippingPlanes!==void 0&&(P0.numClippingPlanes!==s.numPlanes||P0.numIntersection!==s.numIntersection))ZJ=!0;else if(P0.vertexAlphas!==p0)ZJ=!0;else if(P0.vertexTangents!==t0)ZJ=!0;else if(P0.morphTargets!==j0)ZJ=!0;else if(P0.morphNormals!==o0)ZJ=!0;else if(P0.morphColors!==MJ)ZJ=!0;else if(P0.morphTargetsCount!==fJ)ZJ=!0;else if(P0.numLightProbeGrids!==vZ(I.state.lightProbeGridArray))ZJ=!0;else if(P0.outputColorSpace!==D0||P0.toneMapping!==NJ)Y9=!0}else ZJ=!0,P0.__version=p.version;let bJ=P0.currentProgram;if(ZJ===!0||Y9===!0){if(bJ=Y9===!0?KY(p,T,l,D0,NJ):O7(p,T,l),S&&p.isNodeMaterial)S.onUpdateProgram(p,bJ,P0)}let a7=!1,i8=!1,G9=!1,$J=bJ.getUniforms(),PJ=P0.uniforms;if(a.useProgram(bJ.program))a7=!0,i8=!0,G9=!0;if(p.id!==Q0)Q0=p.id,i8=!0;if(a7||n!==R){if(a.buffers.depth.getReversed()&&R.reversedDepth!==!0)R._reversedDepth=!0,R.updateProjectionMatrix();$J.setValue(j,"projectionMatrix",R.projectionMatrix),$J.setValue(j,"viewMatrix",R.matrixWorldInverse);let kJ=$J.map.cameraPosition;if(kJ!==void 0)kJ.setValue(j,UJ.setFromMatrixPosition(R.matrixWorld));if(EJ.logarithmicDepthBuffer)$J.setValue(j,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2));if(p.isMeshPhongMaterial||p.isMeshToonMaterial||p.isMeshLambertMaterial||p.isMeshBasicMaterial||p.isMeshStandardMaterial||p.isShaderMaterial)$J.setValue(j,"isOrthographic",R.isOrthographicCamera===!0);if(n!==R)n=R,i8=!0,G9=!0}if(P0.needsLights){if(pJ.state.sunShadowMap.length>0)$J.setValue(j,"sunShadowMap",pJ.state.sunShadowMap,I0);if(pJ.state.directionalShadowMap.length>0)$J.setValue(j,"directionalShadowMap",pJ.state.directionalShadowMap,I0);if(pJ.state.spotShadowMap.length>0)$J.setValue(j,"spotShadowMap",pJ.state.spotShadowMap,I0);if(pJ.state.pointShadowMap.length>0)$J.setValue(j,"pointShadowMap",pJ.state.pointShadowMap,I0)}if(l.isSkinnedMesh){$J.setOptional(j,l,"bindMatrix"),$J.setOptional(j,l,"bindMatrixInverse");let DJ=l.skeleton;if(DJ){if(DJ.boneTexture===null)DJ.computeBoneTexture();$J.setValue(j,"boneTexture",DJ.boneTexture,I0)}}if(l.isBatchedMesh){if($J.setOptional(j,l,"batchingTexture"),$J.setValue(j,"batchingTexture",l._matricesTexture,I0),$J.setOptional(j,l,"batchingIdTexture"),$J.setValue(j,"batchingIdTexture",l._indirectTexture,I0),$J.setOptional(j,l,"batchingColorTexture"),l._colorsTexture!==null)$J.setValue(j,"batchingColorTexture",l._colorsTexture,I0)}let X8=c.morphAttributes;if(X8.position!==void 0||X8.normal!==void 0||X8.color!==void 0)y0.update(l,c,bJ);if(i8||P0.receiveShadow!==l.receiveShadow)P0.receiveShadow=l.receiveShadow,$J.setValue(j,"receiveShadow",l.receiveShadow);if((p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial)&&p.envMap===null&&T.environment!==null)PJ.envMapIntensity.value=T.environmentIntensity;if(PJ.dfgLUT!==void 0)PJ.dfgLUT.value=D1();if(i8){if($J.setValue(j,"toneMappingExposure",P.toneMappingExposure),P0.needsLights)UY(PJ,G9);if(O0&&p.fog===!0)J0.refreshFogUniforms(PJ,O0);if(J0.refreshMaterialUniforms(PJ,p,$0,K0,I.state.transmissionRenderTarget[R.id]),P0.needsLights&&P0.numLightProbeGrids>0){let DJ=_,kJ=0;for(let V8 of I.state.lightProbeGridArray){if(V8.texture===null)continue;DJ.textures[kJ]=V8.texture,DJ.min[kJ]=V8.boundingBox.min,DJ.max[kJ]=V8.boundingBox.max,DJ.resolution[kJ]=V8.resolution,DJ.intensity[kJ]=V8.intensity,kJ++}for(let V8 in DJ)DJ[V8].length=kJ;PJ.probesSH.value=DJ.textures,PJ.probesMin.value=DJ.min,PJ.probesMax.value=DJ.max,PJ.probesResolution.value=DJ.resolution,PJ.probesIntensity.value=DJ.intensity}s7.upload(j,fZ(P0),PJ,I0)}if(p.isShaderMaterial&&p.uniformsNeedUpdate===!0)s7.upload(j,fZ(P0),PJ,I0),p.uniformsNeedUpdate=!1;if(p.isSpriteMaterial)$J.setValue(j,"center",l.center);if($J.setValue(j,"modelViewMatrix",l.modelViewMatrix),$J.setValue(j,"normalMatrix",l.normalMatrix),$J.setValue(j,"modelMatrix",l.matrixWorld),p.uniformsGroups!==void 0){let DJ=p.uniformsGroups;for(let kJ=0,V8=DJ.length;kJ<V8;kJ++){let hZ=DJ[kJ];E0.update(hZ,bJ),E0.bind(hZ,bJ)}}return bJ}function UY(R,T){R.ambientLightColor.needsUpdate=T,R.sunLights.needsUpdate=T,R.sunLightShadows.needsUpdate=T,R.directionalLights.needsUpdate=T,R.directionalLightShadows.needsUpdate=T,R.pointLights.needsUpdate=T,R.pointLightShadows.needsUpdate=T,R.spotLights.needsUpdate=T,R.spotLightShadows.needsUpdate=T,R.rectAreaLights.needsUpdate=T,R.hemisphereLights.needsUpdate=T}function WY(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return i},this.getActiveMipmapLevel=function(){return e},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(R,T,c){let p=q0.get(R);if(p.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,p.__autoAllocateDepthBuffer===!1)p.__useRenderToTexture=!1;q0.get(R.texture).__webglTexture=T,q0.get(R.depthTexture).__webglTexture=p.__autoAllocateDepthBuffer?void 0:c,p.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,T){let c=q0.get(R);c.__webglFramebuffer=T,c.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(R,T=0,c=0){h=R,i=T,e=c;let p=null,l=!1,O0=!1;if(R){let D0=q0.get(R);if(D0.__useDefaultFramebuffer!==void 0){a.bindFramebuffer(j.FRAMEBUFFER,D0.__webglFramebuffer),t.copy(R.viewport),C0.copy(R.scissor),L0=R.scissorTest,a.viewport(t),a.scissor(C0),a.setScissorTest(L0),Q0=-1;return}else if(D0.__webglFramebuffer===void 0)I0.setupRenderTarget(R);else if(D0.__hasExternalTextures)I0.rebindTextures(R,q0.get(R.texture).__webglTexture,q0.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let p0=R.depthTexture;if(D0.__boundDepthTexture!==p0){if(p0!==null&&q0.has(p0)&&(R.width!==p0.image.width||R.height!==p0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");I0.setupDepthRenderbuffer(R)}}let B0=R.texture;if(B0.isData3DTexture||B0.isDataArrayTexture||B0.isCompressedArrayTexture)O0=!0;let h0=q0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget){if(Array.isArray(h0[T]))p=h0[T][c];else p=h0[T];l=!0}else if(R.samples>0&&I0.useMultisampledRTT(R)===!1)p=q0.get(R).__webglMultisampledFramebuffer;else if(Array.isArray(h0))p=h0[c];else p=h0;t.copy(R.viewport),C0.copy(R.scissor),L0=R.scissorTest}else t.copy(F0).multiplyScalar($0).round(),C0.copy(V0).multiplyScalar($0).round(),L0=s0;if(c!==0)p=d;if(a.bindFramebuffer(j.FRAMEBUFFER,p))a.drawBuffers(R,p);if(a.viewport(t),a.scissor(C0),a.setScissorTest(L0),l){let D0=q0.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+T,D0.__webglTexture,c)}else if(O0){let D0=T;for(let B0=0;B0<R.textures.length;B0++){let h0=q0.get(R.textures[B0]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+B0,h0.__webglTexture,c,D0)}}else if(R!==null&&c!==0){let D0=q0.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,D0.__webglTexture,c)}Q0=-1};function yZ(R){let T=q0.get(R);if(T.__readFormat!==R.format||T.__readType!==R.type)T.__readFormat=R.format,T.__readType=R.type,T.__formatReadable=EJ.textureFormatReadable(R.format),T.__typeReadable=EJ.textureTypeReadable(R.type);return T}if(this.readRenderTargetPixels=function(R,T,c,p,l,O0,w0,D0=0){if(!(R&&R.isWebGLRenderTarget)){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B0=q0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&w0!==void 0)B0=B0[w0];if(Array.isArray(B0))B0=B0[0];if(B0){let h0=a.getBoundFramebuffer(j.READ_FRAMEBUFFER);a.bindFramebuffer(j.READ_FRAMEBUFFER,B0);try{let p0=R.textures[D0],t0=p0.format,j0=p0.type;if(R.textures.length>1)j.readBuffer(j.COLOR_ATTACHMENT0+D0);let o0=yZ(p0);if(o0.__formatReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(o0.__typeReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(T>=0&&T<=R.width-p&&(c>=0&&c<=R.height-l))j.readPixels(T,c,p,l,Z0.convert(t0),Z0.convert(j0),O0)}finally{a.bindFramebuffer(j.READ_FRAMEBUFFER,h0)}}},this.readRenderTargetPixelsAsync=async function(R,T,c,p,l,O0,w0,D0=0){if(!(R&&R.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B0=q0.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&w0!==void 0)B0=B0[w0];if(Array.isArray(B0))B0=B0[0];if(B0)if(T>=0&&T<=R.width-p&&(c>=0&&c<=R.height-l)){let h0=a.getBoundFramebuffer(j.READ_FRAMEBUFFER);a.bindFramebuffer(j.READ_FRAMEBUFFER,B0);let p0=R.textures[D0],t0=p0.format,j0=p0.type;if(R.textures.length>1)j.readBuffer(j.COLOR_ATTACHMENT0+D0);let o0=yZ(p0);if(o0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(o0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let MJ=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,MJ),j.bufferData(j.PIXEL_PACK_BUFFER,O0.byteLength,j.STREAM_READ),j.readPixels(T,c,p,l,Z0.convert(t0),Z0.convert(j0),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(j.READ_FRAMEBUFFER,h0);let NJ=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await yW(j,NJ,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,MJ),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,O0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(MJ),j.deleteSync(NJ),O0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,T=null,c=0){let p=Math.pow(2,-c),l=Math.floor(R.image.width*p),O0=Math.floor(R.image.height*p),w0=T!==null?T.x:0,D0=T!==null?T.y:0;I0.setTexture2D(R,0),a.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,c,0,0,w0,D0,l,O0),a.unbindTexture()},this.copyTextureToTexture=function(R,T,c=null,p=null,l=0,O0=0){let w0,D0,B0,h0,p0,t0,j0,o0,MJ,NJ=R.isCompressedTexture?R.mipmaps[O0]:R.image;if(c!==null)w0=c.max.x-c.min.x,D0=c.max.y-c.min.y,B0=c.isBox3?c.max.z-c.min.z:1,h0=c.min.x,p0=c.min.y,t0=c.isBox3?c.min.z:0;else{let $J=Math.pow(2,-l);if(w0=Math.floor(R.width*$J),D0=Math.floor(R.height*$J),R.isDataArrayTexture)B0=NJ.depth;else if(R.isData3DTexture)B0=Math.floor(NJ.depth*$J);else B0=1;h0=0,p0=0,t0=0}if(p!==null)j0=p.x,o0=p.y,MJ=p.z;else j0=0,o0=0,MJ=0;let YJ=Z0.convert(T.format),fJ=Z0.convert(T.type),P0;if(T.isData3DTexture)I0.setTexture3D(T,0),P0=j.TEXTURE_3D;else if(T.isDataArrayTexture||T.isCompressedArrayTexture)I0.setTexture2DArray(T,0),P0=j.TEXTURE_2D_ARRAY;else I0.setTexture2D(T,0),P0=j.TEXTURE_2D;a.activeTexture(j.TEXTURE0),a.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(j.UNPACK_ALIGNMENT,T.unpackAlignment);let pJ=a.getParameter(j.UNPACK_ROW_LENGTH),ZJ=a.getParameter(j.UNPACK_IMAGE_HEIGHT),Y9=a.getParameter(j.UNPACK_SKIP_PIXELS),bJ=a.getParameter(j.UNPACK_SKIP_ROWS),a7=a.getParameter(j.UNPACK_SKIP_IMAGES);a.pixelStorei(j.UNPACK_ROW_LENGTH,NJ.width),a.pixelStorei(j.UNPACK_IMAGE_HEIGHT,NJ.height),a.pixelStorei(j.UNPACK_SKIP_PIXELS,h0),a.pixelStorei(j.UNPACK_SKIP_ROWS,p0),a.pixelStorei(j.UNPACK_SKIP_IMAGES,t0);let i8=R.isDataArrayTexture||R.isData3DTexture,G9=T.isDataArrayTexture||T.isData3DTexture;if(R.isDepthTexture){let $J=q0.get(R),PJ=q0.get(T),X8=q0.get($J.__renderTarget),DJ=q0.get(PJ.__renderTarget);a.bindFramebuffer(j.READ_FRAMEBUFFER,X8.__webglFramebuffer),a.bindFramebuffer(j.DRAW_FRAMEBUFFER,DJ.__webglFramebuffer);for(let kJ=0;kJ<B0;kJ++){if(i8)j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,q0.get(R).__webglTexture,l,t0+kJ),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,q0.get(T).__webglTexture,O0,MJ+kJ);j.blitFramebuffer(h0,p0,h0+w0,p0+D0,j0,o0,j0+w0,o0+D0,j.DEPTH_BUFFER_BIT,j.NEAREST)}a.bindFramebuffer(j.READ_FRAMEBUFFER,null),a.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(l!==0||R.isRenderTargetTexture||q0.has(R)){let $J=q0.get(R),PJ=q0.get(T);a.bindFramebuffer(j.READ_FRAMEBUFFER,y),a.bindFramebuffer(j.DRAW_FRAMEBUFFER,b);for(let X8=0;X8<B0;X8++){if(i8)j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,$J.__webglTexture,l,t0+X8);else j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,$J.__webglTexture,l);if(G9)j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,PJ.__webglTexture,O0,MJ+X8);else j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,PJ.__webglTexture,O0);if(l!==0)j.blitFramebuffer(h0,p0,h0+w0,p0+D0,j0,o0,j0+w0,o0+D0,j.COLOR_BUFFER_BIT,j.NEAREST);else if(G9)j.copyTexSubImage3D(P0,O0,j0,o0,MJ+X8,h0,p0,w0,D0);else j.copyTexSubImage2D(P0,O0,j0,o0,h0,p0,w0,D0)}a.bindFramebuffer(j.READ_FRAMEBUFFER,null),a.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(G9)if(R.isDataTexture||R.isData3DTexture)j.texSubImage3D(P0,O0,j0,o0,MJ,w0,D0,B0,YJ,fJ,NJ.data);else if(T.isCompressedArrayTexture)j.compressedTexSubImage3D(P0,O0,j0,o0,MJ,NJ.width,NJ.height,B0,YJ,NJ.data);else j.texSubImage3D(P0,O0,j0,o0,MJ,w0,D0,B0,YJ,fJ,NJ);else if(R.isDataTexture)j.texSubImage2D(j.TEXTURE_2D,O0,j0,o0,w0,D0,YJ,fJ,NJ.data);else if(R.isCompressedTexture)j.compressedTexSubImage2D(j.TEXTURE_2D,O0,j0,o0,NJ.width,NJ.height,YJ,NJ.data);else j.texSubImage2D(j.TEXTURE_2D,O0,j0,o0,w0,D0,YJ,fJ,NJ);if(a.pixelStorei(j.UNPACK_ROW_LENGTH,pJ),a.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ZJ),a.pixelStorei(j.UNPACK_SKIP_PIXELS,Y9),a.pixelStorei(j.UNPACK_SKIP_ROWS,bJ),a.pixelStorei(j.UNPACK_SKIP_IMAGES,a7),O0===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0)j.generateMipmap(P0);a.unbindTexture()},this.initRenderTarget=function(R){if(q0.get(R).__webglFramebuffer===void 0)I0.setupRenderTarget(R)},this.initTexture=function(R){if(R.isCubeTexture)I0.setTextureCube(R,0);else if(R.isData3DTexture)I0.setTexture3D(R,0);else if(R.isDataArrayTexture||R.isCompressedArrayTexture)I0.setTexture2DArray(R,0);else I0.setTexture2D(R,0);a.unbindTexture()},this.resetState=function(){i=0,e=0,h=null,a.reset(),Y0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=e0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=e0._getUnpackColorSpace()}}function lJ(J,Q=1){if(J.magFilter=xJ,J.minFilter=xJ,J.generateMipmaps=!1,J.colorSpace=QQ,Q>1)J.repeat.set(1/Q,1),J.offset.set(0,0);return J.needsUpdate=!0,J}var[_Q,q7]=B7.size,[fX,rK]=B7.origin,oK=1/B7.fps,F1=0.1,qJ=16,V1=4,tK=-20,bX=-qJ/2,yX=tK-qJ/2,E1=fX+bX,z1=rK+yX,R1=(q7-(rK+tK))/q7,M1=0.07,hX=["#07060f","#1a1238","#32246a","#b04858","#2f86c9","#ffa765","#ffe684","#fff8e8"],aK=hX.map((J)=>[parseInt(J.slice(1,3),16),parseInt(J.slice(3,5),16),parseInt(J.slice(5,7),16)]),L1=(J,Q)=>{let $=document.createElement("canvas");return $.width=J,$.height=Q,$},B1=(J)=>{for(let Q=0;Q<J.length;Q+=4){if(J[Q+3]===0)continue;let $=J[Q],K=J[Q+1],Z=J[Q+2],U=0,W=1/0;for(let H=0;H<aK.length;H++){let[N,q,F]=aK[H],D=$-N,L=K-q,O=Z-F,E=D*D+L*L+O*O;if(E<W)W=E,U=H}let[X,Y,G]=aK[U];J[Q]=X,J[Q+1]=Y,J[Q+2]=G}},C1=(J,Q)=>{let{w:$,h:K,color:Z}=J;for(let U=0;U<qJ;U++){let W=z1+U;if(W<0||W>=K)continue;for(let X=0;X<qJ;X++){let Y=E1+X;if(Y<0||Y>=$)continue;let G=Q[U*qJ+X];if(G!==0)Z[W*$+Y]=G}}},vX=(J)=>{let{fx:Q,frame:$,imageData:K,ctx:Z,texture:U,actorPixels:W}=J;if(!Q)return;if(U6($),Q.draw($,"back"),W&&Q.t<M1)C1($,W);Q.draw($,"front"),pQ($,K.data,null,1),B1(K.data),Z.putImageData(K,0,0),U.needsUpdate=!0},I1=(J)=>{if(!J||typeof J!=="object")return!1;let Q=J;if(typeof Q.complete==="boolean"&&!Q.complete)return!1;if(typeof Q.naturalWidth==="number"&&Q.naturalWidth===0)return!1;if(typeof Q.width==="number"&&Q.width===0)return!1;return!0};function eK(J,Q={}){let $=Math.max(1,Q.poolSize??6),K=Q.createCanvas??L1,Z=[];for(let D=0;D<$;D++){let L=K(_Q,q7),O=L.getContext("2d");if(!O)continue;let E=new OQ(L);lJ(E);let M=new K8({map:E,transparent:!0,depthWrite:!1}),_=new D8(M);_.center.set(0.5,R1),_.visible=!1,J.add(_),Z.push({sprite:_,material:M,texture:E,ctx:O,imageData:O.createImageData(_Q,q7),frame:Z6(_Q,q7,0,0),fx:null,actorPixels:null,accumulator:0,active:!1})}let U,W=null,X=[],Y=(D,L)=>{if(!I1(D))return null;if(D!==W)W=D,X=[];let O=Math.abs(Math.floor(L))%V1,E=X[O];if(E!==void 0)return E;if(U===void 0)U=K(qJ,qJ).getContext("2d");if(!U)return X[O]=null,null;U.clearRect(0,0,qJ,qJ),U.drawImage(D,O*qJ,0,qJ,qJ,0,0,qJ,qJ);let{data:M}=U.getImageData(0,0,qJ,qJ),_=new Uint8Array(qJ*qJ),C=new Uint32Array(qJ*qJ),I=!1;for(let V=0;V<_.length;V++){let B=V*4,P=M[B+3];if(P===0)continue;_[V]=1,C[V]=(P&255)<<24|(M[B+2]&255)<<16|(M[B+1]&255)<<8|M[B],I=!0}let A=I?{mask:{w:qJ,h:qJ,data:_},pixels:C,x:bX,y:yX,w:qJ,h:qJ,chest:[0,tK]}:null;return X[O]=A,A},G=0;return{trigger:(D)=>{if(D.reducedMotion||Z.length===0)return!1;let L=Y(D.texture?.image,D.frame);if(!L)return!1;let O=Z[G];return G=(G+1)%Z.length,O.fx=E7(lQ,{x:fX,y:rK,palette:[...hX],seed:D.id|0||17,actor:L}),O.actorPixels=L.pixels,O.accumulator=0,O.active=!0,O.sprite.position.set(D.x,D.y,D.z),O.sprite.scale.set(D.scale*(_Q/qJ),D.scale*(q7/qJ),1),O.sprite.visible=!0,vX(O),!0},update:(D)=>{let L=Math.max(0,D)/1000;if(L===0)return;for(let O of Z){if(!O.active||!O.fx)continue;O.accumulator=Math.min(O.accumulator+L,F1);let E=!1;while(O.accumulator+0.000000001>=oK)if(O.accumulator-=oK,O.fx.update(oK),E=!0,O.fx.done()){O.active=!1,O.fx=null,O.actorPixels=null,O.accumulator=0,O.sprite.visible=!1,E=!1;break}if(E)vX(O)}},clear:()=>{for(let D of Z)D.active=!1,D.fx=null,D.actorPixels=null,D.accumulator=0,D.sprite.visible=!1;G=0},dispose:()=>{for(let D of Z)J.remove(D.sprite),D.texture.dispose(),D.material.dispose();Z.length=0,X=[],W=null}}}function AQ(J,Q,$,K){if(K||Q<=0||$===0)return 0;if(J<0||J>=Q)return 0;return Math.floor(J/30)%2===0?-$:$}var k1=3114697,_1=16775400,QZ=0.15,JZ=8*QZ,A1=4*QZ,wQ=QZ,w1=(J,Q,$)=>{let K=Q/JZ,Z=$/JZ;J.repeat.set(K,Z),J.offset.set(0.5-K%1/2,0)},P1=(J,Q,$)=>{let K=Q/JZ;J.repeat.set(K,$?-1:1),J.offset.set(0.5-K%1/2,$?1:0)};function $Z(J,Q,$){let K=lJ(Q.load("./dist/assets/images/beam-tile.png"));K.wrapS=u8,K.wrapT=u8;let Z=lJ(Q.load("./dist/assets/images/gap-cap.png"));Z.wrapS=u8,Z.wrapT=u8;let U=new Z8(1,1,1),W=new Z8(1,1,1),X=new U8(1,1),Y=new nJ({color:k1}),G=new nJ({color:_1}),H=[Y,G],N=(O)=>{let E=new p8,M=K.clone();M.needsUpdate=!0;let _=new nJ({map:M}),C=new RJ(U,_);E.add(C);let I=new RJ(W,Y),A=new RJ(W,Y);E.add(I,A);let V=Z.clone();V.needsUpdate=!0;let B=new nJ({map:V}),P=new RJ(X,B);P.rotation.y=Math.PI,E.add(P);let f=new RJ(X,G);return f.rotation.x=O?Math.PI/2:-Math.PI/2,E.add(f),H.push(M,_,V,B),{group:E,body:C,bodyTex:M,leftRail:I,rightRail:A,cap:P,capTex:V,innerLip:f}},q=Array.from({length:$},()=>{let O=new p8;O.visible=!1;let E=N(!0),M=N(!1);return O.add(E.group,M.group),J.add(O),{root:O,upper:E,lower:M,lastWidth:-1,lastDepth:-1,lastGapBottom:-1,lastGapTop:-1}}),F=(O,E,M,_,C,I)=>{if(O.group.visible=C>0.01,!O.group.visible)return;O.group.position.set(0,I,0),O.body.scale.set(M,C,_),w1(O.bodyTex,M,C);let A=M/2-wQ/2;O.leftRail.position.set(-A,0,0),O.leftRail.scale.set(wQ,C,_+0.02),O.rightRail.position.set(A,0,0),O.rightRail.scale.set(wQ,C,_+0.02);let V=Math.max(0.01,M-wQ*2),B=Math.min(A1,C),P=E?-C/2+B/2:C/2-B/2;O.cap.position.set(0,P,-(_/2+0.015)),O.cap.scale.set(V,B,1),P1(O.capTex,V,E);let f=E?-C/2-0.01:C/2+0.01;O.innerLip.position.set(0,f,0),O.innerLip.scale.set(V,_,1)};return{sync:(O,E,M)=>{for(let _=0;_<q.length;_++){let C=q[_],I=O[_];if(!I?.active){C.root.visible=!1;continue}if(C.root.visible=!0,C.root.position.set(0,0,I.z),C.lastWidth!==I.width||C.lastDepth!==I.depth||C.lastGapBottom!==I.gapBottom||C.lastGapTop!==I.gapTop){let A=Math.max(0,I.gapBottom-E),V=Math.max(0,M-I.gapTop);F(C.lower,!1,I.width,I.depth,A,E+A/2),F(C.upper,!0,I.width,I.depth,V,I.gapTop+V/2),C.lastWidth=I.width,C.lastDepth=I.depth,C.lastGapBottom=I.gapBottom,C.lastGapTop=I.gapTop}}},dispose:()=>{for(let O of q)J.remove(O.root);for(let O of H)O.dispose();K.dispose(),Z.dispose(),U.dispose(),W.dispose(),X.dispose()}}}var PQ=6,xX=50,KZ=70,T1=KZ+PQ*xX,S1=2;function ZZ(J,Q,$=6){let K=lJ(Q.load("./dist/assets/images/debris-disintegrate.png"),PQ),Z=Array.from({length:Math.max(1,$)},()=>{let H=K.clone();H.needsUpdate=!0;let N=new K8({map:H,transparent:!0,depthWrite:!1}),q=new D8(N);return q.visible=!1,J.add(q),{sprite:q,texture:H,material:N,elapsedMs:0,active:!1}}),U=0;return{trigger:(H,N,q,F,D)=>{if(D)return;let L=Z[U];U=(U+1)%Z.length,L.active=!0,L.elapsedMs=0;let O=F*S1;L.sprite.position.set(H,N,q),L.sprite.scale.set(O,O,1),L.sprite.visible=!1,L.texture.offset.x=0},update:(H)=>{for(let N of Z){if(!N.active)continue;if(N.elapsedMs+=H,N.elapsedMs<KZ){N.sprite.visible=!1;continue}if(N.elapsedMs>=T1){N.active=!1,N.sprite.visible=!1;continue}let q=Math.min(PQ-1,Math.floor((N.elapsedMs-KZ)/xX));N.texture.offset.x=q/PQ,N.sprite.visible=!0}},clear:()=>{for(let H of Z)H.active=!1,H.elapsedMs=0,H.sprite.visible=!1},dispose:()=>{for(let H of Z)J.remove(H.sprite),H.texture.dispose(),H.material.dispose();K.dispose()}}}var j1=70,UZ=4,v1=16775400;function WZ(J,Q,$=6){let K=new U8(1,1),Z=new l0(v1),U=Array.from({length:Math.max(1,$)},()=>{let N=new F8({uniforms:{uMap:{value:Q},uColor:{value:Z},uFrameOffset:{value:0},uFrameScale:{value:1/UZ}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1}),q=new RJ(K,N);return q.rotation.y=Math.PI,q.visible=!1,J.add(q),{mesh:q,elapsedMs:0,active:!1}}),W=0;return{trigger:(N)=>{let q=U[W];W=(W+1)%U.length,q.active=!0,q.elapsedMs=0,q.mesh.visible=!0,q.mesh.position.set(N.x,N.y,N.z),q.mesh.scale.set(N.scale,N.scale,1);let F=N.reducedMotion?0:Math.abs(Math.floor(N.frame))%UZ;q.mesh.material.uniforms.uFrameOffset.value=F/UZ},update:(N)=>{for(let q of U){if(!q.active)continue;if(q.elapsedMs+=N,q.elapsedMs>=j1)q.active=!1,q.mesh.visible=!1}},clear:()=>{for(let N of U)N.active=!1,N.elapsedMs=0,N.mesh.visible=!1},dispose:()=>{for(let N of U)J.remove(N.mesh),N.mesh.material.dispose();K.dispose()}}}var XZ=4,f1=125,b1=3.6;function YZ(J,Q,$){let K=lJ(Q.load("./dist/assets/images/debris.png"),XZ),Z=new K8({map:K,transparent:!0,depthWrite:!1}),U=Array.from({length:Math.max(0,$)},()=>{let Y=new D8(Z);return Y.visible=!1,J.add(Y),Y});return{baseTexture:K,sync:(Y,G,H)=>{let N=H?0:Math.floor(G/f1)%XZ;K.offset.x=N/XZ;for(let q=0;q<U.length;q++){let F=U[q],D=Y[q];if(!D?.active){F.visible=!1;continue}let L=D.radius*b1;F.visible=!0,F.position.set(D.x,D.y,D.z),F.scale.set(L,L,1)}},dispose:()=>{for(let Y of U)J.remove(Y);Z.dispose(),K.dispose()}}}function GZ(J=0.1){let Q=null;return{tick($){if(Q===null)return Q=$,0;let K=($-Q)/1000;return Q=$,Math.min(J,Math.max(0,K))},reset(){Q=null}}}var y1=16770692,h1=16775400;function HZ(J,Q){let $=new Z8(0.24,0.24,1.1),K=new Z8(0.12,0.12,0.85),Z=new nJ({color:y1}),U=new nJ({color:h1}),W=Array.from({length:Math.max(0,Q)},()=>{let G=new RJ($,Z),H=new RJ(K,U);return G.add(H),G.visible=!1,J.add(G),G});return{sync:(G)=>{for(let H=0;H<W.length;H++){let N=W[H],q=G[H];if(!q?.active){N.visible=!1;continue}N.visible=!0,N.position.set(q.x,q.y,q.z)}},dispose:()=>{for(let G of W)J.remove(G);$.dispose(),K.dispose(),Z.dispose(),U.dispose()}}}var NZ={panel:new l0(3286122),beam:new l0(3114697),text:new l0(16775400)},qZ=260,TQ=(J)=>{return J.value=J.value*1664525+1013904223>>>0,J.value/4294967296};function OZ(J){let Q=new Float32Array(qZ*3),$=new Float32Array(qZ*3),K={value:5350647};for(let X=0;X<qZ;X++){let Y=X*3;Q[Y]=(TQ(K)-0.5)*140,Q[Y+1]=(TQ(K)-0.4)*90,Q[Y+2]=65+TQ(K)*45;let G=TQ(K),H=G<0.7?NZ.panel:G<0.94?NZ.beam:NZ.text;$[Y]=H.r,$[Y+1]=H.g,$[Y+2]=H.b}let Z=new uJ;Z.setAttribute("position",new SJ(Q,3)),Z.setAttribute("color",new SJ($,3));let U=new u7({size:Math.max(1,Math.round(J)),sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1}),W=new NQ(Z,U);return W.frustumCulled=!1,{points:W,setPixelSize:(X)=>{U.size=Math.max(1,Math.round(X))},dispose:()=>{Z.dispose(),U.dispose()}}}var x1={corridorWidth:10,corridorHeight:12,eventHorizonY:0,ceilingY:12,shipStartY:4.5,shipRadius:0.55,forwardSpeed:14,gravity:-24,boostVelocity:9.5,boostDurationMs:180,boostReducedDurationMs:100,eventHorizonDeathMs:280,crashDeathMs:600,reducedDeathMs:190,skipDeathFromMs:190,beamPoolSize:8,beamWidth:10,beamDepth:1.2,beamGapHeight:3,beamGapMargin:1.2,beamInitialSpawnDistance:56,beamSpawnDistance:70,beamSpawnIntervalMs:2500,beamClearOffsetZ:1.5,beamDespawnOffsetZ:16,beamClearScore:10,debrisPoolSize:12,debrisRadius:0.75,debrisVerticalMargin:1.4,debrisBeamClearanceZ:5,debrisInitialSpawnDistance:44,debrisSpawnDistance:72,debrisSpawnIntervalMs:1800,debrisDespawnOffsetZ:16,debrisDestroyScore:5,projectilePoolSize:8,projectileSpeed:65,projectileRadius:0.35,projectileMaxDistanceZ:90,fireCooldownMs:360},jJ=x1;var gX=460303,g1=3286122,p1=0.1,DZ=3,FZ=3,VZ=6,m1=4,u1=125,pX=jJ.debrisRadius*3.6,W9=2.4,mX=12*Math.PI/180,zZ=4,l1=28,uX=[0,0.006,0.026,0.064,0.124,0.214,0.35,0.565],d1=(J)=>{let Q=Math.max(0,Math.min(1,J));if(Q>=1)return 1;return uX[Math.floor(Q*uX.length)]},lX=(J)=>{return 1-(1-Math.max(0,Math.min(1,J)))**3},i7=(J,Q)=>Math.min(1,Math.floor(Math.max(0,Math.min(1,J))*Q)/Q),EZ=(J)=>Math.max(1,Math.ceil(J*0.05/16)),c1=(J,Q)=>{let $=[];for(let W=0;W<l1;W++){let X=(W-2)*zZ,Y=X+1.5;$.push(-J,Q,X,-J,Q,Y),$.push(J,Q,X,J,Q,Y)}let K=new uJ;K.setAttribute("position",new SJ($,3));let Z=new m7({color:g1}),U=new HQ(K,Z);return U.frustumCulled=!1,U};function RZ(J,Q,$){let K=new iK({canvas:J,antialias:!1,powerPreference:"high-performance"});K.setClearColor(new l0(gX),1);let Z=new WQ;Z.background=new l0(gX);let U=new dJ(60,1,0.1,200),W=new EQ,X=lJ(W.load("./dist/assets/images/ship.png"),DZ),Y=lJ(W.load("./dist/assets/images/thruster-puff.png"),FZ),G=lJ(W.load("./dist/assets/images/black-hole-vortex.png"),VZ),H=lJ(W.load("./dist/assets/images/event-horizon-rim.png"));H.wrapS=u8;let N=jJ.corridorWidth*1.6;H.repeat.set(N/1.2,1);let q=new K8({map:X,transparent:!0,depthWrite:!1}),F=new D8(q);F.scale.set(W9,W9,1),Z.add(F);let D=new K8({map:Y,transparent:!0,depthWrite:!1}),L=new D8(D);L.position.set(0,-0.8125,-0.01),L.visible=!1,F.add(L);let O=new U8(18,9),E=new nJ({map:G,transparent:!0,depthWrite:!1}),M=new RJ(O,E);M.rotation.x=-Math.PI/2,M.position.set(0,jJ.eventHorizonY-0.12,2),Z.add(M);let _=new U8(N,0.45),C=new nJ({map:H,transparent:!0,depthWrite:!1}),I=new RJ(_,C);I.rotation.x=-Math.PI/2,I.position.set(0,jJ.eventHorizonY,0),Z.add(I);let A=c1(jJ.corridorWidth/2,jJ.eventHorizonY+0.02);Z.add(A);let V=OZ(EZ(Q.clientHeight||800));Z.add(V.points);let B=$Z(Z,W,jJ.beamPoolSize),P=YZ(Z,W,jJ.debrisPoolSize),f=HZ(Z,jJ.projectilePoolSize),S=WZ(Z,P.baseTexture),d=ZZ(Z,W),y=new u,b=new Set,i=GZ(p1),e=null,h=null,Q0=null,n=null,t=$.getState().lastBeamClear,C0=$.getState().lastDebrisDestroyed,L0=$.getState().phase,v=0,g=0,m=0,K0=0,$0=0,W0=0,b0=!1,F0=matchMedia("(prefers-reduced-motion: reduce)"),V0=F0.matches;$.setReducedMotion(V0);let s0=(a)=>{V0=a.matches,$.setReducedMotion(V0)};F0.addEventListener("change",s0);let f0=()=>{if(b0)return;let a=Math.max(1,Q.clientWidth),_0=Math.max(1,Q.clientHeight);U.aspect=a/_0,U.updateProjectionMatrix(),K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize(a,_0,!1),V.setPixelSize(EZ(_0))};window.addEventListener("resize",f0);let T0=(a)=>{a.preventDefault(),QJ()};J.addEventListener("webglcontextlost",T0),f0();let m0=(a)=>{let{ship:_0,deathElapsedMs:q0}=a;if(a.deathCause==="crash")X.offset.x=2/DZ;if(V0){F.position.set(_0.x,_0.y,_0.z),q.opacity=q0<70?1:1-i7((q0-70)/120,3);return}let I0=a.deathCause==="crash"?190:0,r0=a.deathCause==="crash"?290:160,k=I0+r0,z=120,x=jJ.eventHorizonY;if(q0<I0){F.position.set(_0.x,a.deathStartY,_0.z);return}if(q0<k){let G0=d1((q0-I0)/r0);F.position.set(_0.x,a.deathStartY+(x-a.deathStartY)*G0,_0.z),F.scale.set(W9*(1-0.5*G0),W9*(1+0.75*G0),1);return}let U0=i7((q0-k)/z,3);F.position.set(_0.x,x,_0.z),F.scale.set(W9*0.5*(1-U0),W9*1.75*(1-U0),1);let J0=(q0-k)/(z/2),X0=J0<1?1+0.15*i7(J0,2):1.15-0.15*i7(J0-1,2);M.scale.set(X0,X0,1)},KJ=(a)=>{if(L.visible=!0,V0){Y.offset.x=0,L.position.y=-0.8125;return}let _0=a<60?mX*lX(a/60):mX*(1-lX((a-60)/120));q.rotation=_0;let q0=Math.min(FZ-1,Math.floor(a/60));Y.offset.x=q0/FZ,L.position.y=-0.8125-0.25*i7(a/180,4)},OJ=(a)=>{let{phase:_0,ship:q0}=a;if(F.visible=_0!=="gameover",q.opacity=1,q.rotation=0,F.scale.set(W9,W9,1),L.visible=!1,M.scale.set(1,1,1),_0==="gameover")return;let I0=V0?0:Math.floor(W0/250)%2;if(X.offset.x=I0/DZ,_0==="dying"){m0(a);return}if(F.position.set(q0.x,q0.y,q0.z),a.boostActive)KJ(a.boostElapsedMs)},UJ=(a)=>{return 30*Math.tan(U.fov*Math.PI/360)/Math.max(1,a)*EZ(a)},HJ=(a)=>{let _0=$.getState(),{z:q0}=_0.ship,I0=_0.phase==="dying"&&_0.deathCause==="crash"?AQ(_0.deathElapsedMs-70,120,2,V0):0,r0=g>0?AQ(K0-m,g,v,V0):0,k=(I0+r0)*UJ(Q.clientHeight||800);U.position.set(0,12+k,q0-15),U.lookAt(0,5.2+k,q0+1),U.updateMatrixWorld();let z=V0?0:Math.floor(W0/125)%VZ;G.offset.x=z/VZ,M.position.z=q0+2,I.position.z=q0,A.position.z=Math.floor(q0/zZ)*zZ,V.points.position.set(0,0,q0-15),B.sync(_0.beams,jJ.eventHorizonY,jJ.ceilingY),P.sync(_0.debris,W0,V0),f.sync(_0.projectiles),OJ(_0);for(let x of b)x(_0,a);K.render(Z,U)},IJ=(a,_0,q0)=>{let I0=Math.max(1,Q.clientWidth),r0=Math.max(1,Q.clientHeight);return y.set(a,_0,q0).project(U),{x:(y.x*0.5+0.5)*I0,y:(-y.y*0.5+0.5)*r0}},LJ=(a,_0=120,q0=0)=>{if(V0||a===0||_0<=0)return;v=a,g=_0,m=Math.max(0,q0),K0=0},wJ=(a)=>{if(b0)return;if($0=requestAnimationFrame(wJ),$.getState().paused){i.reset(),HJ(0);return}let _0=i.tick(a),q0=_0*1000;if(W0+=q0,g>0){if(K0+=q0,K0>=m+g)g=0,m=0,v=0}S.update(q0),d.update(q0),$.step(_0);let I0=$.getState();if(L0!=="playing"&&I0.phase==="playing")S.clear(),d.clear(),C0=I0.lastDebrisDestroyed,t=I0.lastBeamClear;if(L0!=="dying"&&I0.phase==="dying"&&I0.deathCause)e?.(I0.deathCause);if(L0=I0.phase,HJ(_0),I0.lastBeamClear!==t){if(t=I0.lastBeamClear,I0.lastBeamClear&&h)h(I0.lastBeamClear,IJ(I0.ship.x,I0.ship.y,I0.ship.z))}if(I0.lastDebrisDestroyed!==C0){C0=I0.lastDebrisDestroyed;let r0=I0.lastDebrisDestroyed;if(r0){let k=V0?0:Math.floor(W0/u1)%m1,z={id:r0.id,x:r0.x,y:r0.y,z:r0.z,frame:k,scale:pX,reducedMotion:V0,texture:P.baseTexture};if(!n||n(z)===!1)S.trigger(z);LJ(1,120,70),d.trigger(r0.x,r0.y,r0.z,pX,V0),Q0?.(r0,IJ(r0.x,r0.y,r0.z))}}},j=()=>{i.reset()},vJ=()=>{if(b0||$0!==0)return;i.reset(),$0=requestAnimationFrame(wJ)},QJ=()=>{if($0!==0)cancelAnimationFrame($0),$0=0};return{scene:Z,camera:U,start:vJ,stop:QJ,resetClock:j,resize:f0,dispose:()=>{b0=!0,QJ(),window.removeEventListener("resize",f0),F0.removeEventListener("change",s0),J.removeEventListener("webglcontextlost",T0),X.dispose(),Y.dispose(),G.dispose(),H.dispose(),q.dispose(),D.dispose(),O.dispose(),E.dispose(),_.dispose(),C.dispose(),A.geometry.dispose(),A.material.dispose(),B.dispose(),S.dispose(),d.dispose(),P.dispose(),f.dispose(),V.dispose(),K.dispose()},setOnDeath:(a)=>{e=a},setOnBeamClear:(a)=>{h=a},setOnDebrisDestroyed:(a)=>{Q0=a},setDebrisHitFlashHandler:(a)=>{n=a},triggerCameraShake:LJ,registerUpdater:(a)=>{return b.add(a),()=>{b.delete(a)}}}}var dX=400,n1=2.2,s1=200;function MZ(J,Q=jJ){let K=(Number.isNaN(J)?0:Math.min(dX,Math.max(0,J)))/dX,Z=1-(1-K)*(1-K),U=Q.forwardSpeed*24/14,W=Math.min(Q.beamGapHeight,Math.max(Q.beamGapHeight*2.5/3,Q.shipRadius*2*n1)),X=Math.min(Q.beamSpawnIntervalMs,Math.max(s1,Q.beamSpawnIntervalMs*1400/2500)),Y=Math.min(Q.debrisSpawnIntervalMs,Math.max(Q.fireCooldownMs,Q.debrisSpawnIntervalMs*900/1800));return{forwardSpeed:Q.forwardSpeed+(U-Q.forwardSpeed)*Z,beamGapHeight:Q.beamGapHeight+(W-Q.beamGapHeight)*Z,beamSpawnIntervalMs:Q.beamSpawnIntervalMs+(X-Q.beamSpawnIntervalMs)*Z,debrisSpawnIntervalMs:Q.debrisSpawnIntervalMs+(Y-Q.debrisSpawnIntervalMs)*Z}}function LZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,z:0,width:0,depth:0,gapBottom:0,gapTop:0,cleared:!1})),K=1;return{items:$,acquire:(X,Y,G,H,N)=>{for(let q of $){if(q.active)continue;return q.id=K++,q.active=!0,q.z=X,q.width=Y,q.depth=G,q.gapBottom=H,q.gapTop=N,q.cleared=!1,q}return null},release:(X)=>{X.active=!1,X.cleared=!1},reset:()=>{for(let X of $)X.id=0,X.active=!1,X.z=0,X.cleared=!1;K=1}}}function BZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,radius:0})),K=1;return{items:$,acquire:(X,Y,G,H)=>{for(let N of $){if(N.active)continue;return N.id=K++,N.active=!0,N.x=X,N.y=Y,N.z=G,N.radius=H,N}return null},release:(X)=>{X.active=!1},reset:()=>{for(let X of $)X.id=0,X.active=!1,X.x=0,X.y=0,X.z=0,X.radius=0;K=1}}}function CZ(J){let Q=Math.max(0,Math.floor(J)),$=Array.from({length:Q},()=>({id:0,active:!1,x:0,y:0,z:0,speed:0,radius:0})),K=1;return{items:$,acquire:(X,Y,G,H,N)=>{for(let q of $){if(q.active)continue;return q.id=K++,q.active=!0,q.x=X,q.y=Y,q.z=G,q.speed=H,q.radius=N,q}return null},release:(X)=>{X.active=!1},reset:()=>{for(let X of $)X.id=0,X.active=!1,X.x=0,X.y=0,X.z=0,X.speed=0,X.radius=0;K=1}}}var IZ=(J,Q,$,K,Z)=>({phase:"idle",paused:!1,ship:{x:0,y:J.shipStartY,z:0,vy:0},score:0,forwardSpeed:J.forwardSpeed,beams:$,debris:K,projectiles:Z,lastBeamClear:null,lastDebrisDestroyed:null,deathCause:null,deathStartY:J.shipStartY,deathElapsedMs:0,boostActive:!1,boostElapsedMs:0,reducedMotion:Q,elapsedMs:0});function kZ(J={},Q={}){let $={...jJ,...J},K=Q.rng??Math.random,Z=LZ($.beamPoolSize),U=BZ($.debrisPoolSize),W=CZ($.projectilePoolSize),X=Q.reducedMotion??!1,Y=$.beamGapHeight,G=$.beamSpawnIntervalMs,H=0,N=$.debrisSpawnIntervalMs,q=0,F=0,D=IZ($,X,Z.items,U.items,W.items),L=(v)=>{let g=v;for(let m=0;m<=Z.items.length;m++){let K0=!1;for(let $0 of Z.items){if(!$0.active)continue;let W0=$0.depth/2+$.debrisRadius+$.debrisBeamClearanceZ;if(Math.abs(g-$0.z)<W0)g=$0.z+W0,K0=!0}if(!K0)return g}return null},O=(v)=>{if(U.items.length===0)return;let g=L(D.ship.z+v);if(g===null)return;let m=$.eventHorizonY+$.debrisVerticalMargin,K0=Math.max(m,$.ceilingY-$.debrisVerticalMargin),$0=Math.min(0.999999999,Math.max(0,K())),W0=m+$0*(K0-m);U.acquire(0,W0,g,$.debrisRadius)},E=(v)=>{let g=$.eventHorizonY+$.beamGapMargin,m=Math.max(g,$.ceilingY-$.beamGapMargin-Y),K0=Math.min(0.999999999,Math.max(0,K())),$0=g+K0*(m-g);Z.acquire(D.ship.z+v,$.beamWidth,$.beamDepth,$0,$0+Y)},M=()=>{let v=MZ(D.score,$);D.forwardSpeed=v.forwardSpeed,Y=v.beamGapHeight,G=v.beamSpawnIntervalMs,N=v.debrisSpawnIntervalMs},_=()=>{Z.reset(),U.reset(),W.reset(),H=0,q=0,F=0,D=IZ($,X,Z.items,U.items,W.items),M()},C=()=>{Z.reset(),U.reset(),W.reset(),H=0,q=0,F=0,D=IZ($,X,Z.items,U.items,W.items),M(),D.phase="playing",E($.beamInitialSpawnDistance),O($.debrisInitialSpawnDistance)},I=(v)=>{if(v){if(D.phase!=="playing"||D.paused)return!1;return D.paused=!0,!0}if(!D.paused)return!1;return D.paused=!1,!0},A=()=>{if(D.phase!=="playing"||D.paused)return!1;return D.ship.vy=$.boostVelocity,D.boostActive=!0,D.boostElapsedMs=0,!0},V=()=>{if(D.phase!=="playing"||D.paused)return!1;if(F>0.000001)return!1;let v=Math.max($.projectileSpeed,D.forwardSpeed+1);if(!W.acquire(D.ship.x,D.ship.y,D.ship.z+$.shipRadius,v,$.projectileRadius))return!1;return F=$.fireCooldownMs,!0},B=(v)=>{X=v,D.reducedMotion=v},P=(v)=>{if(v.gapHeight!==void 0&&Number.isFinite(v.gapHeight)){let g=Math.max($.shipRadius*2,$.ceilingY-$.eventHorizonY-$.beamGapMargin*2);Y=Math.min(g,Math.max($.shipRadius*2,v.gapHeight))}if(v.spawnIntervalMs!==void 0&&Number.isFinite(v.spawnIntervalMs))G=Math.max(200,v.spawnIntervalMs)},f=(v)=>{if(v.spawnIntervalMs!==void 0&&Number.isFinite(v.spawnIntervalMs))N=Math.max(200,v.spawnIntervalMs)},S=()=>{if(D.phase!=="dying")return!1;if(D.deathElapsedMs+0.000001<$.skipDeathFromMs)return!1;return D.phase="gameover",!0},d=()=>{if(D.reducedMotion)return $.reducedDeathMs;return D.deathCause==="crash"?$.crashDeathMs:$.eventHorizonDeathMs},y=(v)=>{if(D.deathElapsedMs+=v,D.deathElapsedMs+0.000001>=d())D.phase="gameover"},b=(v,g,m)=>Math.min($.ceilingY,v+g*m+0.5*$.gravity*m*m),i=(v)=>{let{ship:g}=D,m=g.y-$.eventHorizonY;if(g.y+g.vy*v+0.5*$.gravity*v*v>$.eventHorizonY+0.000000001)return null;let $0=g.vy*g.vy-2*$.gravity*m;return $.gravity<0&&$0>=0&&m>0?Math.min(v,Math.max(0,(-g.vy-Math.sqrt($0))/$.gravity)):0},e=(v)=>{let{ship:g}=D,m=D.forwardSpeed,K0=$.shipRadius;if(m<=0)return null;let $0=null;for(let W0 of Z.items){if(!W0.active)continue;let b0=W0.depth/2,F0=Math.max(0,(W0.z-b0-K0-g.z)/m),V0=Math.min(v,(W0.z+b0+K0-g.z)/m);if(F0>=V0)continue;let s0=W0.gapBottom+K0,f0=W0.gapTop-K0,T0=$.gravity<0?-g.vy/$.gravity:-1,m0=T0>F0&&T0<V0?[F0,T0,V0]:[F0,V0];for(let KJ of m0){let OJ=b(g.y,g.vy,KJ);if(OJ<s0-0.000000001||OJ>f0+0.000000001){if($0===null||KJ<$0)$0=KJ;break}}}return $0},h=(v,g,m)=>{let K0=v.radius+g.radius;if(Math.abs(v.x-g.x)>K0+0.000000001)return null;if(Math.abs(v.y-g.y)>K0+0.000000001)return null;let $0=(g.z-K0-v.z)/v.speed;if((g.z+K0-v.z)/v.speed<-0.000000001||$0>m+0.000000001)return null;return Math.max(0,$0)},Q0=(v,g)=>{let m=null;for(let K0 of W.items){if(!K0.active)continue;let $0=h(K0,v,g);if($0!==null&&(m===null||$0<m))m=$0}return m},n=(v)=>{let{ship:g}=D,m=D.forwardSpeed;if(m<=0)return null;let K0=null;for(let $0 of U.items){if(!$0.active)continue;let W0=$.shipRadius+$0.radius;if(Math.abs(g.x-$0.x)>W0+0.000000001)continue;let b0=Math.max(0,($0.z-W0-g.z)/m),F0=Math.min(v,($0.z+W0-g.z)/m);if(b0>F0+0.000000001)continue;let V0=$.gravity<0?-g.vy/$.gravity:-1,s0=V0>b0&&V0<F0?[b0,V0,F0]:[b0,F0],f0=null;for(let m0 of s0)if(Math.abs(b(g.y,g.vy,m0)-$0.y)<=W0+0.000000001){f0=m0;break}if(f0===null)continue;let T0=Q0($0,v);if(T0!==null&&T0<=f0+0.000000001)continue;if(K0===null||f0<K0)K0=f0}return K0},t=(v,g,m)=>{let{ship:K0}=D;for(let $0 of W.items){if(!$0.active)continue;let W0=null,b0=1/0;for(let F0 of U.items){if(!F0.active)continue;let V0=h($0,F0,v);if(V0!==null&&V0<=g+0.000000001&&V0<b0)b0=V0,W0=F0}if(W0){D.score+=$.debrisDestroyScore,M();let F0={id:W0.id,x:W0.x,y:W0.y,z:W0.z,score:D.score,elapsedMs:D.elapsedMs+b0*1000};U.release(W0),W.release($0),D.lastDebrisDestroyed=F0,Q.onDebrisDestroyed?.(F0);continue}if(m){if($0.z+=$0.speed*v,$0.z>K0.z+$.projectileMaxDistanceZ)W.release($0)}}},C0=(v,g,m)=>{let{ship:K0}=D,$0=Math.max(0,(m-g)*1000);if(K0.z+=D.forwardSpeed*g,K0.y=v==="eventHorizon"?$.eventHorizonY:Math.max($.eventHorizonY,b(K0.y,K0.vy,g)),K0.vy=0,D.elapsedMs+=g*1000,D.boostActive=!1,D.phase="dying",D.deathCause=v,D.deathStartY=K0.y,D.deathElapsedMs=0,$0>0)y($0)};return{getState:()=>D,isPaused:()=>D.paused,setPaused:I,start:C,reset:_,boost:A,fire:V,setReducedMotion:B,setBeamParams:P,setDebrisParams:f,skipDeath:S,step:(v)=>{if(!Number.isFinite(v)||v<=0||D.paused)return;let g=v*1000;if(D.phase==="dying"){y(g);return}if(D.phase!=="playing")return;let m=i(v),K0=e(v),$0=n(v),W0=K0!==null&&$0!==null?Math.min(K0,$0):K0??$0;if(m!==null||W0!==null){let T0=W0!==null&&(m===null||W0<=m),m0=T0?W0:m;t(v,m0,!1),C0(T0?"crash":"eventHorizon",m0,v);return}let b0=D.forwardSpeed;t(v,v,!0);let{ship:F0}=D,V0=F0.y+F0.vy*v+0.5*$.gravity*v*v,s0=F0.vy+$.gravity*v,f0=F0.z+b0*v;if(V0>$.ceilingY)F0.y=$.ceilingY,F0.vy=Math.min(s0,0);else F0.y=V0,F0.vy=s0;F0.z=f0,D.elapsedMs+=g;for(let T0 of Z.items){if(!T0.active)continue;if(!T0.cleared&&T0.z+0.000000001<F0.z-$.beamClearOffsetZ){T0.cleared=!0,D.score+=$.beamClearScore,M();let m0={beamId:T0.id,z:T0.z,score:D.score,elapsedMs:D.elapsedMs};D.lastBeamClear=m0,Q.onBeamClear?.(m0)}if(T0.z<F0.z-$.beamDespawnOffsetZ)Z.release(T0)}for(let T0 of U.items)if(T0.active&&T0.z<F0.z-$.debrisDespawnOffsetZ)U.release(T0);F=Math.max(0,F-g),H+=g;while(H+0.000001>=G)H-=G,E($.beamSpawnDistance);q+=g;while(q+0.000001>=N)q-=N,O($.debrisSpawnDistance);if(D.boostActive){D.boostElapsedMs+=g;let T0=D.reducedMotion?$.boostReducedDurationMs:$.boostDurationMs;if(D.boostElapsedMs>=T0)D.boostActive=!1}}}}var i1=(J)=>!J.repeat&&(J.key==="ArrowUp"||J.key==="w"||J.key==="W"),cX=i1;var o1=(J)=>!J.repeat&&(J.key===" "||J.key==="f"||J.key==="F"),nX=o1;var sX="button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay, .pauseOverlay, .fireBtn3d",a1="input, textarea, select, [contenteditable='true']",r1=(J)=>aX().then((Q)=>Q?.savePersonalBest(J)).catch((Q)=>console.warn("Cloud sync failed; scores stay on this device.",Q));function t1(){let J=S8("#startGameBtn"),Q=S8("#overlay"),$=S8("#toggleMusic"),K=S8("#musicLabel"),Z=S8("#toggleSettings"),U=S8("#resetScores"),W=S8("#cScore"),X=S8(".gameContainer");document.body.classList.add("isMode3d");let Y=document.createElement("canvas");Y.className="game3dCanvas",Y.setAttribute("aria-hidden","true"),X.appendChild(Y);let G=document.createElement("div");G.className="clearStrip3d",G.setAttribute("aria-hidden","true"),X.appendChild(G);let H=document.createElement("span");H.className="scorePop3d",H.setAttribute("aria-hidden","true"),H.textContent="+10",X.appendChild(H);let N=fQ(X,H),q=bQ(X),F=document.createElement("button");F.type="button",F.className="btn btnPrimary fireBtn3d hidden",F.setAttribute("aria-label","Fire"),F.textContent="Fire",(X.parentElement??document.body).appendChild(F);let D=new SQ("./dist/assets/audio/bgMusic.ogg"),L=new SQ("./dist/assets/audio/hit.mp3"),O=new SQ("./dist/assets/audio/fire.wav"),E=new eX,M=kZ(),_=RZ(Y,X,M),C=eK(_.scene),I=(localStorage.getItem(_Z)||"false")==="true",A=()=>{$.setAttribute("aria-pressed",`${I}`),K.textContent=I?"Music on":"Music off"},V=()=>{I=!I,A(),localStorage.setItem(_Z,I.toString())},B=()=>{if(I)D.loopOn(),D.play()},P=()=>Z.getAttribute("aria-expanded")==="true",f=()=>!Q.classList.contains("hidden")||P()||y.isPaused(),S=()=>{F.classList.toggle("hidden",f()||M.getState().phase!=="playing")},d,y=yQ({simulation:M,isSettingsOpen:P,isMusicOn:()=>I,pauseAudio:()=>{D.stop()},resumeAudio:B,resetFrameClock:()=>{_.resetClock()},onPauseChange:(m)=>{if(m)d.show();else d.hide();S()}});d=hQ(X.parentElement??document.body,()=>{y.resume()});let b=()=>{if(f()||!M.fire())return!1;if(I)O.sound.currentTime=0,O.play();return!0},i=()=>{W.textContent="0",N.clear(),q.clear(),C.clear(),X.classList.remove("isSwallowed","isCrashing","isSwallowing"),M.start(),y.reset(),Q.classList.add("hidden"),J.blur(),S(),B()},e=()=>{if(M.getState().phase==="dying"&&!M.skipDeath())M.step(1);Q.classList.add("isGameOver"),Q.classList.remove("hidden"),S(),oX(S8(".screen")),J.focus(),rX().catch((m)=>console.warn("Sign-in hint unavailable.",m))},h=(m)=>{if(N.clear(),q.clear(),S(),I)D.stop(),L.play();let K0=M.getState().score;iX(X,m,()=>{try{tX(E,K0)}catch(W0){console.warn("Could not persist score locally.",W0)}JY(r1(K0))},e)},Q0=(m)=>{if(m.key==="Escape"&&P()){AZ(),S();return}if(y.isPaused()){if(m.key==="Escape"&&!m.repeat)m.preventDefault(),y.resume();return}if(f())return;if(m.target instanceof Element&&m.target.closest(a1))return;if(nX(m)){if(m.key===" ")m.preventDefault();if(b()&&m.key!==" ")m.preventDefault();return}if(cX(m)&&M.boost())m.preventDefault()},n=()=>{if(document.hidden)y.pause()},t=()=>{y.pause()},C0=(m)=>{if(f())return;if(m.target instanceof Element&&m.target.closest(sX))return;m.preventDefault()},L0=(m)=>{if(f())return;if(m.target instanceof Element&&m.target.closest(sX))return;if(m.pointerType==="mouse"&&m.button===2){m.preventDefault(),b();return}if(m.pointerType==="mouse"&&m.button!==0)return;M.boost()},v=(m)=>{m.stopPropagation(),m.preventDefault(),b()},g=(m)=>{if(m.stopPropagation(),m.detail===0)b()};_.setOnDeath(h),_.setOnBeamClear((m,K0)=>{W.textContent=`${m.score}`,N.trigger(K0.x,K0.y,M.getState().reducedMotion)}),_.setOnDebrisDestroyed((m,K0)=>{W.textContent=`${m.score}`,q.trigger(K0.x,K0.y,M.getState().reducedMotion)}),_.setDebrisHitFlashHandler(C.trigger),_.registerUpdater((m,K0)=>{C.update(K0*1000)}),A(),E.updateLeaderboard(),J.addEventListener("click",i),$.addEventListener("click",V),U.addEventListener("click",()=>{E.resetLeaderBoard()}),Z.addEventListener("click",()=>{AZ(),S()}),F.addEventListener("pointerdown",v),F.addEventListener("click",g),X.addEventListener("contextmenu",C0),document.addEventListener("keydown",Q0),document.addEventListener("pointerdown",L0),document.addEventListener("visibilitychange",n),window.addEventListener("blur",t),_.start(),QY().catch((m)=>console.warn("Sign-in unavailable.",m))}export{t1 as default};
